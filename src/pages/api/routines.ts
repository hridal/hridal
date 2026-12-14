// Hridal's workout routines. Everyone can read them (and start or copy one on the Exercise page);
// only Hridal, once signed in, can change them. Until she first saves, the routines come from
// src/data/gym-plan.ts.
import type { APIRoute } from 'astro';
import { redis, storeReady, json, isAdmin, clean } from '../../lib/store';
import { planRoutines } from '../../data/gym-plan';

export const prerender = false;
const KEY = 'ex:routines';

export const defaults = planRoutines;

const num = (n: unknown, lo: number, hi: number, d: number) => { const v = Math.round(+(n as number)); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
const days = (d: unknown) => [...new Set((Array.isArray(d) ? d : []).map(x => +x).filter(x => Number.isInteger(x) && x >= 0 && x <= 6))].sort();

// Keep only the fields the page uses, with sensible limits.
export function tidyRoutine(r: any) {
  return {
    id: clean(r?.id, 24).replace(/[^a-z0-9-]/gi, '') || 'r' + Date.now().toString(36),
    name: clean(r?.name, 40) || 'Routine', focus: clean(r?.focus, 80), bodyweight: !!r?.bodyweight, group: clean(r?.group, 20),
    perWeek: num(r?.perWeek ?? (Array.isArray(r?.days) ? r.days.length : 0), 0, 7, 0),
    warmup: (Array.isArray(r?.warmup) ? r.warmup : []).map((w: unknown) => clean(w, 200)).filter(Boolean).slice(0, 6),
    blocks: (Array.isArray(r?.blocks) ? r.blocks : []).slice(0, 15).map((b: any) => ({
      tag: clean(b?.tag, 3) || '•', title: clean(b?.title, 40), rest: num(b?.rest, 0, 600, 90), restText: clean(b?.restText, 140),
      exercises: (Array.isArray(b?.exercises) ? b.exercises : []).slice(0, 4).map((x: any) => ({
        name: clean(x?.name, 50), sets: num(x?.sets, 1, 10, 3), reps: clean(x?.reps, 20) || '10', cue: clean(x?.cue, 200), swap: clean(x?.swap, 80),
      })).filter((x: any) => x.name),
    })).filter((b: any) => b.exercises.length),
  };
}

async function load() {
  const [raw] = await redis([['GET', KEY]]);
  if (!raw) return { ...defaults(), saved: false };
  try { return { ...JSON.parse(raw), saved: true }; } catch { return { ...defaults(), saved: false }; }
}

export const GET: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ enabled: false, ...defaults() });
  try { return json({ enabled: true, ...(await load()), mine: await isAdmin(request) }); } catch { return json({ enabled: false, ...defaults() }); }
};

export const POST: APIRoute = async ({ request }) => {
  if (!storeReady) return json({ enabled: false }, 503);
  if (!(await isAdmin(request))) return json({ error: 'Sign in first.' }, 401);
  let b: any; try { b = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  try {
    if (b?.action === 'reset') { await redis([['DEL', KEY]]); return json({ enabled: true, ...defaults(), saved: false, mine: true }); }
    const routines = (Array.isArray(b?.routines) ? b.routines : []).slice(0, 20).map(tidyRoutine).filter((r: any) => r.blocks.length);
    const ids = new Set<string>(); routines.forEach((r: any) => { while (ids.has(r.id)) r.id += 'x'; ids.add(r.id); });
    const doc = { routines, climbsPerWeek: num(b?.climbsPerWeek ?? defaults().climbsPerWeek, 0, 7, 1), updatedAt: Date.now() };
    const text = JSON.stringify(doc);
    if (text.length > 200_000) return json({ error: 'That’s too much to save.' }, 413);
    await redis([['SET', KEY, text]]);
    return json({ enabled: true, ...doc, saved: true, mine: true });
  } catch { return json({ error: 'Couldn’t save just now.' }, 503); }
};
