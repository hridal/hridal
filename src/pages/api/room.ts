// "Study with me" room on the Focus page.
// Hridal's own timer (once she has signed in) tells the room when she is
// studying and what on. Visitors can take a seat; seats disappear a minute or so after they leave.
import type { APIRoute } from 'astro';
import { canSeeLive, redis, storeReady, json, isAdmin, clean, visible } from '../../lib/store';

export const prerender = false;

const ACTS = ['Revising', 'Coursework', 'Problem sheets', 'Lecture catch-up', 'Lab report', 'Essay writing', 'Reading', 'Coding', 'Just vibing'];
const OLD: Record<string, string> = { Working: 'Coursework', Writing: 'Essay writing' };   // older labels, renamed for uni
const SEAT_TTL = 15 * 60_000;   // a seat is kept this long after its last heartbeat (phones pause tabs in the background)
const HOST_TTL = 150;      // seconds the live status lasts without a heartbeat from Hridal's timer
// Her week of study minutes only goes to her; visitors see their own week from their browser.
// A group session is any stretch with two or more people studying in the room at once (Hridal counts when
// she's live). Finished ones of 5 minutes or more go in a public list, with times and numbers but no names.
const GROUP_MIN = 5 * 60_000;
async function groups(now: number, n: number, live: boolean) {
  const [raw, list] = await redis([['GET', 'room:group'], ['LRANGE', 'room:groups', 0, 11]]);
  let g: any = null; try { g = raw ? JSON.parse(raw) : null; } catch {}
  let past = (list || []).map((x: string) => { try { return JSON.parse(x); } catch { return null; } }).filter(Boolean);
  if (n >= 2) {
    if (!g) { g = { start: now, last: now, peak: n, host: live }; await redis([['SET', 'room:group', JSON.stringify(g)]]); }
    else if (now - g.last > 60_000 || n > g.peak || (live && !g.host)) { g = { ...g, last: now, peak: Math.max(g.peak, n), host: g.host || live }; await redis([['SET', 'room:group', JSON.stringify(g)]]); }
  } else if (g) {
    const done = { start: g.start, end: g.last, peak: g.peak, host: !!g.host };
    const cmds: (string | number)[][] = [['DEL', 'room:group']];
    if (done.end - done.start >= GROUP_MIN) { cmds.push(['LPUSH', 'room:groups', JSON.stringify(done)], ['LTRIM', 'room:groups', 0, 29]); past = [done, ...past].slice(0, 12); }
    await redis(cmds); g = null;
  }
  return { group: g && n >= 2 ? { start: g.start, people: n } : null, groups: past };
}

// mine: Hridal herself (her week); live: Hridal or a friend (also see what exactly she's working on).
// Everyone sees that she's studying and the type of study, but not the task she types in.
async function state(mine = false, live = mine) {
  const now = Date.now();
  const [, ids, host, days] = await redis([
    ['ZREMRANGEBYSCORE', 'room:people', 0, now - SEAT_TTL],
    ['ZRANGE', 'room:people', 0, 40],
    ['GET', 'room:host'],
    ['HGETALL', 'room:days'],
  ]);
  let acts: (string | null)[] = [];
  const who = (raw: string | null | undefined) => { if (!raw) return { act: 'Revising', name: '', task: '', since: now };
    try { const o = JSON.parse(raw); return { act: OLD[o.act] || o.act || 'Revising', name: o.name || '', task: o.task || '', since: +o.since || now }; } catch { return { act: raw, name: '', task: '', since: now }; } };
  if (ids?.length) [acts] = await redis([['HMGET', 'room:acts', ...ids]]);
  else await redis([['DEL', 'room:acts']]);
  const week: Record<string, number> = {};
  for (let i = 0; i < (days || []).length; i += 2) week[days[i]] = Math.round(+days[i + 1]);
  const gs = await groups(now, (ids || []).length + (host ? 1 : 0), !!host);
  if (!live) gs.groups = gs.groups.map((g: any) => ({ ...g, host: false }));
  return {
    enabled: true, now, seesLive: live, ...gs,
    host: host ? (() => { const h = JSON.parse(host); return live ? h : { ...h, task: '' }; })() : null,
    people: (ids || []).map((id: string, i: number) => ({ id, ...who(acts?.[i]) })),
    ...(mine ? { week } : {}),
  };
}

export const GET: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ enabled: false });
  try { const me = await isAdmin(request); return json(await state(me, me || await canSeeLive(request))); } catch { return json({ enabled: false }, 503); }
};

export const POST: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ enabled: false }, 503);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  const action = String(b?.action || '');
  try {
    // ---- visitors ----
    if (action === 'seat' || action === 'leave') {
      const id = String(b?.id || '');
      if (!/^[a-z0-9]{8,16}$/.test(id)) return json({ error: 'Bad seat.' }, 400);
      if (action === 'leave') await redis([['ZREM', 'room:people', id], ['HDEL', 'room:acts', id]]);
      else {
        const act = ACTS.includes(b?.act) ? b.act : OLD[b?.act] || 'Revising';
        const name = visible(b?.name, 20), task = visible(b?.task, 50);
        const [count, mine, prev] = await redis([['ZCARD', 'room:people'], ['ZSCORE', 'room:people', id], ['HGET', 'room:acts', id]]);
        if (!mine && count >= 40) return json({ error: 'The room is full right now.' }, 429);
        let since = Date.now(); try { if (mine && prev) since = +JSON.parse(prev).since || since; } catch {}
        await redis([['ZADD', 'room:people', Date.now(), id], ['HSET', 'room:acts', id, JSON.stringify({ act, name, task, since })]]);
      }
      { const me = await isAdmin(request); return json(await state(me, me || await canSeeLive(request))); }
    }

    // ---- Hridal ----
    if (!(await isAdmin(request))) return json({ error: 'Wrong password.' }, 401);
    if (action === 'check') return json({ ok: true });
    if (action === 'live') {
      const host = {
        task: clean(b.task, 80), cat: clean(b.cat, 40), color: /^#[0-9a-f]{6}$/i.test(b.color) ? b.color : '#6c202d',
        elapsed: Math.max(0, Math.min(+b.elapsed || 0, 86_400_000)), paused: !!b.paused,
        target: Math.max(0, Math.min(+b.target || 0, 600)), at: Date.now(),
      };
      await redis([['SET', 'room:host', JSON.stringify(host), 'EX', HOST_TTL]]);
      return json(await state(true));
    }
    if (action === 'finish' || action === 'off') {
      const cmds: (string | number)[][] = [['DEL', 'room:host']];
      const minutes = Math.max(0, Math.min(+b.minutes || 0, 1440));
      const day = /^\d{4}-\d{2}-\d{2}$/.test(b.day) ? b.day : '';
      if (action === 'finish' && minutes >= 1 && day) {
        cmds.push(['HINCRBYFLOAT', 'room:days', day, minutes]);
        cmds.push(['SET', 'room:last', JSON.stringify({ task: clean(b.task, 80), cat: clean(b.cat, 40), minutes: Math.round(minutes), end: Date.now() })]);
      }
      await redis(cmds);
      return json(await state(true));
    }
    return json({ error: 'Unknown action.' }, 400);
  } catch { return json({ enabled: false }, 503); }
};
