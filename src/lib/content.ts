// Content Hridal can change on the site once signed in: the homepage "Currently" cards and the Shelf.
// Until she first saves, these come from src/data/me.ts and src/data/shelf.ts.
import { redis, storeReady, clean } from './store';
import { me } from '../data/me';
import { books as baseBooks, films as baseFilms, type Book, type Film } from '../data/shelf';

export type NowCard = { label: string; icon: string; title: string; note: string };
export const NOW_ICONS = ['book', 'pen', 'music', 'film', 'spark', 'ball', 'dumbbell', 'plane', 'code', 'heart'];

async function read<T>(key: string): Promise<T | null> {
  if (!storeReady) return null;
  try { const [raw] = await redis([['GET', key]]); return raw ? JSON.parse(raw) as T : null; } catch { return null; }
}

export async function getCurrently(): Promise<{ updated: string; cards: NowCard[] }> {
  const saved = await read<{ updated: string; cards: NowCard[] }>('site:currently');
  return saved && Array.isArray(saved.cards) ? saved : { updated: me.currentlyUpdated, cards: me.currently };
}
export async function getShelf(): Promise<{ books: Book[]; films: Film[] }> {
  const saved = await read<{ books: Book[]; films: Film[] }>('site:shelf');
  return saved && Array.isArray(saved.books) && Array.isArray(saved.films) ? saved : { books: baseBooks, films: baseFilms };
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'item';
const rating = (r: unknown) => { const v = Math.round(+(r as number) * 2) / 2; return v >= 0.5 && v <= 5 ? v : undefined; };
const colour = (c: unknown) => /^#[0-9a-f]{6}$/i.test(String(c)) ? String(c) : undefined;

export function tidyCurrently(d: any) {
  const cards = (Array.isArray(d?.cards) ? d.cards : []).slice(0, 9).map((c: any) => ({
    label: clean(c?.label, 24), icon: NOW_ICONS.includes(c?.icon) ? c.icon : 'spark', title: clean(c?.title, 60), note: clean(c?.note, 90),
  })).filter((c: NowCard) => c.label && c.title);
  return { updated: clean(d?.updated, 30) || new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }), cards };
}
export function tidyShelf(d: any) {
  const ids = new Set<string>(); const uid = (base: string) => { let id = slug(base), n = 2; while (ids.has(id)) id = slug(base) + '-' + n++; ids.add(id); return id; };
  const books: Book[] = (Array.isArray(d?.books) ? d.books : []).slice(0, 200).map((b: any) => ({
    id: uid(clean(b?.id, 50) || clean(b?.title, 50)), title: clean(b?.title, 90), author: clean(b?.author, 60),
    status: b?.status === 'reading' ? 'reading' : 'read', rating: rating(b?.rating), review: clean(b?.review, 600) || undefined, cover: colour(b?.cover),
  })).filter((b: Book) => b.title);
  const films: Film[] = (Array.isArray(d?.films) ? d.films : []).slice(0, 200).map((f: any) => ({
    id: uid(clean(f?.id, 50) || clean(f?.title, 50)), title: clean(f?.title, 90), year: clean(f?.year, 9) || undefined, where: clean(f?.where, 40) || undefined,
    kind: f?.kind === 'series' ? 'series' : 'film', status: f?.status === 'watching' ? 'watching' : 'watched', rating: rating(f?.rating), review: clean(f?.review, 600) || undefined,
  })).filter((f: Film) => f.title);
  // keep JSON small: drop empty optional fields
  return JSON.parse(JSON.stringify({ books, films }));
}
