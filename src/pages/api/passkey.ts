// Passkeys for Hridal: once she has one, signing in takes her password and then Face ID / Touch ID.
// A passkey can only be added while she's already signed in. The private key never leaves her device;
// the site keeps only the public key, so a stolen database copy can't be used to sign in.
import type { APIRoute } from 'astro';
import { generateRegistrationOptions, verifyRegistrationResponse, generateAuthenticationOptions, verifyAuthenticationResponse } from '@simplewebauthn/server';
import { redis, storeReady, json, isAdmin, newToken, sessionToken, overLimit, SESSION_COOKIE, SESSION_DAYS } from '../../lib/store';

export const prerender = false;
const KEYS = 'auth:passkeys', TTL = 300;
const b64 = (u: Uint8Array) => Buffer.from(u).toString('base64url');
const unb64 = (s: string) => new Uint8Array(Buffer.from(s, 'base64url'));
// The address the browser is actually on comes from its Origin header: behind Vercel, request.url can be an
// internal address, and the passkey must name the real site. hridal.com and www.hridal.com share one passkey.
function site(request: Request) {
  let o: URL; try { o = new URL(request.headers.get('origin') || request.url); } catch { o = new URL(request.url); }
  const h = o.hostname;
  if (h === 'hridal.com' || h.endsWith('.hridal.com')) return { rpID: 'hridal.com', origin: o.origin };
  if (h === 'localhost' || /^hridal-7rew-[a-z0-9-]+\.vercel\.app$/.test(h) || h === 'hridal-7rew.vercel.app') return { rpID: h, origin: o.origin };
  throw new Error('Passkeys only work on hridal.com.');
}
const deviceName = (ua: string) => /iPhone/.test(ua) ? 'iPhone (Face ID)' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android phone' : /Macintosh|Mac OS/.test(ua) ? 'Mac (Touch ID)' : /Windows/.test(ua) ? 'Windows PC' : 'This device';
async function all(): Promise<Record<string, any>> {
  const [flat] = await redis([['HGETALL', KEYS]]); const out: Record<string, any> = {};
  if (Array.isArray(flat)) for (let i = 0; i < flat.length; i += 2) try { out[flat[i]] = JSON.parse(flat[i + 1]); } catch {}
  else if (flat && typeof flat === 'object') for (const k in flat) try { out[k] = JSON.parse(flat[k]); } catch {}
  return out;
}

export const GET: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ has: false });
  try {
    const keys = await all(), admin = await isAdmin(request);
    return json({ has: Object.keys(keys).length > 0, ...(admin ? { list: Object.entries(keys).map(([id, k]) => ({ id, name: k.name, at: k.at, used: k.used || 0 })) } : {}) });
  } catch { return json({ has: false }, 503); }
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!storeReady) return json({ error: 'Passkeys aren’t set up.' }, 503);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  let rp: { rpID: string; origin: string }; try { rp = site(request); } catch (e: any) { return json({ error: e.message }, 400); }
  const { rpID, origin } = rp, ip = (clientAddress || 'unknown').replace(/[^0-9a-f:.]/gi, '');
  try {
    if (await overLimit('pk:' + ip, 40)) return json({ error: 'Too many tries. Wait a while.' }, 429);
    const a = b?.action;
    // Signing in with a passkey is step two: it needs the ticket the right password gave in the last 5 minutes.
    const half = String(b?.half || '').replace(/[^a-f0-9]/g, '');
    if (a === 'auth-options') {
      const [ok] = await redis([['GET', 'auth:half:' + half]]);
      if (!half || !ok) return json({ error: 'Enter your password first.' }, 401);
      const keys = await all(); if (!Object.keys(keys).length) return json({ error: 'No passkeys yet.' }, 404);
      const options = await generateAuthenticationOptions({ rpID, userVerification: 'required', allowCredentials: Object.entries(keys).map(([id, k]) => ({ id, transports: k.tr })) });
      await redis([['SET', 'pk:auth:' + half, options.challenge, 'EX', TTL]]);
      return json({ options });
    }
    if (a === 'auth-verify') {
      const [challenge, ok] = await redis([['GET', 'pk:auth:' + half], ['GET', 'auth:half:' + half], ['DEL', 'pk:auth:' + half]]);
      if (!half || !ok) return json({ error: 'That took too long. Enter your password again.' }, 401);
      if (!challenge) return json({ error: 'That took too long. Try again.' }, 400);
      const id = String(b?.response?.id || ''), keys = await all(), k = keys[id];
      if (!k) return json({ error: 'This passkey isn’t recognised.' }, 401);
      const v = await verifyAuthenticationResponse({ response: b.response, expectedChallenge: challenge, expectedOrigin: origin, expectedRPID: rpID, requireUserVerification: true, credential: { id, publicKey: unb64(k.pk), counter: k.c || 0, transports: k.tr } });
      if (!v.verified) return json({ error: 'That passkey didn’t work.' }, 401);
      k.c = v.authenticationInfo.newCounter; k.used = Date.now();
      const token = newToken();
      await redis([['HSET', KEYS, id, JSON.stringify(k)], ['DEL', 'auth:half:' + half], ['SET', 'sess:' + token, '1', 'EX', SESSION_DAYS * 86400]]);
      const res = json({ signedIn: true });
      res.headers.append('set-cookie', `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_DAYS * 86400}`);
      return res;
    }
    // everything below needs her to be signed in already
    if (!(await isAdmin(request))) return json({ error: 'Sign in first.' }, 401);
    const sess = sessionToken(request);
    if (a === 'reg-options') {
      const keys = await all();
      const options = await generateRegistrationOptions({
        rpName: 'hridal.com', rpID, userName: 'Hridal', userDisplayName: 'Hridal', userID: new TextEncoder().encode('hridal'),
        attestationType: 'none', excludeCredentials: Object.entries(keys).map(([id, k]) => ({ id, transports: k.tr })),
        // use the device's own Touch ID / Face ID, not a phone, QR code or security key
        preferredAuthenticatorType: 'localDevice',
        authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'preferred', userVerification: 'required' },
      });
      await redis([['SET', 'pk:reg:' + sess, options.challenge, 'EX', TTL]]);
      return json({ options });
    }
    if (a === 'reg-verify') {
      const [challenge] = await redis([['GET', 'pk:reg:' + sess], ['DEL', 'pk:reg:' + sess]]);
      if (!challenge) return json({ error: 'That took too long. Try again.' }, 400);
      const v = await verifyRegistrationResponse({ response: b.response, expectedChallenge: challenge, expectedOrigin: origin, expectedRPID: rpID, requireUserVerification: true });
      if (!v.verified || !v.registrationInfo) return json({ error: 'Couldn’t add that passkey.' }, 400);
      const c = v.registrationInfo.credential;
      await redis([['HSET', KEYS, c.id, JSON.stringify({ pk: b64(c.publicKey), c: c.counter, tr: c.transports || b.response?.response?.transports || [], name: deviceName(request.headers.get('user-agent') || ''), at: Date.now() })]]);
      return json({ ok: true });
    }
    if (a === 'remove') { await redis([['HDEL', KEYS, String(b?.id || '')]]); return json({ ok: true }); }
    return json({ error: 'Unknown action.' }, 400);
  } catch (e: any) { return json({ error: 'That didn’t work. ' + (e?.message ? String(e.message).slice(0, 120) : '') }, 400); }
};
