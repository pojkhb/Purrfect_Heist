/* Closing seam anchors, shared by the chapter flows: the anchors a dog actually saw open, which one
   it goes for, the escape-route guard that never lets it close Miro's last way back to the box, and
   the seal itself (the anchor closes for a while and its pair drops).
   The flow still owns the dog's job — Ashou tapes, Paopao mops — and the words it says. */
import { TUNING } from "@/game/data/tuning.js";
import { reachable } from "@/game/ai/gridGraph.js";

export class AnchorGuard {
  constructor(level, sealTime, cooldown) {
    this.level = level;
    this.sealTime = sealTime;
    this.cooldown = cooldown;
    this.reset();
  }

  reset() {
    this.t = 0;
    this.known = new Set();
  }

  tick(dt) {
    this.t = Math.max(0, this.t - dt);
  }

  // a dog only knows an anchor of a seam it actually saw in use
  watch(seams, dogs) {
    if (!seams || !seams.pair) return;
    if (!(dogs || []).some((d) => d.seen)) return;
    this.known.add(seams.pair.aId);
    this.known.add(seams.pair.bId);
  }

  // the first anchor it knows that is not closed yet
  target(seams) {
    if (!seams) return null;
    for (const id of this.known) {
      const a = seams.byId.get(id);
      if (a && !a.sealed) return a;
    }
    return null;
  }

  /* Never close Miro's last way back to the box: the cat's own floor grid still has to reach it. */
  routeToBox(game) {
    const w = game.setWorld;
    if (!w) return true;
    const tiny = TUNING.forms.tiny;
    return reachable(
      w.catGrid,
      game.colliders,
      game.player.pos,
      { x: this.level.boxProp.x, z: this.level.boxProp.z },
      tiny.radius,
      tiny.height,
      w.catGrid.portals,
    );
  }

  // the dog gives the job up for one cooldown and walks over to look instead
  refuse(dog, anchor) {
    this.t = this.cooldown;
    if (dog && anchor) dog.startInvestigate({ x: anchor.x, z: anchor.z, kind: "seam" });
  }

  // the job is done: the anchor closes for a while and the dog forgets it
  close(anchor, game) {
    if (!anchor) return;
    if (game.seams) game.seams.seal(anchor.id, this.sealTime);
    this.known.delete(anchor.id);
    this.t = this.cooldown;
  }

  restore(ids) {
    this.known = new Set(ids || []);
    this.t = 0;
  }
}