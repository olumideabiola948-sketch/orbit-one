import { useEffect, useState, useCallback } from 'react';
import QRCode from 'qrcode';
import { createSession, regenerate } from './api';
import { connectDesktop } from './desktopSocket';

const STATUS_TEXT = {
  idle: 'Not connected',
  connected: 'Waiting for your phone',
  controller: 'Phone connected',
  reconnecting: 'Reconnecting…',
  reset: 'Pairing reset',
};

export default function RemotePanel() {
  const [session, setSession] = useState(null);
  const [qr, setQr] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const start = useCallback(async () => {
    setBusy(true);
    setError('');
    try {
      const s = await createSession();
      setSession(s);
      setStatus('connected');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }, []);

  const renew = useCallback(async () => {
    if (!session) return;
    setBusy(true);
    setError('');
    try {
      const s = await regenerate(session.sessionId, session.desktopKey);
      setSession({ ...session, ...s });
      setStatus('connected');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }, [session]);

  // QR image from the pairing URL
  useEffect(() => {
    if (!session?.qrUrl) return;
    QRCode.toDataURL(session.qrUrl, { margin: 1, width: 220, color: { dark: '#03050b', light: '#ffffff' } })
      .then(setQr)
      .catch(() => setQr(''));
  }, [session]);

  // open the realtime link once a session exists; close it when the session changes or the panel unmounts
  useEffect(() => {
    if (!session) return;
    const stop = connectDesktop({
      sessionId: session.sessionId,
      desktopKey: session.desktopKey,
      onStatus: setStatus,
      onReset: (p) => setSession((prev) => (prev ? { ...prev, ...p } : prev)),
    });
    return stop;
  }, [session?.sessionId, session?.desktopKey]);

  const expired = session && session.expiresAt && Date.now() > session.expiresAt;

  return (
    <div className="remote-panel">
      <div className="remote-panel__status" aria-live="polite">
        <span className={`remote-dot is-${status === 'controller' ? 'on' : status === 'idle' ? 'off' : 'wait'}`} />
        {STATUS_TEXT[status] ?? status}
      </div>

      {!session && (
        <button className="btn btn--primary" onClick={start} disabled={busy} data-cursor>
          {busy ? 'Starting…' : 'Connect phone'}
        </button>
      )}

      {session && !(status === 'controller') && (
        <div className="remote-panel__pair">
          {qr && <img src={qr} alt="QR code to open ORBIT REMOTE on your phone" width="220" height="220" />}
          <p className="remote-code" aria-label={`Pairing code ${session.pairCode}`}>
            {session.pairCode}
          </p>
          <p className="remote-muted">
            Scan the code with your phone, or open the remote page and enter these six digits.
          </p>
          {expired && <p className="remote-error">This code has expired. Generate a new one.</p>}
        </div>
      )}

      {error && <p className="remote-error">{error}</p>}

      {session && (
        <div className="remote-panel__actions">
          <button className="xray-chip" onClick={renew} disabled={busy} data-cursor>
            Regenerate code
          </button>
        </div>
      )}
    </div>
  );
}


