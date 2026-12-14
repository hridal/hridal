// My training week. The Exercise page turns each session into a one-tap routine.
// Main plan: the full-body session three times a week, a short core and Pilates session on two
// in-between days, and a climb at the weekend. The Upper and Lower days are there for when I'd
// rather do one of those instead (or switch to them later on).
// Exercise names match the tracker's library so "last time" and personal bests carry over.

export type PlanExercise = { name: string; sets: number; reps: string; cue: string; swap?: string };
export type PlanBlock = { tag: string; title: string; rest: number; restText: string; exercises: PlanExercise[] };
export type Session = { id: string; name: string; short: string; minutes: number; focus: string; warmup: string[]; blocks: PlanBlock[]; extra?: boolean };

const fullBody: Session = {
  id: 'plan', name: 'Full-body session', short: 'Full body', minutes: 60, focus: 'Six exercises, straight sets, glutes first',
  warmup: [
    '3 minutes on the bike, rower or an incline walk, until you’re slightly warm.',
    'One round of 10 bodyweight squats, 10 glute bridges, 10 band pull-aparts and 5 slow hip hinges.',
    'Before squats, 2 light sets: about half your working weight for 8, then about three quarters for 4.',
  ],
  // Straight sets: finish every set of one exercise before the next. Big lifts first while you're fresh.
  blocks: [
    { tag: '1', title: 'Squat', rest: 150, restText: 'Rest 2 to 3 minutes between sets.', exercises: [
      { name: 'Back squat', sets: 3, reps: '6–10', cue: 'Back squat, or goblet squat while you learn it. Heels on small plates if it helps you sit deeper. As deep as you can with a flat back.', swap: 'Hack squat or leg press' },
    ] },
    { tag: '2', title: 'Romanian deadlift', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Romanian deadlift', sets: 3, reps: '8–10', cue: 'Push your hips back until you feel a full stretch in your hamstrings, back flat. Straps are fine.', swap: '45° back extension' },
    ] },
    { tag: '3', title: 'Hip thrust', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Hip thrust', sets: 3, reps: '8–12', cue: 'Barbell, Smith machine or hip thrust machine. Pause for a second at the top with your chin tucked.', swap: 'Glute bridge machine' },
    ] },
    { tag: '4', title: 'Incline dumbbell press', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Incline dumbbell press', sets: 3, reps: '8–12', cue: 'Bench at about 30°. Lower slowly until you feel a stretch across your chest.', swap: 'Chest press machine' },
    ] },
    { tag: '5', title: 'Chest-supported row', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Chest-supported row', sets: 3, reps: '8–12', cue: 'Pull your elbows towards your hips and squeeze your shoulder blades. Use straps if your grip gives out first.', swap: 'Seated cable row or lat pulldown' },
    ] },
    { tag: '6', title: 'Lateral raise', rest: 75, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Lateral raise', sets: 3, reps: '12–15', cue: 'Cable or dumbbells. Lead with your elbows and stop at shoulder height. The last set can go to failure.', swap: 'Machine lateral raise' },
    ] },
  ],
};

const core: Session = {
  id: 'plan-core', name: 'Core and Pilates', short: 'Core', minutes: 15, focus: 'Deep core, posture and hips. Just a mat.',
  warmup: [
    '1 minute of cat-cow on all fours, moving slowly with your breath.',
    '10 pelvic tilts lying on your back, then 5 slow roll-downs from standing.',
  ],
  blocks: [
    { tag: 'A', title: 'Round A', rest: 30, restText: 'Go from one to the next, then rest about 30 seconds. Two rounds.', exercises: [
      { name: 'Dead bug', sets: 2, reps: '8 each side', cue: 'Lower back pressed into the mat the whole time. Breathe out as you reach your opposite arm and leg away.' },
      { name: 'Side plank (seconds)', sets: 2, reps: '20–40', cue: 'Each side. Hips high and stacked, in a straight line from head to feet. Drop to your knees if you need to.' },
    ] },
    { tag: 'B', title: 'Round B', rest: 30, restText: 'Go from one to the next, then rest about 30 seconds. Two rounds.', exercises: [
      { name: 'Pilates hundred', sets: 2, reps: '50–100', cue: 'Count arm pumps. Head and shoulders lifted, legs bent at tabletop or straight if it’s easy. Breathe in for 5 pumps, out for 5.' },
      { name: 'Glute bridge march', sets: 2, reps: '10 each side', cue: 'Hold the bridge with your hips level and lift one foot at a time, slowly.' },
    ] },
    { tag: 'C', title: 'Round C', rest: 30, restText: 'Go from one to the next, then rest about 30 seconds. Two rounds.', exercises: [
      { name: 'Pilates single-leg stretch', sets: 2, reps: '10 each side', cue: 'Head and shoulders lifted. Hug one knee in while the other leg reaches long, then switch.' },
      { name: 'Bird dog', sets: 2, reps: '8 each side', cue: 'Reach your opposite arm and leg long and pause for 2 seconds without your hips tipping.' },
    ] },
    { tag: 'D', title: 'To finish', rest: 30, restText: 'One or two rounds.', exercises: [
      { name: 'Pilates roll-up', sets: 2, reps: '5–8', cue: 'Roll up one bone at a time, then roll back down slowly. Bend your knees or hold your thighs if it’s hard.' },
      { name: 'Plank (seconds)', sets: 2, reps: '30–45', cue: 'Squeeze your glutes and pull your belly button in. Stop when your hips start to sag.' },
    ] },
  ],
};

const lower: Session = {
  id: 'plan-lower', name: 'Lower day', short: 'Lower', minutes: 60, focus: 'Glutes and legs, straight sets', extra: true,
  warmup: [
    '3 minutes on the bike or an incline walk.',
    'Then 10 bodyweight squats, 10 glute bridges and 5 slow hip hinges.',
    'Two light ramp-up sets before squats.',
  ],
  blocks: [
    { tag: '1', title: 'Squat', rest: 150, restText: 'Rest 2 to 3 minutes between sets.', exercises: [
      { name: 'Back squat', sets: 3, reps: '6–10', cue: 'Back, hack or goblet squat, heels raised if it helps. As deep as you can with a flat back.', swap: 'Leg press or hack squat' },
    ] },
    { tag: '2', title: 'Romanian deadlift', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Romanian deadlift', sets: 3, reps: '8–10', cue: 'Hips back until your hamstrings are fully stretched. Straps are fine.', swap: '45° back extension' },
    ] },
    { tag: '3', title: 'Hip thrust', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Hip thrust', sets: 3, reps: '8–12', cue: 'Pause for a second at the top with your chin tucked.', swap: 'Glute bridge machine' },
    ] },
    { tag: '4', title: 'Bulgarian split squat', rest: 90, restText: 'Do both legs, then rest about 90 seconds.', exercises: [
      { name: 'Bulgarian split squat', sets: 3, reps: '8–10 each leg', cue: 'Lean your body forward slightly to work the glutes more.', swap: 'Walking lunge' },
    ] },
    { tag: '5', title: 'Seated leg curl', rest: 75, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Seated leg curl', sets: 3, reps: '10–12', cue: 'Lean forward for a bigger hamstring stretch.', swap: 'Lying leg curl' },
    ] },
    { tag: '6', title: 'Hip abduction', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Hip abduction machine', sets: 2, reps: '15–20', cue: 'Lean forward to work the upper glutes. Last set to failure.', swap: 'Banded side-lying leg raises' },
    ] },
  ],
};

const upper: Session = {
  id: 'plan-upper', name: 'Upper day', short: 'Upper', minutes: 55, focus: 'Back, shoulders, chest and arms, straight sets', extra: true,
  warmup: [
    '3 minutes on the rower or arm bike.',
    'Then 15 band pull-aparts, 10 arm circles each way, and one light set of the first exercise.',
  ],
  blocks: [
    { tag: '1', title: 'Incline dumbbell press', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Incline dumbbell press', sets: 3, reps: '8–12', cue: 'Bench at about 30°. Lower slowly into a deep chest stretch.', swap: 'Chest press machine' },
    ] },
    { tag: '2', title: 'Lat pulldown', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Lat pulldown', sets: 3, reps: '8–12', cue: 'Let your arms stretch fully at the top. Assisted pull-ups work too.', swap: 'Assisted pull-up' },
    ] },
    { tag: '3', title: 'Chest-supported row', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Chest-supported row', sets: 3, reps: '8–12', cue: 'Elbows towards your hips. Straps if your grip tires first.', swap: 'Seated cable row' },
    ] },
    { tag: '4', title: 'Lateral raise', rest: 75, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Lateral raise', sets: 3, reps: '12–15', cue: 'Cable or dumbbells, both work equally well. Last set to failure.', swap: 'Machine lateral raise' },
    ] },
    { tag: '5', title: 'Overhead triceps extension', rest: 75, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Overhead cable triceps extension', sets: 2, reps: '10–15', cue: 'Arms overhead stretch the long head of the triceps, which grows more.', swap: 'Dumbbell overhead extension' },
    ] },
    { tag: '6', title: 'Incline dumbbell curl', rest: 75, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Incline dumbbell curl', sets: 2, reps: '10–15', cue: 'Arms hang behind you for a long biceps stretch.', swap: 'Cable curl' },
    ] },
  ],
};

export const plan = {
  // 0 = Monday. What each day is for.
  week: [
    { day: 'Mon', session: 'plan' }, { day: 'Tue', session: 'plan-core' }, { day: 'Wed', session: 'plan' }, { day: 'Thu', session: 'plan-core' },
    { day: 'Fri', session: 'plan' }, { day: 'Sat', session: 'climb' }, { day: 'Sun', session: 'rest' },
  ],
  sessions: [fullBody, core, lower, upper],
  // Short notes shown under "How it works".
  notes: [
    { t: 'Your week', d: 'Aim for full body 3 times, core and Pilates twice and one climb, on whichever days suit you. Up next suggests what to do, and tries to leave a day between heavy sessions.' },
    { t: 'Straight sets', d: 'Do every set of one exercise before moving to the next, resting between sets. Big lifts come first, while you’re fresh. Rest 2 to 3 minutes on the big lifts and about a minute on lateral raises.' },
    { t: 'How hard', d: 'Finish each set with 1 or 2 reps still in you. On the last set of lateral raises you can go all the way.' },
    { t: 'When to add weight', d: 'Each exercise has a rep range, like 8–12. Stay at a weight until every set reaches the top of the range, then add the smallest jump next time: 1–2.5 kg on dumbbells, 2.5–5 kg on a barbell or machine. The tracker tells you when.' },
    { t: 'First two weeks', d: 'Do 2 sets of everything and stop about 3 reps before you’d fail while you learn the lifts.' },
    { t: 'Toned, not bulky', d: 'Looking bulky takes years of eating far more than you need on purpose. Lifting like this with enough protein makes you stronger and firmer, and you look leaner as you build muscle.' },
    { t: 'Every 8 to 10 weeks', d: 'Have one easy week with 2 sets per exercise at the same weights, then carry on.' },
    { t: 'Stuck for 3 sessions?', d: 'Check your sleep and food first. Then drop the weight by about 10% and build back up, or use the swap for that exercise.' },
    { t: 'Short on time', d: 'Do 2 sets of everything instead of 3. That still keeps most of the benefit. Only two gym days this week? Do the full-body session twice.' },
    { t: 'More time?', d: 'Add 2 sets of seated leg curl at the end for extra hamstring work.' },
    { t: 'Around climbing', d: 'On the day before you climb, use straps on rows so your grip is fresh. 7,000 to 10,000 steps a day and climbing are all the cardio you need.' },
    { t: 'Upper and Lower days', d: 'Use one instead of full body whenever you want a change or your session runs past an hour. Later on, you could switch to Lower, Upper and Full body once each a week, or with a fourth day, Upper and Lower twice each.' },
  ],
};

// Hridal's starting routines, built from the plan: each session on the days the plan gives it.
// Once she edits them on the Exercise page, the saved ones on the site are used instead.
export function planRoutines() {
  return {
    routines: plan.sessions.map(s => ({
      id: s.id, name: s.name, focus: s.focus, bodyweight: s.id === 'plan-core',
      perWeek: plan.week.filter(d => d.session === s.id).length,
      warmup: s.warmup, blocks: s.blocks,
    })),
    climbsPerWeek: plan.week.filter(d => d.session === 'climb').length,
  };
}
