/* The empty bowls Miru has found, one per chapter, kept in this browser (save.js) so they survive a reload
   and chapters can be played on different days. Every level's counter and the results line read the same number. */
import { savedBowls, saveBowls } from "@/game/save.js";

export const BOWL_TOTAL = 2;

let found = null;

function set() {
  if (!found) found = new Set(savedBowls());
  return found;
}

export function bowlCount() {
  return set().size;
}

export function hasBowl(levelId) {
  return set().has(levelId);
}

// one bowl per chapter, so replaying a chapter or reloading a checkpoint cannot double it
export function takeBowl(levelId) {
  if (levelId) {
    set().add(levelId);
    saveBowls([...set()]);
  }
  return set().size;
}

export function dropBowl(levelId) {
  set().delete(levelId);
  saveBowls([...set()]);
  return set().size;
}
