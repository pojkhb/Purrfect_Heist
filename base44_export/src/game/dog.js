/* Ashou the guard dog: patrol, suspicion, chase, search, sounds, the floor cone and the sniff states.
   The dog only ever walks paths from the waypoint graph — it never teleports. */
import { TUNING } from "@/game/data/tuning.js";
import { getLevel } from "@/game/data/levels/index.js";
import { moveCircle } from "@/game/core/collision.js";
import { planPath, segmentClear, nearestNode } from "@/game/ai/nav.js";
import { segmentBlocked, inCone } from "@/game/ai/perception.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { clampDepth } from "@/game/swim.js";
import { VisionCone } from "@/game/visionCone.js";
import { SuspectBar } from "@/game/suspectBar.js";

const wrap = (a) => {
  let v = a;
  while (v > Math.PI) v -= Math.PI * 2;
  while (v < -Math.PI) v += Math.PI * 2;
  return v;
};
const turnToward = (from, to, max) => {
  const d = wrap(to - from);
  return from + Math.max(-max, Math.min(max, d));
};

export class Dog {
  constructor(THREE, model, colliders, graph, kind = "ashou") {
    this.model = model;
    this.colliders = colliders;
    this.graph = graph;
    this.kind = kind;
    this.cone = new VisionCone(THREE, colliders);
    this.bar = new SuspectBar(THREE);
    this.onTapeDone = null;
    // a boss dog reports each time Miru fools him: "sound" (a noise led him nowhere), "lost" (a chase went cold)
    this.onFooled = null;
    this.onTrailDone = null;
    this.onMopDone = null;
    // boxes that cut every sight line while they are in the list (the steam zone)
    this.sightZones = [];
    // under the sea he swims: his own cruising depth while on his beat, Miru's depth while after her
    this.swim = !!getLevel().underwater;
    this.cruise = 0.4;
    this.reset();
  }

  reset() {
    const s = this.graph.start;
    this.x = s.x;
    this.z = s.z;
    this.feet = this.swim ? this.cruise : groundHeightAt(s.x, s.z);
    this.yaw = s.yaw;
    this.state = "patrol";
    this.suspicion = 0;
    this.fillRate = 1 / TUNING.dog.confirmTime;
    this.lastSeen = null;
    this.lastHeading = null;
    this.searchHeading = null;
    this.searchHurry = false;
    this.sinceSeen = 99;
    this.clue = null;
    this.sniffing = false;
    this.sniffT = 0;
    this.searchT = 0;
    this.searchStep = 0;
    this.searchAt = false;
    this.pauseT = 0;
    this.patrolIndex = 0;
    this.path = null;
    this.pathGoal = null;
    this.pathIndex = 0;
    this.moving = false;
    this.seen = false;
    this.frozen = false;
    this.guardPost = null;
    this.lookYaw = 0;
    this.stuckT = 0;
    this.catWasInBox = false;
    this.time = 0;
    this.tape = null;
    this.trail = null;
    this.mop = null;
    this.lookDown = false;
    this.watchSpot = null;
    this.sweep = null;
    this.sweepI = 0;
    this.sweepT = 0;
    this.extraSight = null;
    this.blindT = 0;
    this.immuneT = 0;
    this.drive(0);
    this.sync(0);
  }

  setState(next) {
    if (this.state === next) return;
    this.state = next;
    this.path = null;
    this.pathGoal = null;
    this.pathIndex = 0;
    this.sniffing = false;
    this.sniffT = 0;
    this.pauseT = 0;
  }

  // ---------- perception ----------
  canSee(cat) {
    const D = TUNING.dog;
    if (cat.hidden) return false;
    // a dog with its eyes on the floor sees nothing; a form can shorten the reach (Shadow)
    if (this.blindT > 0 || this.immuneT > 0 || this.lookDown) return false;
    // a searchlight reads whatever its cone falls on, whatever shape the cat is wearing
    if (this.extraSight && this.extraSight(cat)) return true;
    const dx = cat.x - this.x;
    const dz = cat.z - this.z;
    const dy = cat.feet - this.feet;
    // sight is 3D: a cat a terrace up is farther away than it looks on the map
    const dist = Math.hypot(dx, dz, dy);
    const range = cat.sightRange || D.sightRange;
    if (dist > range) return false;
    if (!inCone(dx, dz, Math.sin(this.yaw), Math.cos(this.yaw), D.fov / 2, range)) return false;
    if (dist < 0.05) return true;
    const chest = cat.feet + cat.height * D.chestFactor;
    const head = cat.feet + cat.height * D.headFactor;
    const eye = this.feet + D.eyeHeight;
    // steam: a sight line that passes through the zone sees nothing, in or out
    if (this.sightZones.length) {
      const cut =
        segmentBlocked(this.x, eye, this.z, cat.x, chest, cat.z, this.sightZones) ||
        segmentBlocked(this.x, eye, this.z, cat.x, head, cat.z, this.sightZones);
      if (cut) return false;
    }
    if (!segmentBlocked(this.x, eye, this.z, cat.x, chest, cat.z, this.colliders)) return true;
    return !segmentBlocked(this.x, eye, this.z, cat.x, head, cat.z, this.colliders);
  }

  hearSound(x, z, radius, y) {
    if (this.state === "chase") return; // a meow never makes the dog forget the cat it is chasing
    if (this.guardPost && !this.guardWatch) return; // a dozing dog ignores sounds
    // sound is 3D too: a noise on another terrace is farther than its map distance
    const dy = (y == null ? this.feet : y) - this.feet;
    if (Math.hypot(x - this.x, z - this.z, dy) > radius) return;
    this.startInvestigate({ x, z, kind: "sound" });
  }

  /* A dog that watched a seam used walks the real way to the exit and watches it: normal eyes,
     normal suspicion, no sealing. */
  setWatch(spot) {
    this.watchSpot = spot ? { x: spot.x, z: spot.z, yaw: spot.yaw || 0 } : null;
    if (this.watchSpot) this.setState("watch");
  }

  clearWatch() {
    if (!this.watchSpot) return;
    this.watchSpot = null;
    if (this.state === "watch") this.setState("patrol");
  }

  // The flow parks him at a post: he walks there and looks around. A watching guard (opts.watch) still
  // sees and hears Miru, chases him and walks back to the post afterwards; a dozing one never notices him.
  setGuardPost(spot, opts) {
    this.guardPost = spot ? { x: spot.x, z: spot.z } : null;
    this.guardWatch = !!(spot && opts && opts.watch);
    this.suspicion = 0;
    this.lastSeen = null;
    this.clue = null;
    if (this.guardPost) {
      this.setState("guard");
    } else {
      this.setState("patrol");
      // nearestPatrolIndex() answers a graph node; the patrol walks by its position in the patrol list
      this.patrolIndex = Math.max(0, this.graph.patrol.indexOf(this.nearestPatrolIndex()));
    }
  }

  // A checkpoint stores where he stands and what he was doing, never a chase in progress.
  snapshot() {
    return {
      x: this.x,
      z: this.z,
      yaw: this.yaw,
      patrolIndex: this.patrolIndex,
      guardPost: this.guardPost ? { x: this.guardPost.x, z: this.guardPost.z } : null,
      guardWatch: !!this.guardWatch,
      watch: this.watchSpot ? { x: this.watchSpot.x, z: this.watchSpot.z, yaw: this.watchSpot.yaw } : null,
    };
  }

  restore(s) {
    this.reset();
    if (!s) return;
    this.x = s.x;
    this.z = s.z;
    this.feet = this.swim ? (s.feet != null ? s.feet : this.cruise) : groundHeightAt(s.x, s.z);
    this.yaw = s.yaw;
    this.patrolIndex = s.patrolIndex || 0;
    this.suspicion = 0;
    this.lastSeen = null;
    this.sinceSeen = 99;
    this.catWasInBox = false;
    this.state = "patrol";
    this.guardPost = s.guardPost ? { x: s.guardPost.x, z: s.guardPost.z } : null;
    this.guardWatch = !!(this.guardPost && s.guardWatch);
    if (this.guardPost) this.setState("guard");
    this.watchSpot = s.watch ? { x: s.watch.x, z: s.watch.z, yaw: s.watch.yaw } : null;
    if (this.watchSpot) this.setState("watch");
    this.drive(0);
    this.sync(0);
  }

  startInvestigate(clue) {
    this.setState("investigate");
    this.clue = clue;
    this.sniffing = false;
  }

  startSearch(center, hurry) {
    this.setState("search");
    this.clue = { x: center.x, z: center.z };
    this.searchHeading = center.hx != null ? { x: center.hx, z: center.hz } : null;
    this.searchHurry = !!hurry;
    this.searchT = TUNING.dog.searchTime;
    this.searchStep = 0;
    this.searchAt = false;
  }

  // The tape job: walk to a seam anchor, work on it for a moment, then report back.
  startTape(anchor) {
    if (!anchor || this.state === "chase" || this.guardPost) return;
    this.setState("tape");
    this.tape = { anchor, phase: "walk", t: 0 };
  }

  cancelTape() {
    if (this.state !== "tape") return;
    this.tape = null;
    this.setState("return");
  }

  // The mop job: a moment of warning, then she walks over and wipes the anchor shut.
  startMop(anchor) {
    if (!anchor || this.state === "chase" || this.guardPost) return;
    this.setState("mop");
    this.mop = { anchor, phase: "warn", t: TUNING.shenkeng.mopWarn };
  }

  cancelMop() {
    if (this.state !== "mop") return;
    this.mop = null;
    this.lookDown = false;
    this.setState("return");
  }

  // The sniffer's trail: walk to a paw print, sniff it, then ask for the next one.
  startTrail(print) {
    if (!print || this.state === "chase" || this.guardPost) return;
    this.setState("trail");
    this.trail = { print, phase: "walk", t: 0 };
  }

  // Where a lost cat most likely went: a little past the last sighting along her heading, when the way
  // there is open and level (otherwise the last sighting itself).
  leadPoint() {
    const D = TUNING.dog;
    const s = this.lastSeen;
    if (!s) return { x: this.x, z: this.z };
    const h = this.lastHeading;
    const l = h ? Math.hypot(h.x, h.z) : 0;
    if (l < 0.3) return s;
    const y = groundHeightAt(s.x, s.z);
    for (const k of [D.searchLead, D.searchLead * 0.5]) {
      const x = s.x + (h.x / l) * k;
      const z = s.z + (h.z / l) * k;
      if (segmentClear(s.x, s.z, x, z, this.colliders) && Math.abs(groundHeightAt(x, z) - y) < 0.3)
        return { x, z, hx: h.x / l, hz: h.z / l };
    }
    return s;
  }

  // Another dog barked at the cat: come and look where she was seen. A guard keeps his post, and a
  // dog at a job or already onto the cat does not answer.
  hearBark(x, z) {
    if (this.frozen || this.guardPost || this.blindT > 0) return false;
    if (this.state === "chase" || this.state === "suspicious") return false;
    if (this.state === "tape" || this.state === "mop" || this.state === "trail") return false;
    this.startInvestigate({ x, z, kind: "bark", sniffTime: TUNING.dog.barkSniff });
    return true;
  }

  // No remembered position: after the steam, a dog only knows what it can see.
  forget() {
    this.lastSeen = null;
    this.suspicion = 0;
    this.sinceSeen = 99;
    if (this.state === "chase") this.setState("return");
  }

  // A towel over the eyes: he stands still for it, and cannot see for a while after.
  blind(seconds) {
    this.blindT = Math.max(this.blindT, seconds);
    this.suspicion = 0;
    this.cancelTape();
  }

  immune(seconds) {
    this.immuneT = Math.max(this.immuneT, seconds);
  }

  // ---------- movement ----------
  stepToward(tx, tz, speed, dt) {
    const D = TUNING.dog;
    const dx = tx - this.x;
    const dz = tz - this.z;
    const d = Math.hypot(dx, dz);
    if (d < 1e-4) {
      this.moving = false;
      return true;
    }
    const stepLen = Math.min(d, speed * dt);
    const ux = dx / d;
    const uz = dz / d;
    const px = this.x;
    const pz = this.z;
    moveCircle(this, ux * stepLen, uz * stepLen, D.radius, this.colliders, this.feet, D.height);
    // follow the ramp, but never step off a ledge (the platform's edge is a wall to the dog); a swimmer has no ledges
    const nextFeet = this.swim ? this.feet : groundHeightAt(this.x, this.z);
    if (Math.abs(nextFeet - this.feet) > TUNING.collision.stepUp * 2) {
      this.x = px;
      this.z = pz;
    } else {
      this.feet = nextFeet;
    }
    this.yaw = turnToward(this.yaw, Math.atan2(ux, uz), D.turnRate * dt);
    const advanced = Math.hypot(this.x - px, this.z - pz);
    this.moving = advanced > stepLen * 0.2;
    this.stuckT = advanced < stepLen * 0.25 ? this.stuckT + dt : 0;
    return d - stepLen <= D.arriveRadius;
  }

  moveTo(tx, tz, speed, dt) {
    const D = TUNING.dog;
    if (segmentClear(this.x, this.z, tx, tz, this.colliders)) {
      this.path = null;
      this.pathGoal = null;
      return this.stepToward(tx, tz, speed, dt);
    }
    const goalMoved = !this.pathGoal || Math.hypot(tx - this.pathGoal.x, tz - this.pathGoal.z) > D.repathDistance;
    if (!this.path || goalMoved || this.stuckT > 0.5) {
      this.path = planPath(this.graph, this.x, this.z, tx, tz, this.colliders);
      this.pathGoal = { x: tx, z: tz };
      this.pathIndex = 0;
      this.stuckT = 0;
      if (!this.path || !this.path.length) {
        this.path = null;
        this.moving = false;
        return true; // nowhere to go: give this leg up instead of walking through anything
      }
    }
    while (
      this.pathIndex < this.path.length - 1 &&
      Math.hypot(this.path[this.pathIndex].x - this.x, this.path[this.pathIndex].z - this.z) < D.arriveRadius
    ) {
      this.pathIndex += 1;
    }
    const p = this.path[this.pathIndex];
    const last = this.pathIndex >= this.path.length - 1;
    if (this.stepToward(p.x, p.z, speed, dt) && last) {
      this.path = null;
      this.pathGoal = null;
      return true;
    }
    return false;
  }

  nearestPatrolIndex() {
    let best = this.graph.patrol[0];
    let bd = Infinity;
    for (const i of this.graph.patrol) {
      const n = this.graph.nodes[i];
      const d = Math.hypot(n.x - this.x, n.z - this.z);
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  }

  // Her lamp turns between the two places she was told to watch, one after the other.
  stepSweep(dt) {
    const D = TUNING.dog;
    this.sweepT = (this.sweepT || 0) + dt;
    if (this.sweepT > TUNING.jiufen.sweepSwitch) {
      this.sweepT = 0;
      this.sweepI = ((this.sweepI || 0) + 1) % this.sweep.length;
    }
    const s = this.sweep[this.sweepI || 0];
    this.yaw = turnToward(this.yaw, Math.atan2(s.x - this.x, s.z - this.z), D.turnRate * 0.5 * dt);
    this.lookYaw = 0;
  }

  // With a heading he looks ahead first, then to each side, then behind; without one, the four directions.
  searchPoint() {
    const D = TUNING.dog;
    const h = this.searchHeading;
    const base = h ? Math.atan2(h.x, h.z) : 0;
    const order = h ? [0, 1.1, -1.1, Math.PI] : [0, Math.PI / 2, Math.PI, -Math.PI / 2];
    const a = base + order[this.searchStep % 4];
    return { x: this.clue.x + Math.sin(a) * D.searchRadius, z: this.clue.z + Math.cos(a) * D.searchRadius };
  }

  // ---------- tick ----------
  update(dt, cat, time) {
    this.time = time;
    if (this.blindT > 0) this.blindT = Math.max(0, this.blindT - dt);
    if (this.immuneT > 0) this.immuneT = Math.max(0, this.immuneT - dt);
    if (this.frozen || this.blindT > 0) {
      this.moving = false;
      this.drive(dt);
      this.sync(time);
      return;
    }
    // a dozing guard: he paces at his post and never notices anyone
    if (this.guardPost && !this.guardWatch) {
      if (this.state !== "guard") this.setState("guard");
      this.seen = false;
      this.suspicion = 0;
      this.lastSeen = null;
      this.stepState(dt);
      this.drive(dt);
      this.sync(time);
      return;
    }
    const D = TUNING.dog;
    const seen = this.canSee(cat);
    this.seen = seen;
    // being seen interrupts a job
    if (seen && this.state === "tape") this.cancelTape();
    if (seen && this.state === "mop") this.cancelMop();

    if (seen) {
      this.lastSeen = { x: cat.x, z: cat.z, y: cat.feet };
      this.lastHeading = { x: cat.vx || 0, z: cat.vz || 0 };
      this.sinceSeen = 0;
      // a cat right under his nose is noticed at once; a far glimpse takes longer
      const near = Math.hypot(cat.x - this.x, cat.z - this.z);
      const reach = cat.sightRange || D.sightRange;
      const far = Math.max(0, Math.min(1, (near - D.nearSight) / Math.max(0.1, reach - D.nearSight)));
      const rate = D.nearRate + (D.farRate - D.nearRate) * far;
      this.fillRate = rate / (cat.form === "tiny" ? D.confirmTimeTiny : D.confirmTime);
      this.suspicion = Math.min(1, this.suspicion + this.fillRate * dt);
      if (this.suspicion >= 1) this.setState("chase");
      else if (this.state !== "chase") this.setState("suspicious");
    } else {
      this.sinceSeen += dt;
      this.suspicion = Math.max(0, this.suspicion - this.fillRate * D.drainFactor * dt);
      if (this.state === "suspicious" && this.sinceSeen >= D.loseSightTime) {
        this.startInvestigate({ x: this.lastSeen.x, z: this.lastSeen.z, kind: "glimpse" });
      } else if (this.state === "chase" && this.sinceSeen >= D.loseSightTime) {
        // he does not stop where he lost her: he hurries on the way she was heading
        this.startSearch(this.leadPoint(), true);
      }
    }

    // the cat slips into the box while the dog is onto it
    if (
      cat.inBox &&
      !this.catWasInBox &&
      this.state !== "investigate" &&
      (this.state === "chase" || this.sinceSeen < D.boxSuspectTime)
    ) {
      this.startInvestigate({ x: getLevel().boxProp.x, z: getLevel().boxProp.z, kind: "box" });
    }
    this.catWasInBox = cat.inBox;

    this.stepState(dt);
    if (this.swim) this.stepDepth(dt, cat);
    this.drive(dt);
    this.sync(time);
  }

  // a swimming dog rises or sinks toward the depth he wants: Miru's while chasing, the last place he saw
  // (or heard) her while looking, his cruising depth on his beat
  stepDepth(dt, cat) {
    const S = TUNING.swim;
    let want = this.cruise;
    if (this.state === "chase") want = cat.feet;
    else if (this.state !== "patrol" && this.state !== "guard") {
      if (this.clue && this.clue.y != null) want = this.clue.y;
      else if (this.lastSeen && this.lastSeen.y != null) want = this.lastSeen.y;
    }
    const rate = (this.state === "chase" ? S.dogClimb : S.dogCruiseClimb) * dt;
    const next = this.feet + Math.max(-rate, Math.min(rate, want - this.feet));
    this.feet = clampDepth(this.colliders, this.x, this.z, TUNING.dog.radius, TUNING.dog.height, this.feet, next, S.ceiling);
  }

  stepState(dt) {
    const D = TUNING.dog;
    switch (this.state) {
      case "patrol": {
        if (this.guardPost) {
          this.setState("guard");
          return;
        }
        if (this.pauseT > 0) {
          this.pauseT -= dt;
          this.moving = false;
          if (this.sweep) {
            this.stepSweep(dt);
            return;
          }
          this.lookYaw = Math.sin(this.time * 1.6) * 0.35;
          return;
        }
        const node = this.graph.nodes[this.graph.patrol[this.patrolIndex]];
        if (!node) {
          // never let a bad index stop the whole game loop
          this.patrolIndex = 0;
          this.moving = false;
          return;
        }
        if (this.moveTo(node.x, node.z, D.patrolSpeed, dt)) {
          this.pauseT = D.waypointPause;
          this.patrolIndex = (this.patrolIndex + 1) % this.graph.patrol.length;
        }
        return;
      }
      case "guard": {
        const post = this.guardPost;
        if (!post) {
          this.setState("patrol");
          return;
        }
        if (this.pauseT > 0) {
          this.pauseT -= dt;
          this.moving = false;
          this.lookYaw = Math.sin(this.time * 1.2) * 0.5;
          return;
        }
        if (this.moveTo(post.x, post.z, D.patrolSpeed, dt)) {
          this.pauseT = 2.5;
          this.yaw = turnToward(this.yaw, Math.atan2(-post.x, -post.z), D.turnRate * dt);
        }
        return;
      }
      case "suspicious": {
        this.moving = false;
        if (this.seen && this.lastSeen) {
          const want = Math.atan2(this.lastSeen.x - this.x, this.lastSeen.z - this.z);
          this.yaw = turnToward(this.yaw, want, D.turnRate * dt);
          this.lookYaw = wrap(want - this.yaw) * 0.7;
        }
        return;
      }
      case "chase": {
        if (!this.lastSeen) {
          this.setState("return");
          return;
        }
        let tx = this.lastSeen.x;
        let tz = this.lastSeen.z;
        // while he sees her he cuts the corner: aims a little ahead of where she is running
        const h = this.lastHeading;
        if (this.seen && h && Math.hypot(h.x, h.z) > 0.3) {
          const k = Math.min(D.chaseLead, (Math.hypot(tx - this.x, tz - this.z) / D.chaseSpeed) * 0.5);
          const lx = tx + h.x * k;
          const lz = tz + h.z * k;
          if (segmentClear(tx, tz, lx, lz, this.colliders)) {
            tx = lx;
            tz = lz;
          }
        }
        this.moveTo(tx, tz, D.chaseSpeed, dt);
        return;
      }
      case "investigate": {
        if (this.sniffing) {
          this.moving = false;
          this.sniffT -= dt;
          this.lookYaw = Math.sin(this.time * 2.4) * 0.4;
          if (this.sniffT <= 0) {
            this.sniffing = false;
            if (this.clue.kind === "box" || this.clue.kind === "seam")
              this.startSearch({ x: this.clue.x, z: this.clue.z });
            else {
              const kind = this.clue.kind;
              this.setState("return");
              if (kind === "sound" && this.onFooled) this.onFooled("sound");
            }
          }
          return;
        }
        const spot = this.clue.kind === "box" ? this.graph.nodes[this.graph.boxSpot] : this.clue;
        // a bark is answered at a trot
        const pace = this.clue.kind === "bark" ? D.huntSpeed : D.patrolSpeed;
        if (this.moveTo(spot.x, spot.z, pace, dt)) {
          this.sniffing = true;
          this.sniffT =
            this.clue.sniffTime != null
              ? this.clue.sniffTime
              : this.clue.kind === "box"
                ? D.boxSniffTime
                : this.clue.kind === "seam"
                  ? TUNING.seam.dogSniffTime
                  : D.sniffTime;
          this.yaw = Math.atan2(this.clue.x - this.x, this.clue.z - this.z);
        }
        return;
      }
      case "tape": {
        const tp = this.tape;
        if (!tp) {
          this.setState("return");
          return;
        }
        if (tp.phase === "walk") {
          if (this.moveTo(tp.anchor.x, tp.anchor.z, D.patrolSpeed, dt)) {
            // give the job up if he cannot actually stand at the anchor
            if (Math.hypot(this.x - tp.anchor.x, this.z - tp.anchor.z) > 0.7) {
              this.tape = null;
              this.setState("return");
              return;
            }
            tp.phase = "work";
            tp.t = TUNING.lukang.tapeTime;
          }
          return;
        }
        this.moving = false;
        tp.t -= dt;
        this.lookYaw = Math.sin(this.time * 2.2) * 0.3;
        if (tp.t <= 0) {
          const anchor = tp.anchor;
          this.tape = null;
          this.setState("return");
          if (this.onTapeDone) this.onTapeDone(anchor);
        }
        return;
      }
      case "mop": {
        const mp = this.mop;
        if (!mp) {
          this.setState("return");
          return;
        }
        if (mp.phase === "warn") {
          this.moving = false;
          this.lookYaw = Math.sin(this.time * 6) * 0.3;
          mp.t -= dt;
          if (mp.t <= 0) mp.phase = "walk";
          return;
        }
        if (mp.phase === "walk") {
          if (this.moveTo(mp.anchor.x, mp.anchor.z, D.patrolSpeed, dt)) {
            // give the job up if she cannot actually stand at the anchor
            if (Math.hypot(this.x - mp.anchor.x, this.z - mp.anchor.z) > 0.7) {
              this.mop = null;
              this.setState("return");
              return;
            }
            mp.phase = "wipe";
            mp.t = TUNING.shenkeng.mopWipe;
            // her eyes are on the floor while she works
            this.lookDown = true;
          }
          return;
        }
        this.moving = false;
        this.lookDown = true;
        mp.t -= dt;
        if (mp.t <= 0) {
          const anchor = mp.anchor;
          this.mop = null;
          this.lookDown = false;
          this.setState("return");
          if (this.onMopDone) this.onMopDone(anchor);
        }
        return;
      }
      case "trail": {
        const tr = this.trail;
        if (!tr) {
          this.setState("return");
          return;
        }
        if (tr.phase === "walk") {
          if (this.moveTo(tr.print.x, tr.print.z, D.patrolSpeed, dt)) {
            tr.phase = "sniff";
            tr.t = TUNING.anping.trailSniff;
          }
          return;
        }
        this.moving = false;
        this.sniffing = true;
        this.lookYaw = Math.sin(this.time * 2.6) * 0.35;
        tr.t -= dt;
        if (tr.t <= 0) {
          const print = tr.print;
          this.sniffing = false;
          this.trail = null;
          this.setState("return");
          if (this.onTrailDone) this.onTrailDone(print);
        }
        return;
      }
      case "watch": {
        const spot = this.watchSpot;
        if (!spot) {
          this.setState("patrol");
          return;
        }
        if (this.moveTo(spot.x, spot.z, D.patrolSpeed, dt)) {
          this.moving = false;
          this.yaw = turnToward(this.yaw, spot.yaw, D.turnRate * dt);
          this.lookYaw = Math.sin(this.time * TUNING.jiufen.watchTurn) * 0.45;
        }
        return;
      }
      case "search": {
        if (!this.searchAt) {
          if (this.moveTo(this.clue.x, this.clue.z, this.searchHurry ? D.huntSpeed : D.patrolSpeed, dt)) {
            this.searchAt = true;
            this.searchT = D.searchTime;
            this.pauseT = D.searchPause;
          }
          return;
        }
        this.searchT -= dt;
        if (this.searchT <= 0) {
          this.setState("return");
          if (this.onFooled) this.onFooled("lost");
          return;
        }
        if (this.pauseT > 0) {
          this.pauseT -= dt;
          this.moving = false;
          this.lookYaw = Math.sin(this.time * 3) * 0.6;
          return;
        }
        const p = this.searchPoint();
        if (this.moveTo(p.x, p.z, D.patrolSpeed, dt)) {
          this.pauseT = D.searchPause;
          this.searchStep += 1;
        }
        return;
      }
      case "return": {
        // a guard walks back to his post, not to the patrol
        if (this.guardPost) {
          this.suspicion = 0;
          this.setState("guard");
          return;
        }
        const idx = this.nearestPatrolIndex();
        const node = this.graph.nodes[idx];
        if (this.moveTo(node.x, node.z, D.patrolSpeed, dt)) {
          const order = this.graph.patrol.indexOf(idx);
          this.patrolIndex = (Math.max(0, order) + 1) % this.graph.patrol.length;
          this.suspicion = 0;
          this.setState("patrol");
        }
        return;
      }
      default:
        this.setState("patrol");
    }
  }

  drive(dt) {
    const taping = this.state === "tape";
    const mopping = this.state === "mop";
    const wipe = mopping && this.mop && this.mop.phase === "wipe";
    const tape = taping && this.tape && this.tape.phase === "work" ? Math.min(1, 1 - this.tape.t / TUNING.lukang.tapeTime) : 0;
    const mode = taping ? "tape" : wipe ? "wipe" : this.state === "suspicious" ? "suspicious" : this.sniffing ? "sniff" : "idle";
    const answering = this.state === "investigate" && this.clue && this.clue.kind === "bark" && !this.sniffing;
    const icon = this.state === "chase" || answering ? "!" : taping || mopping || this.state === "suspicious" || this.sniffing ? "?" : null;
    this.model.update(
      { mode, moving: this.moving, run: this.state === "chase", lookYaw: this.lookYaw, icon, tape, towel: this.blindT > 0 },
      this.time,
      dt,
    );
    this.model.root.position.set(this.x, this.feet, this.z);
    this.model.root.rotation.y = this.yaw;
  }

  sync(time) {
    this.cone.update(this.x, this.z, this.yaw, this.state, this.feet);
    const show = this.state === "suspicious" && this.suspicion > 0.02;
    this.bar.update(this.x, this.z, this.suspicion, show, time, this.feet);
  }

  // what the debug panel shows
  pathPreview() {
    if (!this.path) return null;
    const p = this.path[this.pathIndex];
    return { next: p ? { x: p.x, z: p.z } : null, left: this.path.length - this.pathIndex };
  }

  nearestNodeIndex() {
    return nearestNode(this.graph.nodes, this.x, this.z);
  }
}