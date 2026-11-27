import { useCallback, useEffect, useRef, useState } from "react";
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";
import { DEFAULT_LEVEL } from "@/game/data/levels/index.js";
import Hud from "@/components/game/Hud";
import TitleScreen from "@/components/game/TitleScreen";
import PauseMenu from "@/components/game/PauseMenu";
import DebugPanel from "@/components/game/DebugPanel";
import TouchControls from "@/components/game/TouchControls";
import Captions from "@/components/game/Captions";
import CaughtOverlay from "@/components/game/CaughtOverlay";
import SeamOverlay from "@/components/game/SeamOverlay";
import ObjectivePanel from "@/components/game/ObjectivePanel";
import ResultsScreen from "@/components/game/ResultsScreen";
import MapUnlockCard from "@/components/game/MapUnlockCard";
import EndingChoice from "@/components/game/EndingChoice";
import StoryIntro, { MissionCard } from "@/components/game/StoryIntro";
import FriendWindow from "@/components/game/FriendWindow";
import { DEFAULT_LOOK } from "@/game/models/cosmetics.js";
import {
  getLook,
  setLook as saveLook,
  storySeen,
  markStorySeen,
  recordClear,
  getSettings,
  setSettings,
} from "@/game/save.js";
import { audio } from "@/game/audio.js";

// the chapters (the free-roam maps and the sandbox start without a card)
const CHAPTERS = ["jiufen", "baihe", "fort"];
const FREE_ROAM = ["market", "penghu"];

const NEXT_LEVEL = { jiufen: "baihe", baihe: "fort" };
const NEXT_KEY = { jiufen: "results.next.baihe", baihe: "results.next.fort" };

export default function GameView() {
  const hostRef = useRef(null);
  const gameRef = useRef(null);
  const startedRef = useRef(false);
  const pausedRef = useRef(true);
  const autoStartRef = useRef(false);
  const assistRef = useRef(false);
  const [assist, setAssist] = useState(false);
  const [levelId, setLevelId] = useState(DEFAULT_LEVEL);
  const [status, setStatus] = useState("loading");
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(true);
  const [debugOpen, setDebugOpen] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [snap, setSnap] = useState(null);
  // before a chapter starts: the opening story (first time only, or from the title) and the chapter card
  const [intro, setIntro] = useState(null);
  const introRef = useRef(null);
  const [look, setLookState] = useState(DEFAULT_LOOK);
  const [touch, setTouch] = useState(false);
  // the panels' size and the mouse lock, remembered in this browser
  const [uiScale, setUiScaleState] = useState(1);
  const [mouseLock, setMouseLockState] = useState(true);
  // a cat friend's window (their talk and their street game) over the paused game
  const [friend, setFriend] = useState(null);
  const friendRef = useRef(null);

  useEffect(() => { window.__goLevel = (id) => { autoStartRef.current = true; setLevelId(id); }; }, []); // TEMP-DEBUG
  useEffect(() => {
    const s = getSettings();
    setUiScaleState(s.uiScale);
    setMouseLockState(s.mouseLock);
  }, []);

  const changeUiScale = useCallback((s) => {
    setUiScaleState(s);
    setSettings({ uiScale: s });
    if (gameRef.current) gameRef.current.setUiScale(s);
  }, []);

  const changeMouseLock = useCallback((v) => {
    setMouseLockState(!!v);
    setSettings({ mouseLock: !!v });
  }, []);

  // the round on-screen buttons are for phones and tablets; a mouse-and-keyboard player never sees them
  useEffect(() => {
    const on = () => setTouch(true);
    try {
      if (window.matchMedia && window.matchMedia("(any-pointer: coarse)").matches) setTouch(true);
    } catch {
      /* no media queries: wait for a touch */
    }
    window.addEventListener("touchstart", on, { once: true, passive: true });
    return () => window.removeEventListener("touchstart", on);
  }, []);
  const clearedRef = useRef(null);

  // Miru's saved outfit: browser storage is read after the first render, never during it
  useEffect(() => {
    setLookState(getLook() || DEFAULT_LOOK);
  }, []);

  const changeLook = useCallback((l) => {
    setLookState(l);
    saveLook(l);
    if (gameRef.current) gameRef.current.setLook(l);
  }, []);

  const applyPause = useCallback((value) => {
    pausedRef.current = value;
    setPaused(value);
    audio.duck(value);
    if (gameRef.current) gameRef.current.setPaused(value);
  }, []);

  // browsers only start sound after a press: every click, tap or key wakes it (cheap when already on)
  useEffect(() => {
    const wake = () => audio.unlock();
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
    return () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, []);

  // assist mode: every action window lasts 8 s instead of 5 s
  const setAssistMode = useCallback((value) => {
    assistRef.current = !!value;
    setAssist(!!value);
    if (gameRef.current) gameRef.current.assist = !!value;
  }, []);

  const start = useCallback(() => {
    startedRef.current = true;
    setStarted(true);
    if (gameRef.current) gameRef.current.start();
    applyPause(false);
  }, [applyPause]);

  const togglePause = useCallback(() => {
    if (!startedRef.current) return;
    applyPause(!pausedRef.current);
  }, [applyPause]);

  // one game instance per level: switching level rebuilds the room
  useEffect(() => {
    let cancelled = false;
    let game = null;
    setFriend(null);
    setStatus("loading");
    setSnap(null);
    setStarted(false);
    startedRef.current = false;
    pausedRef.current = true;
    setPaused(true);
    (async () => {
      try {
        const { Game } = await import("@/game/game.js");
        if (cancelled || !hostRef.current) return;
        game = new Game(hostRef.current, {
          levelId,
          assist: assistRef.current,
          onFriend: (info) => friendRef.current && friendRef.current(info),
        });
        gameRef.current = game;
        window.__game = game; // TEMP-DEBUG
        await game.init();
        if (cancelled) return;
        game.setUiScale(getSettings().uiScale);
        // the mouse let go while playing (Esc, a click outside the page): open the pause menu
        game.input.onLockChange = (locked) => {
          if (!locked && game.input.lockable && startedRef.current && !pausedRef.current) {
            pausedRef.current = true;
            setPaused(true);
            audio.duck(true);
            game.setPaused(true);
          }
        };
        setStatus("ready");
        if (autoStartRef.current === "intro") {
          // a chapter picked from the title or the results: its card comes first
          autoStartRef.current = false;
          const want = introRef.current || { story: false };
          introRef.current = null;
          // a story already playing (or just watched) while the level loaded keeps its place
          setIntro((cur) => cur || want);
        } else if (autoStartRef.current) {
          autoStartRef.current = false;
          startedRef.current = true;
          setStarted(true);
          game.start();
          pausedRef.current = false;
          setPaused(false);
        }
      } catch (e) {
        console.warn("[game] failed to start", e);
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
      if (game) game.dispose();
      gameRef.current = null;
    };
  }, [levelId]);

  useEffect(() => {
    const id = setInterval(() => {
      const g = gameRef.current;
      if (g && g.player) setSnap(g.getSnapshot());
    }, TUNING.loop.hudIntervalMs);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Escape") {
        e.preventDefault();
        // the Esc that just freed the mouse has already opened the pause menu
        const g = gameRef.current;
        if (g && g.input && performance.now() - g.input.lastUnlock < 500) return;
        // Esc in seam mode cancels the seam only — it must not open the pause menu
        if (gameRef.current && gameRef.current.seamEscape()) return;
        togglePause();
      } else if (e.code === "Backquote") {
        e.preventDefault();
        setDebugOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePause]);

  // E by a cat friend: the game holds still (no pause menu) while their window is up
  friendRef.current = (info) => {
    const g = gameRef.current;
    if (g) g.setPaused(true);
    pausedRef.current = true;
    audio.duck(true);
    setFriend(info);
  };

  const closeFriend = useCallback(() => {
    setFriend(null);
    pausedRef.current = false;
    setPaused(false);
    audio.duck(false);
    const g = gameRef.current;
    if (g) {
      g.setPaused(false);
      if (mouseLock && !touch) {
        g.setMouseLock(true);
        g.lockMouse();
      }
    }
  }, [mouseLock, touch]);

  const friendWin = useCallback(() => (gameRef.current ? gameRef.current.friendWin() : null), []);

  const restart = () => {
    if (gameRef.current) gameRef.current.restart();
    setFrozen(false);
    applyPause(false);
  };

  const replay = () => {
    if (gameRef.current) {
      gameRef.current.restart();
      setSnap(gameRef.current.getSnapshot());
    }
    startedRef.current = true;
    setStarted(true);
    applyPause(false);
  };

  const toTitle = () => {
    setFriend(null);
    if (gameRef.current) {
      gameRef.current.restart();
      setSnap(gameRef.current.getSnapshot());
    }
    startedRef.current = false;
    setStarted(false);
    applyPause(true);
  };

  const switchLevel = () => {
    autoStartRef.current = true;
    setFrozen(false);
    setLevelId((id) => (id === "sandbox" ? DEFAULT_LEVEL : "sandbox"));
  };

  // Play / Continue / a chapter on the title: the story the very first time, then the chapter card, then play
  const playChapter = (id) => {
    const story = id === "jiufen" && !storySeen();
    setFrozen(false);
    if (id === levelId && status === "ready") {
      setIntro({ story });
      return;
    }
    introRef.current = { story };
    autoStartRef.current = "intro";
    if (story) setIntro({ story: true, waiting: true });
    setLevelId(id);
  };

  // the story from the title's Story button: watch it, then back to the title
  const watchStory = () => setIntro({ story: true, only: true });

  const storyDone = () => {
    markStorySeen();
    setIntro((cur) => {
      if (!cur || cur.only) return null;
      // the level may still be loading: its card shows as soon as it is ready
      return { story: false, waiting: cur.waiting };
    });
  };

  const goChapter = () => {
    setIntro(null);
    start();
  };

  // a free-roam map (the night market or Penghu under the sea), started as soon as it is picked
  const startFreeRoam = (id = "market") => {
    const want = FREE_ROAM.includes(id) ? id : "market";
    setFrozen(false);
    setFriend(null);
    if (levelId === want && gameRef.current) {
      gameRef.current.restart();
      gameRef.current.start();
      setSnap(gameRef.current.getSnapshot());
      startedRef.current = true;
      setStarted(true);
      applyPause(false);
      return;
    }
    autoStartRef.current = true;
    setLevelId(want);
  };

  // the results lead straight into the next chapter (through its card)
  const nextLevel = (id) => {
    introRef.current = { story: false };
    autoStartRef.current = "intro";
    setFrozen(false);
    setLevelId(id);
  };

  const toggleFreeze = () => {
    const next = !frozen;
    setFrozen(next);
    if (gameRef.current) gameRef.current.freezeDog(next);
  };

  const playing = status === "ready" && started;
  const results = playing && snap && snap.results;
  const choosing = playing && snap && snap.choice;
  // the mouse may be captured only while actually playing on a desktop
  const lockOk = playing && !paused && !results && !choosing && !touch && mouseLock && !intro && !friend;

  useEffect(() => {
    if (gameRef.current) gameRef.current.setMouseLock(lockOk);
  }, [lockOk, status]);

  useEffect(() => {
    if (gameRef.current) gameRef.current.setTouch(touch);
  }, [touch, status]);

  const resume = () => {
    applyPause(false);
    // the Resume click itself may capture the mouse again
    if (gameRef.current && mouseLock && !touch) {
      gameRef.current.setMouseLock(true);
      gameRef.current.lockMouse();
    }
  };

  // the title, the story and the chapter card play the title tune; in a level the game picks the music
  useEffect(() => {
    if (!started) {
      audio.music("title");
      audio.intensity(0);
      audio.duck(false);
    }
  }, [started]);

  // a cleared chapter is remembered with its best time (once per results screen)
  useEffect(() => {
    if (!results) {
      clearedRef.current = null;
      return;
    }
    if (clearedRef.current === results || !CHAPTERS.includes(levelId)) return;
    clearedRef.current = results;
    recordClear(levelId, results.time);
  }, [results, levelId]);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-background">
      <div ref={hostRef} className="absolute inset-0" />

      {status === "loading" && (
        <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
          {t("loading")}
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-destructive">
          {t("loadError")}
        </div>
      )}

      {playing && !results && !snap?.cine && <ObjectivePanel snap={snap} ui={uiScale} />}
      {playing && (
        <Hud
          snap={snap}
          ui={uiScale}
          lockHint={lockOk}
          touch={touch}
          onSkip={() => gameRef.current && gameRef.current.skipBossIntro()}
        />
      )}
      {playing && touch && (
        <TouchControls
          onInteract={() => gameRef.current && gameRef.current.pressUse()}
          onRun={(v) => gameRef.current && gameRef.current.setRun(v)}
          onForm={() => gameRef.current && gameRef.current.cycleForm()}
          onSneak={(v) => gameRef.current && gameRef.current.setSneak(v)}
          onSeam={() => gameRef.current && gameRef.current.toggleSeamMode()}
          showAttack={!!(snap && snap.canAttack)}
          onAttack={() => gameRef.current && gameRef.current.pressAttack()}
          onMeow={(on) => {
            if (!gameRef.current) return;
            gameRef.current.setMeowButton(on);
            if (!on) gameRef.current.meow();
          }}
        />
      )}
      {playing && (
        <SeamOverlay
          snap={snap}
          onConfirm={() => gameRef.current && gameRef.current.seamConfirm()}
          onCancel={() => gameRef.current && gameRef.current.seamCancel()}
        />
      )}
      {playing && (
        <CaughtOverlay fade={snap?.fade || 0} text={snap?.caught ? t("caption.caught") : ""} />
      )}
      {playing && !snap?.cine && <Captions text={snap?.caption} />}
      {playing && snap && snap.mapT > 0 && <MapUnlockCard />}
      {playing && snap && snap.choice && (
        <EndingChoice choice={snap.choice} onPick={(w) => gameRef.current && gameRef.current.chooseEnding(w)} />
      )}
      {results && (
        <ResultsScreen
          data={snap.results}
          onReplay={replay}
          onTitle={toTitle}
          onNext={NEXT_LEVEL[levelId] ? () => nextLevel(NEXT_LEVEL[levelId]) : null}
          nextLabel={t(NEXT_KEY[levelId] || "results.next")}
        />
      )}

      {debugOpen && (
        <DebugPanel
          snap={snap}
          frozen={frozen}
          onFreeze={toggleFreeze}
          onSwitchLevel={switchLevel}
          onTestEnergy={() =>
            gameRef.current && gameRef.current.setEnergy(TUNING.debug.energyTestValue)
          }
          onDiscoverAll={() => gameRef.current && gameRef.current.discoverAllSeams()}
        />
      )}

      {status === "ready" && !started && !intro && (
        <TitleScreen
          onPlay={playChapter}
          onFreeRoam={startFreeRoam}
          onStory={watchStory}
          look={look}
          onLook={changeLook}
        />
      )}
      {intro && intro.story && <StoryIntro look={look} onDone={storyDone} />}
      {intro && !intro.story && status === "ready" && !started && (
        <MissionCard levelId={levelId} onGo={goChapter} />
      )}
      {playing && friend && <FriendWindow info={friend} onWin={friendWin} onClose={closeFriend} />}
      {playing && paused && !results && !friend && (
        <PauseMenu
          onResume={resume}
          onRestart={restart}
          assist={assist}
          onAssist={setAssistMode}
          onTitle={toTitle}
          uiScale={uiScale}
          onUiScale={changeUiScale}
          mouseLock={mouseLock}
          onMouseLock={changeMouseLock}
          showMouse={!touch}
        />
      )}
    </div>
  );
}