// Puts Hridal's edited wording into each page before it's sent.
import { defineMiddleware } from 'astro:middleware';
import { editsFor, applyEdits } from './lib/textedit';
import { isAdmin, redis, storeReady, FRIEND_COOKIE } from './lib/store';

export const onRequest = defineMiddleware(async (ctx, next) => {
  // A friend's link: remember them on this browser, then tidy the address
  const f = ctx.url.searchParams.get('friend');
  if (f && storeReady && /^[a-f0-9]{32}$/.test(f)) {
    const [raw] = await redis([['HGET', 'friends', f]]);
    const clean = new URL(ctx.url); clean.searchParams.delete('friend');
    const res = new Response(null, { status: 302, headers: { location: clean.pathname + clean.search + clean.hash } });
    if (raw) {
      res.headers.append('set-cookie', `${FRIEND_COOKIE}=${f}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${400 * 86400}`);
      try { const o = JSON.parse(raw); await redis([['HSET', 'friends', f, JSON.stringify({ ...o, seen: Date.now() })]]); } catch {}
    }
    return res;
  }
  const res = await next();
  const type = res.headers.get('content-type') || '';
  if (res.status !== 200 || !type.includes('text/html') || ctx.url.pathname.startsWith('/api/')) return res;
  const [edits, admin] = await Promise.all([editsFor(ctx.url.pathname), /(^|;\s*)hs=/.test(ctx.request.headers.get('cookie') || '') ? isAdmin(ctx.request) : false]);
  if (!admin && !Object.keys(edits).length) return res;
  const html = applyEdits(await res.text(), edits, admin);
  const headers = new Headers(res.headers); headers.delete('content-length');
  return new Response(html, { status: res.status, headers });
});
