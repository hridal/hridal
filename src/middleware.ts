// Puts Hridal's edited wording into each page before it's sent.
import { defineMiddleware } from 'astro:middleware';
import { editsFor, applyEdits } from './lib/textedit';
import { isAdmin } from './lib/store';

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const type = res.headers.get('content-type') || '';
  if (res.status !== 200 || !type.includes('text/html') || ctx.url.pathname.startsWith('/api/')) return res;
  const [edits, admin] = await Promise.all([editsFor(ctx.url.pathname), /(^|;\s*)hs=/.test(ctx.request.headers.get('cookie') || '') ? isAdmin(ctx.request) : false]);
  if (!admin && !Object.keys(edits).length) return res;
  const html = applyEdits(await res.text(), edits, admin);
  const headers = new Headers(res.headers); headers.delete('content-length');
  return new Response(html, { status: res.status, headers });
});
