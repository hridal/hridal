// Save wording Hridal edits on a page (signed in only). Edits are kept per page, and every save keeps
// the version before it (the last 25 per page) so any change can be undone from the History list.
import type { APIRoute } from 'astro';
import { redis, storeReady, json, isAdmin } from '../../lib/store';
import { pageKey, sanitize } from '../../lib/textedit';

export const prerender = false;
const KEEP = 25;
const histKey = (page: string) => 'site:texthist:' + page;
const short = (html: string) => { const t = html.replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim(); return t.length > 60 ? t.slice(0, 57).trimEnd() + '…' : t; };
const read = async (page: string): Promise<Record<string, string>> => { const [raw] = await redis([['HGET', 'site:text', page]]); try { return raw ? JSON.parse(raw) : {}; } catch { return {}; } };

// Store the new edits, keeping the old ones in history with a note about what changed.
async function write(page: string, before: Record<string, string>, after: Record<string, string>, note: string) {
  const text = JSON.stringify(after);
  if (text.length > 400_000) throw Object.assign(new Error('big'), { big: true });
  if (text === JSON.stringify(before)) return;
  await redis([
    ['LPUSH', histKey(page), JSON.stringify({ t: Date.now(), e: before, n: note })],
    ['LTRIM', histKey(page), 0, KEEP - 1],
    Object.keys(after).length ? ['HSET', 'site:text', page, text] : ['HDEL', 'site:text', page],
  ]);
}

export const GET: APIRoute = async ({ request, url }) => {
  if (!storeReady) return json({ versions: [] });
  if (!(await isAdmin(request))) return json({ error: 'Sign in first.' }, 401);
  const page = pageKey(url.searchParams.get('path') || '/');
  try {
    const [list] = await redis([['LRANGE', histKey(page), 0, KEEP - 1]]);
    return json({ versions: (list || []).map((s: string, i: number) => { try { const v = JSON.parse(s); return { i, t: v.t, n: v.n }; } catch { return null; } }).filter(Boolean) });
  } catch { return json({ error: 'Couldn’t load the history.' }, 503); }
};

export const POST: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ error: 'Saving isn’t set up.' }, 503);
  if (!(await isAdmin(request))) return json({ error: 'Sign in first.' }, 401);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  const page = pageKey(String(b?.path || '/'));
  try {
    const before = await read(page);
    if (b?.reset) { await write(page, before, {}, 'Put the whole page back to its original wording'); return json({ ok: true }); }
    if (b?.restore != null) {
      const [raw] = await redis([['LINDEX', histKey(page), Math.max(0, Math.min(KEEP - 1, +b.restore | 0))]]);
      if (!raw) return json({ error: 'That version isn’t there any more.' }, 404);
      const v = JSON.parse(raw);
      await write(page, before, v.e || {}, 'Restored the version from ' + new Date(v.t).toLocaleString('en-GB', { timeZone: 'Europe/London', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
      return json({ ok: true });
    }
    const after = { ...before }, changed: string[] = [];
    for (const e of (Array.isArray(b?.edits) ? b.edits : []).slice(0, 200)) {
      const key = String(e?.k || '').slice(0, 2000); if (!key) continue;
      if (e?.original) { if (key in after) { delete after[key]; changed.push(key.split('|').slice(1, -1).join('|')); } }
      else { const h = sanitize(String(e?.h ?? '')); if (after[key] !== h) { after[key] = h; changed.push(h); } }
    }
    const first = changed[0] ? `“${short(changed[0])}”` : 'the wording';
    await write(page, before, after, `Edited ${first}${changed.length > 1 ? ` and ${changed.length - 1} more` : ''}`);
    return json({ ok: true, count: Object.keys(after).length });
  } catch (e: any) { return json({ error: e?.big ? 'That’s too much to save on one page.' : 'Couldn’t save just now.' }, e?.big ? 413 : 503); }
};
