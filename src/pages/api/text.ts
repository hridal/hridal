// Save wording Hridal edits on a page (signed in only). Edits are kept per page.
import type { APIRoute } from 'astro';
import { redis, storeReady, json, isAdmin } from '../../lib/store';
import { pageKey, sanitize } from '../../lib/textedit';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ error: 'Saving isn’t set up.' }, 503);
  if (!(await isAdmin(request))) return json({ error: 'Sign in first.' }, 401);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  const page = pageKey(String(b?.path || '/'));
  try {
    const [raw] = await redis([['HGET', 'site:text', page]]);
    const edits: Record<string, string> = raw ? JSON.parse(raw) : {};
    if (b?.reset) { await redis([['HDEL', 'site:text', page]]); return json({ ok: true, count: 0 }); }
    for (const e of (Array.isArray(b?.edits) ? b.edits : []).slice(0, 200)) {
      const key = String(e?.k || '').slice(0, 2000); if (!key) continue;
      if (e?.original) delete edits[key];          // back to the wording in the code
      else edits[key] = sanitize(String(e?.h ?? ''));
    }
    const text = JSON.stringify(edits);
    if (text.length > 400_000) return json({ error: 'That’s too much to save on one page.' }, 413);
    await redis(Object.keys(edits).length ? [['HSET', 'site:text', page, text]] : [['HDEL', 'site:text', page]]);
    return json({ ok: true, count: Object.keys(edits).length });
  } catch { return json({ error: 'Couldn’t save just now.' }, 503); }
};
