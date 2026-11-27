/* The player's small save, kept in this browser only (localStorage): cleared chapters and best times,
   the bowls found, Miru's outfit, whether the opening story was seen and the cat friends helped
   (each chapter whose three friends are helped adds a link to Miru's fishbone). Every read and write is guarded:
   in a private window or with storage blocked the game still runs, it just forgets on reload. */
const KEY = "purrfect-heist-save-v1";
import { NPCS } from "@/game/data/npcs.js";
import { CHAPTER_ORDER, prevChapter } from "@/game/data/chapters.js";

const EMPTY = { cleared: {}, bowls: [], look: null, storySeen: false, settings: null, friends: [], unlockAll: false };

let cache = null;

function load() {
  if (cache) return cache;
  cache = { ...EMPTY, cleared: {}, bowls: [], friends: [] };
  try {
    if (typeof window === "undefined" || !window.localStorage) return cache;
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return cache;
    const d = JSON.parse(raw);
    if (d && typeof d === "object") {
      if (d.cleared && typeof d.cleared === "object") cache.cleared = d.cleared;
      if (Array.isArray(d.bowls)) cache.bowls = d.bowls.filter((b) => typeof b === "string");
      if (d.look && typeof d.look === "object") cache.look = d.look;
      cache.storySeen = !!d.storySeen;
      if (d.settings && typeof d.settings === "object") cache.settings = d.settings;
      if (Array.isArray(d.friends)) cache.friends = d.friends.filter((f) => typeof f === "string");
      cache.unlockAll = !!d.unlockAll;
    }
  } catch {
    /* storage blocked or corrupt: start fresh */
  }
  return cache;
}

function store() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(KEY, JSON.stringify(load()));
  } catch {
    /* storage blocked or full: keep it in memory */
  }
}

/* ---- chapters ---- */
export function clearedInfo(levelId) {
  return load().cleared[levelId] || null;
}

export function isCleared(levelId) {
  return !!load().cleared[levelId];
}

// a chapter opens once the one before it is cleared (the first is always open)
export function isUnlocked(levelId) {
  if (!CHAPTER_ORDER.includes(levelId)) return true;
  const prev = prevChapter(levelId);
  return !prev || load().unlockAll || isCleared(prev);
}

// the debug panel's shortcut: every chapter open (kept in this browser)
export function unlockAllChapters() {
  load().unlockAll = true;
  store();
}

// a chapter's results: remember that it was cleared and keep the best time
export function recordClear(levelId, time) {
  const s = load();
  const prev = s.cleared[levelId];
  const t = Math.max(0, Number(time) || 0);
  s.cleared[levelId] = { best: prev && prev.best > 0 ? Math.min(prev.best, t || prev.best) : t };
  store();
}

/* ---- bowls (one per chapter) ---- */
export function savedBowls() {
  return [...load().bowls];
}

export function saveBowls(list) {
  load().bowls = [...new Set(list)];
  store();
}

/* ---- Miru's outfit ---- */
export function getLook() {
  return load().look ? { ...load().look } : null;
}

export function setLook(look) {
  load().look = look ? { hat: look.hat, back: look.back, face: look.face, scarf: look.scarf } : null;
  store();
}

/* ---- the opening story ---- */
export function storySeen() {
  return load().storySeen;
}

export function markStorySeen() {
  load().storySeen = true;
  store();
}

/* ---- settings: the panels' size and the mouse lock ---- */
const SETTINGS = { uiScale: 1, mouseLock: true };

export function getSettings() {
  const s = load().settings || {};
  const ui = Number(s.uiScale);
  return {
    uiScale: ui >= 0.7 && ui <= 1.6 ? ui : SETTINGS.uiScale,
    mouseLock: s.mouseLock == null ? SETTINGS.mouseLock : !!s.mouseLock,
  };
}

export function setSettings(next) {
  load().settings = { ...getSettings(), ...(next || {}) };
  store();
}

/* ---- the cat friends: three per chapter; a chapter with all three helped adds one fishbone link (5 in all) ---- */
export function friendsHelped() {
  return [...load().friends];
}

export function hasHelped(id) {
  return load().friends.includes(id);
}

// true the first time (a replayed game gives nothing new)
export function markHelped(id) {
  const s = load();
  if (s.friends.includes(id)) return false;
  s.friends = [...s.friends, id];
  store();
  return true;
}

// how many of a chapter's friends have been helped, and how many it has
export function helpedIn(levelId) {
  const list = NPCS[levelId] || [];
  const done = load().friends;
  return { n: list.filter((f) => done.includes(f.id)).length, of: list.length };
}

// a chapter whose friends are all helped
export function friendsDone(levelId) {
  const h = helpedIn(levelId);
  return h.of === 0 || h.n >= h.of;
}

// the fishbone's level: 0 (none yet) .. 5 (every chapter's friends helped)
export function boneLevel() {
  return Math.min(5, CHAPTER_ORDER.filter((id) => (NPCS[id] || []).length && friendsDone(id)).length);
}
