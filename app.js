{
  const MUS = {
    chest: { n: "Chest", c: "var(--red)", step: 2 },
    back: { n: "Back", c: "var(--blue)", step: 2 },
    delts: { n: "Side delts", c: "var(--yel)", step: 2 },
    biceps: { n: "Biceps", c: "var(--grn)", step: 1 },
    triceps: { n: "Triceps", c: "var(--grn)", step: 1 },
    rear: { n: "Rear delts / upper back", c: "var(--pur)" },
    quads: { n: "Quads", c: "var(--gry)" },
    hams: { n: "Hamstrings", c: "var(--gry)" },
    abs: { n: "Abs", c: "var(--gry)" },
  };
  const PRI = ["chest", "delts", "back", "biceps", "triceps"];
  const FIXED = ["quads", "hams", "rear", "abs"];
  const EX = {
    hack: {
      n: "Hack squat",
      m: "quads",
      t: "c",
      r: [6, 10],
      rir: "1–2",
      inc: 5,
      cue: "2–3 ramp-up sets. 3 s lowering, pause at the bottom, deepest controlled knee bend.",
    },
    lc1: {
      n: "Lying leg curl",
      m: "hams",
      t: "i",
      r: [8, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Hips pressed into the pad. 2 s lowering.",
    },
    lext: {
      n: "Leg extension, seat reclined",
      m: "quads",
      t: "i",
      r: [10, 15],
      rir: "0",
      inc: 2.5,
      cue: "Lean back to stretch the rectus femoris. Hard squeeze at the top.",
    },
    pec: {
      n: "Pec deck",
      m: "chest",
      t: "i",
      r: [10, 15],
      rir: "0–1",
      inc: 2.5,
      cue: "Big stretch, stop one rep short of grinding.",
    },
    lat1: {
      n: "Cable lateral raise",
      m: "delts",
      t: "i",
      r: [12, 15],
      rir: "0",
      inc: 1.25,
      part: 1,
      cue: "Lengthened partials after failure on the last set.",
    },
    crunch: {
      n: "Cable crunch",
      m: "abs",
      t: "i",
      r: [10, 15],
      rir: "1",
      inc: 2.5,
      cue: "Curl the spine. Hips stay still.",
    },
    incdb: {
      n: "Incline DB press, 30°",
      m: "chest",
      t: "c",
      r: [6, 10],
      rir: "1",
      inc: 2,
      cue: "2 ramp-up sets. Elbows about 45°, deep stretch, no bounce.",
    },
    lpd: {
      n: "Lat pulldown",
      m: "back",
      t: "c",
      r: [8, 12],
      rir: "1",
      inc: 2.5,
      cue: "Elbows down to your sides. No swinging.",
    },
    sap: {
      n: "Single-arm lat pulldown",
      m: "back",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Kneel or sit side-on. Full stretch at the top, elbow to the hip.",
    },
    latU1: {
      n: "Cable lateral raise",
      m: "delts",
      t: "i",
      r: [12, 15],
      rir: "1",
      inc: 1.25,
      cue: "Clean full reps, no partials. This one measures your delts.",
    },
    ohx: {
      n: "Single-arm overhead cable extension",
      m: "triceps",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 1.25,
      cue: "Cross-body overhead. If your elbows complain, swap to EZ lying extension behind the head.",
    },
    btb: {
      n: "Behind-the-back cable curl",
      m: "biceps",
      t: "i",
      r: [8, 12],
      rir: "0–1",
      inc: 1.25,
      cue: "Face away from the low pulley, arm behind the torso.",
    },
    rdl: {
      n: "Romanian deadlift, straps",
      m: "hams",
      t: "c",
      r: [6, 10],
      rir: "2",
      inc: 5,
      cue: "2 ramp-up sets. Hips back, stop at mid-shin, brace.",
    },
    hack2: {
      n: "Hack squat",
      m: "quads",
      t: "c",
      r: [8, 12],
      rir: "1–2",
      inc: 5,
      cue: "1–2 ramp-ups. Go to RIR 2 if the RDLs taxed your lower back.",
    },
    lc2: {
      n: "Lying leg curl",
      m: "hams",
      t: "i",
      r: [8, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Hips pressed into the pad. 2 s lowering.",
    },
    dblat: {
      n: "DB lateral raise",
      m: "delts",
      t: "i",
      r: [12, 15],
      rir: "0",
      inc: 1,
      part: 1,
      cue: "Lengthened partials after failure on the last set.",
    },
    ubm: {
      n: "Upper-back machine, elbows wide",
      m: "rear",
      t: "i",
      r: [10, 15],
      rir: "0–1",
      inc: 2.5,
      cue: "Elbows 70–90°, pull toward the upper chest.",
    },
    mpress: {
      n: "Machine press, 15° incline",
      m: "chest",
      t: "c",
      r: [6, 10],
      rir: "1",
      inc: 2.5,
      cue: "1–2 ramp-up sets. Full stretch at the bottom.",
    },
    csrow: {
      n: "Chest-supported row",
      m: "back",
      t: "c",
      r: [8, 12],
      rir: "1",
      inc: 2.5,
      cue: "Lat focus: elbows tucked close, pull toward the hips, full stretch forward.",
    },
    npd: {
      n: "Neutral-grip pulldown",
      m: "back",
      t: "c",
      r: [8, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Full stretch at the top, elbows to the ribs.",
    },
    push: {
      n: "Cable pushdown",
      m: "triceps",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Elbows pinned. This one measures your triceps.",
    },
    prch: {
      n: "Preacher curl",
      m: "biceps",
      t: "i",
      r: [8, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Arm flat on the pad, full stretch, no bounce.",
    },
    fly: {
      n: "Cable fly",
      m: "chest",
      t: "i",
      r: [10, 15],
      rir: "0–1",
      inc: 1.25,
      cue: "Added by the ramp. Slight forward lean, deep stretch.",
    },
    scrow: {
      n: "Single-arm cable row",
      m: "back",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Added by the ramp. Elbow to the hip, long stretch forward.",
    },
    latU2: {
      n: "Cable lateral raise",
      m: "delts",
      t: "i",
      r: [12, 15],
      rir: "0–1",
      inc: 1.25,
      cue: "Added by the ramp.",
    },
    ccurl: {
      n: "Cable curl",
      m: "biceps",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 1.25,
      cue: "Added by the ramp.",
    },
    push2: {
      n: "Rope pushdown",
      m: "triceps",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 1.25,
      cue: "Added by the ramp.",
    },
    d5pec: {
      n: "Pec deck",
      m: "chest",
      t: "i",
      r: [10, 15],
      rir: "0–1",
      inc: 2.5,
      cue: "Overflow set.",
    },
    d5row: {
      n: "Single-arm lat pulldown",
      m: "back",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Overflow set. Elbow to the hip.",
    },
    d5lat: {
      n: "Cable lateral raise",
      m: "delts",
      t: "i",
      r: [12, 15],
      rir: "0",
      inc: 1.25,
      cue: "Overflow set.",
    },
    d5curl: {
      n: "Behind-the-back cable curl",
      m: "biceps",
      t: "i",
      r: [8, 12],
      rir: "0–1",
      inc: 1.25,
      cue: "Overflow set.",
    },
    d5push: {
      n: "Cable pushdown",
      m: "triceps",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Overflow set.",
    },
    d6pec: {
      n: "Cable fly",
      m: "chest",
      t: "i",
      r: [10, 15],
      rir: "0–1",
      inc: 1.25,
      cue: "Overflow set.",
    },
    d6row: {
      n: "Single-arm cable row",
      m: "back",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Overflow set.",
    },
    d6lat: {
      n: "DB lateral raise",
      m: "delts",
      t: "i",
      r: [12, 15],
      rir: "0",
      inc: 1,
      cue: "Overflow set.",
    },
    d6curl: {
      n: "Preacher curl",
      m: "biceps",
      t: "i",
      r: [8, 12],
      rir: "0–1",
      inc: 2.5,
      cue: "Overflow set.",
    },
    d6push: {
      n: "Rope pushdown",
      m: "triceps",
      t: "i",
      r: [10, 12],
      rir: "0–1",
      inc: 1.25,
      cue: "Overflow set.",
    },
  };
  const BASE = {
    L1: [
      ["hack", 3],
      ["lc1", 2],
      ["lext", 2],
      ["pec", 2],
      ["lat1", 3],
      ["crunch", 2],
    ],
    U1: [
      ["incdb", 3],
      ["lpd", 3],
      ["sap", 2],
      ["latU1", 2],
      ["ohx", 2],
      ["btb", 2],
    ],
    L2: [
      ["rdl", 3],
      ["hack2", 2],
      ["lc2", 2],
      ["dblat", 3],
      ["ubm", 2],
    ],
    U2: [
      ["mpress", 3],
      ["csrow", 3],
      ["npd", 2],
      ["push", 2],
      ["prch", 2],
    ],
    D5: [],
    D6: [],
  };
  const SN = {
    L1: "Lower 1 · Quads",
    U1: "Upper 1 · Width",
    L2: "Lower 2 · Hinge",
    U2: "Upper 2 · Thickness",
    D5: "Day 5 · Overflow",
    D6: "Day 6 · Overflow 2",
  };
  const SC = {
    L1: "var(--gry)",
    U1: "var(--red)",
    L2: "var(--gry)",
    U2: "var(--blue)",
    D5: "var(--yel)",
    D6: "var(--grn)",
  };
  const ANCH = {
    chest: "incdb",
    back: "lpd",
    delts: "latU1",
    biceps: "prch",
    triceps: "push",
  };
  const ISANCH = new Set(Object.values(ANCH));
  const CAND = {
    chest: [
      ["L2", "fly", 3],
      ["L1", "pec", 4],
      ["U1", "incdb", 4],
      ["U2", "mpress", 4],
    ],
    back: [
      ["L2", "scrow", 3],
      ["U1", "sap", 4],
      ["U1", "lpd", 4],
      ["U2", "csrow", 4],
      ["U2", "npd", 3],
    ],
    delts: [
      ["L1", "lat1", 5],
      ["L2", "dblat", 5],
      ["U2", "latU2", 3],
      ["U1", "latU1", 4],
    ],
    biceps: [
      ["U1", "btb", 3],
      ["U2", "prch", 4],
      ["L1", "ccurl", 3],
    ],
    triceps: [
      ["U1", "ohx", 3],
      ["U2", "push", 4],
      ["L2", "push2", 3],
    ],
  };
  const D5X = {
    chest: "d5pec",
    back: "d5row",
    delts: "d5lat",
    biceps: "d5curl",
    triceps: "d5push",
  };
  const D6X = {
    chest: "d6pec",
    back: "d6row",
    delts: "d6lat",
    biceps: "d6curl",
    triceps: "d6push",
  };
  const ALTS = {
    "quads-c": [
      "Hack squat",
      "Pendulum squat",
      "Smith squat, heels elevated",
      "Leg press",
      "Bulgarian split squat",
    ],
    "quads-i": ["Leg extension, seat reclined", "Sissy squat"],
    "hams-c": [
      "Romanian deadlift, straps",
      "Stiff-leg deadlift",
      "45° back extension, hamstring bias",
    ],
    "hams-i": ["Lying leg curl", "Seated leg curl"],
    "chest-c": [
      "Incline DB press, 30°",
      "Machine press, 15° incline",
      "Smith low-incline press",
      "Incline machine press",
      "Flat DB press",
    ],
    "chest-i": ["Pec deck", "Cable fly", "Low-to-high cable fly", "DB fly"],
    "back-c": [
      "Lat pulldown",
      "Neutral-grip pulldown",
      "Pull-up",
      "Chest-supported row",
      "Seated cable row",
      "Single-arm DB row",
      "T-bar row, chest supported",
    ],
    "back-i": [
      "Single-arm lat pulldown",
      "Straight-arm pulldown",
      "Cable pullover",
      "Single-arm cable row",
    ],
    "delts-i": [
      "Cable lateral raise",
      "DB lateral raise",
      "Machine lateral raise",
      "Lean-away DB lateral raise",
    ],
    "triceps-i": [
      "Single-arm overhead cable extension",
      "EZ-bar lying extension",
      "Rope overhead extension",
      "Cable pushdown",
      "Rope pushdown",
      "Machine dip",
    ],
    "biceps-i": [
      "Behind-the-back cable curl",
      "Standing DB curl",
      "Preacher curl",
      "EZ-bar curl",
      "Bayesian cable curl",
      "Incline DB curl",
      "Hammer curl",
    ],
    "rear-i": [
      "Upper-back machine, elbows wide",
      "Reverse pec deck",
      "Rear-delt cable fly",
      "Wide-grip chest-supported row",
    ],
    "abs-i": ["Cable crunch", "Hanging leg raise", "Machine crunch"],
  };
  const oneSw = (id) => {
    const o = S.oneSwap && S.oneSwap[id];
    return o && o.date === today() ? o : null;
  };
  const nm = (id) => {
    const o = oneSw(id);
    return o ? o.n : (S.swaps && S.swaps[id] && S.swaps[id].n) || EX[id].n;
  };
  const cueOf = (id) =>
    oneSw(id)
      ? "Busy-gym swap for today only. Same sets, reps and RIR as the plan."
      : S.swaps && S.swaps[id]
        ? "Your pick. Same sets, reps and RIR as the plan."
        : EX[id].cue;
  const QD = "vastus lateralis, vastus medialis, vastus intermedius";
  const TG = {
    "Hack squat": ["Quads", QD + "; rectus femoris less", "glutes, adductors"],
    "Pendulum squat": [
      "Quads",
      QD + "; rectus femoris less",
      "glutes, adductors",
    ],
    "Smith squat, heels elevated": ["Quads", QD, "glutes, adductors"],
    "Leg press": ["Quads", QD, "glutes, adductors"],
    "Bulgarian split squat": [
      "Quads and glutes",
      QD + ", gluteus maximus",
      "adductors",
    ],
    "Leg extension, seat reclined": [
      "Quads",
      "all four heads, including rectus femoris (stretched by the reclined seat)",
      "",
    ],
    "Sissy squat": [
      "Quads",
      "all four heads, rectus femoris in a long position",
      "",
    ],
    "Lying leg curl": [
      "Hamstrings",
      "biceps femoris (long and short heads), semitendinosus, semimembranosus",
      "calves (gastrocnemius)",
    ],
    "Seated leg curl": [
      "Hamstrings",
      "biceps femoris (long and short heads), semitendinosus, semimembranosus, in a stretched position",
      "calves (gastrocnemius)",
    ],
    "Nordic curl": [
      "Hamstrings",
      "biceps femoris, semitendinosus, semimembranosus",
      "",
    ],
    "Romanian deadlift, straps": [
      "Hamstrings and glutes",
      "biceps femoris long head, semitendinosus, semimembranosus, gluteus maximus",
      "adductor magnus, spinal erectors",
    ],
    "Stiff-leg deadlift": [
      "Hamstrings and glutes",
      "biceps femoris long head, semitendinosus, semimembranosus, gluteus maximus",
      "adductor magnus, spinal erectors",
    ],
    "45° back extension, hamstring bias": [
      "Hamstrings and glutes",
      "hamstrings, gluteus maximus",
      "spinal erectors",
    ],
    "Incline DB press, 30°": [
      "Chest, upper emphasis",
      "pectoralis major, clavicular (upper) and sternal heads",
      "front delts, triceps",
    ],
    "Machine press, 15° incline": [
      "Chest",
      "pectoralis major, sternal and clavicular heads",
      "front delts, triceps",
    ],
    "Smith low-incline press": [
      "Chest",
      "pectoralis major, sternal and clavicular heads",
      "front delts, triceps",
    ],
    "Incline machine press": [
      "Chest, upper emphasis",
      "pectoralis major, clavicular and sternal heads",
      "front delts, triceps",
    ],
    "Flat DB press": [
      "Chest",
      "pectoralis major, sternal (mid and lower) head",
      "front delts, triceps",
    ],
    "Pec deck": [
      "Chest",
      "pectoralis major, sternal and clavicular heads",
      "front delts",
    ],
    "Cable fly": [
      "Chest",
      "pectoralis major, sternal and clavicular heads",
      "front delts",
    ],
    "DB fly": [
      "Chest",
      "pectoralis major, sternal and clavicular heads",
      "front delts",
    ],
    "Low-to-high cable fly": [
      "Chest, upper emphasis",
      "pectoralis major, clavicular head",
      "front delts",
    ],
    "Lat pulldown": [
      "Back, width",
      "latissimus dorsi, teres major",
      "rear delts, rhomboids, lower traps, biceps, brachialis",
    ],
    "Neutral-grip pulldown": [
      "Back, width",
      "latissimus dorsi, teres major",
      "rhomboids, lower traps, biceps, brachialis",
    ],
    "Pull-up": [
      "Back, width",
      "latissimus dorsi, teres major",
      "rhomboids, lower traps, biceps, brachialis",
    ],
    "Single-arm lat pulldown": [
      "Back, width",
      "latissimus dorsi, teres major, with a longer stretch",
      "biceps, brachialis",
    ],
    "Straight-arm pulldown": [
      "Lats",
      "latissimus dorsi, teres major",
      "triceps long head (stabilizing)",
    ],
    "Cable pullover": [
      "Lats",
      "latissimus dorsi, teres major",
      "triceps long head (stabilizing)",
    ],
    "Chest-supported row": [
      "Back, lats",
      "latissimus dorsi, teres major, rhomboids, middle traps",
      "rear delts, biceps",
    ],
    "Seated cable row": [
      "Back",
      "latissimus dorsi, rhomboids, middle traps",
      "rear delts, biceps",
    ],
    "Single-arm DB row": [
      "Back",
      "latissimus dorsi, rhomboids, middle traps",
      "rear delts, biceps",
    ],
    "T-bar row, chest supported": [
      "Back",
      "latissimus dorsi, rhomboids, middle traps",
      "rear delts, biceps",
    ],
    "Single-arm cable row": [
      "Back, lats",
      "latissimus dorsi, teres major, rhomboids",
      "rear delts, biceps",
    ],
    "Upper-back machine, elbows wide": [
      "Upper back and rear delts",
      "rhomboids, middle and lower traps, posterior deltoid",
      "teres major, biceps",
    ],
    "Wide-grip chest-supported row": [
      "Upper back and rear delts",
      "rhomboids, middle traps, posterior deltoid",
      "lats, biceps",
    ],
    "Reverse pec deck": [
      "Rear delts",
      "posterior deltoid",
      "middle traps, rhomboids, infraspinatus",
    ],
    "Rear-delt cable fly": [
      "Rear delts",
      "posterior deltoid",
      "middle traps, rhomboids, infraspinatus",
    ],
    "Cable lateral raise": [
      "Side delts",
      "lateral deltoid",
      "upper traps, supraspinatus",
    ],
    "DB lateral raise": [
      "Side delts",
      "lateral deltoid",
      "upper traps, supraspinatus",
    ],
    "Machine lateral raise": [
      "Side delts",
      "lateral deltoid",
      "upper traps, supraspinatus",
    ],
    "Lean-away DB lateral raise": [
      "Side delts",
      "lateral deltoid, in a longer position",
      "upper traps, supraspinatus",
    ],
    "Single-arm overhead cable extension": [
      "Triceps, long head emphasis",
      "triceps long head (stretched), lateral and medial heads",
      "",
    ],
    "EZ-bar lying extension": [
      "Triceps",
      "triceps long head, lateral and medial heads",
      "",
    ],
    "Rope overhead extension": [
      "Triceps, long head emphasis",
      "triceps long head (stretched), lateral and medial heads",
      "",
    ],
    "Cable pushdown": [
      "Triceps",
      "triceps lateral and medial heads; long head less",
      "",
    ],
    "Rope pushdown": [
      "Triceps",
      "triceps lateral and medial heads; long head less",
      "",
    ],
    "Machine dip": [
      "Triceps",
      "all three triceps heads",
      "lower chest, front delts",
    ],
    "Behind-the-back cable curl": [
      "Biceps, long head emphasis",
      "biceps brachii long head (stretched) and short head",
      "brachialis, brachioradialis",
    ],
    "Bayesian cable curl": [
      "Biceps, long head emphasis",
      "biceps brachii long head (stretched) and short head",
      "brachialis, brachioradialis",
    ],
    "Incline DB curl": [
      "Biceps, long head emphasis",
      "biceps brachii long head (stretched) and short head",
      "brachialis",
    ],
    "Standing DB curl": [
      "Biceps",
      "biceps brachii long and short heads",
      "brachialis, brachioradialis",
    ],
    "EZ-bar curl": [
      "Biceps",
      "biceps brachii long and short heads",
      "brachialis, brachioradialis",
    ],
    "Cable curl": [
      "Biceps",
      "biceps brachii long and short heads",
      "brachialis, brachioradialis",
    ],
    "Preacher curl": [
      "Biceps, short head emphasis",
      "biceps brachii (stretched at the bottom), brachialis",
      "brachioradialis",
    ],
    "Hammer curl": [
      "Brachialis and forearm",
      "brachialis, brachioradialis",
      "biceps brachii",
    ],
    "Cable crunch": ["Abs", "rectus abdominis", "obliques"],
    "Machine crunch": ["Abs", "rectus abdominis", "obliques"],
    "Hanging leg raise": [
      "Abs",
      "rectus abdominis (lower fibers)",
      "hip flexors (iliopsoas), obliques",
    ],
  };
  const TGM = {
    chest: ["Chest", "pectoralis major", ""],
    back: ["Back", "latissimus dorsi, rhomboids, traps", ""],
    delts: ["Side delts", "lateral deltoid", ""],
    biceps: ["Biceps", "biceps brachii, brachialis", ""],
    triceps: ["Triceps", "triceps brachii", ""],
    rear: [
      "Rear delts and upper back",
      "posterior deltoid, rhomboids, traps",
      "",
    ],
    quads: ["Quads", "quadriceps", ""],
    hams: ["Hamstrings", "hamstrings", ""],
    abs: ["Abs", "rectus abdominis", ""],
  };
  const tgOf = (id) => {
    const n = nm(id),
      t = TG[n] || TG[EX[id].n.replace(/ \(anchor\)$/, "")] || TGM[EX[id].m];
    return (oneSw(id) || (S.swaps && S.swaps[id])) && !TG[n]
      ? TGM[EX[id].m]
      : t;
  };
  const tgText = (id) => {
    const [g, ex, also] = tgOf(id);
    return (
      "Targets " + g + ": " + ex + (also ? ". Also works: " + also : "") + "."
    );
  };
  const PH = {
    idle: "Not started",
    return: "Return phase",
    base: "Calibration cycle",
    ramp: "Ramp",
    deload: "Deload",
    done: "Test complete · holding",
  };

  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const pad = (n) => String(n).padStart(2, "0");
  const today = () => {
    const d = new Date();
    return (
      d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate())
    );
  };
  const pd = (s) => {
    const [a, b, c] = String(s).split("-").map(Number);
    return new Date(a, b - 1, c);
  };
  const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const days = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
  const n0 = (v) => {
    const x = parseFloat(String(v).replace(",", "."));
    return isFinite(x) ? x : 0;
  };
  const rnd = (w, inc) => Math.round(w / inc) * inc;
  const fmt = (w) => (+w.toFixed(2)).toString();
  const LS = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k);
        return v ? JSON.parse(v) : d;
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {}
    },
  };
  const fresh = () => ({
    v: 1,
    phase: "idle",
    block: 1,
    cycleNo: 1,
    cycleId: 1,
    cycleDone: [],
    returnLeft: 0,
    extras: { chest: 0, back: 0, delts: 0, biceps: 0, triceps: 0 },
    warn: {},
    limited: {},
    ceil: { 1: {}, 2: {} },
    prevAnch: {},
    cycles: [],
    lastAt: null,
    startedAt: null,
    dismissAt: null,
  });
  let S = fresh();
  let SES = [],
    BODY = [],
    DAYS = [],
    PHOTOS = [];
  const UIP = { pose: "front", cpose: "frontlat", ca: "", cb: "", msg: "" };
  let DR = LS.get("vt_draft", { sel: null, s: {} });
  let chain = Promise.resolve(),
    syncErr = false,
    loaded = false,
    LASTEXP = null,
    PERSIST = null,
    STORE_ERR = "";

  // IndexedDB: one store each for state, sessions, body, days, photos (JPEG blobs), plus kv for device-only settings.
  const IDB = {
    db: null,
    open() {
      return new Promise((res, rej) => {
        const r = indexedDB.open("liftlab", 1);
        r.onupgradeneeded = () => {
          const d = r.result;
          for (const s of ["state", "sessions", "body", "days", "photos", "kv"])
            if (!d.objectStoreNames.contains(s)) d.createObjectStore(s);
        };
        r.onsuccess = () => {
          IDB.db = r.result;
          res(r.result);
        };
        r.onerror = () => rej(r.error);
        r.onblocked = () =>
          rej(new Error("Database blocked: close other LiftLab tabs"));
      });
    },
    tx(st, mode, fn) {
      return new Promise((res, rej) => {
        if (!IDB.db) return rej(new Error("Database not open"));
        const t = IDB.db.transaction(st, mode);
        let out;
        const r = fn(t.objectStore(st));
        if (r)
          r.onsuccess = () => {
            out = r.result;
          };
        t.oncomplete = () => res(out);
        t.onerror = t.onabort = () =>
          rej(t.error || new Error("Transaction failed"));
      });
    },
    get(st, k) {
      return IDB.tx(st, "readonly", (s) => s.get(k));
    },
    all(st) {
      return IDB.tx(st, "readonly", (s) => s.getAll());
    },
    put(st, k, v) {
      return IDB.tx(st, "readwrite", (s) => s.put(v, k));
    },
    del(st, k) {
      return IDB.tx(st, "readwrite", (s) => s.delete(k));
    },
    clear(st) {
      return IDB.tx(st, "readwrite", (s) => s.clear());
    },
  };
  function qw(fn) {
    chain = chain
      .then(fn)
      .then(() => {
        if (syncErr) {
          syncErr = false;
          setStatus();
        }
      })
      .catch((e) => {
        console.error(e);
        syncErr = true;
        setStatus();
      });
    return chain;
  }
  const plain = (o) => JSON.parse(JSON.stringify(o));
  function dbw(st, id, obj) {
    const o = plain(obj);
    return qw(() => IDB.put(st, id, o));
  }
  function dbd(st, id) {
    return qw(() => IDB.del(st, id));
  }
  const kvGet = (k) => IDB.get("kv", k).catch(() => undefined);
  const kvSet = (k, v) => qw(() => IDB.put("kv", k, v));
  function saveState() {
    dbw("state", "S", S);
  }
  function saveSes(s) {
    dbw("sessions", s.id, s);
  }
  function saveBody(b) {
    dbw("body", b.id, b);
  }
  function saveDraft() {
    LS.set("vt_draft", DR);
  }
  function saveDay(d) {
    DAYS = DAYS.filter((x) => x.id !== d.id);
    DAYS.push(d);
    dbw("days", d.id, d);
  }
  // Test rules that the coach may only change when "Allow rule edits" is on. Defaults = the volume test as designed.
  const RULES0 = {
    step: { chest: 2, back: 2, delts: 2, biceps: 1, triceps: 1 },
    painMin: 3,
    limits: 2,
    cycles: { 1: 6, 2: 5 },
  };
  const RU = () => {
    const r = S.rules || {};
    return {
      step: Object.assign({}, RULES0.step, r.step),
      painMin: r.painMin ?? RULES0.painMin,
      limits: r.limits ?? RULES0.limits,
      cycles: Object.assign({}, RULES0.cycles, r.cycles),
    };
  };
  const shortFor = (k) =>
    S.short && S.short.date === today() && S.short.k === k ? S.short : null;
  const RW = {
    planned: "planned",
    sick: "sick",
    busy: "busy",
    tired: "sore or tired",
    other: "other",
  };
  function dayType(date) {
    const r = DAYS.find((x) => x.date === date);
    if (r) return r;
    if (SES.some((x) => x.date === date))
      return { date, type: "workout", why: "", auto: 1 };
    return null;
  }
  const dayLabel = (d) =>
    !d
      ? "not set"
      : d.type === "workout"
        ? "workout"
        : "rest" + (d.why ? " (" + RW[d.why] + ")" : "");

  const est = (l) => {
    let t = 5,
      first = true;
    for (const [id, s] of l) {
      if (!s) continue;
      const e = EX[id];
      t += 1;
      if (e.t === "c") {
        t += first ? 4 : 1.5;
        first = false;
        t += s * 3.75;
      } else t += s * 2.5;
    }
    return Math.round(t);
  };
  const baseVol = (m) =>
    Object.values(BASE)
      .flat()
      .filter((r) => EX[r[0]].m === m)
      .reduce((a, r) => a + r[1], 0);
  function basePlan(ex) {
    const P = {};
    for (const k in BASE) P[k] = BASE[k].map((r) => [r[0], r[1]]);
    for (const m of PRI) {
      let n = ex[m] || 0;
      while (n < 0) {
        const all = [];
        for (const k of ["L1", "U1", "L2", "U2"])
          for (const r of P[k]) if (EX[r[0]].m === m && r[1] > 1) all.push(r);
        if (!all.length) break;
        all.sort((a, b) => b[1] - a[1]);
        all[0][1]--;
        n++;
      }
    }
    return P;
  }
  function planFrom(place, ex) {
    const P = basePlan(ex),
      capped = {};
    for (const m of PRI) {
      for (const [k, id] of place[m] || []) {
        if (!P[k] || !EX[id]) continue;
        const r = P[k].find((x) => x[0] === id);
        if (r) r[1]++;
        else P[k].push([id, 1]);
      }
      const c = Math.max(0, ex[m] || 0) - (place[m] || []).length;
      if (c > 0) capped[m] = c;
    }
    return { P, capped };
  }
  function fits(l, id) {
    const t = l.map((r) => [r[0], r[1]]);
    const r = t.find((x) => x[0] === id);
    if (r) r[1]++;
    else t.push([id, 1]);
    return est(t) <= 60;
  }
  function syncPlace() {
    S.place = S.place || {};
    for (const m of PRI) {
      const a = (S.place[m] = (S.place[m] || []).filter(
        (u) => EX[u[1]] && (u[0] !== "D6" || S.allowD6),
      ));
      const want = Math.max(0, S.extras[m] || 0);
      while (a.length > want) a.pop();
    }
    let more = true;
    while (more) {
      more = false;
      for (const m of PRI) {
        if (S.place[m].length >= Math.max(0, S.extras[m] || 0)) continue;
        const { P } = planFrom(S.place, S.extras);
        let u = null;
        for (const [k, id, cap] of CAND[m]) {
          const cur = (P[k].find((x) => x[0] === id) || [0, 0])[1];
          if (cur < cap && fits(P[k], id)) {
            u = [k, id];
            break;
          }
        }
        if (!u && fits(P.D5, D5X[m])) u = ["D5", D5X[m]];
        if (!u && S.allowD6 && fits(P.D6, D6X[m])) u = ["D6", D6X[m]];
        if (u) {
          S.place[m].push(u);
          more = true;
        }
      }
    }
  }
  function buildPlan() {
    syncPlace();
    return planFrom(S.place, S.extras);
  }
  const volOf = (P, m) =>
    Object.values(P)
      .flat()
      .filter((r) => EX[r[0]].m === m)
      .reduce((a, r) => a + r[1], 0);
  const plus2 = { 0: "2", "0–1": "2–3", 1: "3", "1–2": "3–4", 2: "4" };
  const exTgt = (id) => {
    const e = EX[id],
      o = S.exOverrides && S.exOverrides[id];
    return {
      r: o && Array.isArray(o.r) && o.r.length === 2 ? o.r : e.r,
      rir: o && o.rir != null && o.rir !== "" ? String(o.rir) : e.rir,
    };
  };
  function rows(k, plan, raw) {
    const sh = raw ? null : shortFor(k);
    return (plan || buildPlan(S.extras)).P[k]
      .filter((r) => r[1] > 0)
      .map(([id, s]) => {
        const e = EX[id],
          t = exTgt(id);
        let sets = s,
          rir = t.rir,
          part = !!e.part;
        if (S.phase === "return") {
          sets = Math.min(s, 2);
          rir = plus2[t.rir] || t.rir;
          part = false;
        } else if (S.phase === "deload") {
          sets = Math.ceil(s / 2);
          rir = "3–4";
          part = false;
        }
        return { id, e, sets, rir, r: t.r, part };
      })
      .map((r) => {
        if (sh && sh.sets[r.id] != null)
          r.sets = Math.min(r.sets, sh.sets[r.id]);
        return r;
      })
      .filter((r) => r.sets > 0);
  }
  function cycleOrder() {
    const o = ["L1", "U1", "L2", "U2"];
    if (S.phase !== "return") {
      const P = buildPlan().P;
      if (P.D5.some((r) => r[1] > 0)) o.push("D5");
      if (P.D6.some((r) => r[1] > 0)) o.push("D6");
    }
    return o;
  }
  function lastLog(id, skipReturn) {
    const l = [...SES].sort((a, b) => b.ts - a.ts);
    const name = nm(id);
    let fallback = null;
    for (const s of l) {
      const e = s.ex.find((x) => x.id === id && (x.n || EX[id].n) === name);
      if (e && e.sets.some((x) => x.w > 0 && x.r > 0)) {
        if (!fallback) fallback = e;
        if (!skipReturn || s.phase !== "return") return e;
      }
    }
    return fallback;
  }
  function suggest(id, rir) {
    const e = EX[id], tr = exTgt(id).r;
    const last = lastLog(id, S.phase === "return");
    if (!last)
      return "No history yet: pick a weight you can do for " + tr[0] + "–" + tr[1] + " reps at RIR " + rir + ".";
    const sets = last.sets.filter((x) => x.w > 0 && x.r > 0);
    if (!sets.length)
      return "No history yet: pick a weight you can do for " + tr[0] + "–" + tr[1] + " reps at RIR " + rir + ".";
    const sameW = sets.every((x) => x.w === sets[0].w);
    const upW = (w) => rnd(w + Math.max(e.inc, w * 0.025), e.inc);
    if (S.phase === "return") {
      if (sameW) {
        const w = sets[0].w;
        return "About " + fmt(rnd(w * 0.9, e.inc)) + " kg (90% of last " + fmt(w) + " kg). Stop early.";
      }
      return "About " + sets.map((s, i) => "S" + (i + 1) + ": " + fmt(rnd(s.w * 0.9, e.inc)) + " kg").join(" · ") + " (90% of last). Stop early.";
    }
    if (S.phase === "deload") {
      if (sameW) return fmt(sets[0].w) + " kg, stopping at RIR 3–4.";
      return sets.map((s, i) => "S" + (i + 1) + ": " + fmt(s.w) + " kg").join(" · ") + ", stopping at RIR 3–4.";
    }
    const allTop = sets.every((x) => x.r >= tr[1]);
    const anyTop = sets.some((x) => x.r >= tr[1]);
    if (sameW && allTop) {
      return "Go up to " + fmt(upW(sets[0].w)) + " kg. You hit the top of the range last time (" + sets.map((x) => x.r).join(", ") + ").";
    }
    if (sameW && !anyTop) {
      return fmt(sets[0].w) + " kg. Beat last time: " + sets.map((x) => x.r).join(", ") + " reps (max " + tr[1] + ").";
    }
    return sets.map((s, i) => {
      if (s.r >= tr[1]) return "S" + (i + 1) + ": up to " + fmt(upW(s.w)) + " kg (hit " + s.r + ")";
      if (s.r === tr[1] - 1) return "S" + (i + 1) + ": " + fmt(s.w) + " kg, aim " + tr[1];
      return "S" + (i + 1) + ": " + fmt(s.w) + " kg, beat " + s.r + " (max " + tr[1] + ")";
    }).join(" · ");
  }
  function sugW(id) {
    const e = EX[id], tr = exTgt(id).r;
    const last = lastLog(id, S.phase === "return");
    if (!last) return null;
    const sets = last.sets.filter((x) => x.w > 0 && x.r > 0);
    if (!sets.length) return null;
    const w = sets[0].w;
    if (S.phase === "return") return rnd(w * 0.9, e.inc);
    if (S.phase === "deload") return w;
    if (sets[0].r >= tr[1]) return rnd(w + Math.max(e.inc, w * 0.025), e.inc);
    return w;
  }

  function warmText(id, first, w) {
    if (!w || w <= 0)
      return "Warm-up: type your first set weight and the ramp-up sets appear here.";
    const e = EX[id];
    const sch = first
      ? [
          [0.5, 8],
          [0.7, 4],
          [0.85, 2],
        ]
      : [
          [0.6, 5],
          [0.8, 2],
        ];
    const out = [];
    for (const [p, r] of sch) {
      const x = Math.max(e.inc, Math.round((w * p) / e.inc) * e.inc);
      if (x >= w) continue;
      if (out.length && out.at(-1)[0] === x) continue;
      out.push([x, r]);
    }
    return out.length
      ? "Warm-up: " +
          out.map(([x, r]) => fmt(x) + " kg × " + r).join(" → ") +
          ", then " +
          fmt(w) +
          " kg working sets. Rest about 1 min between them."
      : "Warm-up: one easy set of 8 with a light weight is enough here.";
  }
  function cmp(p, c) {
    if (!p || !c || !p.reps.length || !c.reps.length) return "n/a";
    const wOf = (x, i) => (x.ws && x.ws[i] > 0 ? x.ws[i] : x.w);
    const n = Math.min(2, p.reps.length, c.reps.length);
    const flatW = (x) => { const w0 = wOf(x, 0); for (let i = 1; i < n; i++) if (wOf(x, i) !== w0) return false; return true; };
    if (flatW(p) && flatW(c) && wOf(p, 0) === wOf(c, 0)) {
      const sm = (a) => a.slice(0, n).reduce((x, y) => x + y, 0);
      const d = sm(c.reps) - sm(p.reps);
      return d >= 1 ? "up" : d <= -(n + 1) ? "down" : "same";
    }
    const e = (x) => {
      const m = Math.min(2, x.reps.length);
      let sum = 0;
      for (let i = 0; i < m; i++) sum += wOf(x, i) * (1 + x.reps[i] / 30);
      return sum / m;
    };
    const q = e(c) / e(p);
    return q > 1.01 ? "up" : q < 0.96 ? "down" : "same";
  }

  function endCycle() {
    const cs = SES.filter((s) => s.cyc === S.cycleId);
    const plan = buildPlan(S.extras);
    const anchors = {},
      sore = {},
      pain = {},
      vol = {};
    for (const m of PRI) {
      vol[m] = volOf(plan.P, m);
      const a = ANCH[m];
      const an = (e) => e.id === a && (e.n || EX[a].n) === nm(a);
      const s = [...cs].sort((x, y) => y.ts - x.ts).find((x) => x.ex.some(an));
      if (s) {
        const sets = s.ex.find(an).sets.filter((x) => x.w > 0 && x.r > 0);
        if (sets.length)
          anchors[m] = { w: sets[0].w, reps: sets.map((x) => x.r), ws: sets.map((x) => x.w) };
      }
      sore[m] = Math.max(0, ...cs.map((x) => (x.sore || {})[m] || 0));
      pain[m] = Math.max(
        0,
        ...cs.flatMap((x) =>
          x.ex
            .filter((e) => EX[e.id] && EX[e.id].m === m)
            .map((e) => e.pain || 0),
        ),
      );
    }
    const ds = cs.map((x) => x.date).sort();
    const from = ds[0] || today();
    let rd = 0;
    for (let i = 0; i <= days(from, today()); i++) {
      const dd = addD(pd(from), i);
      const k =
        dd.getFullYear() +
        "-" +
        pad(dd.getMonth() + 1) +
        "-" +
        pad(dd.getDate());
      const t = dayType(k);
      if (t && t.type === "rest") rd++;
    }
    const rec = {
      id: S.cycleId,
      phase: S.phase,
      block: S.block,
      n: S.cycleNo,
      date: today(),
      from,
      span: days(from, today()) + 1,
      rest: rd,
      vol,
      capped: plan.capped,
      anchors,
      sore,
      pain,
      dec: {},
    };
    if (S.phase === "return") {
      S.returnLeft--;
      if (S.returnLeft <= 0) S.phase = "base";
    } else if (S.phase === "base" || S.phase === "ramp") {
      for (const m of PRI) {
        const perf = cmp(S.prevAnch[m], anchors[m]);
        const sig = [];
        S.flat = S.flat || {};
        if (perf === "same") S.flat[m] = (S.flat[m] || 0) + 1;
        else if (perf !== "n/a") S.flat[m] = 0;
        if (perf === "down") sig.push("performance down");
        if (perf === "same" && S.flat[m] >= 2)
          sig.push("no progress " + S.flat[m] + " cycles in a row");
        if (pain[m] >= RU().painMin) sig.push("joint pain " + pain[m] + "/10");
        let act;
        const st = RU().step[m];
        if (S.limited[m]) act = "hold: limit already found";
        else if (!anchors[m]) act = "hold: no anchor-lift data";
        else if (sig.length) {
          if (S.warn[m]) {
            S.ceil[S.block][m] = vol[m];
            S.good = S.good || { 1: {}, 2: {} };
            S.good[S.block][m] = (S.clean || {})[m] || null;
            S.extras[m] -= st;
            S.limited[m] = true;
            S.warn[m] = false;
            act = "limit found at " + vol[m] + " sets: drop " + st;
          } else {
            S.warn[m] = true;
            act = "hold: first warning";
          }
        } else if (plan.capped[m]) {
          S.warn[m] = false;
          act = "hold: time-capped";
        } else {
          S.warn[m] = false;
          S.extras[m] += st;
          act = "add " + st;
        }
        if (act.startsWith("add") || act.includes("time-capped")) {
          S.clean = S.clean || {};
          S.clean[m] = vol[m];
        }
        let note = '';
        if (S.prevAnch[m] && anchors[m] && S.prevAnch[m].w !== anchors[m].w && Math.abs(anchors[m].w - S.prevAnch[m].w) / S.prevAnch[m].w > 0.08 && perf === 'down') note = 'big weight jump (>8%) — check if reps just needed time to settle';
        if (sig.length === 1 && sig[0] === 'performance down') {
          const othUp = cs.some((sx) => sx.ex.some((ex) => { if (!EX[ex.id] || EX[ex.id].m !== m || ex.id === ANCH[m]) return false; const nm0 = ex.n || EX[ex.id].n; const curS = ex.sets.filter((z) => z.w > 0 && z.r > 0); if (!curS.length) return false; const pSes = [...SES].filter((ps) => ps.cyc !== S.cycleId && ps.ts < sx.ts).sort((x, y) => y.ts - x.ts).find((ps) => ps.ex.some((pe) => pe.id === ex.id && (pe.n || EX[pe.id].n) === nm0)); if (!pSes) return false; const prevS = pSes.ex.find((pe) => pe.id === ex.id && (pe.n || EX[pe.id].n) === nm0).sets.filter((z) => z.w > 0 && z.r > 0); if (!prevS.length) return false; return cmp({ w: prevS[0].w, reps: prevS.map((z) => z.r), ws: prevS.map((z) => z.w) }, { w: curS[0].w, reps: curS.map((z) => z.r), ws: curS.map((z) => z.w) }) === 'up'; }));
          if (othUp) note = (note ? note + '; ' : '') + 'secondary lift went up — check if anchor had an off day';
        }
        rec.dec[m] = note ? { perf, sig, act, note } : { perf, sig, act };
      }
      S.prevAnch = Object.assign({}, S.prevAnch, anchors);
      S.cycleNo++;
      const lim = PRI.filter((m) => S.limited[m]).length;
      if (lim >= RU().limits || S.cycleNo > RU().cycles[S.block])
        S.phase = "deload";
      else S.phase = "ramp";
    } else if (S.phase === "deload") {
      if (S.block === 1) {
        S.block = 2;
        for (const m of PRI) {
          const top = S.ceil[1][m] || baseVol(m) + S.extras[m];
          S.extras[m] = Math.max(0, top - 2 * RU().step[m] - baseVol(m));
          S.limited[m] = false;
          S.warn[m] = false;
        }
        S.flat = {};
        S.clean = {};
        S.cycleNo = 1;
        S.phase = "base";
        S.prevAnch = {};
      } else S.phase = "done";
    }
    S.cycles.push(rec);
    S.cycleId++;
    S.cycleDone = [];
    return rec;
  }

  function setStatus() {
    const el = $("#status");
    if (S.phase === "idle") {
      el.textContent = "Not started. Choose how to begin below.";
      return;
    }
    let t = PH[S.phase];
    if (S.phase === "return")
      t +=
        " · " +
        S.returnLeft +
        " cycle" +
        (S.returnLeft === 1 ? "" : "s") +
        " left";
    else if (S.phase !== "done")
      t += " · block " + S.block + ", cycle " + S.cycleNo;
    t +=
      " · " +
      (STORE_ERR
        ? "storage unavailable: " + STORE_ERR
        : syncErr
          ? "save problem: export a backup now"
          : "saved on this device");
    el.textContent = t;
  }
  function drawBar() {
    const idle = S.phase === "idle";
    const o = idle ? ["L1", "U1", "L2", "U2"] : cycleOrder();
    const next = o.find((k) => !S.cycleDone.includes(k));
    const h = { L1: 112, U1: 96, L2: 112, U2: 96, D5: 80, D6: 80 };
    $("#bar").innerHTML =
      '<div class="rod"></div><div class="collar"></div><div class="plates">' +
      o
        .map((k) => {
          const done = S.cycleDone.includes(k),
            nx = !idle && k === next;
          return `<div class="plate ${done ? "done" : ""} ${nx ? "next" : ""}" style="--pc:${SC[k]};height:${h[k]}px"><span class="pk">${k}</span><span class="ps">${done ? "Done" : nx ? "Next" : "To do"}</span></div>`;
        })
        .join("") +
      "</div>";
    const n = o.filter((k) => S.cycleDone.includes(k)).length;
    $("#cyc").textContent = idle
      ? "Each plate is one session of a cycle. Start below to begin."
      : n === 0 && !next
        ? ""
        : "This cycle: " +
          n +
          " of " +
          o.length +
          " sessions done" +
          (next ? " · next: " + SN[next] : "");
  }

  const V = {};
  V.today = () => {
    if (S.phase === "idle")
      return `<section class="card"><h2>Ready when you are</h2><p>Pick how you're starting. You can start a return phase later from the Data tab, and the app offers one when you've been away a week or more.</p><div class="row"><button class="btn pri" data-act="startReturn">I'm coming back from a break</button><button class="btn" data-act="startNow">Start the test now</button></div><p class="mut small">A return phase is 2 cycles at fewer sets and +2 RIR. A cycle is one pass through L1, U1, L2 and U2, in any order and over however many days it takes.</p></section>`;
    let h = "";
    if (
      S.lastAt &&
      days(S.lastAt, today()) >= 7 &&
      S.phase !== "return" &&
      !(S.dismissAt && S.dismissAt >= S.lastAt)
    )
      h += `<section class="card banner"><h3>${days(S.lastAt, today())} days since your last session</h3><p>Start a return phase so the break doesn't skew your test data?</p><div class="row"><button class="btn pri" data-act="startReturn">Start return phase</button><button class="btn" data-act="dismiss">No, carry on</button></div></section>`;
    if (expDue())
      h += `<section class="card banner"><h3>Back up your data</h3><p>${LASTEXP ? "Your last backup was " + days(ymd(new Date(LASTEXP)), today()) + " days ago." : "You haven't exported a backup yet."} Everything lives on this phone, so a backup file is your safety net.</p><div class="row"><button class="btn pri" data-act="exportBak">Export backup file</button></div></section>`;
    const td = dayType(today());
    if (!td)
      h += `<section class="card"><h3>Today: workout or rest?</h3><p class="mut small">One tap a day. Logging a session marks the day as a workout automatically.</p><div class="row"><button class="btn pri" data-day="${today()}" data-t="workout">Workout day</button>${Object.entries(
        RW,
      )
        .map(
          ([k, v]) =>
            `<button class="btn" data-day="${today()}" data-t="rest" data-why="${k}">Rest: ${v}</button>`,
        )
        .join("")}</div></section>`;
    else
      h += `<p class="mut small" style="margin:0 0 12px">Today is logged as <b>${esc(dayLabel(td))}</b>. <button class="btn" style="min-height:36px;padding:2px 10px" data-dayedit="${today()}">Change</button></p>`;
    const bw = bwAdvice();
    if (bw && bw.prompt)
      h += `<section class="card banner"><h3>Bodyweight</h3><p>${esc(bw.prompt)}</p></section>`;
    const order = cycleOrder();
    const left = order.filter((k) => !S.cycleDone.includes(k));
    let k = DR.sel && left.includes(DR.sel) ? DR.sel : left[0];
    DR.sel = k;
    const plan = buildPlan(S.extras);
    const R = rows(k, plan);
    const d = DR.s[k] || (DR.s[k] = { sore: {}, ex: {}, pain: {}, note: "" });
    const mus = [...new Set(R.map((r) => r.e.m))];
    h += `<div class="row" style="margin-bottom:12px">${order.map((x) => `<button class="chip ${x === k ? "on" : ""} ${S.cycleDone.includes(x) ? "done" : ""}" data-sel="${x}" ${S.cycleDone.includes(x) ? "disabled" : ""}>${x}</button>`).join("")}</div>`;
    h += `<section class="card"><h2>${SN[k]}</h2><p class="mut">${R.length} exercises · ${R.reduce((a, r) => a + r.sets, 0)} working sets · about ${est(R.map((r) => [r.id, r.sets]))} min${S.phase === "return" ? " · return phase: fewer sets, RIR +2" : S.phase === "deload" ? " · deload: half sets, RIR 3–4" : ""}</p>${S.phase === "return" ? `<p class="small"><b>Return phase (${S.returnLeft} cycle${S.returnLeft === 1 ? "" : "s"} left).</b> Ready to push? <button class="btn" style="min-height:36px;padding:2px 10px" data-act="skipReturn">Skip to calibration</button></p>` : ""}${shortFor(k) ? `<p class="small"><b>Short session today (${shortFor(k).min} min).</b> Some sets were dropped; anchor lifts are kept. <button class="btn" style="min-height:36px;padding:2px 10px" data-act="cancelShort">Back to full session</button></p>` : ""}
<h3 style="margin-top:12px">Soreness check</h3><p class="mut small">How sore is each muscle right now? 0 fresh, 1 a little, 2 still sore. For the record only: it doesn't change your plan.</p><div class="sore">${mus.map((m) => `<span>${MUS[m].n}</span><div class="seg">${[0, 1, 2].map((v) => `<button data-sore="${m}" data-v="${v}" class="${d.sore[m] === v ? "on" : ""}" aria-label="${MUS[m].n} soreness ${v}">${v}</button>`).join("")}</div>`).join("")}</div></section>`;
    const firstC = (R.find((x) => x.e.t === "c") || {}).id;
    h += R.map((r) => {
      const st = d.ex[r.id] || [];
      let rs = "";
      const wu =
        r.e.t === "c"
          ? `<p class="wu" id="wu-${r.id}" data-first="${r.id === firstC ? 1 : 0}">${esc(warmText(r.id, r.id === firstC, n0((st[0] || {}).w) || sugW(r.id)))}</p>`
          : "";
      const lastSets = ((lastLog(r.id, S.phase === "return") || {}).sets || []).filter((x) => x.w > 0 && x.r > 0);
      for (let i = 0; i < r.sets; i++) {
        const s = st[i] || {};
        const ls = lastSets[i];
        if (ls) rs += `<div class="setlast">Last: ${fmt(ls.w)} kg × ${ls.r}${ls.q !== "" && ls.q != null ? " @" + esc(ls.q) + " RIR" : ""}</div>`;
        rs += `<div class="set ${s.ok ? "ok" : ""}"><span class="n">${i + 1}</span><input id="w-${r.id}-${i}" data-ex="${r.id}" data-i="${i}" data-f="w" data-auto="${s.auto ? "1" : ""}" inputmode="decimal" placeholder="kg" value="${esc(s.w ?? "")}"><input id="r-${r.id}-${i}" data-ex="${r.id}" data-i="${i}" data-f="r" inputmode="numeric" placeholder="reps" value="${esc(s.r ?? "")}"><input id="q-${r.id}-${i}" data-ex="${r.id}" data-i="${i}" data-f="q" inputmode="numeric" placeholder="RIR ${r.rir.split("–")[0]}" value="${esc(s.q ?? "")}"><button data-done="${r.id}" data-i="${i}">${s.ok ? "Done" : "Rest"}</button></div>`;
      }
      return `<article class="ex"><header><span class="dot" style="background:${MUS[r.e.m].c}"></span><h3>${esc(nm(r.id))}</h3>${oneSw(r.id) ? '<span class="tag" style="border-color:var(--yel)">Today only</span>' : ""}${ISANCH.has(r.id) ? '<span class="tag"' + (oneSw(r.id) ? ' style="margin-left:0"' : "") + ">Anchor</span>" : ""}<button class="btn" style="margin-left:${ISANCH.has(r.id) || oneSw(r.id) ? "0" : "auto"};min-height:36px;padding:4px 10px" data-swap="${r.id}">Change</button></header><p class="tgt"><b>${r.sets} × ${r.r[0]}–${r.r[1]}</b> · RIR ${r.rir} · rest ${r.e.t === "c" ? "3 min" : "2 min"}${r.part ? " · partials on last set" : ""}</p><p class="tg">${esc(tgText(r.id))}</p><p class="cue">${esc(cueOf(r.id))}</p><p class="sug">${esc(suggest(r.id, r.rir))}</p>${wu}${rs}<label class="exn">My notes<input id="n-${r.id}" data-exnote="${esc(nm(r.id))}" maxlength="200" placeholder="Machine settings, grip, cues" value="${esc((S.exnotes || {})[nm(r.id)] || "")}"></label><label class="pain">Joint pain (0–10) <select id="p-${r.id}" data-pain="${r.id}">${[...Array(11).keys()].map((v) => `<option ${(d.pain[r.id] || 0) === v ? "selected" : ""}>${v}</option>`).join("")}</select></label></article>`;
    }).join("");
    h += `<section class="card"><label class="field">Notes (optional)<textarea id="note" data-note="1" rows="2" style="min-height:60px">${esc(d.note)}</textarea></label>${S.phase === "base" || S.phase === "ramp" ? `<label class="row" style="margin-top:10px;flex-wrap:nowrap;gap:10px"><input type="checkbox" id="skipcyc" ${S.skipCycle === S.cycleId ? "checked" : ""} style="width:20px;height:20px;flex:none"><span class="small">Exclude this cycle from test decisions (illness, travel, very poor sleep)</span></label>` : ""}<div class="row" style="margin-top:12px"><button class="btn pri" data-act="finish">Finish ${k}</button><button class="btn" data-act="clearDraft">Clear inputs</button></div><p class="mut small">Your inputs are kept if you leave the page. Logging only the sets you did is fine.</p></section>`;
    return h;
  };

  const INDIR={incdb:{triceps:0.5},mpress:{triceps:0.5},lpd:{biceps:0.5},npd:{biceps:0.5},sap:{biceps:0.5},d5row:{biceps:0.5},csrow:{biceps:0.5,rear:0.5},scrow:{biceps:0.5,rear:0.5},d6row:{biceps:0.5,rear:0.5}};
const volFrac=(P,m)=>{let t=0;for(const arr of Object.values(P))for(const[id,s]of arr){if(!EX[id]||!s)continue;if(EX[id].m===m)t+=s;else if(INDIR[id]&&INDIR[id][m])t+=s*INDIR[id][m]}return +t.toFixed(1)};
const fSl=h=>typeof fmtSleep==='function'?fmtSleep(h):(h>0?h.toFixed(1)+' h':'–');
function sleepPts(){const b=[...BODY].filter(x=>x.sleep>0).sort((a,c)=>a.date<c.date?-1:1);return b.map(x=>{const t=pd(x.date).getTime();const win=b.filter(y=>{const d=(t-pd(y.date).getTime())/864e5;return d>=0&&d<7});return{t,v:+x.sleep,avg:win.reduce((a,y)=>a+ +y.sleep,0)/win.length,date:x.date}})}
const MEAS_K=[['waist','Waist'],['chest','Chest'],['shoulders','Shoulders'],['arms','Arms'],['thighs','Thighs']];
function latestMeas(){return[...BODY].filter(x=>x.meas&&Object.keys(x.meas).length).sort((a,b)=>a.date<b.date?1:-1)}
function measHTML(){const rows=latestMeas(),first=rows.at(-1),last=rows[0];
const sumLine=last?MEAS_K.filter(([k])=>last.meas[k]>0).map(([k,l])=>{const d=first&&first.date!==last.date&&first.meas[k]>0?+(last.meas[k]-first.meas[k]).toFixed(1):null;return l+' '+last.meas[k]+' cm'+(d!=null?' ('+(d>=0?'+':'')+d+')':'')}).join(' · '):'No measurements yet.';
const hist=rows.length?`<div class="scroll" style="margin-top:10px"><table><thead><tr><th>Date</th>${MEAS_K.map(([,l])=>`<th class="r">${l}</th>`).join('')}</tr></thead><tbody>${rows.slice(0,20).map(r=>`<tr><td style="white-space:nowrap">${esc(r.date)}</td>${MEAS_K.map(([k])=>`<td class="r">${r.meas[k]>0?esc(r.meas[k]):'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
return`<section class="card"><details><summary>Tape measurements (cm)</summary><p class="mut small" style="margin:8px 0">${esc(sumLine)}</p><div class="row" style="align-items:end"><label class="field">Date<input type="date" id="mdate" value="${today()}"></label>${MEAS_K.map(([k,l])=>`<label class="field">${l}<input id="m-${k}" inputmode="decimal" style="width:5.5em" placeholder="cm"></label>`).join('')}<button class="btn pri" data-act="addMeas">Save</button></div>${hist}</details></section>`}
function cycLowConf(c){return c&&(c.span>10||(c.avgSleep!=null&&c.avgSleep<6.5))}
function resultsHTML(){const hasAny=S.phase==='done'||PRI.some(m=>S.ceil[1][m]||S.ceil[2][m]);if(!hasAny)return'';
const G=S.good||{1:{},2:{}};const rowsH=PRI.map(m=>{const c1=S.ceil[1][m],c2=S.ceil[2][m],clean=(G[2]&&G[2][m])||(G[1]&&G[1][m])||(S.clean||{})[m]||null;
const pts=anchorPts(m);const pct=pts.length>=2?((pts.at(-1).v/pts[0].v-1)*100):null;
const hitC=S.cycles.filter(c=>c.dec&&c.dec[m]&&String(c.dec[m].act||'').startsWith('limit found'));
const low=hitC.some(cycLowConf);
let conf='No limit yet';if(c1&&c2){const df=Math.abs(c1-c2);conf=df===0?'Confirmed':df<=RU().step[m]?'Close (B1/B2)':'Differs (B1/B2)'}else if(c1||c2)conf='Single block';
if(low&&(c1||c2))conf+=' · low conf.';
return`<tr><td><span class="dot" style="background:${MUS[m].c};display:inline-block;margin-right:6px;vertical-align:-2px"></span>${MUS[m].n}</td><td class="r"><b>${clean||'–'}</b></td><td class="r">${c1||'–'}</td><td class="r">${c2||'–'}</td><td class="r">${pct==null?'–':(pct>=0?'+':'')+pct.toFixed(1)+'%'}</td><td>${conf}</td></tr>`}).join('');
const holdBtn=S.phase==='done'?`<div class="row" style="margin-top:10px"><button class="btn pri" data-act="holdClean">Set plan to Last clean</button></div><p class="mut small" style="margin:6px 0 0">Recommended weekly sets going forward are based on <b>Last clean</b> (highest volume with no warnings). Low confidence flags mean a limit cycle took over 10 days or averaged under 6.5 h sleep.</p>`:'<p class="mut small" style="margin:6px 0 0">Preview updates as Block 1 & 2 finish. Low confidence flags appear if a limit cycle took over 10 days or averaged under 6.5 h sleep.</p>';
return`<section class="card"><h2>${S.phase==='done'?'Volume test results':'Results so far'}</h2><div class="scroll"><table><thead><tr><th>Muscle</th><th class="r">Last clean</th><th class="r">B1</th><th class="r">B2</th><th class="r">Strength</th><th>Confidence</th></tr></thead><tbody>${rowsH}</tbody></table></div>${holdBtn}</section>`}
V.plan = () => {
    if (S.phase === "idle")
      return '<section class="card"><h2>Plan</h2><p>Start the program on the Today tab to see your weekly volume.</p></section>';
    const plan = buildPlan(S.extras);
    let h = resultsHTML() + `<section class="card"><h2>Weekly sets per muscle</h2><p class="mut small">Per cycle (about a week). A limit is where problems showed up. Last clean is the highest volume with no warning signs, usually the better estimate of what you can handle. The black tick marks the block 1 limit.</p><div class="scroll"><table><thead><tr><th>Muscle</th><th class="r">Start</th><th class="r">Now</th><th class="r">Frac.</th><th class="r">Limit B1</th><th class="r">Limit B2</th><th class="r">Last clean</th><th>Status</th></tr></thead><tbody>`;
    for (const m of [...PRI, ...FIXED]) {
      const now = volOf(plan.P, m),
        b = baseVol(m),
        c1 = S.ceil[1][m],
        c2 = S.ceil[2][m];
      const pri = PRI.includes(m);
      const st = !pri
        ? "fixed"
        : S.limited[m]
          ? "limit found"
          : S.warn[m]
            ? "warning"
            : plan.capped[m]
              ? "time-capped"
              : S.phase === "ramp" || S.phase === "base"
                ? "ramping"
                : "holding";
      h += `<tr><td>${MUS[m].n}<div class="vbar"><i style="width:${Math.min(100, (now / 24) * 100)}%;background:${MUS[m].c}"></i>${c1 ? `<b style="left:${Math.min(100, (c1 / 24) * 100)}%"></b>` : ""}</div></td><td class="r">${b}</td><td class="r"><b>${now}</b></td><td class="r">${volFrac(plan.P, m)}</td><td class="r">${c1 || "–"}</td><td class="r">${c2 || "–"}</td><td class="r">${(S.good && ((S.good[2] || {})[m] || (S.good[1] || {})[m])) || (S.clean || {})[m] || "–"}</td><td>${st}</td></tr>`;
    }
    h += "</tbody></table></div></section>";
    h +=
      '<section class="card"><h2>Sessions this cycle</h2>' +
      ["L1", "U1", "L2", "U2", "D5", "D6"]
        .filter((k) => plan.P[k].some((r) => r[1] > 0))
        .map((k) => {
          const R = rows(k, plan);
          return `<details ${k === "D5" ? "open" : ""}><summary>${SN[k]} · ${R.reduce((a, r) => a + r.sets, 0)} sets · about ${est(R.map((r) => [r.id, r.sets]))} min</summary><ul>${R.map((r) => `<li>${esc(nm(r.id))}:${r.sets} × ${r.r[0]}–${r.r[1]}, RIR ${r.rir}</li>`).join("")}</ul></details>`;
        })
        .join("") +
      (Object.keys(plan.capped).length
        ? `<p class="mut small">Time-capped: ${Object.entries(plan.capped)
            .map(([m, n]) => MUS[m].n + " +" + n)
            .join(
              ", ",
            )}. Every session is full, so those sets didn't fit${S.allowD6 ? "" : ". You can allow Day 6 on the Data tab"}.</p>`
        : "") +
      "</section>";
    h +=
      '<section class="card"><h2>Exercises</h2><p>To see or change exercises, open the <a href="#routine">Routine</a> tab.</p></section>';
    h +=
      '<section class="card"><h2>Cycle reports</h2>' +
      (S.cycles.length
        ? [...S.cycles].reverse().map(reportHTML).join("")
        : '<p class="mut">Your first report appears when you finish a full cycle.</p>') +
      "</section>";
    h += `<section class="card"><h2>The rules</h2><p class="small">After each calibration or ramp cycle, each priority muscle is checked against three warning signs: its anchor lift went down (3+ fewer reps over the first two sets at the same weight, or estimated strength below 96%), its anchor lift made no progress for 2 cycles in a row, or joint pain of ${RU().painMin}/10 or more. Soreness is logged for context but doesn't count. No warning: add sets (${PRI.map((m) => "+" + RU().step[m] + " " + MUS[m].n.toLowerCase()).join(", ")}). One warning: hold. The same muscle warning two cycles in a row: limit found, drop back and hold. Deload when ${RU().limits} muscles hit their limit or after ${RU().cycles[1]} cycles (${RU().cycles[2]} in block 2). Block 2 restarts each muscle below its limit and ramps again to confirm.</p>${S.rules && Object.keys(S.rules).length ? '<p class="small"><b>Rules edited by you.</b> See the change log on the Coach tab to undo.</p>' : ""}</section>`;
    return h;
  };
  function reportHTML(c) {
    const vols = PRI.map((m) => MUS[m].n + " " + c.vol[m]).join(" · ");
    return `<details><summary>${esc(c.date)} · ${PH[c.phase] || esc(c.phase)}${c.excluded ? " · excluded" : ""}${c.phase === "base" || c.phase === "ramp" ? " · B" + c.block + " cycle " + c.n : ""}</summary><p class="small mut">${c.span ? esc(c.span + " days (" + c.from + " to " + c.date + "), " + c.rest + " rest days logged · ") + (c.avgSleep != null ? "sleep " + fSl(c.avgSleep) + " · " : "") : ""}${esc(vols)}</p>${
      Object.keys(c.dec || {}).length
        ? `<div class="scroll"><table><thead><tr><th>Muscle</th><th>Anchor</th><th>Perf.</th><th class="r">Sore</th><th class="r">Pain</th><th>Decision</th></tr></thead><tbody>${PRI.map(
            (m) => {
              const a = c.anchors[m],
                d = c.dec[m] || {};
              return `<tr><td>${MUS[m].n}</td><td>${a ? esc(a.ws && a.ws.some((x) => x !== a.w) ? a.reps.map((r, i) => fmt(a.ws[i] || a.w) + "×" + r).join(", ") : fmt(a.w) + " kg × " + a.reps.join(", ")) : "–"}</td><td>${esc(d.perf || "")}</td><td class="r">${c.sore[m]}</td><td class="r">${c.pain[m]}</td><td>${esc(d.act || "")}${d.note ? `<div class="mut small">${esc(d.note)}</div>` : ""}</td></tr>`;
            },
          ).join("")}</tbody></table></div>`
        : c.excluded ? '<p class="small">Excluded from test decisions (bad week). No sets or limits changed.</p>' : '<p class="small">No changes this cycle.</p>'
    }</details>`;
  }

  function bwAdvice() {
    const b = [...BODY]
      .filter((x) => x.kg > 0)
      .sort((a, c) => (a.date < c.date ? -1 : 1));
    if (!b.length) return null;
    const t = today();
    const win = (i) => {
      const xs = b
        .filter((x) => {
          const d = days(x.date, t);
          return d >= i * 7 && d < i * 7 + 7;
        })
        .map((x) => x.kg);
      return xs.length ? xs.reduce((a, c) => a + c, 0) / xs.length : null;
    };
    const w = [win(0), win(1), win(2)];
    let prompt = "";
    const g0 = w[0] != null && w[1] != null ? w[0] - w[1] : null,
      g1 = w[1] != null && w[2] != null ? w[1] - w[2] : null;
    if (g0 != null && g1 != null && g0 < 0.1 && g1 < 0.1)
      prompt =
        "Your weekly average has been flat for 2 weeks. Add about 200 kcal a day, like an extra portion of rice or a glass of milk.";
    else if (g0 != null && g0 > 0.5)
      prompt =
        "You gained over 0.5 kg this week. If that continues, trim about 150 kcal a day.";
    return { w, g0, g1, prompt };
  }
  const fmtSleep = (h) => {
    if (!h || !(h > 0)) return "–";
    const tot = Math.round(h * 60);
    return Math.floor(tot / 60) + "h " + pad(tot % 60) + "m";
  };
  const lastSleep = () => {
    const x = [...BODY]
      .filter((b) => b.sleep > 0)
      .sort((a, b) => (a.date < b.date ? 1 : -1))[0];
    return x ? x.sleep : 8;
  };
  const SPK = { h: 8, m: 0 };
  V.body = () => {
    const a = bwAdvice();
    const b = [...BODY].sort((x, y) => (x.date < y.date ? 1 : -1));
    const pts = [...b]
      .reverse()
      .filter((x) => x.kg > 0)
      .slice(-42);
    let spark = "";
    if (pts.length > 1) {
      const mn = Math.min(...pts.map((p) => p.kg)),
        mx = Math.max(...pts.map((p) => p.kg)),
        r = Math.max(0.5, mx - mn);
      spark = `<svg class="spark" viewBox="0 0 300 90" preserveAspectRatio="none" aria-label="Bodyweight trend"><polyline fill="none" stroke="var(--blue)" stroke-width="2.5" vector-effect="non-scaling-stroke" points="${pts.map((p, i) => ((i / (pts.length - 1)) * 300).toFixed(1) + "," + (82 - ((p.kg - mn) / r) * 74).toFixed(1)).join(" ")}"/></svg>`;
    }
    return (
      `<section class="card"><h2>Log bodyweight</h2><p class="mut small">Weigh in the morning, 3–4 times a week. Target: +0.2–0.3 kg per week.</p><div class="row" style="align-items:end"><label class="field">Date<input type="date" id="bdate" value="${today()}"></label><label class="field">Weight (kg)<input id="bkg" inputmode="decimal" placeholder="75.0"></label><div class="field"><span>Sleep</span><input type="hidden" id="bsl" value=""><button type="button" class="slbtn" data-sleeppick="1" aria-label="Pick sleep duration"><span id="bsllab" class="mut">Last: ${esc(fmtSleep(lastSleep()))}</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v4.5l3 2"/></svg></button></div><button class="btn pri" data-act="addBody">Save</button></div></section>
<section class="card"><h2>Trend</h2>${a ? `<div class="row" style="gap:24px"><div><div class="mut small">This week avg</div><div class="num big">${a.w[0] != null ? a.w[0].toFixed(1) : "–"}</div></div><div><div class="mut small">Change vs last week</div><div class="num big">${a.g0 != null ? (a.g0 >= 0 ? "+" : "") + a.g0.toFixed(2) : "–"}</div></div></div><div class="fig" data-chart="body" style="height:170px"><svg role="img" aria-label="Bodyweight trend"></svg></div>${a.prompt ? `<p><b>${esc(a.prompt)}</b></p>` : '<p class="mut small">On track, or not enough data yet for advice.</p>'}` : '<p class="mut">No entries yet.</p>'}</section>
<section class="card"><h2>Entries</h2>${
        b.length
          ? `<div class="scroll"><table><thead><tr><th>Date</th><th class="r">kg</th><th class="r">Sleep</th><th></th></tr></thead><tbody>${b
              .slice(0, 40)
              .map(
                (x) =>
                  `<tr><td>${esc(x.date)}</td><td class="r">${esc(x.kg || "–")}</td><td class="r">${esc(fmtSleep(x.sleep))}</td><td class="r"><button class="btn" data-delbody="${esc(x.id)}">Delete</button></td></tr>`,
              )
              .join("")}</tbody></table></div>`
          : '<p class="mut">None yet.</p>'
      }</section>` + `<section class="card"><h2>Sleep</h2><p class="mut small">Dots: nightly sleep. Line: 7-day average (hours).</p><div class="fig" data-chart="sleep" style="height:170px"><svg role="img" aria-label="Sleep trend"></svg></div></section>` + measHTML() + photosHTML()
    );
  };
  const fD = (s) => {
    const d = pd(s);
    return d.getDate() + " " + MON.at(d.getMonth());
  };
  const MON = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const ymd = (d) =>
    d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const e1 = (sets) => {
    const r = (sets || []).filter((x) => x.w > 0 && x.r > 0).slice(0, 2);
    if (!r.length) return null;
    return r.reduce((a, x) => a + x.w * (1 + x.r / 30), 0) / r.length;
  };
  function anchorPts(m) {
    const id = ANCH[m],
      name = nm(id);
    return [...SES]
      .sort((a, b) => a.ts - b.ts)
      .map((s) => {
        const e = s.ex.find((x) => x.id === id && (x.n || EX[id].n) === name);
        const v = e && e1(e.sets);
        return v
          ? { t: pd(s.date).getTime(), v, ph: s.phase, date: s.date }
          : null;
      })
      .filter(Boolean);
  }
  function cycVol(m) {
    const g = {};
    for (const s of SES) {
      const c =
        g[s.cyc] || (g[s.cyc] = { a: Infinity, z: 0, v: 0, ph: s.phase });
      const t = pd(s.date).getTime();
      c.a = Math.min(c.a, t);
      c.z = Math.max(c.z, t + 864e5);
      for (const e of s.ex)
        if (EX[e.id] && EX[e.id].m === m) c.v += e.sets.length;
    }
    return Object.values(g)
      .filter((c) => c.v > 0)
      .sort((x, y) => x.a - y.a);
  }
  function bwPts() {
    const b = [...BODY]
      .filter((x) => x.kg > 0)
      .sort((a, c) => (a.date < c.date ? -1 : 1));
    return b.map((x) => {
      const t = pd(x.date).getTime();
      const win = b.filter((y) => {
        const d = (t - pd(y.date).getTime()) / 864e5;
        return d >= 0 && d < 7;
      });
      return {
        t,
        v: x.kg,
        avg: win.reduce((a, y) => a + y.kg, 0) / win.length,
        date: x.date,
      };
    });
  }
  function bwRate() {
    const t = pd(today()).getTime();
    const p = BODY.filter((x) => x.kg > 0)
      .map((x) => ({ d: (pd(x.date).getTime() - t) / 864e5, v: x.kg }))
      .filter((x) => x.d > -28);
    if (p.length < 3) return null;
    const mx = p.reduce((a, x) => a + x.d, 0) / p.length,
      my = p.reduce((a, x) => a + x.v, 0) / p.length;
    const sxx = p.reduce((a, x) => a + (x.d - mx) ** 2, 0);
    if (sxx < 20) return null;
    return (p.reduce((a, x) => a + (x.d - mx) * (x.v - my), 0) / sxx) * 7;
  }
  function xticks(x0, x1, X, y, W) {
    const span = (x1 - x0) / 864e5;
    const step = span <= 28 ? 7 : span <= 84 ? 14 : span <= 200 ? 28 : 56;
    const n = Math.floor(span / step);
    const skip = W < 520 && n > 4 ? 2 : 1;
    let h = "";
    for (let i = 0; i <= n; i += skip) {
      const t = x0 + i * step * 864e5;
      const d = new Date(t);
      const xx = X(t),
        an = xx - X(x0) < 24 ? "start" : X(x1) - xx < 24 ? "end" : "middle";
      h += `<text x="${xx.toFixed(1)}" y="${y}" text-anchor="${an}" class="cl">${d.getDate()} ${MON.at(d.getMonth())}</text>`;
    }
    return h;
  }
  function frame(el) {
    const svg = el.querySelector("svg");
    const W = Math.max(260, el.clientWidth || 600),
      H = Math.max(160, el.clientHeight || 210);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    return { svg, W, H };
  }
  function ygrid(y0, y1, Y, L, W, R, dec) {
    let g = "";
    for (let i = 0; i <= 2; i++) {
      const v = y0 + ((y1 - y0) * i) / 2,
        y = Y(v);
      g += `<line x1="${L}" x2="${W - R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:var(--line)" stroke-dasharray="2 3"/><text x="${L - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="cl">${v.toFixed(dec)}</text>`;
    }
    return g;
  }
  const DRAW = {
    anchor(el, m) {
      const { svg, W, H } = frame(el);
      const pts = anchorPts(m),
        bars = cycVol(m);
      if (!pts.length && !bars.length) {
        svg.innerHTML = "";
        return;
      }
      const L = 42,
        R = 14,
        T = 18,
        B = 26;
      const ts = [...pts.map((p) => p.t), ...bars.flatMap((b) => [b.a, b.z])];
      let x0 = Math.min(...ts),
        x1 = Math.max(...ts);
      if (x1 - x0 < 7 * 864e5) x1 = x0 + 7 * 864e5;
      const X = (t) => L + ((t - x0) / (x1 - x0)) * (W - L - R);
      const vs = pts.map((p) => p.v);
      let y0 = vs.length ? Math.min(...vs) : 0,
        y1 = vs.length ? Math.max(...vs) : 1;
      const pad = Math.max(1, (y1 - y0) * 0.2);
      y0 -= pad;
      y1 += pad;
      const LB = T + (H - T - B) * 0.58;
      const Y = (v) => T + (1 - (v - y0) / (y1 - y0)) * (LB - T);
      const vmax = Math.max(1, ...bars.map((b) => b.v));
      const BY = (v) => H - B - (v / vmax) * (H - B - LB - 18);
      let g = "";
      for (const b of bars) {
        const xa = X(b.a) + 1,
          xz = Math.max(xa + 4, X(b.z) - 1);
        g += `<rect x="${xa.toFixed(1)}" y="${BY(b.v).toFixed(1)}" width="${(xz - xa).toFixed(1)}" height="${(H - B - BY(b.v)).toFixed(1)}" rx="3" style="fill:var(--line)"/>`;
        if (xz - xa > 14)
          g += `<text x="${((xa + xz) / 2).toFixed(1)}" y="${(BY(b.v) - 4).toFixed(1)}" text-anchor="middle" class="cl">${b.v}</text>`;
      }
      if (vs.length) g += ygrid(y0, y1, Y, L, W, R, 0);
      g += xticks(x0, x1, X, H - B + 17, W);
      if (pts.length) {
        const c = MUS[m].c;
        g +=
          `<polyline fill="none" style="stroke:${c}" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p) => X(p.t).toFixed(1) + "," + Y(p.v).toFixed(1)).join(" ")}"/>` +
          pts
            .map(
              (p) =>
                `<circle cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="3.5" style="fill:${c};stroke:var(--bg)" stroke-width="1.5"/>`,
            )
            .join("");
      }
      svg.innerHTML = g;
    },
    body(el) {
      const { svg, W, H } = frame(el);
      const pts = bwPts();
      if (pts.length < 2) {
        svg.innerHTML = `<text x="12" y="24" class="cl">Log at least two weigh-ins to see the trend.</text>`;
        return;
      }
      const L = 42,
        R = 14,
        T = 14,
        B = 26;
      let x0 = pts[0].t,
        x1 = pts.at(-1).t;
      if (x1 - x0 < 7 * 864e5) x1 = x0 + 7 * 864e5;
      const X = (t) => L + ((t - x0) / (x1 - x0)) * (W - L - R);
      let y0 = Math.min(...pts.map((p) => p.v)),
        y1 = Math.max(...pts.map((p) => p.v));
      const pad = Math.max(0.3, (y1 - y0) * 0.2);
      y0 -= pad;
      y1 += pad;
      const Y = (v) => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
      let g = ygrid(y0, y1, Y, L, W, R, 1) + xticks(x0, x1, X, H - B + 17, W);
      g += pts
        .map(
          (p) =>
            `<circle cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="3" style="fill:var(--mut)" fill-opacity=".55"/>`,
        )
        .join("");
      g += `<polyline fill="none" style="stroke:var(--blue)" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p) => X(p.t).toFixed(1) + "," + Y(p.avg).toFixed(1)).join(" ")}"/>`;
      svg.innerHTML = g;
    },
    sleep(el) {
      const { svg, W, H } = frame(el);
      const pts = sleepPts();
      if (pts.length < 2) {
        svg.innerHTML = `<text x="12" y="24" class="cl">Log at least two nights of sleep to see the trend.</text>`;
        return;
      }
      const L = 42, R = 14, T = 14, B = 26;
      let x0 = pts[0].t, x1 = pts.at(-1).t;
      if (x1 - x0 < 7 * 864e5) x1 = x0 + 7 * 864e5;
      const X = (t) => L + ((t - x0) / (x1 - x0)) * (W - L - R);
      let y0 = Math.min(...pts.map((p) => p.v)), y1 = Math.max(...pts.map((p) => p.v));
      const padY = Math.max(0.5, (y1 - y0) * 0.2);
      y0 = Math.max(0, y0 - padY); y1 += padY;
      const Y = (v) => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
      let g = ygrid(y0, y1, Y, L, W, R, 1) + xticks(x0, x1, X, H - B + 17, W);
      g += pts.map((p) => `<circle cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="3" style="fill:var(--mut)" fill-opacity=".55"/>`).join("");
      g += `<polyline fill="none" style="stroke:var(--pur)" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p) => X(p.t).toFixed(1) + "," + Y(p.avg).toFixed(1)).join(" ")}"/>`;
      svg.innerHTML = g;
    },

  };
  let RO = null;
  function charts() {
    if (RO) {
      RO.disconnect();
      RO = null;
    }
    const els = [...document.querySelectorAll("[data-chart]")];
    if (!els.length) return;
    const run = (el) => {
      try {
        DRAW[el.dataset.chart](el, el.dataset.arg);
      } catch (e) {}
    };
    if (window.ResizeObserver) {
      RO = new ResizeObserver((es) => es.forEach((x) => run(x.target)));
      els.forEach((el) => RO.observe(el));
    }
    els.forEach(run);
  }
  function weeksSince() {
    const t = pd(today());
    const start = pd(
      S.startedAt ||
        (SES.length ? [...SES].sort((a, b) => a.ts - b.ts)[0].date : today()),
    );
    const dow = (t.getDay() + 6) % 7;
    const mon = addD(t, -dow);
    const out = [];
    for (let i = 0; i < 12; i++) {
      const a = addD(mon, -i * 7);
      const z = addD(a, 6);
      if (z < start) break;
      let s = 0,
        r = 0;
      for (let d = 0; d < 7; d++) {
        const dd = addD(a, d);
        if (dd > t) break;
        const k = ymd(dd);
        s += SES.filter((x) => x.date === k).length;
        const x = DAYS.find((y) => y.date === k);
        if (x && x.type === "rest") r++;
      }
      out.push({ a, s, r, cur: i === 0 });
    }
    return out;
  }
  function rirFlags() {
    const out = [];
    const prev = {};
    for (const s of [...SES].sort((a, b) => a.ts - b.ts)) {
      for (const e of s.ex) {
        const ex = EX[e.id];
        if (!ex) continue;
        let tg = exTgt(e.id).rir;
        if (s.phase === "return") tg = plus2[tg] || tg;
        else if (s.phase === "deload") tg = "3–4";
        const lo = parseFloat(tg),
          hi = parseFloat(tg.split("–").at(-1));
        const qs = e.sets
          .map((x) => x.q)
          .filter((q) => q !== "" && q != null)
          .map(Number);
        const name = e.n || ex.n;
        if (qs.length && Math.min(...qs) < lo)
          out.push({
            date: s.date,
            n: name,
            why:
              "Logged RIR " +
              Math.min(...qs) +
              ", target " +
              tg +
              ". Going past the target inflates your reps.",
          });
        else if (qs.length && Math.max(...qs) > hi + 1)
          out.push({
            date: s.date,
            n: name,
            why:
              "Logged RIR " +
              Math.max(...qs) +
              ", target " +
              tg +
              ". Stopping early hides progress.",
          });
        const key = e.id + "|" + name,
          v = e1(e.sets),
          p = prev[key];
        if (
          v &&
          p &&
          p.ph === s.phase &&
          ["base", "ramp", "done"].includes(s.phase) &&
          v / p.v > 1.08
        )
          out.push({
            date: s.date,
            n: name,
            why:
              "Estimated strength jumped " +
              Math.round((v / p.v - 1) * 100) +
              "% since last time. Check the RIR was honest.",
          });
        if (v) prev[key] = { v, ph: s.phase };
      }
    }
    return out.reverse();
  }
  function painList() {
    const o = [];
    for (const s of [...SES].sort((a, b) => b.ts - a.ts))
      for (const e of s.ex)
        if ((e.pain || 0) >= 3)
          o.push({
            date: s.date,
            n: e.n || (EX[e.id] || {}).n || e.id,
            p: e.pain,
          });
    return o;
  }
  function insights() {
    const o = [];
    const P = buildPlan().P;
    for (const m of PRI) {
      const p = anchorPts(m);
      if (p.length >= 2) {
        const ch = (p.at(-1).v / p[0].v - 1) * 100;
        o.push(
          `${MUS[m].n}: ${ch >= 0 ? "+" : ""}${ch.toFixed(1)}% on ${nm(ANCH[m])} since ${fD(p[0].date)}, now planned at ${volOf(P, m)} sets a week.`,
        );
      }
    }
    const r = bwRate();
    if (r != null)
      o.push(
        `Bodyweight: ${r >= 0 ? "+" : ""}${r.toFixed(2)} kg a week over the last 4 weeks, ${r < 0.15 ? "below" : r > 0.4 ? "above" : "inside"} the +0.2–0.3 kg target.`,
      );
    const wk = weeksSince()
      .filter((w) => !w.cur)
      .slice(0, 4);
    if (wk.length)
      o.push(
        `Training: ${(wk.reduce((a, w) => a + w.s, 0) / wk.length).toFixed(1)} sessions a week over the last ${wk.length} full week${wk.length > 1 ? "s" : ""} (plan: 4).`,
      );
    const f = rirFlags().filter((x) => days(x.date, today()) <= 28).length;
    if (f)
      o.push(
        `${f} RIR flag${f > 1 ? "s" : ""} in the last 4 weeks (see RIR check below).`,
      );
    const pn = painList().filter((x) => days(x.date, today()) <= 28);
    if (pn.length)
      o.push(
        `Joint pain of 3/10 or more logged ${pn.length} time${pn.length > 1 ? "s" : ""} in the last 4 weeks.`,
      );
    if (!o.length) o.push("Log a few more sessions to see trends here.");
    return o;
  }
  V.stats = () => {
    if (!SES.length && !BODY.length)
      return '<section class="card"><h2>Analysis</h2><p class="mut">Charts appear here automatically once you log sessions and weigh-ins.</p></section>';
    let h =
      '<section class="card"><h2>Highlights</h2><ul class="ins">' +
      insights()
        .map((t) => `<li>${esc(t)}</li>`)
        .join("") +
      "</ul></section>";
    h +=
      '<section class="card"><h2>Strength vs volume</h2><p class="mut small">Line: estimated max on the anchor lift (kg, from your first two sets). Grey bars: sets you actually did for that muscle per cycle.</p>' +
      PRI.map((m) => {
        const p = anchorPts(m);
        const ch = p.length >= 2 ? (p.at(-1).v / p[0].v - 1) * 100 : null;
        const has = p.length || cycVol(m).length;
        return `<div class="mini"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><h3><span class="dot" style="background:${MUS[m].c};display:inline-block;margin-right:8px"></span>${MUS[m].n}</h3><span class="num" style="font-size:26px">${ch == null ? "–" : (ch >= 0 ? "+" : "") + ch.toFixed(1) + "%"}</span></div><p class="mut small" style="margin:2px 0 0">${esc(nm(ANCH[m]))}${p.length ? " · now about " + fmt(Math.round(p.at(-1).v * 10) / 10) + " kg" : ""}</p>${has ? `<div class="fig" data-chart="anchor" data-arg="${m}"><svg role="img" aria-label="${MUS[m].n} strength and volume"></svg></div>` : '<p class="mut small">No logs yet.</p>'}</div>`;
      }).join("") +
      "</section>";
    const bw = bwRate();
    h += `<section class="card"><h2>Bodyweight</h2><p class="mut small">Dots: weigh-ins. Line: 7-day average.${bw != null ? " Trend: " + (bw >= 0 ? "+" : "") + bw.toFixed(2) + " kg a week (target +0.2–0.3)." : ""}</p><div class="fig" data-chart="body"><svg role="img" aria-label="Bodyweight trend"></svg></div></section>`;
    const sp = sleepPts(); if (sp.length) { const sa = sp.slice(-14).reduce((x, y) => x + y.v, 0) / Math.min(14, sp.length); h += `<section class="card"><h2>Sleep</h2><p class="mut small">Dots: nights logged. Line: 7-day average. Recent avg: ${esc(fSl(sa))}.</p><div class="fig" data-chart="sleep" style="height:170px"><svg role="img" aria-label="Sleep trend"></svg></div></section>`; }
    const wk = weeksSince();
    if (wk.length)
      h += `<section class="card"><h2>Consistency</h2><p class="mut small">Sessions per week (plan: 4), newest first. Rest days counted from your day log.</p>${wk.map((w) => `<div class="wk"><span>${w.a.getDate()} ${MON.at(w.a.getMonth())}</span><div class="b"><i style="width:${Math.min(100, (w.s / 6) * 100)}%"></i></div><span>${w.s} session${w.s === 1 ? "" : "s"}${w.r ? " · " + w.r + " rest" : ""}${w.cur ? " (this week)" : ""}</span></div>`).join("")}</section>`;
    const fl = rirFlags().slice(0, 12);
    h += `<section class="card"><h2>RIR check</h2><p class="mut small">Flags sets logged outside the RIR target, and big strength jumps that usually mean a set went closer to failure than logged.</p>${fl.length ? `<div class="scroll"><table><thead><tr><th>Date</th><th>Exercise</th><th>Flag</th></tr></thead><tbody>${fl.map((x) => `<tr><td style="white-space:nowrap">${esc(fD(x.date))}</td><td>${esc(x.n)}</td><td>${esc(x.why)}</td></tr>`).join("")}</tbody></table></div>` : "<p>No flags. Your logged effort matches the targets.</p>"}</section>`;
    const pn = painList().slice(0, 10);
    const sore = {};
    for (const s of SES.filter((x) => days(x.date, today()) <= 28))
      for (const [m, v] of Object.entries(s.sore || {})) {
        (sore[m] = sore[m] || []).push(v);
      }
    h += `<section class="card"><h2>Pain and soreness</h2>${pn.length ? `<div class="scroll"><table><thead><tr><th>Date</th><th>Exercise</th><th class="r">Pain</th></tr></thead><tbody>${pn.map((x) => `<tr><td style="white-space:nowrap">${esc(fD(x.date))}</td><td>${esc(x.n)}</td><td class="r">${esc(x.p)}/10</td></tr>`).join("")}</tbody></table></div>` : "<p>No joint pain of 3/10 or more logged.</p>"}${
      Object.keys(sore).length
        ? `<p class="mut small" style="margin-top:10px">Average soreness, last 4 weeks (0–2): ${Object.entries(
            sore,
          )
            .map(
              ([m, a]) =>
                (MUS[m] ? MUS[m].n : m) +
                " " +
                (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1),
            )
            .join(" · ")}. For context only.</p>`
        : ""
    }</section>`;
    return h;
  };
  const POSES = [
    {
      id: "front",
      n: "Front, relaxed",
      solo: true,
      how: "Mirror selfie. Hold the phone at shoulder height and off to one side so it doesn't cover your chest. Feet hip-width, arms slightly away from your sides, stand tall and breathe normally.",
    },
    {
      id: "frontlat",
      n: "Front lat spread, one arm",
      solo: true,
      how: "The main V-taper shot. Free hand on your waist, push that elbow forward and flare the lat. Keep the phone arm out to the side so your torso stays visible.",
    },
    {
      id: "side",
      n: "Side, relaxed",
      solo: true,
      how: "Turn so the same side faces the mirror every time. Hold the phone in front of your face with the arm bent, so the side of your torso stays visible. Shows chest thickness, delt cap and posture.",
    },
    {
      id: "arm",
      n: "Front double biceps, one arm",
      solo: true,
      how: "Optional, for arms. Flex the free arm at shoulder height, phone in the other hand.",
    },
    {
      id: "back",
      n: "Back, relaxed",
      solo: false,
      how: "Needs the self-timer. Prop the phone at chest height about 2 m away and use a 10 s timer or your phone's voice or palm shutter. Arms slightly away from your sides.",
    },
    {
      id: "backlat",
      n: "Back lat spread",
      solo: false,
      how: "Self-timer again. Both hands on your waist, flare the lats and spread the back wide. Shows back width, the other half of the V-taper.",
    },
  ];
  const PN = Object.fromEntries(POSES.map((p) => [p.id, p.n]));
  const PURL = new Map();
  const pimg = (p) => `data-pid="${esc(p.id)}"`;
  async function hydrate(root) {
    for (const im of (root || document).querySelectorAll("img[data-pid]")) {
      if (im.getAttribute("src")) continue;
      const id = im.dataset.pid;
      let u = PURL.get(id);
      if (!u) {
        try {
          const r = await IDB.get("photos", id);
          if (r && r.blob) {
            u = URL.createObjectURL(r.blob);
            PURL.set(id, u);
          }
        } catch (e) {}
      }
      if (u) im.src = u;
      else im.alt = "Photo not on this device";
    }
  }
  function photosHTML() {
    const ph = [...PHOTOS].sort((a, b) =>
      a.date < b.date ? 1 : a.date > b.date ? -1 : b.ts - a.ts,
    );
    const last = ph[0];
    const ago = last ? days(last.date, today()) : null;
    let h = `<section class="card"><h2>Progress photos</h2><p class="mut small">Every 4 weeks, same spot, same light, mornings before eating and before training. ${last ? "Last photos: " + (ago === 0 ? "today" : ago + " days ago") + "." : "No photos yet."} Photos stay on this device. Backup files include them only if you tick the box on the Data tab.</p>
<details><summary>Which poses, and how to take them alone</summary><ol class="poses">${POSES.map((p) => `<li><b>${p.n}</b>${p.solo ? " · one hand, mirror" : " · self-timer"}<br><span class="small">${p.how}</span></li>`).join("")}</ol><p class="small mut">Same distance every time: mark a spot on the floor. Same shorts, no pump, relaxed means actually relaxed. The four mirror poses are enough if a timer is awkward.</p></details>`;
    h += `<h3 style="margin-top:14px;font-size:18px">Add photos</h3><div class="row" style="margin-top:6px">${POSES.map((p) => `<button class="chip ${UIP.pose === p.id ? "on" : ""}" data-pose="${p.id}">${p.n}</button>`).join("")}</div><div class="row" style="align-items:end;margin-top:10px"><label class="field">Date<input type="date" id="pdate" value="${today()}"></label><label class="btn pri filebtn">Choose photos<input type="file" id="pfile" accept="image/*" multiple></label></div><p class="small mut" id="pmsg">${esc(UIP.msg || "Pick the pose first, then choose one or more photos of it.")}</p>`;
    if (ph.length) {
      const poses = [...new Set(ph.map((p) => p.pose))];
      if (!poses.includes(UIP.cpose)) UIP.cpose = poses[0];
      const ofp = ph
        .filter((p) => p.pose === UIP.cpose)
        .sort((a, b) => (a.date < b.date ? -1 : 1));
      const dates = [...new Set(ofp.map((p) => p.date))];
      if (!dates.includes(UIP.ca)) UIP.ca = dates[0];
      if (!dates.includes(UIP.cb)) UIP.cb = dates.at(-1);
      const A1 = ofp.find((p) => p.date === UIP.ca),
        B1 = [...ofp].reverse().find((p) => p.date === UIP.cb);
      h += `<h3 style="margin-top:16px;font-size:18px">Compare</h3><div class="row" style="margin-top:6px"><label class="field">Pose<select id="cpose">${poses.map((p) => `<option value="${p}" ${p === UIP.cpose ? "selected" : ""}>${esc(PN[p] || p)}</option>`).join("")}</select></label><label class="field">Before<select id="ca">${dates.map((d) => `<option ${d === UIP.ca ? "selected" : ""}>${d}</option>`).join("")}</select></label><label class="field">After<select id="cb">${dates.map((d) => `<option ${d === UIP.cb ? "selected" : ""}>${d}</option>`).join("")}</select></label></div><div class="cmp">${[A1, B1].map((p) => (p ? `<figure><img ${pimg(p)} alt="${esc((PN[p.pose] || p.pose) + ", " + p.date)}" loading="lazy"><figcaption>${esc(p.date)}</figcaption></figure>` : "")).join("")}</div>`;
      const byDate = {};
      ph.forEach((p) => (byDate[p.date] = byDate[p.date] || []).push(p));
      h +=
        `<h3 style="margin-top:16px;font-size:18px">All photos</h3>` +
        Object.entries(byDate)
          .map(
            ([d, l]) =>
              `<p class="small" style="margin:12px 0 0"><b>${esc(d)}</b></p><div class="pgrid">${l.map((p) => `<button class="ph" data-photo="${esc(p.id)}"><img ${pimg(p)} alt="${esc(PN[p.pose] || p.pose)}" loading="lazy"><span>${esc(PN[p.pose] || p.pose)}</span></button>`).join("")}</div>`,
          )
          .join("");
    }
    return h + "</section>";
  }
  async function shrink(file) {
    const img = await new Promise((res, rej) => {
      const u = URL.createObjectURL(file);
      const i = new Image();
      i.onload = () => {
        URL.revokeObjectURL(u);
        res(i);
      };
      i.onerror = () => {
        URL.revokeObjectURL(u);
        rej(new Error("That file could not be read as an image"));
      };
      i.src = u;
    });
    const sc = Math.min(
      1,
      1600 / Math.max(img.naturalWidth, img.naturalHeight),
    );
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * sc);
    c.height = Math.round(img.naturalHeight * sc);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const b = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85));
    if (!b) throw new Error("Compression failed");
    return b;
  }
  function pmsg(t) {
    UIP.msg = t;
    const el = $("#pmsg");
    if (el) el.textContent = t;
  }
  async function uploadPhotos(files) {
    const date = ($("#pdate") && $("#pdate").value) || today();
    const pose = UIP.pose;
    let i = 0,
      ok = 0;
    for (const f of files) {
      i++;
      pmsg(`Saving ${i} of ${files.length}…`);
      try {
        const blob = await shrink(f);
        const p = {
          id: "p" + Date.now() + "_" + i,
          date,
          pose,
          ts: Date.now(),
        };
        await IDB.put("photos", p.id, Object.assign({}, p, { blob }));
        PHOTOS.push(p);
        ok++;
      } catch (e) {
        pmsg("Saving failed: " + ((e && e.message) || "unknown error"));
        render();
        return;
      }
    }
    UIP.msg =
      ok +
      " photo" +
      (ok > 1 ? "s" : "") +
      " saved as " +
      (PN[pose] || pose) +
      ", " +
      fD(date) +
      ".";
    UIP.cpose = pose;
    UIP.ca = "";
    UIP.cb = "";
    render();
  }
  function photoView(id) {
    const p = PHOTOS.find((x) => x.id === id);
    if (!p) return;
    overlay(
      `<h2>${esc(PN[p.pose] || p.pose)}</h2><p class="mut">${esc(p.date)}</p><img ${pimg(p)} alt="" style="width:100%;border-radius:8px;display:block"><div class="row" style="margin-top:12px"><button class="btn warn" data-delphoto="${esc(p.id)}">Delete photo</button></div>`,
    );
  }
  async function delPhoto(id, b) {
    if (b.dataset.sure !== "1") {
      b.dataset.sure = "1";
      b.textContent = "Tap again to delete";
      return;
    }
    const p = PHOTOS.find((x) => x.id === id);
    PHOTOS = PHOTOS.filter((x) => x.id !== id);
    dbd("photos", id);
    const u = p && PURL.get(id);
    if (u) {
      URL.revokeObjectURL(u);
      PURL.delete(id);
    }
    $("#ov").innerHTML = "";
    render();
  }

  V.routine = () => {
    const plan = buildPlan();
    const ks = ["L1", "U1", "L2", "U2", "D5", "D6"].filter((k) =>
      plan.P[k].some((r) => r[1] > 0),
    );
    const row = (id, meta) =>
      `<div class="rt"><div><span class="dot" style="background:${MUS[EX[id].m].c};display:inline-block;margin-right:8px;vertical-align:-2px"></span><b>${esc(nm(id))}</b>${ISANCH.has(id) ? ' <span class="tag" style="margin-left:6px">Anchor</span>' : ""}<div class="meta">${meta}${S.swaps && S.swaps[id] ? " · default: " + esc(EX[id].n) : ""}</div><div class="meta">${esc(tgText(id))}</div>${(S.exnotes || {})[nm(id)] ? `<div class="meta">Note: ${esc(S.exnotes[nm(id)])}</div>` : ""}</div><button class="btn" data-swap="${id}">Change</button></div>`;
    let h = `<section class="card"><h2>Your routine</h2><p class="small">The whole plan as it stands this cycle${S.phase === "return" ? " (return phase: fewer sets, RIR +2)" : S.phase === "deload" ? " (deload: half sets, RIR 3–4)" : ""}. Tap <b>Change</b> on any exercise, any day. The change shows up from your next session, and the slot keeps its sets, reps and RIR.</p></section>`;
    h += ks
      .map((k) => {
        const R = rows(k, plan);
        return `<section class="card"><h2>${SN[k]}</h2><p class="mut small">${R.reduce((a, r) => a + r.sets, 0)} working sets · about ${est(R.map((r) => [r.id, r.sets]))} min${S.cycleDone.includes(k) ? " · done this cycle" : ""}</p>${R.map((r) => row(r.id, `${MUS[r.e.m].n} · ${r.sets} × ${r.r[0]}–${r.r[1]} · RIR ${r.rir} · <span style="white-space:nowrap">rest ${r.e.t === "c" ? "3 min" : "2 min"}</span>`)).join("")}</section>`;
      })
      .join("");
    const inPlan = new Set(
      ks.flatMap((k) => plan.P[k].filter((r) => r[1] > 0).map((r) => r[0])),
    );
    const up = [
      ...new Set([
        ...PRI.flatMap((m) => CAND[m].map((c) => c[1])),
        ...Object.values(D5X),
        ...(S.allowD6 ? Object.values(D6X) : []),
      ]),
    ].filter((id) => !inPlan.has(id));
    if (up.length) {
      const where = (id) => {
        for (const m of PRI) {
          const c = CAND[m].find((x) => x[1] === id);
          if (c) return SN[c[0]];
        }
        return Object.values(D5X).includes(id) ? SN.D5 : SN.D6;
      };
      h += `<section class="card"><h2>Added later by the ramp</h2><p class="mut small">Not in your plan yet. These appear when a muscle needs more sets. You can pick your version now.</p>${up.map((id) => row(id, `${MUS[EX[id].m].n} · ${esc(where(id))} · ${exTgt(id).r[0]}–${exTgt(id).r[1]} reps · RIR ${exTgt(id).rir}`)).join("")}</section>`;
    }
    return h;
  };
  function strip() {
    let h =
      '<section class="card"><h2>Last 21 days</h2><p class="mut small">Tap a day to set it as a workout or rest day. Days with a logged session count as workouts automatically.</p><div class="days">';
    const t = pd(today());
    for (let i = 20; i >= 0; i--) {
      const d = addD(t, -i);
      const k =
        d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
      const x = dayType(k);
      h += `<button class="day ${x ? x.type : ""}" data-dayedit="${k}" aria-label="${k}: ${esc(dayLabel(x))}"><span>${d.getDate()}.${d.getMonth() + 1}.</span><b>${x ? (x.type === "workout" ? "W" : "R") : "–"}</b></button>`;
    }
    return (
      h +
      '</div><p class="small mut">W workout · R rest · – not set</p></section>'
    );
  }
  V.log = () => {
    const l = [...SES].sort((a, b) => b.ts - a.ts);
    if (!l.length)
      return (
        strip() +
        '<section class="card"><h2>Sessions</h2><p class="mut">Finished sessions show up here.</p></section>'
      );
    return (
      strip() +
      '<section class="card"><h2>Sessions</h2>' +
      l
        .map(
          (s) =>
            `<details><summary>${esc(s.date)} · ${esc(SN[s.k] || s.k)} · ${esc(PH[s.phase] || s.phase)}</summary>${s.ex.map((e) => `<p class="small"><b>${esc(e.n || (EX[e.id] ? EX[e.id].n : e.id))}</b>: ${e.sets.map((x) => esc(fmt(+x.w || 0) + "×" + x.r + (x.q !== "" && x.q != null ? " @" + x.q : ""))).join(", ")}${e.pain ? " · pain " + esc(e.pain) : ""}</p>`).join("")}${s.note ? `<p class="small mut">${esc(s.note)}</p>` : ""}<div class="row" style="margin-top:8px"><button class="btn" style="min-height:36px;padding:4px 12px" data-editses="${esc(s.id)}">Edit</button></div></details>`,
        )
        .join("") +
      "</section>"
    );
  };
  V.data =
    () => `<section class="card"><h2>Summary</h2><p>Copies a text summary of your test: volumes, limits, anchor lifts, soreness, pain and bodyweight.</p><div class="row"><button class="btn pri" data-act="copySum">Copy summary</button></div><textarea id="out" readonly placeholder="The copied text also appears here."></textarea></section>
<section class="card"><h2>Backup</h2><p>Your data is saved in this browser, on this device only${PERSIST ? ". Storage is protected, so the browser won't clear it to free space" : PERSIST === false ? ". The browser may clear it if the phone runs very low on space; installing the app usually protects it" : ""}. Export a backup file now and then and keep it somewhere safe, like Drive or an email to yourself.</p><p class="small mut">${LASTEXP ? "Last backup: " + esc(fD(ymd(new Date(LASTEXP)))) + " (" + days(ymd(new Date(LASTEXP)), today()) + " days ago)." : "No backup exported yet."} Backups never contain your coach token or API keys.</p>
<div class="row"><button class="btn pri" data-act="exportBak">Export backup file</button><button class="btn" data-act="copyBak">Copy backup text</button></div>
<label class="row" style="margin-top:10px;flex-wrap:nowrap;gap:10px"><input type="checkbox" id="incph" style="width:22px;height:22px;flex:none" ${PHOTOS.length ? "" : "disabled"}><span class="small">Include progress photos in the file (${PHOTOS.length} photo${PHOTOS.length === 1 ? "" : "s"}; makes the file bigger)</span></label>
<h3 style="margin-top:18px;font-size:20px">Restore</h3><p class="small mut">Pick a backup file or paste a backup. This replaces the training data on this device. A backup copied from the claude.ai version works too, but <b>photos stored on claude.ai do not transfer</b>: re-add the ones you want from your gallery.</p>
<label class="btn filebtn">Choose backup file<input type="file" id="rfile" accept="application/json,.json,text/plain"></label>
<label class="field" style="margin-top:12px">Or paste it here<textarea id="restore" placeholder="Paste a backup here"></textarea></label><div class="row" style="margin-top:8px"><button class="btn" data-act="restore">Restore pasted backup</button></div><p class="small" id="bakmsg" role="status"></p></section>
<section class="card"><h2>Program controls</h2><div class="row"><button class="btn" data-act="startReturn">Start a return phase</button>${S.phase === "return" ? `<button class="btn pri" data-act="skipReturn">Skip return phase</button>` : ""}<button class="btn warn" data-act="reset">Reset everything</button></div><div class="row" style="margin-top:10px"><button class="btn" data-act="toggleD6">${S.allowD6 ? "Turn off Day 6" : "Allow Day 6 when Day 5 is full"}</button></div><p class="mut small">Day 6 is a second overflow session. It lets the test go higher before sessions fill up, at the cost of a 6th training day in late cycles.</p><p class="mut small" id="ctlmsg">Use a return phase after any break of a week or more, or after being ill.</p></section>`;

  function summary() {
    const L = [];
    const plan = buildPlan(S.extras);
    L.push("VOLUME TEST SUMMARY · " + today());
    L.push(
      "Phase: " +
        PH[S.phase] +
        " · block " +
        S.block +
        " · cycle " +
        S.cycleNo +
        " · started " +
        (S.startedAt || "–"),
    );
    L.push(
      "",
      "Muscle | start | now | frac | limit B1 | limit B2 | last clean B1 | last clean B2 | status",
    );
    const G = S.good || { 1: {}, 2: {} };
    for (const m of [...PRI, ...FIXED])
      L.push(
        MUS[m].n +
          " | " +
          baseVol(m) +
          " | " +
          volOf(plan.P, m) + " | " + volFrac(plan.P, m) + " | " + (S.ceil[1][m] || "–") +
          " | " +
          (S.ceil[2][m] || "–") +
          " | " +
          ((G[1] || {})[m] || "–") +
          " | " +
          ((G[2] || {})[m] || "–") +
          " | " +
          (PRI.includes(m)
            ? S.limited[m]
              ? "limit"
              : S.warn[m]
                ? "warning"
                : "ok"
            : "fixed"),
      );
    L.push("", "CYCLES");
    for (const c of S.cycles) {
      L.push(c.date + " · " + c.phase + " · B" + c.block + " C" + c.n + (c.excluded ? " · EXCLUDED (bad week)" : "") + (c.avgSleep != null ? " · sleep " + fSl(c.avgSleep) : ""));
      for (const m of PRI) {
        const a = c.anchors[m],
          d = (c.dec || {})[m];
        L.push(
          "  " +
            MUS[m].n +
            ": " +
            c.vol[m] +
            " sets · anchor " +
            (a ? fmt(a.w) + "kg x " + a.reps.join("/") : "–") +
            " · sore " +
            c.sore[m] +
            " · pain " +
            c.pain[m] +
            (d ? " · " + d.perf + " · " + d.act : ""),
        );
      }
    }
    const a = bwAdvice();
    L.push(
      "",
      "BODYWEIGHT (7-day averages, newest first): " +
        (a
          ? a.w.map((x) => (x != null ? x.toFixed(1) : "–")).join(" / ")
          : "none"),
    );
    const sl = BODY.filter((x) => x.sleep > 0).sort((a, b) => (a.date < b.date ? -1 : 1)).slice(-14);
    if (sl.length)
      L.push(
        "Sleep avg (last entries): " +
          (sl.reduce((s, x) => s + +x.sleep, 0) / sl.length).toFixed(1) +
          " h",
      );
    L.push("Sessions logged: " + SES.length);
    { const mr = latestMeas(); if (mr.length) L.push("Latest tape measurements (" + mr[0].date + "): " + MEAS_K.filter(([k]) => mr[0].meas[k] > 0).map(([k, l]) => l + " " + mr[0].meas[k] + " cm").join(", ")); }
    if (PHOTOS.length) {
      const pd2 = [...new Set(PHOTOS.map((x) => x.date))].sort();
      L.push(
        "Progress photos: " + PHOTOS.length + " on " + pd2.join(", ") + "",
      );
    }
    {
      const en = Object.entries(S.exnotes || {});
      if (en.length)
        L.push(
          "",
          "EXERCISE NOTES",
          ...en.map(([k, v]) => "  " + k + ": " + v),
        );
    }
    {
      const ds = [
        ...new Set([...DAYS.map((x) => x.date), ...SES.map((x) => x.date)]),
      ].sort();
      if (ds.length) {
        const all = [];
        for (let i = 0; i <= days(ds[0], today()); i++) {
          const d = addD(pd(ds[0]), i);
          all.push(
            d.getFullYear() +
              "-" +
              pad(d.getMonth() + 1) +
              "-" +
              pad(d.getDate()),
          );
        }
        const ty = all.map((k) => [k, dayType(k)]);
        const w = ty.filter((x) => x[1] && x[1].type === "workout").length,
          r = ty.filter((x) => x[1] && x[1].type === "rest").length;
        const why = {};
        ty.forEach((x) => {
          if (x[1] && x[1].type === "rest") {
            const k = RW[x[1].why] || "unspecified";
            why[k] = (why[k] || 0) + 1;
          }
        });
        L.push(
          "",
          "DAYS since " +
            ds[0] +
            ": " +
            all.length +
            " days · " +
            w +
            " workout · " +
            r +
            " rest · " +
            (all.length - w - r) +
            " not set",
        );
        L.push(
          "Rest reasons: " +
            (Object.entries(why)
              .map(([k, v]) => k + " " + v)
              .join(", ") || "none"),
        );
        L.push("Calendar (W workout, R rest + reason, - not set):");
        for (let i = 0; i < ty.length; i += 7)
          L.push(
            "  " +
              ty
                .slice(i, i + 7)
                .map(
                  ([k, x]) =>
                    k.slice(5) +
                    " " +
                    (!x
                      ? "-"
                      : x.type === "workout"
                        ? "W"
                        : "R" +
                          (x.why ? "(" + (RW[x.why] || x.why) + ")" : "")),
                )
                .join(" | "),
          );
      }
    }
    const notes = SES.filter((s) => s.note)
      .slice(-8)
      .map((s) => s.date + " " + s.k + ": " + s.note);
    if (notes.length) L.push("", "RECENT NOTES", ...notes);
    return L.join("\n");
  }

  async function copy(t, el) {
    if (el) {
      el.value = t;
      el.select && el.select();
    }
    try {
      await navigator.clipboard.writeText(t);
      toast("Copied");
    } catch (e) {
      toast("Copy blocked: select the text in the box and copy it");
    }
  }
  function toast(t) {
    const el = $("#ctlmsg") || $("#status");
    if (el) {
      const o = el.textContent;
      el.textContent = t;
      setTimeout(() => {
        if (el.textContent === t) el.textContent = o;
      }, 2500);
    }
  }
  function overlay(html) {
    $("#ov").innerHTML =
      `<div class="overlay" data-close="1"><div class="card">${html}<div class="row" style="margin-top:12px"><button class="btn pri" data-close="1">Close</button></div></div></div>`;
    hydrate($("#ov"));
  }

  function route() {
    return (location.hash || "#today").slice(1);
  }
  function render() {
    if (!loaded) return;
    const r = V[route()] ? route() : "today";
    document
      .querySelectorAll(".tabs a")
      .forEach((a) =>
        a.classList.toggle("on", a.getAttribute("href") === "#" + r),
      );
    $("#app").innerHTML = V[r]();
    setStatus();
    drawBar();
    charts();
    hydrate($("#app"));
  }
  window.addEventListener("hashchange", render);

  // timer
  let tEnd = 0,
    tInt = null,
    actx = null;
  function beep() {
    try {
      if (!actx) return;
      const o = actx.createOscillator(),
        g = actx.createGain();
      o.frequency.value = 880;
      g.gain.value = 0.15;
      o.connect(g);
      g.connect(actx.destination);
      o.start();
      o.stop(actx.currentTime + 0.4);
    } catch (e) {}
  }
  function startTimer(sec, lab) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {}
    tEnd = Date.now() + sec * 1000;
    $("#tlab").textContent = lab;
    $("#timer").classList.add("on");
    clearInterval(tInt);
    tick();
    tInt = setInterval(tick, 250);
  }
  function tick() {
    const s = Math.max(0, Math.ceil((tEnd - Date.now()) / 1000));
    $("#tnum").textContent = Math.floor(s / 60) + ":" + pad(s % 60);
    if (s <= 0) {
      clearInterval(tInt);
      $("#tlab").textContent = "Rest done. Next set.";
      beep();
    }
  }
  $("#tplus").onclick = () => {
    tEnd += 30000;
    if (!tInt || Date.now() > tEnd - 30000) {
      clearInterval(tInt);
      tInt = setInterval(tick, 250);
    }
    tick();
  };
  $("#tstop").onclick = () => {
    clearInterval(tInt);
    $("#timer").classList.remove("on");
  };

  const app = $("#app");
  app.addEventListener("input", (ev) => {
    const t = ev.target;
    const k = DR.sel;
    if (!k || !DR.s[k]) return;
    const d = DR.s[k];
    if (t.dataset.ex) {
      const id = t.dataset.ex,
        i = +t.dataset.i,
        f = t.dataset.f;
      const a = d.ex[id] || (d.ex[id] = []);
      a[i] = a[i] || {};
      a[i][f] = t.value;
      if (f === "w" && i === 0) {
        const wel = document.getElementById("wu-" + id);
        if (wel)
          wel.textContent = warmText(
            id,
            wel.dataset.first === "1",
            n0(t.value) || sugW(id),
          );
      }
      if (f === "w") {
        delete a[i].auto;
        delete t.dataset.auto;
        for (let j = i + 1; j < 30; j++) {
          const el = document.getElementById("w-" + id + "-" + j);
          if (!el) break;
          if (!el.value || el.dataset.auto === "1") {
            el.value = t.value;
            a[j] = a[j] || {};
            a[j].w = t.value;
            if (t.value) {
              a[j].auto = 1;
              el.dataset.auto = "1";
            } else {
              delete a[j].auto;
              delete el.dataset.auto;
            }
          } else {
            break;
          }
        }
      }
      saveDraft();
    } else if (t.dataset.pain) {
      d.pain[t.dataset.pain] = +t.value;
      saveDraft();
    } else if (t.dataset.note) {
      d.note = t.value;
      saveDraft();
    }
  });
  app.addEventListener("change", (ev) => {
    const t = ev.target;
    if (t.id === "skipcyc") { if (t.checked) S.skipCycle = S.cycleId; else delete S.skipCycle; saveState(); return; }
    if (t.id === "pfile" && t.files && t.files.length) {
      uploadPhotos([...t.files]);
      return;
    }
    if (t.id === "rfile" && t.files && t.files[0]) {
      const f = t.files[0];
      t.value = "";
      f.text().then(restoreFrom);
      return;
    }
    if (t.id === "cpose" || t.id === "ca" || t.id === "cb") {
      UIP[t.id] = t.value;
      if (t.id === "cpose") {
        UIP.ca = "";
        UIP.cb = "";
      }
      render();
      return;
    }
    if (t.dataset.exnote !== undefined && t.dataset.exnote) {
      S.exnotes = S.exnotes || {};
      const v = t.value.trim().slice(0, 200);
      if (v) S.exnotes[t.dataset.exnote] = v;
      else delete S.exnotes[t.dataset.exnote];
      saveState();
    }
  });
  app.addEventListener("click", (ev) => {
    const t = ev.target.closest("button");
    if (!t) return;
    if (t.dataset.sel) {
      DR.sel = t.dataset.sel;
      saveDraft();
      render();
      scrollTo(0, 0);
      return;
    }
    if (t.dataset.sore) {
      const d = DR.s[DR.sel];
      d.sore[t.dataset.sore] = +t.dataset.v;
      saveDraft();
      t.parentNode
        .querySelectorAll("button")
        .forEach((b) => b.classList.toggle("on", b === t));
      return;
    }
    if (t.dataset.done) {
      const id = t.dataset.done,
        i = +t.dataset.i,
        d = DR.s[DR.sel];
      const a = d.ex[id] || (d.ex[id] = []);
      a[i] = a[i] || {};
      a[i].ok = !a[i].ok;
      saveDraft();
      t.parentNode.classList.toggle("ok", a[i].ok);
      t.textContent = a[i].ok ? "Done" : "Rest";
      if (a[i].ok)
        startTimer(
          EX[id].t === "c" ? 180 : 120,
          nm(id) + " · set " + (i + 1) + " done",
        );
      return;
    }
    if (t.dataset.swap) {
      swapView(t.dataset.swap);
      return;
    }
    if (t.dataset.sleeppick) {
      sleepPicker();
      return;
    }
    if (t.dataset.editses) {
      editSesView(t.dataset.editses);
      return;
    }
    if (t.dataset.pose) {
      UIP.pose = t.dataset.pose;
      UIP.msg = "";
      document
        .querySelectorAll("[data-pose]")
        .forEach((b) => b.classList.toggle("on", b === t));
      return;
    }
    if (t.dataset.photo) {
      photoView(t.dataset.photo);
      return;
    }
    if (t.dataset.day) {
      setDay(t.dataset.day, t.dataset.t, t.dataset.why || "");
      return;
    }
    if (t.dataset.dayedit) {
      dayView(t.dataset.dayedit);
      return;
    }
    if (t.dataset.delbody) {
      const id = t.dataset.delbody;
      BODY = BODY.filter((x) => x.id !== id);
      dbd("body", id);
      render();
      return;
    }
    const act = t.dataset.act;
    if (act && A[act]) A[act](t);
  });
  $("#ov").addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (b && b.dataset.day) {
      setDay(b.dataset.day, b.dataset.t, b.dataset.why || "");
      $("#ov").innerHTML = "";
      return;
    }
    if (b && b.dataset.delphoto) {
      delPhoto(b.dataset.delphoto, b);
      return;
    }
    if (b && b.dataset.pick) {
      setSwap(b.dataset.for, b.dataset.pick);
      return;
    }
    if (b && b.dataset.pickc) {
      const v = ($("#custom").value || "").trim().slice(0, 60);
      if (v) setSwap(b.dataset.pickc, v);
      return;
    }
    if (b && b.dataset.slset) {
      const val = +(SPK.h + SPK.m / 60).toFixed(4);
      const inp = $("#bsl"),
        lbl = $("#bsllab");
      if (inp) inp.value = val > 0 ? String(val) : "";
      if (lbl) {
        lbl.textContent =
          val > 0 ? fmtSleep(val) : "Last: " + fmtSleep(lastSleep());
        lbl.classList.toggle("mut", !(val > 0));
      }
      $("#ov").innerHTML = "";
      return;
    }
    if (b && b.dataset.slclear) {
      const inp = $("#bsl"),
        lbl = $("#bsllab");
      if (inp) inp.value = "";
      if (lbl) {
        lbl.textContent = "Last: " + fmtSleep(lastSleep());
        lbl.classList.add("mut");
      }
      $("#ov").innerHTML = "";
      return;
    }
    if (b && b.dataset.slpre) {
      const [ph, pm] = b.dataset.slpre.split(":").map(Number);
      setSleepWheel(ph, pm, true);
      return;
    }
    if (b && b.dataset.savetgt) {
      saveTarget(b.dataset.savetgt);
      return;
    }
    if (b && b.dataset.resettgt) {
      resetTarget(b.dataset.resettgt);
      return;
    }
    if (b && b.dataset.saveses) {
      saveSesEdit(b.dataset.saveses);
      return;
    }
    if (ev.target.dataset.close) $("#ov").innerHTML = "";
  });
  function setDay(date, type, why) {
    if (type === "clear") {
      DAYS = DAYS.filter((x) => x.date !== date);
      dbd("days", "d" + date);
      render();
      return;
    }
    saveDay({ id: "d" + date, date, type, why, ts: Date.now() });
    render();
  }
  function dayView(date) {
    const x = dayType(date);
    overlay(
      `<h2>${esc(date)}</h2><p class="mut">Now: ${esc(dayLabel(x))}${x && x.auto ? " (a session was logged)" : ""}</p><div class="row"><button class="btn pri" data-day="${date}" data-t="workout">Workout day</button>${Object.entries(
        RW,
      )
        .map(
          ([k, v]) =>
            `<button class="btn" data-day="${date}" data-t="rest" data-why="${k}">Rest: ${v}</button>`,
        )
        .join(
          "",
        )}<button class="btn" data-day="${date}" data-t="clear">Clear</button></div>`,
    );
  }
  function sleepReadout() {
    const el = $("#slread");
    if (el) el.textContent = SPK.h + "h " + pad(SPK.m) + "m";
    const hw = $("#swh"),
      mw = $("#swm");
    if (hw)
      hw.querySelectorAll(".sopt").forEach((el, i) =>
        el.classList.toggle("on", i === SPK.h),
      );
    if (mw)
      mw.querySelectorAll(".sopt").forEach((el, i) =>
        el.classList.toggle("on", i === SPK.m),
      );
  }
  function setSleepWheel(h, m, smooth) {
    SPK.h = Math.max(0, Math.min(16, h));
    SPK.m = Math.max(0, Math.min(59, m));
    const hw = $("#swh"),
      mw = $("#swm");
    if (hw)
      hw.scrollTo({ top: SPK.h * 44, behavior: smooth ? "smooth" : "instant" });
    if (mw)
      mw.scrollTo({ top: SPK.m * 44, behavior: smooth ? "smooth" : "instant" });
    sleepReadout();
  }
  function sleepPicker() {
    const cur = n0(($("#bsl") && $("#bsl").value) || "");
    const base = cur > 0 ? cur : lastSleep();
    const tot = Math.round(base * 60);
    SPK.h = Math.max(0, Math.min(16, Math.floor(tot / 60)));
    SPK.m = Math.max(0, Math.min(59, tot % 60));
    const hrs = [...Array(17).keys()]
      .map((i) => `<div class="sopt" data-slh="${i}">${i}</div>`)
      .join("");
    const mins = [...Array(60).keys()]
      .map((i) => `<div class="sopt" data-slm="${i}">${pad(i)}</div>`)
      .join("");
    const pre = ["6:30", "7:00", "7:30", "8:00", "8:30", "9:00"]
      .map(
        (p) =>
          `<button type="button" class="chip" data-slpre="${p}">${p.replace(":", "h ")}m</button>`,
      )
      .join("");
    overlay(
      `<h2>Sleep</h2><div class="spick-top"><div class="num" id="slread">${SPK.h}h ${pad(SPK.m)}m</div></div><div class="slbl"><span>Hours</span><span>Minutes</span></div><div class="spick"><div class="sband"></div><div class="swheel" id="swh" aria-label="Hours">${hrs}</div><span class="scol">:</span><div class="swheel" id="swm" aria-label="Minutes">${mins}</div></div><div class="spresets">${pre}</div><div class="row" style="justify-content:center;margin-top:12px"><button type="button" class="btn pri" data-slset="1">Set sleep</button><button type="button" class="btn" data-slclear="1">Clear</button></div>`,
    );
    const hw = $("#swh"),
      mw = $("#swm");
    const bind = (el, key, max) => {
      if (!el) return;
      let raf = 0;
      el.addEventListener(
        "scroll",
        () => {
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = 0;
            const idx = Math.max(
              0,
              Math.min(max, Math.round(el.scrollTop / 44)),
            );
            if (SPK[key] !== idx) {
              SPK[key] = idx;
              sleepReadout();
            }
          });
        },
        { passive: true },
      );
      el.addEventListener("click", (ev) => {
        const d = ev.target.closest(".sopt");
        if (!d) return;
        const v = +(key === "h" ? d.dataset.slh : d.dataset.slm);
        setSleepWheel(key === "h" ? v : SPK.h, key === "m" ? v : SPK.m, true);
      });
    };
    bind(hw, "h", 16);
    bind(mw, "m", 59);
    requestAnimationFrame(() => setSleepWheel(SPK.h, SPK.m, false));
  }
  function swapView(id) {
    const e = EX[id],
      t = exTgt(id),
      ov = !!(S.exOverrides && S.exOverrides[id]);
    const list = [...new Set([e.n, ...(ALTS[e.m + "-" + e.t] || [])])];
    overlay(
      `<h2>Change exercise</h2><p class="mut">Now: ${esc(nm(id))}. This slot stays ${MUS[e.m].n.toLowerCase()}, ${t.r[0]}–${t.r[1]} reps at RIR ${t.rir}.</p>${ISANCH.has(id) ? "<p><b>This is an anchor lift.</b> Changing it mid-test means the next cycle can't judge this muscle on performance. Best to pick before you start, then keep it.</p>" : ""}<div class="row">${list.map((n) => `<button class="chip ${n === nm(id) ? "on" : ""}" data-pick="${esc(n)}" data-for="${id}">${esc(n)}${n === e.n ? " (default)" : ""}</button>`).join("")}</div>${(() => {
        const o = Object.keys(EX).filter(
          (x) => x !== id && nm(x) === nm(id) && !ISANCH.has(x),
        );
        return o.length
          ? `<label class="row" style="margin-top:12px;flex-wrap:nowrap;gap:10px"><input type="checkbox" id="swall" checked style="width:22px;height:22px;flex:none"><span>Also change it everywhere else ${esc(nm(id))} appears (${o.length} other slot${o.length > 1 ? "s" : ""}, anchor lifts excluded)</span></label>`
          : "";
      })()}<label class="field" style="margin-top:14px">Or type your own<input id="custom" style="width:100%" maxlength="60" placeholder="Exercise name"></label><div class="row" style="margin-top:8px"><button class="btn" data-pickc="${id}">Use this name</button></div><div style="border-top:1px solid var(--line);margin-top:16px;padding-top:14px"><h3>Rep range & RIR</h3><p class="mut small" style="margin:4px 0 10px">Default for this slot: ${e.r[0]}–${e.r[1]} reps, RIR ${e.rir}.${ISANCH.has(id) ? " Changing an anchor lift mid-test can affect cycle-to-cycle comparisons." : ""}</p><div class="row" style="align-items:end"><label class="field">Min reps<input id="trmin" inputmode="numeric" style="width:5em;color:var(--ink)" value="${t.r[0]}"></label><label class="field">Max reps<input id="trmax" inputmode="numeric" style="width:5em;color:var(--ink)" value="${t.r[1]}"></label><label class="field">RIR<input id="trrir" style="width:6em;color:var(--ink)" maxlength="8" placeholder="1–2" value="${esc(t.rir)}"></label></div><p class="small pw" id="tgtmsg" role="status" style="margin:6px 0 0"></p><div class="row" style="margin-top:8px"><button class="btn pri" data-savetgt="${id}">Save target</button>${ov ? `<button class="btn" data-resettgt="${id}">Reset to default</button>` : ""}</div></div>`,
    );
  }
  function saveTarget(id) {
    const e = EX[id],
      msg = $("#tgtmsg");
    const rMin = Math.round(n0($("#trmin").value)),
      rMax = Math.round(n0($("#trmax").value));
    const rir = String($("#trrir").value || "")
      .trim()
      .replace(/-/g, "–")
      .slice(0, 8);
    if (!(rMin >= 1 && rMax >= rMin && rMax <= 50)) {
      if (msg) msg.textContent = "Rep range must be 1 to 50, with min <= max.";
      return;
    }
    if (!/^\d+(?:–\d+)?$/.test(rir)) {
      if (msg) msg.textContent = "RIR must look like 1, 0–1, or 1–2.";
      return;
    }
    if (rir.includes("–")) {
      const [a, b] = rir.split("–").map(Number);
      if (b < a) {
        if (msg) msg.textContent = "RIR range min must be <= max.";
        return;
      }
    }
    S.exOverrides = S.exOverrides || {};
    if (rMin === e.r[0] && rMax === e.r[1] && rir === e.rir)
      delete S.exOverrides[id];
    else S.exOverrides[id] = { r: [rMin, rMax], rir };
    saveState();
    $("#ov").innerHTML = "";
    render();
    toast("Target updated");
  }
  function resetTarget(id) {
    if (S.exOverrides) delete S.exOverrides[id];
    saveState();
    $("#ov").innerHTML = "";
    render();
    toast("Target reset to default");
  }
  function editSesView(id) {
    const s = SES.find((x) => x.id === id);
    if (!s) return;
    const fin = S.cycles.some((c) => c.id === s.cyc);
    const body = s.ex
      .map((e, ei) => {
        const dot =
          EX[e.id] && MUS[EX[e.id].m] ? MUS[EX[e.id].m].c : "var(--gry)";
        const rs = e.sets
          .map(
            (x, si) =>
              `<div class="set" style="grid-template-columns:28px repeat(3,minmax(0,1fr))"><span class="n">${si + 1}</span><input data-es="w" data-ei="${ei}" data-si="${si}" inputmode="decimal" placeholder="kg" aria-label="Set ${si + 1} weight" value="${esc(x.w ?? "")}"><input data-es="r" data-ei="${ei}" data-si="${si}" inputmode="numeric" placeholder="reps" aria-label="Set ${si + 1} reps" value="${esc(x.r ?? "")}"><input data-es="q" data-ei="${ei}" data-si="${si}" inputmode="decimal" placeholder="RIR" aria-label="Set ${si + 1} RIR" value="${esc(x.q !== "" && x.q != null ? x.q : "")}"></div>`,
          )
          .join("");
        return `<div style="border-top:1px solid var(--line);padding:12px 0"><div class="row" style="gap:8px;margin-bottom:8px;flex-wrap:nowrap"><span class="dot" style="background:${dot}"></span><b>${esc(e.n || (EX[e.id] ? EX[e.id].n : e.id))}</b></div>${rs}<label class="pain">Joint pain (0–10) <select data-epain="${ei}">${[...Array(11).keys()].map((v) => `<option ${(e.pain || 0) === v ? "selected" : ""}>${v}</option>`).join("")}</select></label></div>`;
      })
      .join("");
    overlay(
      `<h2>Edit ${esc(SN[s.k] || s.k)}</h2><p class="mut small">${esc(s.date)} · ${esc(PH[s.phase] || s.phase)}</p><p class="small ${fin ? "banner" : ""}" style="${fin ? "padding:8px 10px;border-radius:8px;border:1px solid var(--yel);" : ""}">${fin ? "This session is from a finished cycle. Edits update History, Analysis, and next-time suggestions; the finished cycle report stays as recorded." : "Updates History, Analysis, next-time suggestions, and this cycle's report. Date, cycle, phase, and exercise list stay locked."}</p><div id="eswrap">${body}</div><label class="field" style="margin-top:8px">Notes<textarea id="esnote" rows="2" style="min-height:60px">${esc(s.note || "")}</textarea></label><p class="small pw" id="esmsg" role="status" style="margin:6px 0 0"></p><div class="row" style="margin-top:10px"><button class="btn pri" data-saveses="${esc(s.id)}">Save changes</button></div>`,
    );
  }
  function saveSesEdit(id) {
    const s = SES.find((x) => x.id === id);
    if (!s) return;
    const msg = $("#esmsg");
    const next = [];
    for (let ei = 0; ei < s.ex.length; ei++) {
      const e = s.ex[ei];
      const sets = [];
      for (let si = 0; si < e.sets.length; si++) {
        const wEl = document.querySelector(
            `[data-es="w"][data-ei="${ei}"][data-si="${si}"]`,
          ),
          rEl = document.querySelector(
            `[data-es="r"][data-ei="${ei}"][data-si="${si}"]`,
          ),
          qEl = document.querySelector(
            `[data-es="q"][data-ei="${ei}"][data-si="${si}"]`,
          );
        const w = n0(wEl && wEl.value),
          r = Math.round(n0(rEl && rEl.value)),
          qRaw = String((qEl && qEl.value) || "").trim();
        if (!(w > 0 && r >= 1)) {
          if (msg)
            msg.textContent = `Enter weight (> 0) and reps (>= 1) for ${e.n || (EX[e.id] ? EX[e.id].n : e.id)}, set ${si + 1}.`;
          return;
        }
        let q = "";
        if (qRaw !== "") {
          const qv = parseFloat(qRaw.replace(",", "."));
          if (!isFinite(qv) || qv < 0) {
            if (msg)
              msg.textContent = `RIR must be 0 or higher (or blank) for ${e.n || (EX[e.id] ? EX[e.id].n : e.id)}, set ${si + 1}.`;
            return;
          }
          q = qv;
        }
        sets.push({ w, r, q });
      }
      const pEl = document.querySelector(`[data-epain="${ei}"]`);
      next.push(Object.assign({}, e, { sets, pain: pEl ? +pEl.value : 0 }));
    }
    s.ex = next;
    s.note = String(($("#esnote") && $("#esnote").value) || "");
    saveSes(s);
    $("#ov").innerHTML = "";
    render();
    toast("Session updated");
  }
  function setSwap(id, n, all) {
    if (all === undefined) all = !!($("#swall") && $("#swall").checked);
    S.swaps = S.swaps || {};
    const prev = nm(id);
    const ids = [
      id,
      ...(all
        ? Object.keys(EX).filter(
            (x) => x !== id && nm(x) === prev && !ISANCH.has(x),
          )
        : []),
    ];
    for (const x of ids) {
      if (n === EX[x].n) delete S.swaps[x];
      else S.swaps[x] = { n, since: Date.now() };
      if (prev !== n && ISANCH.has(x)) delete S.prevAnch[EX[x].m];
    }
    saveState();
    $("#ov").innerHTML = "";
    render();
  }

  const A = {
    startNow() {
      S.phase = "base";
      S.startedAt = S.startedAt || today();
      saveState();
      render();
    },
    startReturn() {
      if (S.phase === "idle") S.startedAt = today();
      S.phase = "return";
      S.returnLeft = 2;
      S.prevAnch = {};
      S.warn = {};
      S.flat = {};
      S.cycleDone = [];
      S.cycleId++;
      saveState();
      location.hash = "#today";
      render();
    },
    skipReturn(t) {
      if (S.phase !== "return") return;
      if (t.dataset.sure !== "1") {
        const orig = t.dataset.orig || t.textContent;
        t.dataset.orig = orig;
        t.dataset.sure = "1";
        t.textContent = "Tap again to start calibration";
        setTimeout(() => {
          t.dataset.sure = "";
          t.textContent = orig;
        }, 4000);
        return;
      }
      if (!S.startedAt) S.startedAt = today();
      S.phase = "base";
      S.returnLeft = 0;
      S.prevAnch = {};
      S.warn = {};
      S.flat = {};
      if (S.cycleDone.length) {
        S.cycleDone = [];
        S.cycleId++;
        DR.sel = null;
        saveDraft();
      }
      saveState();
      location.hash = "#today";
      render();
      toast("Calibration cycle started");
    },
    holdClean() {
      const G = S.good || { 1: {}, 2: {} };
      for (const m of PRI) {
        const clean = (G[2] && G[2][m]) || (G[1] && G[1][m]) || (S.clean || {})[m] || baseVol(m);
        S.extras[m] = Math.max(0, clean - baseVol(m));
      }
      S.phase = "done";
      S.warn = {};
      S.flat = {};
      delete S.skipCycle;
      saveState();
      render();
      toast("Plan set to Last clean volumes");
    },
    dismiss() {
      S.dismissAt = today();
      saveState();
      render();
    },
    toggleD6() {
      S.allowD6 = !S.allowD6;
      saveState();
      render();
    },
    clearDraft() {
      DR.s[DR.sel] = { sore: {}, ex: {}, pain: {}, note: "" };
      saveDraft();
      render();
    },
    finish() {
      const k = DR.sel,
        d = DR.s[k];
      const R = rows(k);
      const ex = [];
      for (const r of R) {
        const sets = (d.ex[r.id] || [])
          .slice(0, r.sets)
          .map((s) => ({
            w: n0(s && s.w),
            r: Math.round(n0(s && s.r)),
            q: s && s.q !== undefined && s.q !== "" ? n0(s.q) : "",
          }))
          .filter((s) => s.w > 0 && s.r > 0);
        if (sets.length)
          ex.push({ id: r.id, n: nm(r.id), sets, pain: d.pain[r.id] || 0 });
      }
      if (!ex.length) {
        overlay(
          "<h2>Nothing logged yet</h2><p>Enter weight and reps for at least one set before finishing.</p>",
        );
        return;
      }
      const ts = Date.now();
      const s = {
        id: "s" + ts,
        ts,
        date: today(),
        k,
        phase: S.phase,
        block: S.block,
        cyc: S.cycleId,
        sore: d.sore,
        ex,
        note: d.note || "",
      };
      {
        const sh = shortFor(k);
        if (sh) s.short = sh.min;
      }
      SES.push(s);
      saveSes(s);
      {
        const r = DAYS.find((x) => x.date === s.date);
        if (!r || r.type !== "workout")
          saveDay({
            id: "d" + s.date,
            date: s.date,
            type: "workout",
            why: "",
            ts,
          });
      }
      if (!S.cycleDone.includes(k)) S.cycleDone.push(k);
      S.lastAt = today();
      if (S.oneSwap) for (const r of R) delete S.oneSwap[r.id];
      if (S.short && S.short.k === k) delete S.short;
      delete DR.s[k];
      DR.sel = null;
      saveDraft();
      let rec = null;
      if (cycleOrder().every((x) => S.cycleDone.includes(x))) rec = endCycle();
      saveState();
      if (rec && LL.onCycleEnd)
        try {
          LL.onCycleEnd(rec);
        } catch (e) {
          console.error(e);
        }
      $("#tstop").click();
      render();
      scrollTo(0, 0);
      if (rec)
        overlay(
          `<h2>Cycle complete</h2><p>Next: <b>${PH[S.phase]}</b>${S.phase === "done" ? ". Copy your summary from the Data tab, or talk it through with the coach." : S.phase === "deload" ? ". One cycle at half the sets, RIR 3–4, same weights." : "."}</p>${reportHTML(rec).replace("<details>", "<details open>")}<p class="small">Your cycle check-in is waiting on the <a href="#coach" data-close="1">Coach</a> tab.</p>`,
        );
      else
        overlay(
          `<h2>${k} saved</h2><p>Next up: ${SN[cycleOrder().find((x) => !S.cycleDone.includes(x))] || "–"}.</p>`,
        );
    },
    addBody() {
      const date = $("#bdate").value || today();
      const kg = n0($("#bkg").value),
        sl = n0($("#bsl").value);
      if (!kg && !sl) return;
      const old = BODY.find((x) => x.id === "b" + date) || {};
      const b = Object.assign({}, old, { id: "b" + date, date, kg: kg > 0 ? kg : old.kg || 0, sleep: sl > 0 ? sl : old.sleep || 0 });
      BODY = BODY.filter((x) => x.id !== b.id);
      BODY.push(b);
      saveBody(b);
      render();
    },
    addMeas() {
      const date = ($("#mdate") && $("#mdate").value) || today();
      const meas = {};
      for (const [k] of MEAS_K) {
        const el = document.getElementById("m-" + k);
        const v = n0(el && el.value);
        if (v > 0) meas[k] = +v.toFixed(1);
      }
      if (!Object.keys(meas).length) return;
      const old = BODY.find((x) => x.id === "b" + date) || {};
      const b = Object.assign({}, old, { id: "b" + date, date, kg: old.kg || 0, sleep: old.sleep || 0, meas: Object.assign({}, old.meas || {}, meas) });
      BODY = BODY.filter((x) => x.id !== b.id);
      BODY.push(b);
      saveBody(b);
      render();
      toast("Measurements saved");
    },
    copySum() {
      copy(summary(), $("#out"));
    },
    copyBak() {
      copy(JSON.stringify(backupObj()), $("#restore"));
      markExport();
    },
    async exportBak() {
      const inc = !!($("#incph") && $("#incph").checked);
      const o = backupObj();
      let np = 0;
      if (inc) {
        o.PHOTOS = [];
        for (const p of PHOTOS) {
          try {
            const r = await IDB.get("photos", p.id);
            if (r && r.blob) {
              o.PHOTOS.push(Object.assign({}, p, { data: await b64(r.blob) }));
              np++;
            } else o.PHOTOS.push(p);
          } catch (e) {
            o.PHOTOS.push(p);
          }
        }
      }
      const blob = new Blob([JSON.stringify(o)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "liftlab-backup-" + today() + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 5000);
      markExport();
      if (route() === "today") render();
      bmsg(
        "Backup file saved to your downloads" +
          (inc ? " with " + np + " photo" + (np === 1 ? "" : "s") : "") +
          ".",
      );
    },
    restore() {
      restoreFrom($("#restore").value);
    },
    cancelShort() {
      delete S.short;
      saveState();
      render();
    },
    reset(t) {
      if (t.dataset.sure !== "1") {
        t.dataset.sure = "1";
        t.textContent = "Tap again to erase all data";
        setTimeout(() => {
          t.dataset.sure = "";
          t.textContent = "Reset everything";
        }, 4000);
        return;
      }
      S = fresh();
      SES = [];
      BODY = [];
      DAYS = [];
      PHOTOS = [];
      for (const u of PURL.values()) URL.revokeObjectURL(u);
      PURL.clear();
      DR = { sel: null, s: {} };
      saveDraft();
      qw(async () => {
        for (const st of ["sessions", "body", "days", "photos"])
          await IDB.clear(st);
      });
      saveState();
      if (LL.onDataReplaced) LL.onDataReplaced();
      render();
    },
  };

  function nextK() {
    if (S.phase === "idle") return null;
    const left = cycleOrder().filter((k) => !S.cycleDone.includes(k));
    return DR.sel && left.includes(DR.sel) ? DR.sel : left[0] || null;
  }
  const backupObj = () => ({ S: plain(S), SES, BODY, DAYS, PHOTOS });
  function markExport() {
    LASTEXP = Date.now();
    kvSet("lastExport", LASTEXP);
  }
  const expDue = () =>
    (SES.length > 0 || BODY.length > 0) &&
    (!LASTEXP || Date.now() - LASTEXP > 7 * 864e5);
  function bmsg(t) {
    const el = $("#bakmsg");
    if (el) el.textContent = t;
    else toast(t);
  }
  const b64 = (blob) =>
    new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result);
      r.onerror = () => rej(r.error);
      r.readAsDataURL(blob);
    });
  async function restoreFrom(txt) {
    let o;
    try {
      o = JSON.parse(String(txt || "").trim());
      if (!o || !o.S || typeof o.S !== "object" || !Array.isArray(o.SES))
        throw 0;
    } catch (e) {
      bmsg("That doesn't look like a backup from this app.");
      return;
    }
    if (
      (SES.length || BODY.length) &&
      !confirm("Replace the training data on this device with this backup?")
    )
      return;
    bmsg("Restoring…");
    S = Object.assign(fresh(), o.S);
    SES = o.SES.filter((x) => x && x.id);
    BODY = (o.BODY || []).filter((x) => x && x.id);
    DAYS = (o.DAYS || []).filter((x) => x && x.id);
    const inc = Array.isArray(o.PHOTOS) ? o.PHOTOS : [];
    const have = new Set(PHOTOS.map((p) => p.id));
    let added = 0,
      skipped = 0;
    await qw(async () => {
      for (const st of ["sessions", "body", "days"]) await IDB.clear(st);
      await IDB.put("state", "S", plain(S));
      for (const x of SES) await IDB.put("sessions", x.id, plain(x));
      for (const x of BODY) await IDB.put("body", x.id, plain(x));
      for (const x of DAYS) await IDB.put("days", x.id, plain(x));
      for (const p of inc) {
        if (!p || !p.id || have.has(p.id)) continue;
        if (typeof p.data === "string" && p.data.startsWith("data:image/")) {
          const blob = await (await fetch(p.data)).blob();
          const m = {
            id: p.id,
            date: p.date,
            pose: p.pose,
            ts: p.ts || Date.now(),
          };
          await IDB.put("photos", m.id, Object.assign({}, m, { blob }));
          PHOTOS.push(m);
          added++;
        } else skipped++;
      }
    });
    DR = { sel: null, s: {} };
    saveDraft();
    if (LL.onDataReplaced) LL.onDataReplaced();
    render();
    if (syncErr) {
      bmsg("Restore failed while saving. Try again, and keep the backup file.");
      return;
    }
    bmsg(
      `Backup restored: ${SES.length} sessions, ${BODY.length} bodyweight entries, ${DAYS.length} day logs.` +
        (added ? ` ${added} photo${added > 1 ? "s" : ""} added.` : "") +
        (skipped
          ? ` ${skipped} photo${skipped > 1 ? "s were" : " was"} stored on claude.ai and could not be transferred; re-add them from your gallery.`
          : ""),
    );
  }

  async function load() {
    try {
      await IDB.open();
      const [st, ss, bb, dd, pp, le] = await Promise.all([
        IDB.get("state", "S"),
        IDB.all("sessions"),
        IDB.all("body"),
        IDB.all("days"),
        IDB.all("photos"),
        IDB.get("kv", "lastExport"),
      ]);
      if (st) S = Object.assign(fresh(), st);
      SES = ss || [];
      BODY = bb || [];
      DAYS = dd || [];
      PHOTOS = (pp || []).map((p) => {
        const m = Object.assign({}, p);
        delete m.blob;
        return m;
      });
      LASTEXP = le || null;
      let ch = false;
      if (S.oneSwap)
        for (const id of Object.keys(S.oneSwap))
          if (S.oneSwap[id].date !== today()) {
            delete S.oneSwap[id];
            ch = true;
          }
      if (S.short && S.short.date !== today()) {
        delete S.short;
        ch = true;
      }
      if (ch) saveState();
    } catch (e) {
      console.error(e);
      STORE_ERR = (e && e.message) || "IndexedDB failed";
    }
    loaded = true;
    render();
    persist();
    if (LL.onReady)
      try {
        LL.onReady();
      } catch (e) {
        console.error(e);
      }
  }
  async function persist() {
    try {
      if (!navigator.storage || !navigator.storage.persist) return;
      PERSIST = await navigator.storage.persisted();
      if (!PERSIST) PERSIST = await navigator.storage.persist();
      if (route() === "data") render();
    } catch (e) {}
  }

  // API for coach.js (it reads data through getters because S, SES... are reassigned on restore)
  const LL = (window.LL = {
    get S() {
      return S;
    },
    get SES() {
      return SES;
    },
    get BODY() {
      return BODY;
    },
    get DAYS() {
      return DAYS;
    },
    get PHOTOS() {
      return PHOTOS;
    },
    get loaded() {
      return loaded;
    },
    V,
    A,
    EX,
    MUS,
    PRI,
    FIXED,
    ANCH,
    ISANCH,
    SN,
    PH,
    RW,
    ALTS,
    CAND,
    RULES0,
    RU,
    nm,
    exTgt,
    oneSw,
    shortFor,
    nextK,
    buildPlan,
    rows,
    volOf,
    volFrac,
    latestMeas,
    MEAS_K,
    baseVol,
    est,
    cycleOrder,
    bwAdvice,
    bwRate,
    weeksSince,
    rirFlags,
    painList,
    insights,
    anchorPts,
    e1,
    dayType,
    dayLabel,
    summary,
    reportHTML,
    route,
    today,
    days,
    pd,
    ymd,
    fD,
    esc,
    fmt,
    $,
    saveState,
    saveDay,
    setSwap,
    setDay,
    render,
    overlay,
    toast,
    copy,
    IDB,
    kvGet,
    kvSet,
    qw,
    plain,
    onCycleEnd: null,
    onReady: null,
    onDataReplaced: null,
  });
  $("#app").innerHTML = '<p class="mut">Loading…</p>';
  if ("serviceWorker" in navigator && location.protocol !== "file:")
    window.addEventListener("load", () =>
      navigator.serviceWorker
        .register("sw.js")
        .catch((e) => console.warn("Service worker not registered", e)),
    );
  // Boot after every script (coach.js too) has run, so its views and hooks exist before the first render.
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", load);
  else load();
}
