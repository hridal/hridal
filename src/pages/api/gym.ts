// The gym floor on the Exercise page: friends tracking a workout can join, so everyone sees who's training
// and what they're on right now, and can cheer each other on. Hridal's own live workout comes from /api/exercise.
// A spot is kept for 12 minutes after the last update, since phones get locked between sets.
import type { APIRoute } from 'astro';
import { redis, storeReady, json, clean, visible, voter, overLimit } from '../../lib/store';

export const prerender = false;

const TTL = 12 * 60_000, MAX = 30;
const STATIONS = ['wall', 'rack', 'bench', 'cables', 'mats', 'cardio'];
const okId = (s: unknown) => /^[a-z0-9]{8,16}$/.test(String(s || ''));

async function state() {
  const now = Date.now();
  const [, ids] = await redis([['ZREMRANGEBYSCORE', 'gym:people', 0, now - TTL], ['ZRANGE', 'gym:people', 0, MAX - 1]]);
  if (!ids?.length) { await redis([['DEL', 'gym:who'], ['DEL', 'gym:cheers']]); return { enabled: true, now, people: [] }; }
  const [who, cheers] = await redis([['HMGET', 'gym:who', ...ids], ['HMGET', 'gym:cheers', ...ids]]);
  const people = ids.map((id: string, i: number) => { try { return { id, ...JSON.parse(who[i]), cheers: +(cheers?.[i] || 0) }; } catch { return null; } }).filter(Boolean);
  return { enabled: true, now, people };
}

export const GET: APIRoute = async () => {
  if (!storeReady) return json({ enabled: false });
  try { return json(await state()); } catch { return json({ enabled: false }, 503); }
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!storeReady) return json({ enabled: false }, 503);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  const action = String(b?.action || '');
  try {
    if (action === 'beat') {
      if (!okId(b.id)) return json({ error: 'Bad id.' }, 400);
      const w = b.w || {};
      const [count, mine, prev] = await redis([['ZCARD', 'gym:people'], ['ZSCORE', 'gym:people', b.id], ['HGET', 'gym:who', b.id]]);
      if (!mine && count >= MAX) return json({ error: 'The gym floor is full right now.' }, 429);
      if (!mine && await overLimit((clientAddress || 'x').replace(/[^0-9a-f:.]/gi, ''), 600)) return json({ error: 'Too many from this network.' }, 429);
      let since = Math.min(Date.now(), +w.since || Date.now()); try { if (prev) since = JSON.parse(prev).since || since; } catch {}
      const spot = {
        name: visible(w.name, 20), type: w.type === 'climb' ? 'climb' : 'gym', title: visible(w.title, 40),
        station: STATIONS.includes(w.station) ? w.station : 'mats', move: /^[a-z0-9]{2,16}$/.test(String(w.move || '')) ? w.move : '',
        on: visible(w.on, 50), set: clean(w.set, 30), last: '', done: '', since, // weights, reps and totals stay private
        rest: Math.max(0, Math.min(+w.rest || 0, Date.now() + 15 * 60_000)),
      };
      await redis([['ZADD', 'gym:people', Date.now(), b.id], ['HSET', 'gym:who', b.id, JSON.stringify(spot)]]);
      return json(await state());
    }
    if (action === 'leave') {
      if (!okId(b.id)) return json({ error: 'Bad id.' }, 400);
      await redis([['ZREM', 'gym:people', b.id], ['HDEL', 'gym:who', b.id], ['HDEL', 'gym:cheers', b.id]]);
      return json(await state());
    }
    if (action === 'cheer') {
      // once per visitor per person while they're on the floor
      if (!okId(b.to)) return json({ error: 'Bad id.' }, 400);
      const [there] = await redis([['ZSCORE', 'gym:people', b.to]]); if (!there) return json(await state());
      const who = voter(b, clientAddress);
      if (await overLimit(who.ip)) return json({ error: 'Too many from this network. Try again in a bit.' }, 429);
      const [first] = await redis([['SET', `gym:cheered:${b.to}:${who.id}`, '1', 'NX', 'EX', 4 * 3600]]);
      if (first === 'OK') await redis([['HINCRBY', 'gym:cheers', b.to, 1]]);
      return json({ ...(await state()), counted: first === 'OK' });
    }
    return json({ error: 'Unknown action.' }, 400);
  } catch { return json({ enabled: false }, 503); }
};
