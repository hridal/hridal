// Stick figures for the gym floor on the Exercise page.
// Each exercise has a start and end pose written as joint angles; the figure is built from fixed body
// proportions so every move keeps the same body. window.GymMoves.moveFor(name, type) picks the move,
// and GymMoves.svg(move, opts) draws it (animated between the two poses with SMIL).
(function () {
  const R = Math.PI / 180;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  // angles: limbs from straight down (0), positive towards where the figure faces (+x); torso from straight up
  const dir = (a, len) => [Math.sin(a * R) * len, Math.cos(a * R) * len];
  const L = { torso: 32, neck: 14, upper: 14, fore: 13, thigh: 23, shin: 23 };

  // p: { t, neck, la: [upper, fore], ra, ll: [thigh, shin], rl, hip }
  function joints(p, m) {
    const t = p.t || 0, hip = p.hip || [0, -46];
    const sh = add(hip, [Math.sin(t * R) * L.torso, -Math.cos(t * R) * L.torso]);
    const nt = t + (p.neck || 0), head = add(sh, [Math.sin(nt * R) * L.neck, -Math.cos(nt * R) * L.neck]);
    // seen from the front or back (the climber), shoulders and hips have width; from the side they're one point
    const w = m.front ? 7 : 0, hw = m.front ? 4.5 : 0;
    const shL = add(sh, [-w, 1]), shR = add(sh, [w, 1]), hipL = add(hip, [-hw, 0]), hipR = add(hip, [hw, 0]);
    const arm = (a, b) => { const e = add(b, dir(a[0], L.upper)); return [e, add(e, dir(a[1], L.fore))]; };
    const leg = (l, b) => { const k = add(b, dir(l[0], L.thigh)); return [k, add(k, dir(l[1], L.shin))]; };
    const ra = p.ra || [p.la[0] - 6, p.la[1] - 6], rl = p.rl || [p.ll[0] - 5, p.ll[1] - 5];
    const [le, lh] = arm(p.la, shL), [re, rh] = arm(ra, shR), [lk, lf] = leg(p.ll, hipL), [rk, rf] = leg(rl, hipR);
    let j = { head, sh, hip, shL, shR, hipL, hipR, le, lh, re, rh, lk, lf, rk, rf };
    // place the figure: put the anchor joint at its spot, and (unless told not to) stand it on the surface
    const an = m.anchor || 'lf', ax = m.ax || 0;
    let dx = an === 'none' ? 0 : ax - j[an][0], dy = 0;
    if (an === 'none') dy = 0;
    else if (m.ay != null) dy = m.ay - j[m.anchorY || an][1];
    else if (m.ground !== false) { const low = Math.max(...Object.entries(j).map(([k, v]) => v[1] + (k === 'head' ? 7 : 2.2))); dy = -(m.lift || 0) - low; }
    for (const k in j) j[k] = [j[k][0] + dx, j[k][1] + dy];
    if (m.flip) for (const k in j) j[k] = [-j[k][0], j[k][1]];
    return j;
  }

  // ---- the moves ----
  // station: where it happens; at: x offset from the station's middle; carry: what moves with the figure
  const stand = { t: 0, la: [4, 8], ra: [-4, 0], ll: [3, 0], rl: [-3, 0] };
  const M = {
    warm: { station: 'mats', at: 0, dur: 2.4, poses: [{ ...stand, la: [-10, -10], ra: [10, 10] }, { ...stand, la: [175, 175], ra: [185, 185] }], label: 'Warming up' },
    stand: { station: 'mats', at: 0, dur: 3, poses: [stand, { ...stand, t: 2 }] },

    squat: { station: 'rack', at: 0, dur: 2.6, carry: 'barBack', poses: [
      { t: 6, la: [-35, 160], ra: [-40, 155], ll: [4, 0], rl: [0, -2] },
      { t: 40, la: [-5, 190], ra: [-10, 185], ll: [96, -16], rl: [92, -20] }] },
    goblet: { station: 'rack', at: 0, dur: 2.6, carry: 'dbChest', poses: [
      { t: 4, la: [20, 165], ll: [4, 0], rl: [0, -2] },
      { t: 30, la: [45, 190], ll: [100, -14], rl: [96, -18] }] },
    rdl: { station: 'rack', at: 0, dur: 2.8, carry: 'barHands', poses: [
      { t: 0, la: [0, 0], ra: [-2, -2], ll: [2, 0], rl: [-1, -1] },
      { t: 78, la: [0, 0], ra: [-2, -2], ll: [16, -4], rl: [14, -6], hip: [-12, -44] }] },
    deadlift: { station: 'rack', at: 0, dur: 2.8, carry: 'barHands', poses: [
      { t: 0, la: [0, 0], ra: [-2, -2], ll: [2, 0], rl: [-1, -1] },
      { t: 58, la: [-4, -4], ra: [-6, -6], ll: [70, -20], rl: [66, -22] }] },
    lunge: { station: 'rack', at: 0, dur: 2.4, carry: 'dbHands', poses: [
      { t: 2, la: [0, 0], ll: [22, 0], rl: [-22, -6] },
      { t: 4, la: [0, 0], ll: [80, -8], rl: [-8, -62] }] },
    ohp: { station: 'rack', at: 0, dur: 2.2, carry: 'dbHands', poses: [
      { t: 0, la: [28, 172], ra: [24, 168], ll: [3, 0], rl: [-3, 0] },
      { t: 0, la: [176, 180], ra: [172, 176], ll: [3, 0], rl: [-3, 0] }] },
    pullup: { station: 'rack', at: 0, dur: 2.4, anchor: 'lh', ax: 52, ay: -168, poses: [
      { t: -4, la: [182, 182], ra: [178, 178], ll: [6, -14], rl: [2, -18] },
      { t: -8, la: [20, 170], ra: [16, 166], ll: [20, -30], rl: [16, -34] }] },

    bench: { station: 'bench', at: 0, dur: 2.2, carry: 'dbHands', anchor: 'hip', ax: 4, lift: 0, poses: [
      { t: -90, la: [12, 180], ra: [8, 176], ll: [78, 0], rl: [72, -4] },
      { t: -90, la: [180, 180], ra: [176, 176], ll: [78, 0], rl: [72, -4] }] },
    incline: { station: 'bench', at: 0, dur: 2.2, carry: 'dbHands', anchor: 'hip', ax: 14, prop: 'incline', poses: [
      { t: -55, la: [40, 150], ra: [36, 146], ll: [88, 2], rl: [84, -2] },
      { t: -55, la: [146, 146], ra: [142, 142], ll: [88, 2], rl: [84, -2] }] },
    chestrow: { station: 'bench', at: 0, dur: 2.2, carry: 'dbHands', anchor: 'lf', ax: -40, prop: 'inclineFwd', poses: [
      { t: 52, la: [0, 0], ra: [-3, -3], ll: [-4, 8], rl: [-8, 4] },
      { t: 52, la: [-72, -6], ra: [-76, -10], ll: [-4, 8], rl: [-8, 4] }] },
    row1: { station: 'bench', at: 0, dur: 2.2, carry: 'dbLeft', anchor: 'rk', ax: -22, ay: -29, flip: true, poses: [
      { t: 84, la: [0, 0], ra: [0, 0], ll: [-6, 0], rl: [0, -92] },
      { t: 84, la: [-80, -2], ra: [0, 0], ll: [-6, 0], rl: [0, -92] }] },
    hipthrust: { station: 'bench', at: 0, dur: 2.4, carry: 'plateHip', anchor: 'sh', ax: 32, poses: [
      { t: -62, la: [40, 80], ra: [36, 76], ll: [62, -4], rl: [58, -8] },
      { t: -92, la: [70, 110], ra: [66, 106], ll: [92, 0], rl: [88, -4] }] },
    bulgarian: { station: 'bench', at: 0, dur: 2.4, carry: 'dbHands', anchor: 'lf', ax: 56, poses: [
      { t: 6, la: [0, 0], ll: [18, 0], rl: [-26, -96] },
      { t: 14, la: [0, 0], ll: [76, -12], rl: [-4, -82] }] },
    curl: { station: 'bench', at: 70, dur: 2.2, carry: 'dbHands', poses: [
      { ...stand, la: [2, 2], ra: [-2, -2] }, { ...stand, la: [6, 160], ra: [2, 156] }] },
    inclinecurl: { station: 'bench', at: 0, dur: 2.4, carry: 'dbHands', anchor: 'hip', ax: 14, prop: 'incline', poses: [
      { t: -50, la: [-18, -18], ra: [-22, -22], ll: [88, 2], rl: [84, -2] },
      { t: -50, la: [-18, 140], ra: [-22, 136], ll: [88, 2], rl: [84, -2] }] },
    raise: { station: 'bench', at: 70, dur: 2.2, carry: 'dbHands', poses: [
      { ...stand, la: [4, 4], ra: [0, 0] }, { ...stand, la: [84, 84], ra: [80, 80] }] },

    facepull: { station: 'cables', at: -12, dur: 2.2, cable: [56, -128], carry: 'rope', poses: [
      { t: -6, la: [96, 96], ra: [92, 92], ll: [10, 0], rl: [-12, -4] },
      { t: -8, la: [-74, 164], ra: [-78, 160], ll: [10, 0], rl: [-12, -4] }] },
    pallof: { station: 'cables', at: -12, dur: 2.2, cable: [56, -96], carry: 'handle', poses: [
      { t: 0, la: [22, 168], ra: [18, 164], ll: [8, 0], rl: [-8, 0] },
      { t: 0, la: [90, 90], ra: [86, 86], ll: [8, 0], rl: [-8, 0] }] },
    cablecrunch: { station: 'cables', at: -10, dur: 2.4, cable: [56, -184], carry: 'rope', anchor: 'lk', poses: [
      { t: 18, la: [176, 14], ra: [172, 10], ll: [0, -90], rl: [-4, -92] },
      { t: 82, la: [232, 70], ra: [228, 66], ll: [0, -90], rl: [-4, -92] }] },
    triover: { station: 'cables', at: -26, dur: 2.2, cable: [56, -150], carry: 'rope', flip: true, poses: [
      { t: 24, la: [158, -34], ra: [154, -38], ll: [30, 0], rl: [-24, -22] },
      { t: 24, la: [158, 154], ra: [154, 150], ll: [30, 0], rl: [-24, -22] }] },
    pushdown: { station: 'cables', at: -10, dur: 2, cable: [56, -184], carry: 'rope', poses: [
      { t: 10, la: [-8, 138], ra: [-12, 134], ll: [4, 0], rl: [-4, 0] },
      { t: 10, la: [-4, 4], ra: [-8, 0], ll: [4, 0], rl: [-4, 0] }] },
    pulldown: { station: 'cables', at: -14, dur: 2.4, cable: [56, -184], carry: 'shortbar', prop: 'seat', anchor: 'hip', ax: -14, ay: -54, poses: [
      { t: -6, la: [168, 172], ra: [164, 168], ll: [90, 0], rl: [86, -4] },
      { t: -14, la: [-6, 168], ra: [-10, 164], ll: [90, 0], rl: [86, -4] }] },
    cablerow: { station: 'cables', at: -40, dur: 2.4, cable: [56, -22], carry: 'handle', anchor: 'hip', ax: -40, ay: -14, poses: [
      { t: 18, la: [100, 96], ra: [96, 92], ll: [84, 86], rl: [80, 84] },
      { t: -8, la: [-58, 76], ra: [-62, 72], ll: [84, 86], rl: [80, 84] }] },
    legcurl: { station: 'cables', at: -16, dur: 2.2, prop: 'seat', anchor: 'hip', ax: -16, ay: -54, poses: [
      { t: -8, la: [40, 96], ra: [36, 92], ll: [90, 84], rl: [86, 80] },
      { t: -8, la: [40, 96], ra: [36, 92], ll: [90, -12], rl: [86, -16] }] },
    legext: { station: 'cables', at: -16, dur: 2.2, prop: 'seat', anchor: 'hip', ax: -16, ay: -54, poses: [
      { t: -8, la: [20, 60], ra: [16, 56], ll: [90, 0], rl: [86, -4] },
      { t: -8, la: [20, 60], ra: [16, 56], ll: [90, 86], rl: [86, 82] }] },
    abduct: { station: 'cables', at: -16, dur: 2.2, prop: 'seat', anchor: 'hip', ax: -16, ay: -54, poses: [
      { t: 12, la: [30, 80], ra: [26, 76], ll: [88, 0], rl: [92, 4] },
      { t: 18, la: [30, 80], ra: [26, 76], ll: [70, -8], rl: [108, 14] }] },
    cablecurl: { station: 'cables', at: -12, dur: 2.2, cable: [56, -22], carry: 'shortbar', poses: [
      { ...stand, la: [6, 6], ra: [2, 2] }, { ...stand, la: [8, 160], ra: [4, 156] }] },

    crunch: { station: 'mats', at: 0, dur: 2, anchor: 'hip', lift: 3, poses: [
      { t: -90, la: [200, -40], ra: [196, -44], ll: [140, 18], rl: [136, 14] },
      { t: -62, neck: 20, la: [218, -10], ra: [214, -14], ll: [140, 18], rl: [136, 14] }] },
    hundred: { station: 'mats', at: 0, dur: .45, ease: false, anchor: 'hip', lift: 3, poses: [
      { t: -68, neck: 18, la: [92, 92], ra: [88, 88], ll: [132, 132], rl: [128, 128] },
      { t: -68, neck: 18, la: [78, 78], ra: [74, 74], ll: [132, 132], rl: [128, 128] }] },
    deadbug: { station: 'mats', at: 0, dur: 2.4, anchor: 'hip', lift: 3, poses: [
      { t: -90, la: [180, 180], ra: [176, 176], ll: [180, 90], rl: [176, 86] },
      { t: -90, la: [-92, -92], ra: [176, 176], ll: [180, 90], rl: [96, 96] }] },
    birddog: { station: 'mats', at: 0, dur: 2.6, anchor: 'lk', lift: 3, poses: [
      { t: 90, la: [0, 0], ra: [-2, -2], ll: [0, -90], rl: [-2, -90] },
      { t: 90, la: [96, 96], ra: [-2, -2], ll: [0, -90], rl: [-92, -92] }] },
    rollup: { station: 'mats', at: -10, dur: 3, anchor: 'hip', lift: 3, poses: [
      { t: -90, la: [-90, -90], ra: [-94, -94], ll: [90, 90], rl: [88, 88] },
      { t: 58, neck: 10, la: [100, 100], ra: [96, 96], ll: [90, 90], rl: [88, 88] }] },
    swim: { station: 'mats', at: 0, dur: .55, ease: false, anchor: 'hip', lift: 3, poses: [
      { t: 96, neck: -10, la: [100, 100], ra: [84, 84], ll: [-100, -100], rl: [-84, -84] },
      { t: 96, neck: -10, la: [84, 84], ra: [100, 100], ll: [-84, -84], rl: [-100, -100] }] },
    ytraise: { station: 'mats', at: 0, dur: 2.2, anchor: 'hip', lift: 3, poses: [
      { t: 93, neck: -6, la: [90, 90], ra: [88, 88], ll: [-90, -90], rl: [-88, -88] },
      { t: 96, neck: -14, la: [114, 114], ra: [110, 110], ll: [-90, -90], rl: [-88, -88] }] },
    bridge: { station: 'mats', at: 0, dur: 2.4, anchor: 'sh', ax: -20, lift: 3, poses: [
      { t: -90, la: [-70, -70], ra: [-74, -74], ll: [128, 14], rl: [124, 10] },
      { t: -66, la: [-70, -70], ra: [-74, -74], ll: [100, 4], rl: [96, 0] }] },
    bridgemarch: { station: 'mats', at: 0, dur: 2, anchor: 'sh', ax: -20, lift: 3, poses: [
      { t: -68, la: [-70, -70], ra: [-74, -74], ll: [100, 4], rl: [96, 0] },
      { t: -68, la: [-70, -70], ra: [-74, -74], ll: [100, 4], rl: [160, 90] }] },
    plank: { station: 'mats', at: 0, dur: 3, anchor: 'lf', ax: -40, lift: 3, poses: [
      { t: 96, la: [0, 92], ra: [-4, 88], ll: [-96, -96], rl: [-94, -94] },
      { t: 94, la: [0, 92], ra: [-4, 88], ll: [-94, -94], rl: [-92, -92] }] },
    sideplank: { station: 'mats', at: 0, dur: 3, anchor: 'lf', ax: -40, lift: 3, poses: [
      { t: 76, la: [0, 0], ra: [176, 176], ll: [-104, -104], rl: [-100, -100] },
      { t: 72, la: [0, 0], ra: [178, 178], ll: [-108, -108], rl: [-104, -104] }] },
    pushup: { station: 'mats', at: 0, dur: 2, anchor: 'lf', ax: -40, lift: 3, poses: [
      { t: 76, la: [0, 0], ra: [-4, -4], ll: [-104, -104], rl: [-102, -102] },
      { t: 90, la: [-140, 25], ra: [-144, 21], ll: [-92, -92], rl: [-90, -90] }] },
    legraise: { station: 'mats', at: 0, dur: 2.4, anchor: 'hip', lift: 3, poses: [
      { t: -90, la: [-90, -90], ra: [-86, -86], ll: [88, 88], rl: [86, 86] },
      { t: -90, la: [-90, -90], ra: [-86, -86], ll: [176, 176], rl: [172, 172] }] },
    skull: { station: 'mats', at: 0, dur: 2.2, carry: 'dbHands', anchor: 'hip', lift: 3, poses: [
      { t: -90, la: [196, -84], ra: [192, -88], ll: [138, 18], rl: [134, 14] },
      { t: -90, la: [186, 186], ra: [182, 182], ll: [138, 18], rl: [134, 14] }] },
    stretch: { station: 'mats', at: 0, dur: 3.2, poses: [
      { t: 0, la: [178, 178], ra: [182, 182], ll: [3, 0], rl: [-3, 0] },
      { t: 70, la: [80, 70], ra: [76, 66], ll: [10, 0], rl: [6, -4], hip: [-10, -46] }] },

    run: { station: 'cardio', at: 0, dur: .62, ease: false, anchor: 'hip', lift: 15, poses: [
      { t: 10, la: [48, 128], ra: [-40, 30], ll: [38, -18], rl: [-28, -84] },
      { t: 10, la: [-40, 30], ra: [48, 128], ll: [-28, -84], rl: [38, -18] }] },
    walk: { station: 'cardio', at: 0, dur: 1.1, ease: false, anchor: 'hip', lift: 15, poses: [
      { t: 3, la: [22, 34], ra: [-20, -10], ll: [22, 8], rl: [-18, -26] },
      { t: 3, la: [-20, -10], ra: [22, 34], ll: [-18, -26], rl: [22, 8] }] },
    bike: { station: 'cardio', at: 0, dur: .8, ease: false, prop: 'bike', ground: false, anchor: 'hip', ax: -14, ay: -74, poses: [
      { t: 34, la: [72, 96], ra: [68, 92], ll: [74, -6], rl: [26, 28] },
      { t: 34, la: [72, 96], ra: [68, 92], ll: [26, 28], rl: [74, -6] }] },

    climb: { station: 'wall', at: -6, dur: 2.2, anchor: 'none', prop: 'holds', front: true, poses: [
      { hip: [-2, -112], t: -4, la: [-156, -176], ra: [118, 152], ll: [-28, -6], rl: [62, 4] },
      { hip: [2, -126], t: 4, la: [-118, -152], ra: [156, 176], ll: [-62, -4], rl: [28, 6] }] },
  };

  // Which move an exercise is. Order matters: the first match wins.
  const RULES = [
    [/boulder|climb/i, 'climb'], [/warm|mobility|cool ?down/i, 'warm'], [/stretch|yoga/i, 'stretch'],
    [/hundred/i, 'hundred'], [/dead ?bug/i, 'deadbug'], [/bird ?dog|quadruped/i, 'birddog'], [/roll-?up|roll ?down/i, 'rollup'],
    [/swimming|superman/i, 'swim'], [/y-?t|y raise|t raise|prone/i, 'ytraise'], [/bridge march|march/i, 'bridgemarch'],
    [/glute bridge|bridge/i, 'bridge'], [/side plank/i, 'sideplank'], [/plank|hollow|bear/i, 'plank'], [/push-?up|press-?up/i, 'pushup'],
    [/leg raise|knee raise|toe touch|scissor/i, 'legraise'], [/cable crunch|kneeling crunch/i, 'cablecrunch'], [/crunch|sit-?up|russian|twist|v-?up/i, 'crunch'],
    [/lying.*tricep|skull|tricep.*lying/i, 'skull'],
    [/lunge|step-?up/i, 'lunge'], [/row(ing)? machine|rower|\berg\b/i, 'cablerow'],
    [/treadmill|\brun|jog|sprint/i, 'run'], [/walk|hike|stair|elliptical|cross-?trainer/i, 'walk'], [/bike|cycl|spin/i, 'bike'], [/cardio/i, 'run'],
    [/face ?pull|rear delt|pull-?apart/i, 'facepull'], [/pallof|anti-?rotation|woodchop/i, 'pallof'],
    [/overhead.*(tricep|extension)|tricep.*overhead|french press/i, 'triover'], [/push-?down|tricep/i, 'pushdown'],
    [/pull-?down|lat\b|lats/i, 'pulldown'], [/cable row|seated row|low row/i, 'cablerow'], [/leg curl|hamstring curl|nordic/i, 'legcurl'],
    [/leg extension/i, 'legext'], [/abduct|adduct/i, 'abduct'], [/cable curl/i, 'cablecurl'],
    [/hip thrust|glute bridge machine/i, 'hipthrust'], [/bulgarian|split squat/i, 'bulgarian'], [/lunge|step-?up/i, 'lunge'],
    [/goblet/i, 'goblet'], [/squat|leg press|hack/i, 'squat'], [/romanian|rdl|stiff|good morning|back extension|hinge/i, 'rdl'], [/deadlift|clean|kettlebell swing|swing/i, 'deadlift'],
    [/pull-?up|chin-?up/i, 'pullup'], [/overhead press|shoulder press|military|arnold|push press/i, 'ohp'],
    [/chest-?supported|seal row|incline row/i, 'chestrow'], [/row/i, 'row1'],
    [/incline.*curl/i, 'inclinecurl'], [/curl/i, 'curl'], [/raise|fly|flye/i, 'raise'],
    [/incline/i, 'incline'], [/bench|chest press|dumbbell press|floor press|press/i, 'bench'],
  ];
  function moveFor(name, type) {
    if (type === 'climb') return 'climb';
    if (!name || /^warming up$/i.test(name)) return 'warm';
    for (const [re, k] of RULES) if (re.test(name)) return k;
    return 'stand';
  }

  // ---- drawing ----
  const pt = p => p[0].toFixed(1) + ',' + p[1].toFixed(1);
  const paths = j => [`M${pt(j.sh)} L${pt(j.hip)}`, `M${pt(j.lh)} L${pt(j.le)} L${pt(j.shL)} L${pt(j.shR)} L${pt(j.re)} L${pt(j.rh)}`, `M${pt(j.lf)} L${pt(j.lk)} L${pt(j.hipL)} L${pt(j.hipR)} L${pt(j.rk)} L${pt(j.rf)}`];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const DB = '<path class="g-hex" d="M-5.5 0 L-2.8 -4.8 L2.8 -4.8 L5.5 0 L2.8 4.8 L-2.8 4.8 Z"/><circle r="1.4" class="g-bar"/>';
  const BAR = '<circle r="13" class="g-plate"/><circle r="9" class="g-plate-in"/><circle r="2.6" class="g-bar"/>';
  // where carried things sit for a given pose
  const CARRY = {
    barBack: j => [{ at: add(j.sh, [-4, 0]), shape: BAR }],
    barHands: j => [{ at: mid(j.lh, j.rh), shape: BAR }],
    plateHip: j => [{ at: add(j.hip, [2, -12]), shape: '<circle r="11" class="g-plate"/><circle r="2.6" class="g-bar"/>' }],
    dbHands: j => [{ at: j.lh, shape: DB, cls: 'g-dbm' }, { at: j.rh, shape: DB, cls: 'g-dbm' }],
    dbLeft: j => [{ at: j.lh, shape: DB, cls: 'g-dbm' }],
    dbChest: j => [{ at: mid(j.lh, j.rh), shape: '<rect x="-4" y="-8" width="8" height="5" rx="1.5"/><rect x="-1.5" y="-3" width="3" height="6"/><rect x="-4" y="3" width="8" height="5" rx="1.5"/>', cls: 'g-dbm' }],
    rope: j => [{ at: mid(j.lh, j.rh), shape: '<circle r="3.2" class="g-handle"/>' }],
    handle: j => [{ at: mid(j.lh, j.rh), shape: '<rect x="-2" y="-5" width="4" height="10" rx="2" class="g-handle"/>' }],
    shortbar: j => [{ at: mid(j.lh, j.rh), shape: '<circle r="3.4" class="g-handle"/>' }],
  };
  // equipment a move brings with it, drawn from the start pose
  const PROP = {
    holds: (j, js) => js.flatMap((p, i) => [['lh', 'h1', -2], ['rh', 'h2', -2], ['lf', 'h3', 3], ['rf', 'h1', 3]].map(([k, c, dy]) =>
      `<ellipse class="g-hold ${c}" cx="${p[k][0].toFixed(1)}" cy="${(p[k][1] + dy).toFixed(1)}" rx="${k.endsWith('h') ? 5 : 6}" ry="${k.endsWith('h') ? 4 : 3.5}"/>`)).join(''),
    incline: j => { const a = add(j.hip, [6, 4]), b = add(j.sh, [-2, 8]); return `<path class="g-incline" d="M${pt(a)} L${pt(add(b, [-12, -8]))}"/><path class="g-frame-s" d="M${pt(add(a, [-4, 4]))} L${pt(add(a, [-14, 0]))} L${pt([a[0] - 14, 0])} M${pt(add(a, [6, 4]))} L${pt([a[0] + 8, 0])}"/>`; },
    inclineFwd: j => { const a = add(j.hip, [6, 6]), b = add(j.sh, [8, 4]); return `<path class="g-incline" d="M${pt(a)} L${pt(b)}"/><path class="g-frame-s" d="M${pt(a)} L${pt([a[0], 0])} M${pt(b)} L${pt([b[0] + 6, 0])}"/>`; },
    seat: j => `<rect class="g-seat" x="${(j.hip[0] - 14).toFixed(1)}" y="${(j.hip[1] + 4).toFixed(1)}" width="30" height="7" rx="3"/><rect class="g-seat" x="${(j.hip[0] - 18).toFixed(1)}" y="${(j.hip[1] - 32).toFixed(1)}" width="7" height="34" rx="3"/><path class="g-frame-s" d="M${pt([j.hip[0], j.hip[1] + 11])} L${pt([j.hip[0], 0])} M${pt([j.hip[0] - 12, 0])} L${pt([j.hip[0] + 12, 0])}"/>`,
    bike: j => {
      const seat = add(j.hip, [0, 6]), c = mid(j.lf, j.rf), bar = add(mid(j.lh, j.rh), [2, 2]), fw = [c[0] + 30, c[1] + 6];
      return `<circle class="g-flywheel" cx="${fw[0].toFixed(1)}" cy="${fw[1].toFixed(1)}" r="15"/><path class="g-frame-s" d="M${pt(seat)} L${pt(c)} L${pt(fw)} M${pt(c)} L${pt([c[0] + 18, c[1] - 26])} L${pt(bar)} M${pt(c)} L${pt([seat[0] - 8, 0])} M${pt([seat[0] - 22, 0])} L${pt([fw[0] + 20, 0])} M${pt(fw)} L${pt([fw[0] + 12, 0])}"/><rect class="g-seat" x="${(seat[0] - 10).toFixed(1)}" y="${(seat[1] - 2).toFixed(1)}" width="20" height="5" rx="2.5"/><path class="g-frame-s" d="M${pt(bar)} L${pt(add(bar, [-6, -2]))}"/><circle class="g-crank" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="4"/>`; },
  };

  // opts: { x, y (where the station's floor middle is), cls, title, still, pulleyX }
  function svg(key, o) {
    const m = M[key] || M.stand, still = o.still;
    const js = m.poses.map(p => joints(p, m));
    const seq = o.pose != null ? [js[Math.min(o.pose, js.length - 1)]] : still ? [js[js.length - 1]] : js.length < 2 ? [js[0]] : [js[0], js[1], js[0]];
    const spline = m.ease !== false ? ' calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"' : '';
    const anim = (attr, vals) => seq.length > 1 ? `<animate attributeName="${attr}" dur="${m.dur}s" repeatCount="indefinite" values="${vals.join(';')}"${spline}/>` : '';
    const animT = vals => seq.length > 1 ? `<animateTransform attributeName="transform" type="translate" dur="${m.dur}s" repeatCount="indefinite" values="${vals.join(';')}"${spline}/>` : '';
    const P = seq.map(paths);
    const body = [0, 1, 2].map(i => `<path d="${P[0][i]}">${anim('d', P.map(x => x[i]))}</path>`).join('');
    const head = `<circle class="gf-head" cx="${seq[0].head[0].toFixed(1)}" cy="${seq[0].head[1].toFixed(1)}" r="7">${anim('cx', seq.map(j => j.head[0].toFixed(1)))}${anim('cy', seq.map(j => j.head[1].toFixed(1)))}</circle>`;
    let extra = '', under = m.prop && PROP[m.prop] ? `<g class="g-prop">${PROP[m.prop](js[0], js)}</g>` : '';
    if (m.cable) {
      const from = [m.cable[0] - (m.at || 0), m.cable[1]], to = seq.map(j => mid(j.lh, j.rh));
      extra += `<line class="g-cable" x1="${from[0]}" y1="${from[1]}" x2="${to[0][0].toFixed(1)}" y2="${to[0][1].toFixed(1)}">${anim('x2', to.map(v => v[0].toFixed(1)))}${anim('y2', to.map(v => v[1].toFixed(1)))}</line>`;
    }
    if (m.carry && CARRY[m.carry]) {
      const items = seq.map(CARRY[m.carry]);
      items[0].forEach((it, i) => { extra += `<g class="${it.cls || ''}" transform="translate(${it.at.map(v => v.toFixed(1)).join(' ')})">${animT(items.map(s => s[i].at.map(v => v.toFixed(1)).join(' ')))}${it.shape}</g>`; });
    }
    return `<g class="gf-fig ${o.cls || ''}" transform="translate(${o.x + (m.at || 0)} ${o.y})"><title>${o.title || ''}</title>${under}${m.cable ? extra.split('<g')[0] : ''}<g class="gf-body">${body}</g>${head}${m.cable ? extra.slice(extra.split('<g')[0].length) : extra}</g>`;
  }
  // a resting figure: standing beside the station, weights down
  function restSvg(o) { return svg('stand', { ...o, still: true }); }

  window.GymMoves = { M, moveFor, svg, restSvg, stationOf: (name, type) => (M[moveFor(name, type)] || M.stand).station };
})();
