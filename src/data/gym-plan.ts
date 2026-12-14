// My training week. The Exercise page turns each session into a one-tap routine.
// Main plan: the full-body session three times a week, a short core and Pilates session on two
// in-between days, and a climb at the weekend. The Upper and Lower days are there for when I'd
// rather do one of those instead (or switch to them later on).
// Exercise names match the tracker's library so "last time" and personal bests carry over.

export type PlanExercise = { name: string; sets: number; reps: string; cue: string; swap?: string };
export type PlanBlock = { tag: string; title: string; rest: number; restText: string; exercises: PlanExercise[] };
export type Session = { id: string; name: string; short: string; minutes: number; focus: string; warmup: string[]; blocks: PlanBlock[]; extra?: boolean; group?: string };

const fullA: Session = {
  id: 'plan', name: 'Full body A', short: 'Full body', minutes: 60, focus: 'Squat day: legs, glutes, chest, back, triceps and abs', group: 'full',
  warmup: [
    '3 minutes on the bike, rower or an incline walk, until you’re slightly warm.',
    'One round of 10 bodyweight squats, 10 glute bridges, 10 band pull-aparts and 5 slow hip hinges.',
    'Before your first lift, 2 light sets: about half your working weight for 8, then about three quarters for 4.',
  ],
  blocks: [
    { tag: '1', title: 'Squat', rest: 150, restText: 'Rest 2 to 3 minutes between sets.', exercises: [
      { name: 'Back squat', sets: 3, reps: '6–10', cue: 'Back squat, or goblet squat while you learn it. Heels on small plates if it helps you sit deeper. As deep as you can with a flat back.', swap: 'Hack squat or leg press' },
    ] },
    { tag: '2', title: 'Romanian deadlift', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Romanian deadlift', sets: 3, reps: '8–10', cue: 'Push your hips back until you feel a full stretch in your hamstrings, back flat. Straps are fine.', swap: '45° back extension' },
    ] },
    { tag: '3', title: 'Incline dumbbell press', rest: 90, restText: 'Rest about 90 seconds between sets.', exercises: [
      { name: 'Incline dumbbell press', sets: 3, reps: '10–12', cue: 'Bench at about 30°. Lower slowly until you feel a stretch across your chest. Tones the chest and the backs of your arms.', swap: 'Push-ups' },
    ] },
    { tag: '4', title: 'Chest-supported row', rest: 90, restText: 'Rest about 90 seconds between sets.', exercises: [
      { name: 'Chest-supported row', sets: 3, reps: '10–12', cue: 'Pull your elbows back towards your hips and squeeze your shoulder blades together. Builds the tight upper back and posture, not width.', swap: 'Seated cable row' },
    ] },
    { tag: '5', title: 'Overhead triceps extension', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Overhead cable triceps extension', sets: 3, reps: '12–15', cue: 'Arms overhead, elbows pointing forward. Works the back of the arm, the part that makes arms look toned.', swap: 'Dumbbell overhead extension' },
    ] },
    { tag: '6', title: 'Cable crunch', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Cable crunch', sets: 3, reps: '10–15', cue: 'Kneel facing the cable and curl your ribs down towards your hips. Move from your abs, not your arms.', swap: 'Dead bug' },
    ] },
  ],
};

const fullB: Session = {
  id: 'plan-b', name: 'Full body B', short: 'Full body', minutes: 60, focus: 'Glute day: glutes, legs, back, biceps, posture and abs', group: 'full',
  warmup: [
    '3 minutes on the bike, rower or an incline walk, until you’re slightly warm.',
    'One round of 10 bodyweight squats, 10 glute bridges, 10 band pull-aparts and 5 slow hip hinges.',
    'Before your first lift, 2 light sets: about half your working weight for 8, then about three quarters for 4.',
  ],
  blocks: [
    { tag: '1', title: 'Hip thrust', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Hip thrust', sets: 3, reps: '8–12', cue: 'Barbell, Smith machine or hip thrust machine. Pause for a second at the top with your chin tucked.', swap: 'Glute bridge machine' },
    ] },
    { tag: '2', title: 'Bulgarian split squat', rest: 90, restText: 'Do both legs, then rest about 90 seconds.', exercises: [
      { name: 'Bulgarian split squat', sets: 3, reps: '8–10 each leg', cue: 'Back foot on a bench. Lean forward slightly to put the work into your glutes.', swap: 'Walking lunge' },
    ] },
    { tag: '3', title: 'Seated leg curl', rest: 75, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Seated leg curl', sets: 3, reps: '10–12', cue: 'Lean forward a little for a bigger hamstring stretch. Shapes the back of the legs.', swap: 'Lying leg curl' },
    ] },
    { tag: '4', title: 'One-arm dumbbell row', rest: 90, restText: 'Do both arms, then rest about 90 seconds.', exercises: [
      { name: 'Dumbbell row', sets: 3, reps: '10–12 each arm', cue: 'Hand and knee on a bench. Pull the dumbbell to your hip, not your chest.', swap: 'Seated cable row' },
    ] },
    { tag: '5', title: 'Incline dumbbell curl', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Incline dumbbell curl', sets: 3, reps: '12–15', cue: 'Arms hang behind you for a long stretch. Light weight, slow and controlled.', swap: 'Cable curl' },
    ] },
    { tag: '6', title: 'Face pull', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Face pull', sets: 2, reps: '15', cue: 'Rope at forehead height. Pull towards your eyes and spread the rope apart. Pulls your shoulders back for better posture.', swap: 'Band pull-aparts' },
    ] },
    { tag: '7', title: 'Pallof press', rest: 45, restText: 'Do both sides, then rest about 45 seconds.', exercises: [
      { name: 'Pallof press', sets: 2, reps: '10 each side', cue: 'Stand side-on to the cable with the handle at your chest. Press it straight out in front of you, hold a second, bring it back. Don’t let it twist you towards the machine. Then turn round so the machine is on your other side.', swap: 'Side plank' },
    ] },
  ],
};

const core: Session = {
  id: 'plan-core', name: 'Mat Pilates', short: 'Core', minutes: 35, focus: 'At home with a mat and light dumbbells. Deep core, posture, a tight waist and toned arms.',
  warmup: [
    '1 minute of cat-cow on all fours, moving slowly with your breath.',
    'Lying on your back, 5 slow breaths: breathe out fully and feel your lower belly draw in towards your spine. That’s your deep core, and every exercise starts with it.',
    '10 pelvic tilts, then 5 slow roll-downs from standing.',
  ],
  // Straight sets, in four parts: deep core, posture and spine, waist, then arms.
  blocks: [
    { tag: '1', title: 'Deep core: the hundred', rest: 30, restText: 'Rest about 30 seconds between sets.', exercises: [
      { name: 'Pilates hundred', sets: 2, reps: '100', cue: 'Count arm pumps. Head and shoulders lifted, lower back pressed into the mat, belly drawn in. Breathe in for 5 pumps, out for 5.' },
    ] },
    { tag: '2', title: 'Deep core: dead bug', rest: 30, restText: 'Rest about 30 seconds between sets.', exercises: [
      { name: 'Dead bug', sets: 3, reps: '8 each side', cue: 'Breathe out as you slowly reach your opposite arm and leg away, keeping your lower back glued to the mat. Trains the deep muscle that flattens your stomach from the inside.' },
    ] },
    { tag: '3', title: 'Deep core: bird dog', rest: 30, restText: 'Rest about 30 seconds between sets.', exercises: [
      { name: 'Bird dog', sets: 2, reps: '8 each side', cue: 'On all fours, reach your opposite arm and leg long and hold for 2 seconds without your hips tipping. Deep core and the muscles along your spine together.' },
    ] },
    { tag: '4', title: 'Posture: roll-up', rest: 30, restText: 'Rest about 30 seconds between sets.', exercises: [
      { name: 'Pilates roll-up', sets: 2, reps: '6–8', cue: 'Roll up one bone at a time, reach for your toes, then roll down slowly. Keeps your spine supple so you sit and stand tall. Bend your knees if it’s hard.' },
    ] },
    { tag: '5', title: 'Posture: swimming', rest: 30, restText: 'Rest about 30 seconds between sets.', exercises: [
      { name: 'Swimming', sets: 2, reps: '20 kicks', cue: 'Face down, arms long overhead. Lift your arms, chest and legs just off the mat and flutter opposite arm and leg, long and low. Strengthens the muscles that hold you upright.' },
    ] },
    { tag: '6', title: 'Posture: Y and T raise', rest: 45, restText: 'Rest about 45 seconds between sets.', exercises: [
      { name: 'Prone Y-T raise', sets: 2, reps: '8 of each', cue: 'Face down, forehead on a towel. With very light dumbbells or none, lift your arms into a Y, lower, then out to a T. Squeeze your shoulder blades back and down. Undoes the hunch from sitting at a desk.' },
    ] },
    { tag: '7', title: 'Posture: glute bridge march', rest: 30, restText: 'Rest about 30 seconds between sets.', exercises: [
      { name: 'Glute bridge march', sets: 2, reps: '10 each side', cue: 'Hold a bridge with your hips level and ribs down, then lift one foot at a time. Strong glutes keep your pelvis level, which flattens the lower belly and stops a swayed back.' },
    ] },
    { tag: '8', title: 'Waist: side plank', rest: 30, restText: 'Do both sides, then rest about 30 seconds.', exercises: [
      { name: 'Side plank (seconds)', sets: 2, reps: '20–40 each side', cue: 'Hips high and stacked, a straight line from head to feet. Tightens the sides of your waist. Drop to your knees if you need to.' },
    ] },
    { tag: '9', title: 'Arms: push-up', rest: 45, restText: 'Rest about 45 seconds between sets.', exercises: [
      { name: 'Push-up', sets: 2, reps: '8–12', cue: 'On your knees or toes. Elbows close to your body, ribs down, lower slowly. Tones chest, shoulders and the backs of your arms.' },
    ] },
    { tag: '10', title: 'Arms: dumbbell curl', rest: 45, restText: 'Rest about 45 seconds between sets.', exercises: [
      { name: 'Bicep curl', sets: 3, reps: '12–15', cue: 'Light dumbbells. Elbows pinned to your sides, curl up slowly and lower even slower. Stand tall with your shoulders back.' },
    ] },
    { tag: '11', title: 'Arms: lying triceps extension', rest: 45, restText: 'Rest about 45 seconds between sets.', exercises: [
      { name: 'Lying dumbbell triceps extension', sets: 3, reps: '12–15', cue: 'On your back, a dumbbell in each hand, arms straight up. Bend only at the elbows to lower them beside your head, then press back up.' },
    ] },
  ],
};

const lower: Session = {
  id: 'plan-lower', name: 'Lower day', short: 'Lower', minutes: 60, focus: 'Glutes and legs', extra: true,
  warmup: [
    '3 minutes on the bike, rower or an incline walk, until you’re slightly warm.',
    'One round of 10 bodyweight squats, 10 glute bridges, 10 band pull-aparts and 5 slow hip hinges.',
    'Before your first lift, 2 light sets: about half your working weight for 8, then about three quarters for 4.',
  ],
  blocks: [
    { tag: '1', title: 'Hip thrust', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Hip thrust', sets: 3, reps: '8–12', cue: 'Pause for a second at the top with your chin tucked.', swap: 'Glute bridge machine' },
    ] },
    { tag: '2', title: 'Squat', rest: 150, restText: 'Rest 2 to 3 minutes between sets.', exercises: [
      { name: 'Back squat', sets: 3, reps: '6–10', cue: 'Back, hack or goblet squat, heels raised if it helps. As deep as you can with a flat back.', swap: 'Leg press or hack squat' },
    ] },
    { tag: '3', title: 'Romanian deadlift', rest: 120, restText: 'Rest about 2 minutes between sets.', exercises: [
      { name: 'Romanian deadlift', sets: 3, reps: '8–10', cue: 'Hips back until your hamstrings are fully stretched. Straps are fine.', swap: '45° back extension' },
    ] },
    { tag: '4', title: 'Bulgarian split squat', rest: 90, restText: 'Do both legs, then rest about 90 seconds.', exercises: [
      { name: 'Bulgarian split squat', sets: 3, reps: '8–10 each leg', cue: 'Lean your body forward slightly to work the glutes more.', swap: 'Walking lunge' },
    ] },
    { tag: '5', title: 'Seated leg curl', rest: 75, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Seated leg curl', sets: 3, reps: '10–12', cue: 'Lean forward for a bigger hamstring stretch.', swap: 'Lying leg curl' },
    ] },
    { tag: '6', title: 'Hip abduction', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Hip abduction machine', sets: 3, reps: '15–20', cue: 'Lean forward to work the upper glutes, which round out the top of the bum.', swap: 'Banded side-lying leg raises' },
    ] },
  ],
};

const upper: Session = {
  id: 'plan-upper', name: 'Upper day', short: 'Upper', minutes: 55, focus: 'Toned arms, tight back and abs, no width', extra: true,
  warmup: [
    '3 minutes on the rower or arm bike.',
    'Then 15 band pull-aparts, 10 arm circles each way, and one light set of the first exercise.',
  ],
  blocks: [
    { tag: '1', title: 'Incline dumbbell press', rest: 90, restText: 'Rest about 90 seconds between sets.', exercises: [
      { name: 'Incline dumbbell press', sets: 3, reps: '10–12', cue: 'Bench at about 30°. Lower slowly into a deep chest stretch.', swap: 'Push-ups' },
    ] },
    { tag: '2', title: 'Chest-supported row', rest: 90, restText: 'Rest about 90 seconds between sets.', exercises: [
      { name: 'Chest-supported row', sets: 3, reps: '10–12', cue: 'Elbows towards your hips, squeeze your shoulder blades. Straps if your grip tires first.', swap: 'Seated cable row' },
    ] },
    { tag: '3', title: 'Overhead triceps extension', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Overhead cable triceps extension', sets: 3, reps: '12–15', cue: 'Arms overhead stretch the back of the arm, the part that tones most visibly.', swap: 'Dumbbell overhead extension' },
    ] },
    { tag: '4', title: 'Incline dumbbell curl', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Incline dumbbell curl', sets: 3, reps: '12–15', cue: 'Arms hang behind you for a long biceps stretch. Light and slow.', swap: 'Cable curl' },
    ] },
    { tag: '5', title: 'Face pull', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Face pull', sets: 3, reps: '15', cue: 'Pull towards your eyes and spread the rope apart.', swap: 'Band pull-aparts' },
    ] },
    { tag: '6', title: 'Cable crunch', rest: 60, restText: 'Rest about a minute between sets.', exercises: [
      { name: 'Cable crunch', sets: 3, reps: '10–15', cue: 'Curl your ribs down towards your hips.', swap: 'Dead bug' },
    ] },
    { tag: '7', title: 'Reverse wrist curl', rest: 30, restText: 'Rest about 30 seconds. Skip it if you’re short on time.', exercises: [
      { name: 'Reverse wrist curl', sets: 2, reps: '15', cue: 'Protects your elbows from climbing.' },
    ] },
  ],
};

export const plan = {
  // 0 = Monday. What each day is for.
  week: [
    { day: 'Mon', session: 'plan' }, { day: 'Tue', session: 'plan-core' }, { day: 'Wed', session: 'plan-b' }, { day: 'Thu', session: 'plan-core' },
    { day: 'Fri', session: 'plan' }, { day: 'Sat', session: 'climb' }, { day: 'Sun', session: 'rest' },
  ],
  sessions: [fullA, fullB, core, lower, upper],
  // Short notes shown under "How it works".
  notes: [
    { t: 'Your week', d: 'Full body three times, alternating A and B, so one week is A, B, A and the next is B, A, B. mat Pilates twice, and one climb. Any days that suit you; Up next tells you which is due.' },
    { t: 'The look you’re after', d: 'Long, lean legs and a lifted bum, a tight waist, slim shoulders and toned arms. So most of the work goes to glutes and legs, arms use lighter weights for more reps, and the back work is rows and face pulls for posture.' },
    { t: 'Tight, not wide', d: 'There are no lateral raises or lat pulldowns, which widen the shoulders and upper back. Rows and face pulls tighten the middle of your back and pull your shoulders back, which makes you look taller and slimmer.' },
    { t: 'Flat stomach', d: 'No exercise burns fat from one spot. Cable crunches and the Pallof press build the muscle underneath, mat Pilates trains the deep core that holds your waist in, and good posture does the rest. Skip heavy weighted side bends, which can thicken the waist.' },
    { t: 'Posture', d: 'How you hold yourself changes how you look as much as any muscle. Through the day: ribs down, shoulders gently back and down, chin slightly tucked, weight even on both feet. The swimming, Y and T raises, rows and face pulls build the strength to hold it without thinking.' },
    { t: 'Toned, not bulky', d: 'Looking bulky takes years of heavy training while eating far more than you need. This builds firm, defined muscle. Eat enough to fuel it, especially protein, because the toned look comes from muscle, not from eating less.' },
    { t: 'Straight sets', d: 'Do every set of one exercise before moving to the next, resting between sets. Big lifts come first, while you’re fresh.' },
    { t: 'How hard', d: 'Finish each set with 1 or 2 reps still in you. On arm and ab exercises the last set can go to failure.' },
    { t: 'When to add weight', d: 'Each exercise has a rep range, like 10–12. Stay at a weight until every set reaches the top of the range, then add the smallest jump next time: 1–2.5 kg on dumbbells, 2.5–5 kg on a barbell or machine. The tracker tells you when.' },
    { t: 'First two weeks', d: 'Do 2 sets of everything and stop about 3 reps before you’d fail while you learn the lifts.' },
    { t: 'Every 8 to 10 weeks', d: 'Have one easy week with 2 sets per exercise at the same weights, then carry on.' },
    { t: 'Stuck for 3 sessions?', d: 'Check your sleep and food first. Then drop the weight by about 10% and build back up, or use the swap for that exercise.' },
    { t: 'Short on time', d: 'Do 2 sets of everything instead of 3. Only two gym days this week? Do A and B once each.' },
    { t: 'Around climbing', d: 'On the day before you climb, use straps on rows so your grip is fresh. 7,000 to 10,000 steps a day and climbing are all the cardio you need.' },
    { t: 'Upper and Lower days', d: 'Use one instead of a full-body session whenever you want a change. Later on, with a fourth day, you could do Upper and Lower twice each a week.' },
  ],
};

// Hridal's starting routines, built from the plan: each session on the days the plan gives it.
// Once she edits them on the Exercise page, the saved ones on the site are used instead.
export function planRoutines() {
  return {
    routines: plan.sessions.map(s => ({
      id: s.id, name: s.name, focus: s.focus, bodyweight: false, group: s.group || '',
      // Full body A and B share one target: 3 a week between them, alternating.
      perWeek: s.group ? plan.week.filter(d => plan.sessions.find(x => x.id === d.session)?.group === s.group).length : plan.week.filter(d => d.session === s.id).length,
      warmup: s.warmup, blocks: s.blocks,
    })),
    climbsPerWeek: plan.week.filter(d => d.session === 'climb').length,
  };
}
