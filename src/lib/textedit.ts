// Wording Hridal edits on the site. Each editable piece of text (a heading, paragraph, list item…) is
// identified by its tag, its original words and which occurrence it is, so edits keep applying even if
// the layout around them changes. The browser (edit mode) and the server (applying edits) use the same rules.
import { parse, HTMLElement } from 'node-html-parser';
import { redis, storeReady } from './store';

export const EDIT_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'p', 'li', 'dt', 'dd', 'blockquote', 'figcaption'];
// never editable: controls, interactive apps, and sections that have their own editors
export const SKIP_TAGS = ['form', 'button', 'nav', 'dialog', 'script', 'style', 'svg', 'select', 'label', 'textarea', 'template'];
export const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

function skipped(el: HTMLElement) {
  for (let n: any = el; n && n.tagName; n = n.parentNode) {
    const t = n.tagName.toLowerCase();
    if (SKIP_TAGS.includes(t) || n.getAttribute?.('data-noedit') !== undefined && n.getAttribute?.('data-noedit') !== null) return true;
  }
  return false;
}
// editable pieces inside <main>, in document order, with their keys
export function candidates(root: HTMLElement) {
  const main = root.querySelector('main'); if (!main) return [];
  const els = main.querySelectorAll(EDIT_TAGS.join(',')).filter(el => !skipped(el) && norm(el.text) && !el.querySelector(EDIT_TAGS.join(',')));
  const seen: Record<string, number> = {};
  return els.map(el => { const base = el.tagName.toLowerCase() + '|' + norm(el.text); const n = (seen[base] = (seen[base] || 0) + 1); return { el, key: base + '|' + n }; });
}

// Only simple formatting survives: links, bold, italics, line breaks and styled spans.
const OK_TAGS = ['a', 'b', 'strong', 'em', 'i', 'u', 'br', 'span', 'mark'];
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function sanitize(html: string): string {
  const root = parse(`<div>${String(html).slice(0, 4000)}</div>`);
  const walk = (n: any): string => n.childNodes.map((c: any) => {
    if (c.nodeType === 3) return esc(c.text);
    if (c.nodeType !== 1) return '';
    const t = c.tagName.toLowerCase(), inner = walk(c);
    if (!OK_TAGS.includes(t)) return inner;
    if (t === 'br') return '<br>';
    if (t === 'a') { const h = String(c.getAttribute('href') || ''); return /^(https?:|mailto:|tel:|\/|#)/i.test(h) ? `<a href="${h.replace(/"/g, '&quot;')}">${inner}</a>` : inner; }
    if (t === 'span' || t === 'mark') { const cl = String(c.getAttribute('class') || '').replace(/[^a-z0-9 _-]/gi, '').slice(0, 60); const st = String(c.getAttribute('style') || '').match(/--i:\s*\d+/); return `<${t}${cl ? ` class="${cl}"` : ''}${st ? ` style="${st[0]}"` : ''}>${inner}</${t}>`; }
    return `<${t}>${inner}</${t}>`;
  }).join('');
  return walk(root.firstChild);
}

export const pageKey = (path: string) => (path.replace(/\/+$/, '') || '/').toLowerCase().slice(0, 120);
export async function editsFor(path: string): Promise<Record<string, string>> {
  if (!storeReady) return {};
  try { const [raw] = await redis([['HGET', 'site:text', pageKey(path)]]); return raw ? JSON.parse(raw) : {}; } catch { return {}; }
}
// mark = true (Hridal signed in): tag every editable piece with its key so edit mode can find it.
export function applyEdits(html: string, edits: Record<string, string>, mark = false) {
  if (!mark && !Object.keys(edits).length) return html;
  const root = parse(html, { comment: true, blockTextElements: { script: true, style: true, noscript: true, pre: true } });
  let hit = 0;
  for (const { el, key } of candidates(root)) {
    if (edits[key] != null) { el.set_content(edits[key]); hit++; }
    if (mark) { el.setAttribute('data-ek', key); hit++; }
  }
  return hit ? root.toString() : html;
}
