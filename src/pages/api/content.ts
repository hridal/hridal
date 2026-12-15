// Read or (once Hridal is signed in) change the homepage "Currently" cards and the Shelf.
import type { APIRoute } from 'astro';
import { redis, storeReady, json, isAdmin } from '../../lib/store';
import { getCurrently, getShelf, tidyCurrently, tidyShelf } from '../../lib/content';

export const prerender = false;
const KEYS: Record<string, string> = { currently: 'site:currently', shelf: 'site:shelf' };

export const GET: APIRoute = async ({ url, request }) => {
  const k = url.searchParams.get('k') || '';
  if (!KEYS[k]) return json({ error: 'Unknown section.' }, 400);
  const data = k === 'currently' ? await getCurrently() : await getShelf();
  return json({ ...data, mine: storeReady ? await isAdmin(request) : false });
};

export const POST: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ error: 'Saving isn’t set up.' }, 503);
  if (!(await isAdmin(request))) return json({ error: 'Sign in first.' }, 401);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  const k = String(b?.k || '');
  if (!KEYS[k]) return json({ error: 'Unknown section.' }, 400);
  try {
    const data = k === 'currently' ? tidyCurrently(b.data) : tidyShelf(b.data);
    const text = JSON.stringify(data);
    if (text.length > 300_000) return json({ error: 'That’s too much to save.' }, 413);
    await redis([['SET', KEYS[k], text]]);
    return json({ ok: true, ...data });
  } catch { return json({ error: 'Couldn’t save just now.' }, 503); }
};
