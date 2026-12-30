import http from 'node:http';
import os from 'node:os';
import { timingSafeEqual } from 'node:crypto';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { Server } from 'socket.io';
import { createSession, getSession, regeneratePairing, claimPairing, touch, startCleanup } from './sessions.js';
import { validateCommand } from './commands.js';

const PORT = Number(process.env.PORT) || 3001;
const CORS_ORIGINS = (process.env.CORS_ORIGINS || 'http://localhost:5173').split(',').map((s) => s.trim());
const WEB_BASE = process.env.PUBLIC_WEB_URL || `http://${lanAddress()}:5173`;

function lanAddress() {
  for (const list of Object.values(os.networkInterfaces())) {
    for (const net of list ?? []) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}

const safeEqual = (a, b) => {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

// global pairing lockout: stops guessing across many sessions and many IPs
const FAIL_WINDOW_MS = 10 * 60_000;
const FAIL_MAX = 30;
const LOCK_MS = 10 * 60_000;
const failures = [];
let lockedUntil = 0;

function pairingLocked() {
  const now = Date.now();
  if (now < lockedUntil) return true;
  while (failures.length && now - failures[0] > FAIL_WINDOW_MS) failures.shift();
  return false;
}

function recordFailure() {
  const now = Date.now();
  failures.push(now);
  if (failures.length >= FAIL_MAX) {
    lockedUntil = now + LOCK_MS;
    failures.length = 0;
  }
}

const app = express();
app.set('trust proxy', 1);
app.use(cors({ origin: CORS_ORIGINS }));
app.use(express.json({ limit: '2kb' }));

const createLimit = rateLimit({ windowMs: 60_000, limit: 10, standardHeaders: true, legacyHeaders: false });
const pairLimit = rateLimit({ windowMs: 10 * 60_000, limit: 10, standardHeaders: true, legacyHeaders: false });

const sessionPayload = (s) => ({
  sessionId: s.id,
  pairCode: s.pairCode,
  qrUrl: `${WEB_BASE}/remote?t=${s.pairToken}`,
  expiresAt: s.expiresAt,
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/sessions', createLimit, (_req, res) => {
  const s = createSession();
  res.status(201).json({ ...sessionPayload(s), desktopKey: s.desktopKey });
});

app.post('/api/sessions/:id/regenerate', createLimit, (req, res) => {
  const s = getSession(req.params.id);
  if (!s || !safeEqual(req.get('x-desktop-key'), s.desktopKey)) {
    return res.status(404).json({ error: 'not found' });
  }
  regeneratePairing(s);
  io.in(`controller:${s.id}`).disconnectSockets(true);
  io.in(`desktop:${s.id}`).emit('session:reset', sessionPayload(s));
  res.json(sessionPayload(s));
});

app.post('/api/sessions/:id/revoke', createLimit, (req, res) => {
  const s = getSession(req.params.id);
  if (!s || !s.paired || !safeEqual(req.get('x-controller-key'), s.controllerKey)) {
    return res.status(404).json({ error: 'not found' });
  }
  regeneratePairing(s);
  io.in(`desktop:${s.id}`).emit('session:reset', sessionPayload(s));
  io.in(`controller:${s.id}`).disconnectSockets(true);
  res.json({ ok: true });
});

app.post('/api/pair', pairLimit, (req, res) => {
  if (pairingLocked()) {
    return res.status(429).json({ error: 'too many attempts, try again in a few minutes' });
  }
  const { code, token } = req.body ?? {};
  const validCode = typeof code === 'string' && /^\d{6}$/.test(code);
  const validToken = typeof token === 'string' && /^[A-Za-z0-9_-]{20,64}$/.test(token);
  if (!validCode && !validToken) {
    recordFailure();
    return res.status(400).json({ error: 'invalid or expired code' });
  }

  const s = claimPairing(validToken ? { token } : { code });
  if (!s) {
    recordFailure();
    return res.status(400).json({ error: 'invalid or expired code' });
  }

  io.in(`desktop:${s.id}`).emit('session:paired');
  res.json({ sessionId: s.id, controllerKey: s.controllerKey });
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: CORS_ORIGINS }, maxHttpBufferSize: 10_000 });

io.use((socket, next) => {
  const { role, sessionId, key } = socket.handshake.auth ?? {};
  const s = typeof sessionId === 'string' ? getSession(sessionId) : null;
  if (!s) return next(new Error('unknown session'));
  const ok =
    (role === 'desktop' && safeEqual(key, s.desktopKey)) ||
    (role === 'controller' && s.paired && safeEqual(key, s.controllerKey));
  if (!ok) return next(new Error('unauthorised'));
  socket.data = { role, sessionId: s.id };
  next();
});

// each budget is separate: tilt (motion) and commands (buttons) never share one
function allowRate(socket, key, cap) {
  const now = Date.now();
  const buckets = (socket.data.buckets ??= {});
  const b = (buckets[key] ??= { count: 0, reset: now + 1000 });
  if (now > b.reset) {
    b.count = 0;
    b.reset = now + 1000;
  }
  b.count += 1;
  return b.count <= cap;
}

function pickState(v) {
  if (!v || typeof v !== 'object') return null;
  const str = (x, max) => (typeof x === 'string' && x.length <= max ? x : null);
  const int = (x, lo, hi) => (Number.isInteger(x) && x >= lo && x <= hi ? x : null);
  const bool = (x) => (typeof x === 'boolean' ? x : null);
  return {
    screen: str(v.screen, 12),
    app: str(v.app, 16),
    wallpaper: str(v.wallpaper, 16),
    brightness: int(v.brightness, 20, 100),
    volume: int(v.volume, 0, 100),
    wifi: bool(v.wifi),
    bluetooth: bool(v.bluetooth),
    section: int(v.section, 0, 11),
  };
}

io.on('connection', (socket) => {
  const { role, sessionId } = socket.data;
  const s = getSession(sessionId);
  if (!s) return socket.disconnect(true);
  touch(s);
  socket.join(`${role}:${sessionId}`);

  if (role === 'controller') {
    io.in(`desktop:${sessionId}`).emit('controller:joined');
    io.in(`desktop:${sessionId}`).emit('state:request');
  }

  socket.on('command', (msg, ack) => {
    if (role !== 'controller') return ack?.({ ok: false, error: 'not allowed' });
    const result = validateCommand(msg);
    if (!result.ok) return ack?.(result);
    const isTilt = result.cmd.type === 'tilt';
    const allowed = isTilt ? allowRate(socket, 'tilt', 16) : allowRate(socket, 'cmd', 20);
    if (!allowed) return ack?.({ ok: false, error: 'slow down' });
    touch(s);
    io.in(`desktop:${sessionId}`).emit('command', result.cmd);
    ack?.({ ok: true });
  });

  socket.on('state', (snapshot, ack) => {
    if (role !== 'desktop') return ack?.({ ok: false, error: 'not allowed' });
    if (!allowRate(socket, 'state', 20)) return ack?.({ ok: false, error: 'slow down' });
    const clean = pickState(snapshot);
    if (!clean) return ack?.({ ok: false, error: 'bad state' });
    touch(s);
    io.in(`controller:${sessionId}`).emit('state', clean);
    ack?.({ ok: true });
  });

  socket.on('disconnect', () => {
    if (role === 'controller') io.in(`desktop:${sessionId}`).emit('controller:left');
    else io.in(`controller:${sessionId}`).emit('desktop:offline');
  });
});

startCleanup();

server.listen(PORT, '0.0.0.0', () => {
  console.log(`ORBIT REMOTE server on :${PORT}, pairing links point to ${WEB_BASE}`);
});

