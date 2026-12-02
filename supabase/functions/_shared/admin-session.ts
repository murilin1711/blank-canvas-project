const encoder = new TextEncoder();
async function signature(payload: string, secret: string) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(payload)));
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}
export async function issueAdminSession(role: string, expiresAt: number, secret: string) {
  const payload = `${role}:${expiresAt}:${crypto.randomUUID()}`;
  return btoa(`${payload}:${await signature(payload, secret)}`);
}
export async function verifyAdminSession(token: unknown, secret: string, now = Date.now()) {
  if (typeof token !== 'string' || !secret) return false;
  try {
    const parts = atob(token).split(':');
    if (parts.length !== 4 || parts[0] !== 'admin' || !Number.isFinite(Number(parts[1])) || Number(parts[1]) <= now) return false;
    return parts[3] === await signature(parts.slice(0, 3).join(':'), secret);
  } catch { return false; }
}
