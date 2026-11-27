# Base44：直接放我們的遊戲（不讓 Base44 重寫）

> 這個做法不需要 Base44 寫任何遊戲程式：它只負責「開一個全螢幕頁面，把我們打包好的遊戲放進去」。畫面、模型、地圖、手感都會跟本機版一模一樣。
>
> **步驟**
> 1. 在本機執行 `node tools/bundle.js`，產生 `dist/purrfect-heist.js`（整個遊戲一個檔，約 950KB）。之後遊戲有改，就重新執行一次再重新上傳。
> 2. 在 Base44 上傳 7 個檔案：`dist/purrfect-heist.js` 和 `assets/` 裡的 6 個 mp4。
> 3. 貼上下面「===== START =====」到「===== END =====」的內容。
>
> 如果 Base44 說它沒辦法拿到上傳檔的網址，或遊戲開不起來，把它的回覆貼給我。

===== START =====

Replace this whole app with ONE full-screen page that hosts my finished game. Do not write, rewrite, port or "improve" any game code — the game is complete in the file I uploaded (`purrfect-heist.js`). Your only job is to embed it.

Requirements:
1. The app has a single route `/` that renders the component below. No navbar, no header, no layout wrapper, no padding, no login wall, nothing else on the page.
2. Replace `GAME_URL` with the public URL of my uploaded file `purrfect-heist.js`, and fill `ASSETS` with the public URLs of my six uploaded mp4 files (keys are the exact original file names).
3. Copy the component exactly; only the URLs change. Keep the iframe, the `srcDoc`, the `allow` attribute and the loader script as they are (the loader falls back to fetch + eval if the file host serves .js with the wrong content type).
4. After deploying, open the page and confirm: the title screen "喵不可罐" appears, clicking 「體驗關（教學）」 starts the game, and W moves the cat forward. Report any console errors verbatim.

```jsx
// src/pages/Home.jsx  (or whatever file renders "/")
const GAME_URL = "PASTE_PUBLIC_URL_OF_purrfect-heist.js";
const ASSETS = {
  "bgm_four_silent_feet.mp4": "PASTE_URL",
  "bgm_l1_kitchen.mp4": "PASTE_URL",
  "bgm_l2_laundry.mp4": "PASTE_URL",
  "bgm_l3_museum.mp4": "PASTE_URL",
  "bgm_l4_market.mp4": "PASTE_URL",
  "boss_forbidden_can_of_stars.mp4": "PASTE_URL"
};

export default function Home() {
  const doc = `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<style>html,body{margin:0;height:100%;background:#231a2e}</style></head><body>
<script>window.PH_ASSETS=${JSON.stringify(ASSETS)};<\/script>
<script>(function(){var u=${JSON.stringify(GAME_URL)};var s=document.createElement("script");s.src=u;
s.onerror=function(){fetch(u).then(function(r){return r.text();}).then(function(t){(0,eval)(t);})
.catch(function(e){document.body.innerHTML='<p style="color:#fff;font:16px sans-serif;padding:20px">Game failed to load: '+e+'</p>';});};
document.body.appendChild(s);})();<\/script>
</body></html>`;
  return (
    <iframe
      title="Purrfect Heist"
      srcDoc={doc}
      allow="fullscreen; autoplay; pointer-lock"
      allowFullScreen
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0, background: "#231a2e" }}
    />
  );
}
```

===== END =====
