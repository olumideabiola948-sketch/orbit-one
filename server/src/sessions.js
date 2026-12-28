import { randomBytes, randomInt } from 'node:crypto';

const PAIR_TTL_MS = 5 * 60 * 1000;
const IDLE_TTL_MS = 30 * 60 * 1000;

const sessions = new Map();
const byCode = new Map();
const byToken = new Map();

const randomToken = (bytes = 24) => randomBytes(bytes).toString('base64url');

function clearPending(s) {
  if (s.pairCode) byCode.delete(s.pairCode);
  if (s.pairToken) byToken.delete(s.pairToken);
  s.pairCode = null;
  s.pairToken = null;
}

function issuePending(s) {
  clearPending(s);
  let code;
  do {
    code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  } while (byCode.has(code));
  s.pairCode = code;
  s.pairToken = randomToken();
  s.expiresAt = Date.now() + PAIR_TTL_MS;
  byCode.set(code, s.id);
  byToken.set(s.pairToken, s.id);
}

export function createSession() {
  const s = {
    id: randomToken(16),
    desktopKey: randomToken(32),
    controllerKey: null,
    paired: false,
    pairCode: null,
    pairToken: null,
    expiresAt: 0,
    lastSeen: Date.now(),
  };
  sessions.set(s.id, s);
  issuePending(s);
  return s;
}

export function getSession(id) {
  return sessions.get(id) ?? null;
}

export function regeneratePairing(s) {
  s.paired = false;
  s.controllerKey = null;
  s.lastSeen = Date.now();
  issuePending(s);
  return s;
}

// single use: a code or token is consumed on the first successful claim
export function claimPairing({ code, token }) {
  const id = token ? byToken.get(token) : byCode.get(code);
  const s = id ? sessions.get(id) : null;
  if (!s || s.paired || s.expiresAt < Date.now()) return null;
  clearPending(s);
  s.paired = true;
  s.controllerKey = randomToken(32);
  s.lastSeen = Date.now();
  return s;
}

export function touch(s) {
  s.lastSeen = Date.now();
}

// idle sessions are removed; unpaired sessions past their code lifetime keep the session but lose the code
export function startCleanup() {
  return setInterval(() => {
    const now = Date.now();
    for (const s of sessions.values()) {
      if (now - s.lastSeen > IDLE_TTL_MS) {
        clearPending(s);
        sessions.delete(s.id);
      } else if (!s.paired && s.expiresAt < now) {
        clearPending(s);
      }
    }
  }, 30_000);
}
