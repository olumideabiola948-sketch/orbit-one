const BASE = import.meta.env.VITE_REMOTE_URL || '';

async function post(path, body, headers = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `request failed (${res.status})`);
  return data;
}

export const createSession = () => post('/api/sessions');
export const regenerate = (sessionId, desktopKey) =>
  post(`/api/sessions/${sessionId}/regenerate`, null, { 'x-desktop-key': desktopKey });
export const pair = (input) => post('/api/pair', input);
export const revokeController = (sessionId, controllerKey) =>
  post(`/api/sessions/${sessionId}/revoke`, null, { 'x-controller-key': controllerKey });
export const remoteBase = () => BASE;
