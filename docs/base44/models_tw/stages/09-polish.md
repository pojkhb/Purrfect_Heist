## 第九階段：存檔、聲音、設定、發布（規格書第 17、20、21 章）

不用附圖。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 9 — SAVE, SOUND, SETTINGS AND RELEASE (spec chapters 17, 20, 21 stage 9). Don't change level layouts or the model files. Stop and report when done.

SAVE (localStorage, wrapped in try/catch; if storage fails the game still plays and shows "Progress can't be saved in this browser"):
SaveGame v1 = { schemaVersion: 1, completedLevels: [], unlockedAbilities: ['normal','seam'], collectibles: {}, bestResults: {}, settings: { language: 'en', music: 0.6, sfx: 0.8, muted: false, reducedMotion: false, reducedFlash: false, captions: true, uiScale: 1, assist: false, quality: 'high' }, resume: { levelId: 'tutorial', checkpointId: 'T0' } }.
- Abilities are granted only by the open-can transaction, once; replaying a level never grants twice and never removes newer abilities.
- Save at checkpoints and on results. "Continue" resumes the last checkpoint; "Clear progress" asks for confirmation.
- Corrupt JSON -> start fresh with a notice, never a stuck title screen.

LEVEL SELECT (title screen): Tutorial, Lukang, Anping, Shenkeng, Jiufen, Finale. Locked ones show a lock and "Finish the previous level first". A Taiwan map card (the map board art) shows the finished places.

SOUND (one shared AudioContext created or resumed on the Start click; if it fails show "Tap to enable sound"; never fake that it worked):
- Procedural sound effects (Web Audio, no external files): meow, projected meow (echoey), footsteps (soft), sneak (quieter), Tiny/Giant/Liquid/Shadow transform pops, seam clawing and zip, can pickup, burp, scent pulse, steam hiss, bell, mop, tape rip, dog sniff, dog "?" and "!" stingers, boss stomp, lock open chime, results jingle.
- Procedural music per level (a short calm loop made with oscillators: tutorial warm, Lukang plucky, Anping steamy, Shenkeng mysterious, Jiufen dreamy, finale tense then hopeful). No third-party music.
- Groups: music, sfx, dog warnings; limit simultaneous voices. Pause when the tab is hidden; on return, if a gesture is needed, show the button.
- Settings has a "Test sound" button.

SETTINGS (pause menu and title): music and sfx volume, mute, test sound, captions, reduced motion (no camera shake), reduced flash, UI scale, assist mode (8 s action windows in the boss fight), quality (low = pixel ratio 1, smaller shadows, fewer particles and decorations, never removing danger warnings), language English / 繁體中文 (all strings from localization.js; add zh-TW translations for every UI string, captions and endings).

RESULTS AND CARDS: every level's results show time, times spotted, captures, seams used, bowls, and a title (for example "Quiet Paws", "Seam Master", "Steam Dancer"). After each region, an optional short "place card" with the region name in Chinese and English and one friendly line about its night snack, written as a dreamy story, not as facts (Lukang 麵茶 noodle tea, Anping 蝦捲 shrimp rolls and 豆花 tofu pudding, Shenkeng 豆腐 tofu, Jiufen 芋圓 taro balls).

CREDITS: keep "Made with Base44", the three.js MIT license text, "All characters, art, music and levels are original", and "The magic flavor cans are fictional. Real pets should eat pet-safe food."

PERFORMANCE: aim for 60 fps on a desktop and 30 fps on a tablet: merge static scenery meshes per level where easy, cap the pixel ratio at 2 (1 on low), only the current level's scene in memory. Hidden tabs stop the AI and energy.

RELEASE CHECK: debug panel hidden by default (only with the Backquote key), no console errors on load, no login, free to play. Play the whole game once in a clean browser (cleared storage) from the title to the ending.

TESTING (light): build and lint plus one short script for the save rules (abilities granted once, corrupt save recovery). Everything else "not run".

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues.
````
