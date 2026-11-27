/* What Miro has learned to become, kept for the run. The tutorial's tastes fade when its results
   show (baseForm()), Baihe's open cans are kept for good, and the finale simply unlocks everything. */
const BASE = { tiny: false, giant: false, liquid: false, shadow: false };

const learned = { ...BASE };

export function baseForms() {
  return { ...BASE };
}

export function learnedForms() {
  return { ...learned };
}

export function learn(form) {
  if (form in learned) learned[form] = true;
  return learnedForms();
}

export function learnAll() {
  for (const k in learned) learned[k] = true;
  return learnedForms();
}

export function forgetAll() {
  for (const k in learned) learned[k] = BASE[k];
  return learnedForms();
}

export function knows(form) {
  return !!learned[form];
}

// the three Baihe cans: with all of them open, the shadow wakes up too
export function allCansOpen() {
  return learned.tiny && learned.giant && learned.liquid;
}

/* The player's form flags follow the run's progress (plus whatever this level has handed out). */
export function applyForms(player, extra) {
  const f = { ...learned, ...(extra || {}) };
  player.canTiny = f.tiny;
  player.canGiant = f.giant;
  player.canLiquid = f.liquid;
  player.canShadow = f.shadow;
  return f;
}