// Hridal's friends: who can see her live. She adds a friend by name and gets a private link to send them,
// and can remove anyone, which stops their link working straight away.
import type { APIRoute } from 'astro';
import { redis, storeReady, json, isAdmin, isFriend, visible } from '../../lib/store';
import { randomBytes } from 'node:crypto';

export const prerender = false;

async function list() {
  const [flat] = await redis([['HGETALL', 'friends']]);
  const out: any[] = [];
  const add = (t: string, raw: string) => { try { const o = JSON.parse(raw); out.push({ token: t, name: o.name, at: o.at, seen: o.seen || 0 }); } catch {} };
  if (Array.isArray(flat)) for (let i = 0; i < flat.length; i += 2) add(flat[i], flat[i + 1]);
  else if (flat && typeof flat === 'object') for (const k in flat) add(k, flat[k]);
  return out.sort((a, b) => b.at - a.at);
}

export const GET: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ friend: false });
  try {
    if (await isAdmin(request)) return json({ admin: true, friends: await list() });
    return json({ friend: await isFriend(request) });
  } catch { return json({ friend: false }, 503); }
};

export const POST: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ error: 'Saving isn’t set up.' }, 503);
  if (!(await isAdmin(request))) return json({ error: 'Sign in first.' }, 401);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  try {
    if (b?.action === 'add') {
      const name = visible(b.name, 30) || 'A friend', token = randomBytes(16).toString('hex');
      const [n] = await redis([['HLEN', 'friends']]); if (+n >= 100) return json({ error: 'That’s a lot of friends! Remove some first.' }, 429);
      await redis([['HSET', 'friends', token, JSON.stringify({ name, at: Date.now() })]]);
      return json({ ok: true, token, friends: await list() });
    }
    if (b?.action === 'remove') { await redis([['HDEL', 'friends', String(b.token || '')]]); return json({ ok: true, friends: await list() }); }
    return json({ error: 'Unknown action.' }, 400);
  } catch { return json({ error: 'Couldn’t save just now.' }, 503); }
};
