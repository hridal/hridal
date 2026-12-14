// My gym session: the same full-body session every gym day, three times a week, with a climb at the weekend.
// The Exercise page turns this into a one-tap routine. Exercise names match the tracker's library so
// "last time" and personal bests carry over.

export type PlanExercise = { name: string; sets: number; reps: string; cue: string; swap: string };
export type PlanBlock = { tag: string; title: string; rest: number; restText: string; exercises: PlanExercise[] };

export const plan = {
  id: 'plan',
  name: 'Full-body session',
  blurb: 'The same session every gym day, three times a week. About 55 minutes.',
  // 0 = Monday. Gym Mon, Wed, Fri; climb at the weekend.
  gymDays: [0, 2, 4],
  week: [
    { day: 'Mon', what: 'Gym' }, { day: 'Tue', what: 'Rest' }, { day: 'Wed', what: 'Gym' }, { day: 'Thu', what: 'Rest' },
    { day: 'Fri', what: 'Gym' }, { day: 'Sat', what: 'Climb' }, { day: 'Sun', what: 'Rest' },
  ],
  warmup: [
    '3 minutes on the bike, rower or an incline walk, until you’re slightly warm.',
    'One round of 10 bodyweight squats, 10 glute bridges, 10 band pull-aparts or arm circles, and 5 slow hip hinges.',
    'Before squats, 2 light sets: about half your working weight for 8, then about three quarters for 4.',
  ],
  blocks: [
    { tag: '1', title: 'Squat', rest: 120, restText: 'Rest 2 minutes between sets.', exercises: [
      { name: 'Back squat', sets: 3, reps: '6–10', cue: 'Back squat or goblet squat. Heels on small plates if it helps you sit deeper. Go as deep as you can with a flat back.', swap: 'Hack squat or leg press' },
    ] },
    { tag: 'A', title: 'Superset A', rest: 75, restText: 'One set of A1, rest, one set of A2, rest. Rest about 75 seconds each time.', exercises: [
      { name: 'Romanian deadlift', sets: 3, reps: '8–10', cue: 'Push your hips back until you feel a full stretch in your hamstrings. Keep your back flat.', swap: '45° back extension' },
      { name: 'Incline dumbbell press', sets: 3, reps: '8–12', cue: 'Bench at about 30°. Lower slowly until you feel a stretch across your chest.', swap: 'Flat dumbbell press or chest press machine' },
    ] },
    { tag: 'B', title: 'Superset B', rest: 75, restText: 'One set of B1, rest, one set of B2, rest. Rest about 75 seconds each time.', exercises: [
      { name: 'Hip thrust', sets: 3, reps: '8–12', cue: 'Barbell, Smith machine or hip thrust machine. Pause for a second at the top with your chin tucked.', swap: 'Glute bridge machine' },
      { name: 'Chest-supported row', sets: 3, reps: '8–12', cue: 'Pull your elbows towards your hips. Use straps if your grip gives out first.', swap: 'Seated cable row or one-arm dumbbell row' },
    ] },
    { tag: 'C', title: 'Superset C', rest: 50, restText: 'Rest 45 to 60 seconds after each set.', exercises: [
      { name: 'Seated leg curl', sets: 3, reps: '10–12', cue: 'Lean forward a little for a bigger hamstring stretch.', swap: 'Lying leg curl' },
      { name: 'Lateral raise', sets: 3, reps: '12–15', cue: 'Cable or dumbbells. Lead with your elbows and stop at shoulder height.', swap: 'Machine lateral raise' },
    ] },
    { tag: 'D', title: 'Finisher', rest: 40, restText: 'Rest 30 to 45 seconds. Skip it if you’re short on time.', exercises: [
      { name: 'Hip abduction machine', sets: 2, reps: '15–20', cue: 'Lean your body forward to work the upper glutes.', swap: 'Banded side-lying leg raises' },
      { name: 'Face pull', sets: 2, reps: '15', cue: 'Rope at forehead height. Pull towards your eyes and spread the rope apart.', swap: 'Band pull-aparts' },
    ] },
  ] as PlanBlock[],
  // Short notes shown under "How it works".
  notes: [
    { t: 'Supersets', d: 'Do one set of the first exercise, rest, then one set of the second, rest, and repeat. You rest one muscle while you work the other, so it takes less time.' },
    { t: 'How hard', d: 'Finish each set with 1 or 2 reps still in you. On the last set of lateral raises and the finisher you can go all the way.' },
    { t: 'When to add weight', d: 'Each exercise has a rep range, like 8–12. Stay at a weight until every set reaches the top of the range. Next time, add the smallest jump: 1–2.5 kg on dumbbells, 2.5–5 kg on a barbell or machine. The tracker tells you when.' },
    { t: 'First two weeks', d: 'Do 2 sets of everything and stop about 3 reps before you’d fail while you learn the lifts.' },
    { t: 'Every 8 to 10 weeks', d: 'Have one easy week with 2 sets per exercise at the same weights, then carry on.' },
    { t: 'Stuck for 3 sessions?', d: 'Check your sleep and food first. Then drop the weight by about 10% and build back up, or use the swap for that exercise.' },
    { t: 'Short on time', d: 'Skip the finisher and do 2 sets of superset C. Only two gym days this week? Do the same session twice.' },
    { t: 'Around climbing', d: 'Avoid the gym the day before you climb, so your fingers and forearms are fresh.' },
  ],
};

// The top of a rep range: '8–12' → 12, '15' → 15.
export const topOf = (reps: string) => +(String(reps).split(/[–-]/).pop() || 0);
export const bottomOf = (reps: string) => +(String(reps).split(/[–-]/)[0] || 0);
