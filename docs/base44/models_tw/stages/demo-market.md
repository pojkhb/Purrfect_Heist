## 開放地圖 Demo：深坑夜市自由逛（獨立 demo，不動現有關卡）

分三步：①送第一則，請 Base44 建空檔 → ②自己在 Code 分頁貼程式碼 → ③送第二則，請 Base44 做 demo。

### ① 第一則（只建空檔，很便宜）

````
小任務：建立一個空檔 src/game/models/shenkeng_market.js，內容只有一行 // placeholder。不要在任何地方 import 它，不要跑任何檢查，其他什麼都不要做。
````

### ② 自己貼程式碼（不花點數）

在 Code 分頁打開 `src/game/models/shenkeng_market.js`，Ctrl+A 全選，貼上 `docs/base44/models_tw/shenkeng_market.js` 的全部內容，存檔。

### ③ 第二則（做 demo）

附圖（可以不附，附了比較好懂）：`ref/market-map.png`、`ref/market-street.png`。

````
開放地圖 Demo（獨立的 demo，不要動現有關卡）。只做這件事，做完就停下來回報。不要修改 src/game/models/ 裡的任何檔案。

重要：這是英文遊戲。我用中文跟你溝通，但遊戲畫面上所有看得到的文字一律用英文：按鈕、字幕、提示、選單、HUD。不要在遊戲裡加任何中文字；新的文字照舊放進 localization.js 的英文字串。

我已經在 src/game/models/shenkeng_market.js 貼好一張開放夜市地圖。它匯出 buildShenkeng(THREE)，因為和 shenkeng.js 同名，import 時請改名，例如：import { buildShenkeng as buildNightMarket } from '...'。回傳的欄位和 shenkeng.js 一樣（root、colliders、dyn、zones、points、lights、look、size、update(t) 等）。size 是 [48, 40]，中心在 0, 0。舊街在中間，南邊和西邊打開，外面是一個 L 形的大夜市。market-map.png 是俯視圖。

1. 做一個獨立的 demo：在標題畫面加一個「Free Roam: Night Market」按鈕（按鈕文字用英文）。按下去之後：
   - 場景與畫面：
     - 用 buildNightMarket(THREE) 建場景。
     - 夜晚效果用 setupStoryLook(THREE, renderer, scene, set.look)、applyNight(THREE, scene, set.look)、fitSunShadow(sun, 24, 20)。
     - 每一幀呼叫 set.update(t)。
   - 碰撞與範圍：
     - 碰撞用 set.colliders，加上 set.dyn.barrel 這個阻擋物。
     - 攝影機遮擋規則照舊。
     - 可以走的範圍、網格、攝影機範圍都用 set.size，不要用寫死的大小。
     - 攝影機的 far 至少設 150，因為遠山和月亮大約在 60 到 80 公尺外。
   - 玩法：
     - 咪嚕出生在 points.spawn。
     - 沒有狗、沒有罐頭、沒有任務、沒有計時、沒有碗。
     - 好奇心不會減少，一般、迷你、巨大三種形態可以自由切換。
     - 操作、鏡頭、觸控按鈕都和一般關卡一樣。
   - 介面：
     - 暫停選單裡要有「Back to title」。
     - 開始時顯示一行字幕：「Free roam — explore the night market」。
2. 現有的深坑關卡和其他關卡完全不要動，要照常可以玩。

測試（輕量，省點數）：
- 跑 build 和 lint。
- 寫一個短腳本檢查三件事：
  - 場景建得起來
  - 在貓的網格上，咪嚕可以從 points.spawn 走到 (0, 0, 16)（夜市大街）
  - 也可以走到 (-17.2, 0, -16.5)（廟埕）
- 其他都列為「沒跑」，我自己試玩。

完成後請回覆：1）改了哪些檔案，2）現在能玩什麼，3）跑了哪些測試和結果，4）已知問題。
````
