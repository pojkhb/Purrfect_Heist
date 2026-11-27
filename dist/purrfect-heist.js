/* Purrfect Heist — single-file build (2026-11-16). Do not edit; rebuild with node tools/bundle.js */
(function(){
  if(document.getElementById('stage'))return;
  var d=document,h=d.head;
  if(!d.querySelector('meta[name=viewport]')){var m=d.createElement('meta');m.name='viewport';m.content='width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no';h.appendChild(m);}
  var f=d.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@500;800&display=swap';h.appendChild(f);
  var s=d.createElement('style');s.textContent="/* 喵不可罐：整頁就是一張立體書舞台，HUD 像貼紙浮在畫面四角 */\r\n:root{\r\n  color-scheme:dark;\r\n  --night:#231a2e; --panel:#33263f; --cream:#fbeed6; --ink:#2b1b2e;\r\n  --tuna:#7fd0e6; --yolk:#f6c453; --alarm:#ef5d50; --mint:#8fc3b4;\r\n  --font:'Chiron GoRound TC','Noto Sans TC','Microsoft JhengHei','PingFang TC',system-ui,sans-serif;\r\n}\r\n[hidden]{display:none!important}\r\nhtml,body{height:100%;margin:0}\r\nbody{background:var(--night);color:var(--cream);font-family:var(--font);font-weight:500;\r\n  display:flex;flex-direction:column;padding-block:8px;\r\n  padding-left:max(10px,env(safe-area-inset-left,0px));padding-right:max(10px,env(safe-area-inset-right,0px));\r\n  box-sizing:border-box;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}\r\n.stage{flex:1;min-height:0;position:relative;border-radius:20px;overflow:hidden;background:#1b2242}\r\ncanvas{position:absolute;inset:0;width:100%;height:100%;display:block}\r\n#ov{pointer-events:none}\r\n.stage.drawing #cv{cursor:crosshair}\r\n#slit{position:absolute;inset:0;pointer-events:none}\r\n#slit::before,#slit::after{content:\"\";position:absolute;left:0;right:0;height:var(--h,31%);background:#a9743f;transition:height .12s}\r\n#slit::before{top:0;box-shadow:0 6px 0 #8a5c2e,0 16px 30px rgba(0,0,0,.45)}\r\n#slit::after{bottom:0;box-shadow:0 -6px 0 #8a5c2e,0 -16px 30px rgba(0,0,0,.45)}\r\n#caps{position:absolute;inset:0;pointer-events:none;overflow:hidden}\r\n#caps span{position:absolute;transform:translate(-50%,-50%);background:rgba(35,26,46,.88);color:var(--cream);border:2px solid var(--cream);\r\n  border-radius:12px;padding:4px 10px;font-size:13px;font-weight:800;white-space:nowrap;opacity:0}\r\n@keyframes capfade{0%{opacity:0}10%{opacity:1}75%{opacity:1}100%{opacity:0}}\r\n.hud{position:absolute;inset:10px 10px auto 10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none;flex-wrap:wrap}\r\n.chip{background:var(--cream);color:var(--ink);border-radius:14px;padding:6px 10px;font-size:13px;font-weight:800;\r\n  box-shadow:0 3px 0 rgba(0,0,0,.25);display:flex;align-items:center;gap:8px;min-width:0}\r\n.bar{width:74px;height:10px;border-radius:6px;background:#d9c8ae;overflow:hidden}\r\n.bar i{display:block;height:100%;width:100%;background:var(--tuna);border-radius:6px}\r\n#formChip.low .bar i{background:var(--alarm)}\r\n#eNum{min-width:2.2em;text-align:right;font-variant-numeric:tabular-nums}\r\n.lvl.l1{background:var(--yolk)}\r\n.lvl.l2{background:#ff9646}\r\n.lvl.l3{background:var(--alarm);color:var(--cream);animation:wob .25s infinite alternate}\r\n#sneakChip,#seamChip,#ambChip,#locks{background:var(--panel);color:var(--cream)}\r\n#seamChip{border:2px solid var(--tuna)}\r\n#canChip.warn{background:var(--alarm);color:var(--cream);animation:wob .25s infinite alternate}\r\n.goal{flex:1 1 200px;justify-content:center;text-align:center;background:var(--panel);color:var(--cream);line-height:1.35}\r\n.shape{width:12px;height:12px;background:var(--mint);border-radius:50%;flex:none}\r\n.alert.sus .shape{background:var(--yolk);border-radius:2px;transform:rotate(45deg)}\r\n.alert.chase .shape{background:var(--alarm);border-radius:0;clip-path:polygon(50% 0,100% 100%,0 100%)}\r\n.alert.chase{animation:wob .25s infinite alternate}\r\n@keyframes wob{to{transform:translateY(-2px)}}\r\nbutton{font-family:inherit;font-weight:800;color:var(--ink);background:var(--cream);border:0;border-radius:14px;\r\n  box-shadow:0 3px 0 rgba(0,0,0,.3);cursor:pointer;touch-action:manipulation}\r\nbutton:active{transform:translateY(2px);box-shadow:0 1px 0 rgba(0,0,0,.3)}\r\nbutton:focus-visible{outline:3px solid var(--tuna);outline-offset:2px}\r\nbutton:disabled{opacity:.35;cursor:default}\r\n#btnPause{pointer-events:auto;width:36px;height:34px;font-size:14px}\r\n#prompt,#toast{position:absolute;left:50%;transform:translateX(-50%);max-width:calc(100% - 32px);text-align:center;\r\n  border-radius:14px;padding:7px 14px;font-size:14px;font-weight:800;pointer-events:none}\r\n#prompt{bottom:128px;background:var(--yolk);color:var(--ink);box-shadow:0 3px 0 rgba(0,0,0,.3);overflow:hidden}\r\n#prompt.dis{background:#b9b2a6;color:#4a4350}\r\n#promptBar{position:absolute;left:0;bottom:0;height:5px;width:0;background:var(--alarm)}\r\n#toast{top:64px;background:rgba(35,26,46,.92);color:var(--cream);border:2px solid var(--cream);z-index:6;line-height:1.5;max-width:min(640px,calc(100% - 32px))}\r\n.pad{position:absolute;right:max(12px,env(safe-area-inset-right,0px));bottom:12px;display:grid;gap:8px;justify-items:end}\r\n.forms,.acts,.acts2{display:flex;gap:6px;align-items:flex-end}\r\n.forms button{width:58px;height:62px;font-size:11px;line-height:1;padding:3px 2px 2px;position:relative;display:grid;grid-template-rows:1fr auto;justify-items:center;\r\n  border-radius:16px;transition:transform .15s,background .15s}\r\n.forms button svg{width:40px;height:40px;display:block;pointer-events:none;transition:transform .2s}\r\n.forms .fk{position:absolute;left:4px;top:3px;font-size:10px;opacity:.55}\r\n.forms .fn{font-size:11px;pointer-events:none}\r\n.forms button[aria-pressed=\"true\"]{background:var(--tuna);transform:translateY(-4px);box-shadow:0 5px 0 rgba(0,0,0,.3)}\r\n.forms button[aria-pressed=\"true\"] svg{animation:fbob 1.2s ease-in-out infinite}\r\n.forms button.na{opacity:.45;filter:grayscale(.7)}\r\n#f_liquid[aria-pressed=\"true\"] svg{animation:fmelt 1.4s ease-in-out infinite;transform-origin:50% 90%}\r\n#f_shadow[aria-pressed=\"true\"]{background:#5a4a8a;color:var(--cream)}\r\n@keyframes fbob{50%{transform:translateY(-2px) scale(1.05)}}\r\n@keyframes fmelt{50%{transform:scale(1.1,.88)}}\r\n.acts2 button[aria-pressed=\"true\"],#btnSneak[aria-pressed=\"true\"]{background:var(--tuna)}\r\n#formIco svg{width:22px;height:22px;display:block;margin:-3px 0}\r\n#formFx{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);pointer-events:none;display:grid;justify-items:center;gap:2px;z-index:4;\r\n  color:var(--cream);font-size:18px;text-shadow:0 2px 0 rgba(0,0,0,.45)}\r\n#formFx svg{width:96px;height:96px;filter:drop-shadow(0 4px 0 rgba(0,0,0,.3))}\r\n#formFx.go{animation:ffx .9s cubic-bezier(.2,1.4,.4,1) forwards}\r\n@keyframes ffx{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}25%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}70%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-60%) scale(.9)}}\r\n.acts2 button{width:50px;height:40px;font-size:12px;line-height:1.1}\r\n#btnMeow,#btnSneak{width:52px;height:52px;border-radius:50%;font-size:13px}\r\n#btnE{width:76px;height:76px;border-radius:50%;font-size:15px;background:var(--yolk)}\r\n@media (pointer:fine){#btnSneak,#btnE,#btnMeow,.acts2{display:none}.forms button{pointer-events:auto}}\r\n.joy{position:absolute;left:max(14px,env(safe-area-inset-left,0px));bottom:14px;width:150px;height:150px;border-radius:50%;\r\n  background:rgba(251,238,214,.22);border:3px solid rgba(251,238,214,.6);display:grid;place-items:center;touch-action:none}\r\n.joy i{width:62px;height:62px;border-radius:50%;background:var(--cream);box-shadow:0 3px 0 rgba(0,0,0,.3);pointer-events:none}\r\n@media (pointer:coarse){#btnE{width:90px;height:90px;font-size:17px}#btnMeow,#btnSneak{width:58px;height:58px;font-size:14px}\r\n  .acts2 button{width:58px;height:48px;font-size:13px}.forms .fk{display:none}}\r\n.keys{position:absolute;left:12px;bottom:12px;font-size:12px;opacity:.8;pointer-events:none;line-height:1.55;white-space:pre-line;\r\n  background:rgba(35,26,46,.55);border-radius:12px;padding:6px 10px}\r\n.ov{position:absolute;inset:0;display:grid;place-items:center;background:rgba(26,19,34,.72);padding:16px;text-align:center;overflow:auto;z-index:5}\r\n.card{background:var(--panel);border:3px solid var(--cream);border-radius:22px;padding:20px 22px;max-width:460px;width:100%;\r\n  display:grid;gap:12px;justify-items:center;box-sizing:border-box}\r\n.card h1,.card h2{margin:0;text-wrap:balance;font-weight:800}\r\n.card h1{font-size:30px;color:var(--yolk)} .card h2{font-size:22px}\r\n.card p{margin:0;line-height:1.6;white-space:pre-line}\r\n.card button{padding:10px 18px;font-size:15px}\r\n#ovTitle{background:linear-gradient(rgba(26,19,34,.1),rgba(26,19,34,.82))}\r\n#ovTitle .card{background:transparent;border:0}\r\n#ovTitle h1{font-size:44px;text-shadow:0 4px 0 rgba(0,0,0,.35)}\r\n#ovTitle .en{font-size:13px;letter-spacing:.08em;opacity:.85}\r\n#ovCut{background:linear-gradient(rgba(26,19,34,0) 40%,rgba(26,19,34,.9));place-items:end center;cursor:pointer}\r\n#ovCut .card{max-width:620px;margin-bottom:28px}\r\n#cutTxt{font-size:18px;font-weight:800}\r\n.small{font-size:12px;opacity:.8}\r\n.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center}\r\n.col{display:grid;gap:8px;width:100%}\r\n.col button{width:100%;text-align:left}\r\n.stats{display:grid;grid-template-columns:auto auto;gap:4px 16px;text-align:left;font-variant-numeric:tabular-nums}\r\n.stats b{color:var(--yolk)}\r\n.opts{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;text-align:left;font-size:14px;width:100%}\r\n.opts label.wide{grid-column:1/-1}\r\nlabel{display:flex;gap:8px;align-items:center}\r\ninput[type=range]{flex:1;min-width:80px}\r\n@media (max-width:520px){.opts{grid-template-columns:1fr}.goal{flex-basis:100%;order:9}}\r\n@media (prefers-reduced-motion:reduce){.alert.chase,.lvl.l3,#canChip.warn,.forms button svg,#formFx.go{animation:none!important}}\r\n\r\n/* ---------- 手機 ---------- */\r\nbody{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\r\n#rotate{display:none;position:absolute;inset:0;z-index:9;background:rgba(26,19,34,.95);place-items:center;padding:20px;text-align:center}\r\n@media (pointer:coarse) and (orientation:portrait) and (max-width:600px){.stage:not(.portrait-ok) #rotate{display:grid}}\r\n/* 橫放手機：高度只有 360～430px，HUD 和按鈕都縮小，提示移到底部正中間 */\r\n@media (pointer:coarse) and (max-height:500px){\r\n  body{padding-block:4px}\r\n  .stage{border-radius:12px}\r\n  .hud{inset:6px 6px auto 6px;gap:5px}\r\n  .chip{font-size:11px;padding:4px 8px;border-radius:10px;gap:6px}\r\n  .bar{width:52px;height:8px}\r\n  .goal{flex-basis:160px}\r\n  #btnPause{width:34px;height:30px}\r\n  .joy{width:118px;height:118px;bottom:10px}\r\n  .joy i{width:48px;height:48px}\r\n  .pad{bottom:8px;gap:6px}\r\n  #btnE{width:72px;height:72px;font-size:14px}\r\n  #btnMeow,#btnSneak{width:50px;height:50px;font-size:12px}\r\n  .acts2 button{width:44px;height:38px;font-size:11px}\r\n  .forms button{width:46px;height:46px;grid-template-rows:1fr}.forms button svg{width:34px;height:34px}.forms .fn{display:none}\r\n  #formFx svg{width:64px;height:64px}\r\n  #prompt{bottom:10px;max-width:38%;font-size:13px;padding:6px 10px}\r\n  #toast{top:44px;font-size:13px;padding:5px 12px}\r\n  #caps span{font-size:11px;padding:3px 8px}\r\n  .ov{padding:8px}\r\n  .card{padding:12px 16px;gap:8px}\r\n  #ovTitle h1{font-size:32px}\r\n  .card h2{font-size:19px}\r\n  .card button{padding:8px 14px;font-size:14px}\r\n  #ovCut .card{margin-bottom:8px}\r\n  #cutTxt{font-size:15px}\r\n}\r\n/* 直放手機：搖桿和形態列要擠得進 360～430px 寬 */\r\n@media (pointer:coarse) and (max-width:480px){\r\n  .joy{width:118px;height:118px}\r\n  .joy i{width:48px;height:48px}\r\n  .forms button{width:44px;height:46px;grid-template-rows:1fr}.forms button svg{width:32px;height:32px}.forms .fn{display:none}\r\n  #btnE{width:76px;height:76px}\r\n  #prompt{bottom:150px}\r\n}\r\n";h.appendChild(s);
  var w=d.createElement('div');w.innerHTML="\r\n<div class=\"stage\" id=\"stage\">\r\n  <canvas id=\"cv\"></canvas>\r\n  <canvas id=\"ov\"></canvas>\r\n  <div id=\"slit\" hidden></div>\r\n  <div id=\"caps\"></div>\r\n\r\n  <div class=\"hud\" id=\"hud\" hidden>\r\n    <div class=\"chip\" id=\"formChip\"><span id=\"formIco\"></span><span id=\"formName\">普通貓</span><div class=\"bar\"><i id=\"ebar\"></i></div><span id=\"eNum\">100</span></div>\r\n    <div class=\"chip\" id=\"sneakChip\" hidden>輕腳中</div>\r\n    <div class=\"chip goal\" id=\"goal\"></div>\r\n    <div class=\"chip\" id=\"seamChip\" hidden>貓縫　<span id=\"seamT\"></span></div>\r\n    <div class=\"chip\" id=\"canChip\" hidden><span id=\"canTxt\"></span></div>\r\n    <div class=\"chip\" id=\"itemChip\" hidden></div>\r\n    <div class=\"chip\" id=\"tickChip\" hidden></div>\r\n    <div class=\"chip\" id=\"ambChip\" hidden></div>\r\n    <div class=\"chip\" id=\"locks\" hidden></div>\r\n    <div class=\"chip lvl\" id=\"lvl\" hidden></div>\r\n    <div class=\"chip alert\" id=\"alert\"><span class=\"shape\"></span><span id=\"alertTxt\">沒被注意</span></div>\r\n    <button id=\"btnPause\" aria-label=\"暫停\">II</button>\r\n  </div>\r\n  <div id=\"toast\" hidden></div>\r\n  <div id=\"formFx\" hidden></div>\r\n  <div id=\"prompt\" hidden><span id=\"promptTxt\"></span><i id=\"promptBar\"></i></div>\r\n  <div class=\"keys\" id=\"keys\" hidden></div>\r\n  <div class=\"joy\" id=\"joy\" aria-label=\"移動搖桿\" hidden><i></i></div>\r\n  <div class=\"pad\" id=\"pad\" hidden>\r\n    <div class=\"acts2\">\r\n      <button id=\"btnItem\" hidden>道具</button>\r\n    </div>\r\n    <div class=\"forms\" id=\"forms\" hidden>\r\n      <button id=\"f_normal\" aria-pressed=\"true\">普通<br>1</button>\r\n      <button id=\"f_mini\" aria-pressed=\"false\">迷你<br>2</button>\r\n      <button id=\"f_giant\" aria-pressed=\"false\">巨大<br>3</button>\r\n      <button id=\"f_liquid\" aria-pressed=\"false\">液體<br>4</button>\r\n      <button id=\"f_shadow\" aria-pressed=\"false\">影子<br>5</button>\r\n    </div>\r\n    <div class=\"acts\"><button id=\"btnSneak\" aria-pressed=\"false\">輕腳</button><button id=\"btnMeow\">喵</button><button id=\"btnE\">互動</button></div>\r\n  </div>\r\n\r\n  <div class=\"ov\" id=\"ovTitle\">\r\n    <div class=\"card\">\r\n      <h1>喵不可罐</h1>\r\n      <p style=\"font-size:20px;font-weight:800\">抓開宇宙的縫</p>\r\n      <p class=\"en\">Purrfect Heist: Seams of the Universe</p>\r\n      <p id=\"titleSub\">今晚整座宇宙都是我的罐罐</p>\r\n      <div class=\"row\"><button id=\"btnStart\">開始遊戲</button><button id=\"btnTrial\">體驗關（教學）</button><button id=\"btnLevels\">選擇關卡</button><button id=\"btnOpts\">設定</button><button id=\"btnEgg\" hidden>空罐</button></div>\r\n      <p class=\"small\" id=\"audioState\">按「開始」會同時開啟聲音。</p>\r\n      <button id=\"btnAudioRetry\" hidden>重試聲音</button>\r\n    </div>\r\n  </div>\r\n  <div class=\"ov\" id=\"ovLevels\" hidden>\r\n    <div class=\"card\">\r\n      <h2>選擇關卡</h2>\r\n      <div class=\"col\" id=\"lvList\"></div>\r\n      <p class=\"small\" id=\"lvInfo\"></p>\r\n      <p class=\"small\">解鎖新能力後，可以回舊關卡探索原本進不去的地方。</p>\r\n      <button id=\"btnLvBack\">返回</button>\r\n    </div>\r\n  </div>\r\n  <div class=\"ov\" id=\"ovPause\" hidden>\r\n    <div class=\"card\">\r\n      <h2 id=\"pauseTitle\">暫停</h2>\r\n      <div class=\"opts\">\r\n        <label class=\"wide\">音樂 <input type=\"range\" id=\"volM\" min=\"0\" max=\"100\" value=\"55\"></label>\r\n        <label class=\"wide\">音效 <input type=\"range\" id=\"volS\" min=\"0\" max=\"100\" value=\"70\"></label>\r\n        <label class=\"wide\">視角靈敏度 <input type=\"range\" id=\"sens\" min=\"30\" max=\"250\" value=\"100\"></label>\r\n        <label><input type=\"checkbox\" id=\"o_mute\"> 靜音</label>\r\n        <label><input type=\"checkbox\" id=\"o_cap\"> 聲音字幕與方向</label>\r\n        <label><input type=\"checkbox\" id=\"o_calm\"> 減少畫面震動</label>\r\n        <label><input type=\"checkbox\" id=\"o_flash\"> 減少閃光</label>\r\n        <label><input type=\"checkbox\" id=\"o_hints\"> 目標指示與提示</label>\r\n        <label><input type=\"checkbox\" id=\"o_lowfx\"> 減少特效（較順）</label>\r\n        <label><input type=\"checkbox\" id=\"o_cone\"> 輔助：顯示狗的視線</label>\r\n        <label><input type=\"checkbox\" id=\"o_assist\"> 輔助：BOSS 預告加長</label>\r\n      </div>\r\n      <div class=\"row\"><button id=\"btnTest\">測試音效</button><button id=\"btnResume\">繼續</button><button id=\"btnRetryCp\">回檢查點</button><button id=\"btnRestart\">重玩本關</button><button id=\"btnQuit\">回標題</button><button id=\"btnBack\" hidden>返回</button></div>\r\n      <button id=\"btnWipe\" class=\"small\">清除遊戲進度</button>\r\n    </div>\r\n  </div>\r\n  <div class=\"ov\" id=\"ovCaught\" hidden>\r\n    <div class=\"card\">\r\n      <h2 id=\"caughtTitle\">被逮到了！</h2>\r\n      <p id=\"gag\"></p>\r\n      <p id=\"why\" style=\"color:var(--yolk)\"></p>\r\n      <button id=\"btnRetry\">再試一次</button>\r\n    </div>\r\n  </div>\r\n  <div class=\"ov\" id=\"ovCut\" hidden>\r\n    <div class=\"card\">\r\n      <p id=\"cutTxt\"></p>\r\n      <p class=\"small\" id=\"cutMore\"></p>\r\n    </div>\r\n  </div>\r\n  <div class=\"ov\" id=\"ovResult\" hidden>\r\n    <div class=\"card\">\r\n      <h2 id=\"resTitle\"></h2>\r\n      <div class=\"stats\" id=\"stats\"></div>\r\n      <p>稱號：<b id=\"rank\" style=\"color:var(--yolk)\"></b></p>\r\n      <p id=\"unlock\" style=\"color:var(--tuna)\"></p>\r\n      <div class=\"row\"><button id=\"btnPractice\">去練習區試新能力</button><button id=\"btnNext\">前往下一關</button><button id=\"btnResTitle\">回標題</button></div>\r\n    </div>\r\n  </div>\r\n  <div class=\"ov\" id=\"ovEnding\" hidden>\r\n    <div class=\"card\">\r\n      <h2 id=\"endTitle\"></h2>\r\n      <p id=\"endTxt\"></p>\r\n      <div class=\"row\" id=\"endBtns\"></div>\r\n    </div>\r\n  </div>\r\n  <div id=\"rotate\">\r\n    <div class=\"card\">\r\n      <h2>把手機橫過來</h2>\r\n      <p>橫著拿畫面比較大，左手移動、右手轉視角也比較順。</p>\r\n      <button id=\"btnRotOk\">先直著玩</button>\r\n    </div>\r\n  </div>\r\n  <div class=\"ov\" id=\"ovFatal\" hidden>\r\n    <div class=\"card\"><h2>無法啟動</h2><p id=\"fatalTxt\"></p></div>\r\n  </div>\r\n</div>\r\n\r\n";
  while(w.firstChild)d.body.appendChild(w.firstChild);
})();

/* ===== lib/three.min.js ===== */
/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).THREE={})}(this,(function(t){"use strict";const e="128",n=100,i=300,r=301,s=302,a=303,o=304,l=306,c=307,h=1e3,u=1001,d=1002,p=1003,m=1004,f=1005,g=1006,v=1007,y=1008,x=1009,_=1012,w=1014,b=1015,M=1016,S=1020,T=1022,E=1023,A=1026,L=1027,R=33776,C=33777,P=33778,D=33779,I=35840,N=35841,B=35842,z=35843,F=37492,O=37496,H=2300,G=2301,U=2302,k=2400,V=2401,W=2402,j=2500,q=2501,X=3e3,Y=3001,Z=3007,J=3002,Q=3004,K=3005,$=3006,tt=7680,et=35044,nt=35048,it="300 es";class rt{addEventListener(t,e){void 0===this._listeners&&(this._listeners={});const n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)}hasEventListener(t,e){if(void 0===this._listeners)return!1;const n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)}removeEventListener(t,e){if(void 0===this._listeners)return;const n=this._listeners[t];if(void 0!==n){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}}dispatchEvent(t){if(void 0===this._listeners)return;const e=this._listeners[t.type];if(void 0!==e){t.target=this;const n=e.slice(0);for(let e=0,i=n.length;e<i;e++)n[e].call(this,t);t.target=null}}}const st=[];for(let t=0;t<256;t++)st[t]=(t<16?"0":"")+t.toString(16);let at=1234567;const ot=Math.PI/180,lt=180/Math.PI;function ct(){const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(st[255&t]+st[t>>8&255]+st[t>>16&255]+st[t>>24&255]+"-"+st[255&e]+st[e>>8&255]+"-"+st[e>>16&15|64]+st[e>>24&255]+"-"+st[63&n|128]+st[n>>8&255]+"-"+st[n>>16&255]+st[n>>24&255]+st[255&i]+st[i>>8&255]+st[i>>16&255]+st[i>>24&255]).toUpperCase()}function ht(t,e,n){return Math.max(e,Math.min(n,t))}function ut(t,e){return(t%e+e)%e}function dt(t,e,n){return(1-n)*t+n*e}function pt(t){return 0==(t&t-1)&&0!==t}function mt(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ft(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}var gt=Object.freeze({__proto__:null,DEG2RAD:ot,RAD2DEG:lt,generateUUID:ct,clamp:ht,euclideanModulo:ut,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:dt,damp:function(t,e,n,i){return dt(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(ut(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){return void 0!==t&&(at=t%2147483647),at=16807*at%2147483647,(at-1)/2147483646},degToRad:function(t){return t*ot},radToDeg:function(t){return t*lt},isPowerOfTwo:pt,ceilPowerOfTwo:mt,floorPowerOfTwo:ft,setQuaternionFromProperEuler:function(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}});class vt{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t,e){return void 0!==e?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this)}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t,e){return void 0!==e?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this)}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e,n){return void 0!==n&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}vt.prototype.isVector2=!0;class yt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(t,e,n,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],f=i[3],g=i[6],v=i[1],y=i[4],x=i[7],_=i[2],w=i[5],b=i[8];return r[0]=s*m+a*v+o*_,r[3]=s*f+a*y+o*w,r[6]=s*g+a*x+o*b,r[1]=l*m+c*v+h*_,r[4]=l*f+c*y+h*w,r[7]=l*g+c*x+h*b,r[2]=u*m+d*v+p*_,r[5]=u*f+d*y+p*w,r[8]=u*g+d*x+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,u=a*o-c*r,d=l*r-s*o,p=e*h+n*u+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=h*m,t[1]=(i*l-c*n)*m,t[2]=(a*n-i*s)*m,t[3]=u*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*o-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=e,n[4]*=e,n[7]*=e,this}rotate(t){const e=Math.cos(t),n=Math.sin(t),i=this.elements,r=i[0],s=i[3],a=i[6],o=i[1],l=i[4],c=i[7];return i[0]=e*r+n*o,i[3]=e*s+n*l,i[6]=e*a+n*c,i[1]=-n*r+e*o,i[4]=-n*s+e*l,i[7]=-n*a+e*c,this}translate(t,e){const n=this.elements;return n[0]+=t*n[2],n[3]+=t*n[5],n[6]+=t*n[8],n[1]+=e*n[2],n[4]+=e*n[5],n[7]+=e*n[8],this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<9;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return(new this.constructor).fromArray(this.elements)}}let xt;yt.prototype.isMatrix3=!0;class _t{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if("undefined"==typeof HTMLCanvasElement)return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{void 0===xt&&(xt=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),xt.width=t.width,xt.height=t.height;const n=xt.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xt}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}}let wt=0;class bt extends rt{constructor(t=bt.DEFAULT_IMAGE,e=bt.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=1,c=3e3){super(),Object.defineProperty(this,"id",{value:wt++}),this.uuid=ct(),this.name="",this.image=t,this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return(new this.constructor).copy(this)}copy(t){return this.name=t.name,this.image=t.image,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.textures[this.uuid])return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(void 0!==this.image){const i=this.image;if(void 0===i.uuid&&(i.uuid=ct()),!e&&void 0===t.images[i.uuid]){let e;if(Array.isArray(i)){e=[];for(let t=0,n=i.length;t<n;t++)i[t].isDataTexture?e.push(Mt(i[t].image)):e.push(Mt(i[t]))}else e=Mt(i);t.images[i.uuid]={uuid:i.uuid,url:e}}n.image=i.uuid}return e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==i)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case h:t.x=t.x-Math.floor(t.x);break;case u:t.x=t.x<0?0:1;break;case d:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case h:t.y=t.y-Math.floor(t.y);break;case u:t.y=t.y<0?0:1;break;case d:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){!0===t&&this.version++}}function Mt(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap?_t.getDataURL(t):t.data?{data:Array.prototype.slice.call(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}bt.DEFAULT_IMAGE=void 0,bt.DEFAULT_MAPPING=i,bt.prototype.isTexture=!0;class St{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this}add(t,e){return void 0!==e?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this)}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t,e){return void 0!==e?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this)}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],f=o[6],g=o[10];if(Math.abs(c-u)<s&&Math.abs(h-m)<s&&Math.abs(p-f)<s){if(Math.abs(c+u)<a&&Math.abs(h+m)<a&&Math.abs(p+f)<a&&Math.abs(l+d+g-3)<a)return this.set(1,0,0,0),this;e=Math.PI;const t=(l+1)/2,o=(d+1)/2,v=(g+1)/2,y=(c+u)/4,x=(h+m)/4,_=(p+f)/4;return t>o&&t>v?t<s?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(t),i=y/n,r=x/n):o>v?o<s?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(o),n=y/i,r=_/i):v<s?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=x/r,i=_/r),this.set(n,i,r,e),this}let v=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(f-p)/v,this.y=(h-m)/v,this.z=(u-c)/v,this.w=Math.acos((l+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e,n){return void 0!==n&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}St.prototype.isVector4=!0;class Tt extends rt{constructor(t,e,n){super(),this.width=t,this.height=e,this.depth=1,this.scissor=new St(0,0,t,e),this.scissorTest=!1,this.viewport=new St(0,0,t,e),n=n||{},this.texture=new bt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=1,this.texture.generateMipmaps=void 0!==n.generateMipmaps&&n.generateMipmaps,this.texture.minFilter=void 0!==n.minFilter?n.minFilter:g,this.depthBuffer=void 0===n.depthBuffer||n.depthBuffer,this.stencilBuffer=void 0!==n.stencilBuffer&&n.stencilBuffer,this.depthTexture=void 0!==n.depthTexture?n.depthTexture:null}setTexture(t){t.image={width:this.width,height:this.height,depth:this.depth},this.texture=t}setSize(t,e,n=1){this.width===t&&this.height===e&&this.depth===n||(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return(new this.constructor).copy(this)}copy(t){return this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.depthTexture=t.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.prototype.isWebGLRenderTarget=!0;class Et extends Tt{constructor(t,e,n){super(t,e,n),this.samples=4}copy(t){return super.copy.call(this,t),this.samples=t.samples,this}}Et.prototype.isWebGLMultisampleRenderTarget=!0;class At{constructor(t=0,e=0,n=0,i=1){this._x=t,this._y=e,this._z=n,this._w=i}static slerp(t,e,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(t,e,i)}static slerpFlat(t,e,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3];const u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(0===a)return t[e+0]=o,t[e+1]=l,t[e+2]=c,void(t[e+3]=h);if(1===a)return t[e+0]=u,t[e+1]=d,t[e+2]=p,void(t[e+3]=m);if(h!==m||o!==u||l!==d||c!==p){let t=1-a;const e=o*u+l*d+c*p+h*m,n=e>=0?1:-1,i=1-e*e;if(i>Number.EPSILON){const r=Math.sqrt(i),s=Math.atan2(r,e*n);t=Math.sin(t*s)/r,a=Math.sin(a*s)/r}const r=a*n;if(o=o*t+u*r,l=l*t+d*r,c=c*t+p*r,h=h*t+m*r,t===1-a){const t=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=t,l*=t,c*=t,h*=t}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,s){const a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){if(!t||!t.isEuler)throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return!1!==e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){const t=.5/Math.sqrt(u+1);this._w=.25/t,this._x=(c-o)*t,this._y=(r-l)*t,this._z=(s-i)*t}else if(n>a&&n>h){const t=2*Math.sqrt(1+n-a-h);this._w=(c-o)/t,this._x=.25*t,this._y=(i+s)/t,this._z=(r+l)/t}else if(a>h){const t=2*Math.sqrt(1+a-n-h);this._w=(r-l)/t,this._x=(i+s)/t,this._y=.25*t,this._z=(o+c)/t}else{const t=2*Math.sqrt(1+h-n-a);this._w=(s-i)/t,this._x=(r+l)/t,this._y=(o+c)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(0===n)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t,e){return void 0!==e?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(t,e)):this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(0===e)return this;if(1===e)return this.copy(t);const n=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const t=1-e;return this._w=t*s+e*this._w,this._x=t*n+e*this._x,this._y=t*i+e*this._y,this._z=t*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){this.copy(t).slerp(e,n)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}}At.prototype.isQuaternion=!0;class Lt{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return void 0===n&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t,e){return void 0!==e?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this.z+=t.z,this)}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t,e){return void 0!==e?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this.z-=t.z,this)}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t,e){return void 0!==e?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(t,e)):(this.x*=t.x,this.y*=t.y,this.z*=t.z,this)}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return t&&t.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Ct.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ct.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=o*e+s*i-a*n,c=o*n+a*e-r*i,h=o*i+r*n-s*e,u=-r*e-s*n-a*i;return this.x=l*o+u*-r+c*-a-h*-s,this.y=c*o+u*-s+h*-r-l*-a,this.z=h*o+u*-a+l*-s-c*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t,e){return void 0!==e?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(t,e)):this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(0===e)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rt.copy(this).projectOnVector(t),this.sub(Rt)}reflect(t){return this.sub(Rt.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e,n){return void 0!==n&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}Lt.prototype.isVector3=!0;const Rt=new Lt,Ct=new At;class Pt{constructor(t=new Lt(1/0,1/0,1/0),e=new Lt(-1/0,-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,s=-1/0,a=-1/0;for(let o=0,l=t.length;o<l;o+=3){const l=t[o],c=t[o+1],h=t[o+2];l<e&&(e=l),c<n&&(n=c),h<i&&(i=h),l>r&&(r=l),c>s&&(s=c),h>a&&(a=h)}return this.min.set(e,n,i),this.max.set(r,s,a),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,s=-1/0,a=-1/0;for(let o=0,l=t.count;o<l;o++){const l=t.getX(o),c=t.getY(o),h=t.getZ(o);l<e&&(e=l),c<n&&(n=c),h<i&&(i=h),l>r&&(r=l),c>s&&(s=c),h>a&&(a=h)}return this.min.set(e,n,i),this.max.set(r,s,a),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=It.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t){return this.makeEmpty(),this.expandByObject(t)}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return void 0===t&&(console.warn("THREE.Box3: .getCenter() target is now required"),t=new Lt),this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return void 0===t&&(console.warn("THREE.Box3: .getSize() target is now required"),t=new Lt),this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t){t.updateWorldMatrix(!1,!1);const e=t.geometry;void 0!==e&&(null===e.boundingBox&&e.computeBoundingBox(),Nt.copy(e.boundingBox),Nt.applyMatrix4(t.matrixWorld),this.union(Nt));const n=t.children;for(let t=0,e=n.length;t<e;t++)this.expandByObject(n[t]);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return void 0===e&&(console.warn("THREE.Box3: .getParameter() target is now required"),e=new Lt),e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,It),It.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ut),kt.subVectors(this.max,Ut),Bt.subVectors(t.a,Ut),zt.subVectors(t.b,Ut),Ft.subVectors(t.c,Ut),Ot.subVectors(zt,Bt),Ht.subVectors(Ft,zt),Gt.subVectors(Bt,Ft);let e=[0,-Ot.z,Ot.y,0,-Ht.z,Ht.y,0,-Gt.z,Gt.y,Ot.z,0,-Ot.x,Ht.z,0,-Ht.x,Gt.z,0,-Gt.x,-Ot.y,Ot.x,0,-Ht.y,Ht.x,0,-Gt.y,Gt.x,0];return!!jt(e,Bt,zt,Ft,kt)&&(e=[1,0,0,0,1,0,0,0,1],!!jt(e,Bt,zt,Ft,kt)&&(Vt.crossVectors(Ot,Ht),e=[Vt.x,Vt.y,Vt.z],jt(e,Bt,zt,Ft,kt)))}clampPoint(t,e){return void 0===e&&(console.warn("THREE.Box3: .clampPoint() target is now required"),e=new Lt),e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return It.copy(t).clamp(this.min,this.max).sub(t).length()}getBoundingSphere(t){return void 0===t&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(t.center),t.radius=.5*this.getSize(It).length(),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Dt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dt)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}Pt.prototype.isBox3=!0;const Dt=[new Lt,new Lt,new Lt,new Lt,new Lt,new Lt,new Lt,new Lt],It=new Lt,Nt=new Pt,Bt=new Lt,zt=new Lt,Ft=new Lt,Ot=new Lt,Ht=new Lt,Gt=new Lt,Ut=new Lt,kt=new Lt,Vt=new Lt,Wt=new Lt;function jt(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Wt.fromArray(t,s);const a=r.x*Math.abs(Wt.x)+r.y*Math.abs(Wt.y)+r.z*Math.abs(Wt.z),o=e.dot(Wt),l=n.dot(Wt),c=i.dot(Wt);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const qt=new Pt,Xt=new Lt,Yt=new Lt,Zt=new Lt;class Jt{constructor(t=new Lt,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;void 0!==e?n.copy(e):qt.setFromPoints(t).getCenter(n);let i=0;for(let e=0,r=t.length;e<r;e++)i=Math.max(i,n.distanceToSquared(t[e]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return void 0===e&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),e=new Lt),e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return void 0===t&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),t=new Pt),this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){Zt.subVectors(t,this.center);const e=Zt.lengthSq();if(e>this.radius*this.radius){const t=Math.sqrt(e),n=.5*(t-this.radius);this.center.add(Zt.multiplyScalar(n/t)),this.radius+=n}return this}union(t){return Yt.subVectors(t.center,this.center).normalize().multiplyScalar(t.radius),this.expandByPoint(Xt.copy(t.center).add(Yt)),this.expandByPoint(Xt.copy(t.center).sub(Yt)),this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return(new this.constructor).copy(this)}}const Qt=new Lt,Kt=new Lt,$t=new Lt,te=new Lt,ee=new Lt,ne=new Lt,ie=new Lt;class re{constructor(t=new Lt,e=new Lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return void 0===e&&(console.warn("THREE.Ray: .at() target is now required"),e=new Lt),e.copy(this.direction).multiplyScalar(t).add(this.origin)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qt)),this}closestPointToPoint(t,e){void 0===e&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),e=new Lt),e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qt.copy(this.direction).multiplyScalar(e).add(this.origin),Qt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Kt.copy(t).add(e).multiplyScalar(.5),$t.copy(e).sub(t).normalize(),te.copy(this.origin).sub(Kt);const r=.5*t.distanceTo(e),s=-this.direction.dot($t),a=te.dot(this.direction),o=-te.dot($t),l=te.lengthSq(),c=Math.abs(1-s*s);let h,u,d,p;if(c>0)if(h=s*o-a,u=s*a-o,p=r*c,h>=0)if(u>=-p)if(u<=p){const t=1/c;h*=t,u*=t,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return n&&n.copy(this.direction).multiplyScalar(h).add(this.origin),i&&i.copy($t).multiplyScalar(u).add(Kt),d}intersectSphere(t,e){Qt.subVectors(t.center,this.origin);const n=Qt.dot(this.direction),i=Qt.dot(Qt)-n*n,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=n-s,o=n+s;return a<0&&o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return null===n?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);if(0===e)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,s=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,s=(t.min.y-u.y)*c),n>s||r>i?null:((r>n||n!=n)&&(n=r),(s<i||i!=i)&&(i=s),h>=0?(a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return null!==this.intersectBox(t,Qt)}intersectTriangle(t,e,n,i,r){ee.subVectors(e,t),ne.subVectors(n,t),ie.crossVectors(ee,ne);let s,a=this.direction.dot(ie);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}te.subVectors(this.origin,t);const o=s*this.direction.dot(ne.crossVectors(te,ne));if(o<0)return null;const l=s*this.direction.dot(ee.cross(te));if(l<0)return null;if(o+l>a)return null;const c=-s*te.dot(ie);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return(new this.constructor).copy(this)}}class se{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return(new se).fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ae.setFromMatrixColumn(t,0).length(),r=1/ae.setFromMatrixColumn(t,1).length(),s=1/ae.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){t&&t.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if("XYZ"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=n+i*l,e[5]=t-r*l,e[9]=-a*o,e[2]=r-t*l,e[6]=i+n*l,e[10]=s*o}else if("YXZ"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t+r*a,e[4]=i*a-n,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=n*a-i,e[6]=r+t*a,e[10]=s*o}else if("ZXY"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t-r*a,e[4]=-s*h,e[8]=i+n*a,e[1]=n+i*a,e[5]=s*c,e[9]=r-t*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if("ZYX"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=i*l-n,e[8]=t*l+r,e[1]=o*h,e[5]=r*l+t,e[9]=n*l-i,e[2]=-l,e[6]=a*o,e[10]=s*o}else if("YZX"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=r-t*h,e[8]=i*h+n,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=n*h+i,e[10]=t-r*h}else if("XZY"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=t*h+r,e[5]=s*c,e[9]=n*h-i,e[2]=i*h-n,e[6]=a*c,e[10]=r*h+t}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(le,t,ce)}lookAt(t,e,n){const i=this.elements;return de.subVectors(t,e),0===de.lengthSq()&&(de.z=1),de.normalize(),he.crossVectors(n,de),0===he.lengthSq()&&(1===Math.abs(n.z)?de.x+=1e-4:de.z+=1e-4,de.normalize(),he.crossVectors(n,de)),he.normalize(),ue.crossVectors(de,he),i[0]=he.x,i[4]=ue.x,i[8]=de.x,i[1]=he.y,i[5]=ue.y,i[9]=de.y,i[2]=he.z,i[6]=ue.z,i[10]=de.z,this}multiply(t,e){return void 0!==e?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(t,e)):this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],f=n[10],g=n[14],v=n[3],y=n[7],x=n[11],_=n[15],w=i[0],b=i[4],M=i[8],S=i[12],T=i[1],E=i[5],A=i[9],L=i[13],R=i[2],C=i[6],P=i[10],D=i[14],I=i[3],N=i[7],B=i[11],z=i[15];return r[0]=s*w+a*T+o*R+l*I,r[4]=s*b+a*E+o*C+l*N,r[8]=s*M+a*A+o*P+l*B,r[12]=s*S+a*L+o*D+l*z,r[1]=c*w+h*T+u*R+d*I,r[5]=c*b+h*E+u*C+d*N,r[9]=c*M+h*A+u*P+d*B,r[13]=c*S+h*L+u*D+d*z,r[2]=p*w+m*T+f*R+g*I,r[6]=p*b+m*E+f*C+g*N,r[10]=p*M+m*A+f*P+g*B,r[14]=p*S+m*L+f*D+g*z,r[3]=v*w+y*T+x*R+_*I,r[7]=v*b+y*E+x*C+_*N,r[11]=v*M+y*A+x*P+_*B,r[15]=v*S+y*L+x*D+_*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14];return t[3]*(+r*o*h-i*l*h-r*a*u+n*l*u+i*a*d-n*o*d)+t[7]*(+e*o*d-e*l*u+r*s*u-i*s*d+i*l*c-r*o*c)+t[11]*(+e*l*h-e*a*d-r*s*h+n*s*d+r*a*c-n*l*c)+t[15]*(-i*a*c-e*o*h+e*a*u+i*s*h-n*s*u+n*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],v=h*f*l-m*u*l+m*o*d-a*f*d-h*o*g+a*u*g,y=p*u*l-c*f*l-p*o*d+s*f*d+c*o*g-s*u*g,x=c*m*l-p*h*l+p*a*d-s*m*d-c*a*g+s*h*g,_=p*h*o-c*m*o-p*a*u+s*m*u+c*a*f-s*h*f,w=e*v+n*y+i*x+r*_;if(0===w)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=v*b,t[1]=(m*u*r-h*f*r-m*i*d+n*f*d+h*i*g-n*u*g)*b,t[2]=(a*f*r-m*o*r+m*i*l-n*f*l-a*i*g+n*o*g)*b,t[3]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*d-n*o*d)*b,t[4]=y*b,t[5]=(c*f*r-p*u*r+p*i*d-e*f*d-c*i*g+e*u*g)*b,t[6]=(p*o*r-s*f*r-p*i*l+e*f*l+s*i*g-e*o*g)*b,t[7]=(s*u*r-c*o*r+c*i*l-e*u*l-s*i*d+e*o*d)*b,t[8]=x*b,t[9]=(p*h*r-c*m*r-p*n*d+e*m*d+c*n*g-e*h*g)*b,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*g+e*a*g)*b,t[11]=(c*a*r-s*h*r-c*n*l+e*h*l+s*n*d-e*a*d)*b,t[12]=_*b,t[13]=(c*m*i-p*h*i+p*n*u-e*m*u-c*n*f+e*h*f)*b,t[14]=(p*a*i-s*m*i-p*n*o+e*m*o+s*n*f-e*a*f)*b,t[15]=(s*h*i-c*a*i+c*n*o-e*h*o-s*n*u+e*a*u)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n){return this.set(1,e,n,0,t,1,n,0,t,e,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,h=a+a,u=r*l,d=r*c,p=r*h,m=s*c,f=s*h,g=a*h,v=o*l,y=o*c,x=o*h,_=n.x,w=n.y,b=n.z;return i[0]=(1-(m+g))*_,i[1]=(d+x)*_,i[2]=(p-y)*_,i[3]=0,i[4]=(d-x)*w,i[5]=(1-(u+g))*w,i[6]=(f+v)*w,i[7]=0,i[8]=(p+y)*b,i[9]=(f-v)*b,i[10]=(1-(u+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ae.set(i[0],i[1],i[2]).length();const s=ae.set(i[4],i[5],i[6]).length(),a=ae.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],oe.copy(this);const o=1/r,l=1/s,c=1/a;return oe.elements[0]*=o,oe.elements[1]*=o,oe.elements[2]*=o,oe.elements[4]*=l,oe.elements[5]*=l,oe.elements[6]*=l,oe.elements[8]*=c,oe.elements[9]*=c,oe.elements[10]*=c,e.setFromRotationMatrix(oe),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s){void 0===s&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,o=2*r/(e-t),l=2*r/(n-i),c=(e+t)/(e-t),h=(n+i)/(n-i),u=-(s+r)/(s-r),d=-2*s*r/(s-r);return a[0]=o,a[4]=0,a[8]=c,a[12]=0,a[1]=0,a[5]=l,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=d,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,r,s){const a=this.elements,o=1/(e-t),l=1/(n-i),c=1/(s-r),h=(e+t)*o,u=(n+i)*l,d=(s+r)*c;return a[0]=2*o,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=-2*c,a[14]=-d,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<16;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}se.prototype.isMatrix4=!0;const ae=new Lt,oe=new se,le=new Lt(0,0,0),ce=new Lt(1,1,1),he=new Lt,ue=new Lt,de=new Lt,pe=new se,me=new At;class fe{constructor(t=0,e=0,n=0,i=fe.DefaultOrder){this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e,n){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e=e||this._order){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,!1!==n&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pe.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pe,e,n)}setFromVector3(t,e){return this.set(t.x,t.y,t.z,e||this._order)}reorder(t){return me.setFromEuler(this),this.setFromQuaternion(me,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}toVector3(t){return t?t.set(this._x,this._y,this._z):new Lt(this._x,this._y,this._z)}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}}fe.prototype.isEuler=!0,fe.DefaultOrder="XYZ",fe.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class ge{constructor(){this.mask=1}set(t){this.mask=1<<t|0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return 0!=(this.mask&t.mask)}}let ve=0;const ye=new Lt,xe=new At,_e=new se,we=new Lt,be=new Lt,Me=new Lt,Se=new At,Te=new Lt(1,0,0),Ee=new Lt(0,1,0),Ae=new Lt(0,0,1),Le={type:"added"},Re={type:"removed"};class Ce extends rt{constructor(){super(),Object.defineProperty(this,"id",{value:ve++}),this.uuid=ct(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DefaultUp.clone();const t=new Lt,e=new fe,n=new At,i=new Lt(1,1,1);e._onChange((function(){n.setFromEuler(e,!1)})),n._onChange((function(){e.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new yt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ce.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new ge,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xe.setFromAxisAngle(t,e),this.quaternion.multiply(xe),this}rotateOnWorldAxis(t,e){return xe.setFromAxisAngle(t,e),this.quaternion.premultiply(xe),this}rotateX(t){return this.rotateOnAxis(Te,t)}rotateY(t){return this.rotateOnAxis(Ee,t)}rotateZ(t){return this.rotateOnAxis(Ae,t)}translateOnAxis(t,e){return ye.copy(t).applyQuaternion(this.quaternion),this.position.add(ye.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Te,t)}translateY(t){return this.translateOnAxis(Ee,t)}translateZ(t){return this.translateOnAxis(Ae,t)}localToWorld(t){return t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return t.applyMatrix4(_e.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?we.copy(t):we.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),be.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_e.lookAt(be,we,this.up):_e.lookAt(we,be,this.up),this.quaternion.setFromRotationMatrix(_e),i&&(_e.extractRotation(i.matrixWorld),xe.setFromRotationMatrix(_e),this.quaternion.premultiply(xe.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(null!==t.parent&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Le)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}const e=this.children.indexOf(t);return-1!==e&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Re)),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Re)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),_e.copy(this.matrixWorld).invert(),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),_e.multiply(t.parent.matrixWorld)),t.applyMatrix4(_e),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}}getWorldPosition(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),t=new At),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(be,t,Me),t}getWorldScale(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(be,Se,t),t}getWorldDirection(t){void 0===t&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(!1===this.visible)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(!0===t&&null!==n&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===e){const t=this.children;for(let e=0,n=t.length;e<n;e++)t[e].updateWorldMatrix(!1,!0)}}toJSON(t){const e=void 0===t||"string"==typeof t,n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};function r(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),"{}"!==JSON.stringify(this.userData)&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const e=this.geometry.parameters;if(void 0!==e&&void 0!==e.shapes){const n=e.shapes;if(Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const i=n[e];r(t.shapes,i)}else r(t.shapes,n)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){const e=[];for(let n=0,i=this.material.length;n<i;n++)e.push(r(t.materials,this.material[n]));i.material=e}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let e=0;e<this.children.length;e++)i.children.push(this.children[e].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let e=0;e<this.animations.length;e++){const n=this.animations[e];i.animations.push(r(t.animations,n))}}if(e){const e=s(t.geometries),i=s(t.materials),r=s(t.textures),a=s(t.images),o=s(t.shapes),l=s(t.skeletons),c=s(t.animations);e.length>0&&(n.geometries=e),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),c.length>0&&(n.animations=c)}return n.object=i,n;function s(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}}clone(t){return(new this.constructor).copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(let e=0;e<t.children.length;e++){const n=t.children[e];this.add(n.clone())}return this}}Ce.DefaultUp=new Lt(0,1,0),Ce.DefaultMatrixAutoUpdate=!0,Ce.prototype.isObject3D=!0;const Pe=new Lt,De=new Lt,Ie=new yt;class Ne{constructor(t=new Lt(1,0,0),e=0){this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pe.subVectors(n,e).cross(De.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return void 0===e&&(console.warn("THREE.Plane: .projectPoint() target is now required"),e=new Lt),e.copy(this.normal).multiplyScalar(-this.distanceToPoint(t)).add(t)}intersectLine(t,e){void 0===e&&(console.warn("THREE.Plane: .intersectLine() target is now required"),e=new Lt);const n=t.delta(Pe),i=this.normal.dot(n);if(0===i)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(n).multiplyScalar(r).add(t.start)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return void 0===t&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),t=new Lt),t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ie.getNormalMatrix(t),i=this.coplanarPoint(Pe).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return(new this.constructor).copy(this)}}Ne.prototype.isPlane=!0;const Be=new Lt,ze=new Lt,Fe=new Lt,Oe=new Lt,He=new Lt,Ge=new Lt,Ue=new Lt,ke=new Lt,Ve=new Lt,We=new Lt;class je{constructor(t=new Lt,e=new Lt,n=new Lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){void 0===i&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new Lt),i.subVectors(n,e),Be.subVectors(t,e),i.cross(Be);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Be.subVectors(i,e),ze.subVectors(n,e),Fe.subVectors(t,e);const s=Be.dot(Be),a=Be.dot(ze),o=Be.dot(Fe),l=ze.dot(ze),c=ze.dot(Fe),h=s*l-a*a;if(void 0===r&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),r=new Lt),0===h)return r.set(-2,-1,-1);const u=1/h,d=(l*o-a*c)*u,p=(s*c-a*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Oe),Oe.x>=0&&Oe.y>=0&&Oe.x+Oe.y<=1}static getUV(t,e,n,i,r,s,a,o){return this.getBarycoord(t,e,n,i,Oe),o.set(0,0),o.addScaledVector(r,Oe.x),o.addScaledVector(s,Oe.y),o.addScaledVector(a,Oe.z),o}static isFrontFacing(t,e,n,i){return Be.subVectors(n,e),ze.subVectors(t,e),Be.cross(ze).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),ze.subVectors(this.a,this.b),.5*Be.cross(ze).length()}getMidpoint(t){return void 0===t&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),t=new Lt),t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return void 0===t&&(console.warn("THREE.Triangle: .getPlane() target is now required"),t=new Ne),t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return je.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return je.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){void 0===e&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),e=new Lt);const n=this.a,i=this.b,r=this.c;let s,a;He.subVectors(i,n),Ge.subVectors(r,n),ke.subVectors(t,n);const o=He.dot(ke),l=Ge.dot(ke);if(o<=0&&l<=0)return e.copy(n);Ve.subVectors(t,i);const c=He.dot(Ve),h=Ge.dot(Ve);if(c>=0&&h<=c)return e.copy(i);const u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(n).addScaledVector(He,s);We.subVectors(t,r);const d=He.dot(We),p=Ge.dot(We);if(p>=0&&d<=p)return e.copy(r);const m=d*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ge,a);const f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return Ue.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Ue,a);const g=1/(f+m+u);return s=m*g,a=u*g,e.copy(n).addScaledVector(He,s).addScaledVector(Ge,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let qe=0;function Xe(){Object.defineProperty(this,"id",{value:qe++}),this.uuid=ct(),this.name="",this.type="Material",this.fog=!0,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tt,this.stencilZFail=tt,this.stencilZPass=tt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}Xe.prototype=Object.assign(Object.create(rt.prototype),{constructor:Xe,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(t){if(void 0!==t)for(const e in t){const n=t[e];if(void 0===n){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if("shading"===e){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=1===n;continue}const i=this[e];void 0!==i?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.")}},toJSON:function(t){const e=void 0===t||"string"==typeof t;e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};function i(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}if(n.uuid=this.uuid,n.type=this.type,""!==this.name&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),void 0!==this.roughness&&(n.roughness=this.roughness),void 0!==this.metalness&&(n.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(n.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),void 0!==this.shininess&&(n.shininess=this.shininess),void 0!==this.clearcoat&&(n.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,void 0!==this.combine&&(n.combine=this.combine)),void 0!==this.envMapIntensity&&(n.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(n.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.size&&(n.size=this.size),null!==this.shadowSide&&(n.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(n.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(n.blending=this.blending),0!==this.side&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation&&0!==this.rotation&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),0!==this.polygonOffsetFactor&&(n.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&1!==this.linewidth&&(n.linewidth=this.linewidth),void 0!==this.dashSize&&(n.dashSize=this.dashSize),void 0!==this.gapSize&&(n.gapSize=this.gapSize),void 0!==this.scale&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaToCoverage&&(n.alphaToCoverage=this.alphaToCoverage),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=this.premultipliedAlpha),!0===this.wireframe&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(n.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.morphTargets&&(n.morphTargets=!0),!0===this.morphNormals&&(n.morphNormals=!0),!0===this.skinning&&(n.skinning=!0),!0===this.flatShading&&(n.flatShading=this.flatShading),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),"{}"!==JSON.stringify(this.userData)&&(n.userData=this.userData),e){const e=i(t.textures),r=i(t.images);e.length>0&&(n.textures=e),r.length>0&&(n.images=r)}return n},clone:function(){return(new this.constructor).copy(this)},copy:function(t){this.name=t.name,this.fog=t.fog,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(null!==e){const t=e.length;n=new Array(t);for(let i=0;i!==t;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),Object.defineProperty(Xe.prototype,"needsUpdate",{set:function(t){!0===t&&this.version++}});const Ye={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ze={h:0,s:0,l:0},Je={h:0,s:0,l:0};function Qe(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}function Ke(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function $e(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}class tn{constructor(t,e,n){return void 0===e&&void 0===n?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):"number"==typeof t?this.setHex(t):"string"==typeof t&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,this}setRGB(t,e,n){return this.r=t,this.g=e,this.b=n,this}setHSL(t,e,n){if(t=ut(t,1),e=ht(e,0,1),n=ht(n,0,1),0===e)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=Qe(r,i,t+1/3),this.g=Qe(r,i,t),this.b=Qe(r,i,t-1/3)}return this}setStyle(t){function e(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(t)){let t;const i=n[1],r=n[2];switch(i){case"rgb":case"rgba":if(t=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return this.r=Math.min(255,parseInt(t[1],10))/255,this.g=Math.min(255,parseInt(t[2],10))/255,this.b=Math.min(255,parseInt(t[3],10))/255,e(t[4]),this;if(t=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return this.r=Math.min(100,parseInt(t[1],10))/100,this.g=Math.min(100,parseInt(t[2],10))/100,this.b=Math.min(100,parseInt(t[3],10))/100,e(t[4]),this;break;case"hsl":case"hsla":if(t=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r)){const n=parseFloat(t[1])/360,i=parseInt(t[2],10)/100,r=parseInt(t[3],10)/100;return e(t[4]),this.setHSL(n,i,r)}}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const t=n[1],e=t.length;if(3===e)return this.r=parseInt(t.charAt(0)+t.charAt(0),16)/255,this.g=parseInt(t.charAt(1)+t.charAt(1),16)/255,this.b=parseInt(t.charAt(2)+t.charAt(2),16)/255,this;if(6===e)return this.r=parseInt(t.charAt(0)+t.charAt(1),16)/255,this.g=parseInt(t.charAt(2)+t.charAt(3),16)/255,this.b=parseInt(t.charAt(4)+t.charAt(5),16)/255,this}return t&&t.length>0?this.setColorName(t):this}setColorName(t){const e=Ye[t.toLowerCase()];return void 0!==e?this.setHex(e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copyGammaToLinear(t,e=2){return this.r=Math.pow(t.r,e),this.g=Math.pow(t.g,e),this.b=Math.pow(t.b,e),this}copyLinearToGamma(t,e=2){const n=e>0?1/e:1;return this.r=Math.pow(t.r,n),this.g=Math.pow(t.g,n),this.b=Math.pow(t.b,n),this}convertGammaToLinear(t){return this.copyGammaToLinear(this,t),this}convertLinearToGamma(t){return this.copyLinearToGamma(this,t),this}copySRGBToLinear(t){return this.r=Ke(t.r),this.g=Ke(t.g),this.b=Ke(t.b),this}copyLinearToSRGB(t){return this.r=$e(t.r),this.g=$e(t.g),this.b=$e(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return 255*this.r<<16^255*this.g<<8^255*this.b<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(t){void 0===t&&(console.warn("THREE.Color: .getHSL() target is now required"),t={h:0,s:0,l:0});const e=this.r,n=this.g,i=this.b,r=Math.max(e,n,i),s=Math.min(e,n,i);let a,o;const l=(s+r)/2;if(s===r)a=0,o=0;else{const t=r-s;switch(o=l<=.5?t/(r+s):t/(2-r-s),r){case e:a=(n-i)/t+(n<i?6:0);break;case n:a=(i-e)/t+2;break;case i:a=(e-n)/t+4}a/=6}return t.h=a,t.s=o,t.l=l,t}getStyle(){return"rgb("+(255*this.r|0)+","+(255*this.g|0)+","+(255*this.b|0)+")"}offsetHSL(t,e,n){return this.getHSL(Ze),Ze.h+=t,Ze.s+=e,Ze.l+=n,this.setHSL(Ze.h,Ze.s,Ze.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ze),t.getHSL(Je);const n=dt(Ze.h,Je.h,e),i=dt(Ze.s,Je.s,e),r=dt(Ze.l,Je.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),!0===t.normalized&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}tn.NAMES=Ye,tn.prototype.isColor=!0,tn.prototype.r=1,tn.prototype.g=1,tn.prototype.b=1;class en extends Xe{constructor(t){super(),this.type="MeshBasicMaterial",this.color=new tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this}}en.prototype.isMeshBasicMaterial=!0;const nn=new Lt,rn=new vt;class sn{constructor(t,e,n){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=!0===n,this.usage=et,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(t){!0===t&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}copyColorsArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),r=new tn),e[n++]=r.r,e[n++]=r.g,e[n++]=r.b}return this}copyVector2sArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),r=new vt),e[n++]=r.x,e[n++]=r.y}return this}copyVector3sArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),r=new Lt),e[n++]=r.x,e[n++]=r.y,e[n++]=r.z}return this}copyVector4sArray(t){const e=this.array;let n=0;for(let i=0,r=t.length;i<r;i++){let r=t[i];void 0===r&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),r=new St),e[n++]=r.x,e[n++]=r.y,e[n++]=r.z,e[n++]=r.w}return this}applyMatrix3(t){if(2===this.itemSize)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXY(e,rn.x,rn.y);else if(3===this.itemSize)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.x=this.getX(e),nn.y=this.getY(e),nn.z=this.getZ(e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.x=this.getX(e),nn.y=this.getY(e),nn.z=this.getZ(e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.x=this.getX(e),nn.y=this.getY(e),nn.z=this.getZ(e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){return this.array[t*this.itemSize]}setX(t,e){return this.array[t*this.itemSize]=e,this}getY(t){return this.array[t*this.itemSize+1]}setY(t,e){return this.array[t*this.itemSize+1]=e,this}getZ(t){return this.array[t*this.itemSize+2]}setZ(t,e){return this.array[t*this.itemSize+2]=e,this}getW(t){return this.array[t*this.itemSize+3]}setW(t,e){return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return""!==this.name&&(t.name=this.name),this.usage!==et&&(t.usage=this.usage),0===this.updateRange.offset&&-1===this.updateRange.count||(t.updateRange=this.updateRange),t}}sn.prototype.isBufferAttribute=!0;class an extends sn{constructor(t,e,n){super(new Int8Array(t),e,n)}}class on extends sn{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class ln extends sn{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}}class cn extends sn{constructor(t,e,n){super(new Int16Array(t),e,n)}}class hn extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class un extends sn{constructor(t,e,n){super(new Int32Array(t),e,n)}}class dn extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pn extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}pn.prototype.isFloat16BufferAttribute=!0;class mn extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}class fn extends sn{constructor(t,e,n){super(new Float64Array(t),e,n)}}function gn(t){if(0===t.length)return-1/0;let e=t[0];for(let n=1,i=t.length;n<i;++n)t[n]>e&&(e=t[n]);return e}const vn={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:Uint8ClampedArray,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};function yn(t,e){return new vn[t](e)}let xn=0;const _n=new se,wn=new Ce,bn=new Lt,Mn=new Pt,Sn=new Pt,Tn=new Lt;class En extends rt{constructor(){super(),Object.defineProperty(this,"id",{value:xn++}),this.uuid=ct(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gn(t)>65535?dn:hn)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return void 0!==this.attributes[t]}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;void 0!==e&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(void 0!==n){const e=(new yt).getNormalMatrix(t);n.applyNormalMatrix(e),n.needsUpdate=!0}const i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(t),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return wn.lookAt(t),wn.updateMatrix(),this.applyMatrix4(wn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bn).negate(),this.translate(bn.x,bn.y,bn.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n];e.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new mn(e,3)),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new Pt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new Lt(-1/0,-1/0,-1/0),new Lt(1/0,1/0,1/0));if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Mn.setFromBufferAttribute(n),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new Jt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new Lt,1/0);if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Sn.setFromBufferAttribute(n),this.morphTargetsRelative?(Tn.addVectors(Mn.min,Sn.min),Mn.expandByPoint(Tn),Tn.addVectors(Mn.max,Sn.max),Mn.expandByPoint(Tn)):(Mn.expandByPoint(Sn.min),Mn.expandByPoint(Sn.max))}Mn.getCenter(n);let i=0;for(let e=0,r=t.count;e<r;e++)Tn.fromBufferAttribute(t,e),i=Math.max(i,n.distanceToSquared(Tn));if(e)for(let r=0,s=e.length;r<s;r++){const s=e[r],a=this.morphTargetsRelative;for(let e=0,r=s.count;e<r;e++)Tn.fromBufferAttribute(s,e),a&&(bn.fromBufferAttribute(t,e),Tn.add(bn)),i=Math.max(i,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const t=this.index,e=this.attributes;if(null===t||void 0===e.position||void 0===e.normal||void 0===e.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const n=t.array,i=e.position.array,r=e.normal.array,s=e.uv.array,a=i.length/3;void 0===e.tangent&&this.setAttribute("tangent",new sn(new Float32Array(4*a),4));const o=e.tangent.array,l=[],c=[];for(let t=0;t<a;t++)l[t]=new Lt,c[t]=new Lt;const h=new Lt,u=new Lt,d=new Lt,p=new vt,m=new vt,f=new vt,g=new Lt,v=new Lt;function y(t,e,n){h.fromArray(i,3*t),u.fromArray(i,3*e),d.fromArray(i,3*n),p.fromArray(s,2*t),m.fromArray(s,2*e),f.fromArray(s,2*n),u.sub(h),d.sub(h),m.sub(p),f.sub(p);const r=1/(m.x*f.y-f.x*m.y);isFinite(r)&&(g.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(r),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(r),l[t].add(g),l[e].add(g),l[n].add(g),c[t].add(v),c[e].add(v),c[n].add(v))}let x=this.groups;0===x.length&&(x=[{start:0,count:n.length}]);for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)y(n[t+0],n[t+1],n[t+2])}const _=new Lt,w=new Lt,b=new Lt,M=new Lt;function S(t){b.fromArray(r,3*t),M.copy(b);const e=l[t];_.copy(e),_.sub(b.multiplyScalar(b.dot(e))).normalize(),w.crossVectors(M,e);const n=w.dot(c[t])<0?-1:1;o[4*t]=_.x,o[4*t+1]=_.y,o[4*t+2]=_.z,o[4*t+3]=n}for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)S(n[t+0]),S(n[t+1]),S(n[t+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(void 0!==e){let n=this.getAttribute("normal");if(void 0===n)n=new sn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let t=0,e=n.count;t<e;t++)n.setXYZ(t,0,0,0);const i=new Lt,r=new Lt,s=new Lt,a=new Lt,o=new Lt,l=new Lt,c=new Lt,h=new Lt;if(t)for(let u=0,d=t.count;u<d;u+=3){const d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let t=0,a=e.count;t<a;t+=3)i.fromBufferAttribute(e,t+0),r.fromBufferAttribute(e,t+1),s.fromBufferAttribute(e,t+2),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),n.setXYZ(t+0,c.x,c.y,c.z),n.setXYZ(t+1,c.x,c.y,c.z),n.setXYZ(t+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(t,e){if(!t||!t.isBufferGeometry)return void console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",t);void 0===e&&(e=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const i in n){if(void 0===t.attributes[i])continue;const r=n[i].array,s=t.attributes[i],a=s.array,o=s.itemSize*e,l=Math.min(a.length,r.length-o);for(let t=0,e=o;t<l;t++,e++)r[e]=a[t]}return this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(t,e){const n=t.array,i=t.itemSize,r=t.normalized,s=new n.constructor(e.length*i);let a=0,o=0;for(let t=0,r=e.length;t<r;t++){a=e[t]*i;for(let t=0;t<i;t++)s[o++]=n[a++]}return new sn(s,i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new En,n=this.index.array,i=this.attributes;for(const r in i){const s=t(i[r],n);e.setAttribute(r,s)}const r=this.morphAttributes;for(const i in r){const s=[],a=r[i];for(let e=0,i=a.length;e<i;e++){const i=t(a[e],n);s.push(i)}e.morphAttributes[i]=s}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let t=0,n=s.length;t<n;t++){const n=s[t];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){const e=this.parameters;for(const n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};const e=this.index;null!==e&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const e in n){const i=n[e];t.data.attributes[e]=i.toJSON(t.data)}const i={};let r=!1;for(const e in this.morphAttributes){const n=this.morphAttributes[e],s=[];for(let e=0,i=n.length;e<i;e++){const i=n[e];s.push(i.toJSON(t.data))}s.length>0&&(i[e]=s,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return null!==a&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return(new En).copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;null!==n&&this.setIndex(n.clone(e));const i=t.attributes;for(const t in i){const n=i[t];this.setAttribute(t,n.clone(e))}const r=t.morphAttributes;for(const t in r){const n=[],i=r[t];for(let t=0,r=i.length;t<r;t++)n.push(i[t].clone(e));this.morphAttributes[t]=n}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let t=0,e=s.length;t<e;t++){const e=s[t];this.addGroup(e.start,e.count,e.materialIndex)}const a=t.boundingBox;null!==a&&(this.boundingBox=a.clone());const o=t.boundingSphere;return null!==o&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}En.prototype.isBufferGeometry=!0;const An=new se,Ln=new re,Rn=new Jt,Cn=new Lt,Pn=new Lt,Dn=new Lt,In=new Lt,Nn=new Lt,Bn=new Lt,zn=new Lt,Fn=new Lt,On=new Lt,Hn=new vt,Gn=new vt,Un=new vt,kn=new Lt,Vn=new Lt;class Wn extends Ce{constructor(t=new En,e=new en){super(),this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t){return super.copy(t),void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const t=this.geometry;if(t.isBufferGeometry){const e=t.morphAttributes,n=Object.keys(e);if(n.length>0){const t=e[n[0]];if(void 0!==t){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,n=t.length;e<n;e++){const n=t[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=e}}}}else{const e=t.morphTargets;void 0!==e&&e.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(void 0===i)return;if(null===n.boundingSphere&&n.computeBoundingSphere(),Rn.copy(n.boundingSphere),Rn.applyMatrix4(r),!1===t.ray.intersectsSphere(Rn))return;if(An.copy(r).invert(),Ln.copy(t.ray).applyMatrix4(An),null!==n.boundingBox&&!1===Ln.intersectsBox(n.boundingBox))return;let s;if(n.isBufferGeometry){const r=n.index,a=n.attributes.position,o=n.morphAttributes.position,l=n.morphTargetsRelative,c=n.attributes.uv,h=n.attributes.uv2,u=n.groups,d=n.drawRange;if(null!==r)if(Array.isArray(i))for(let n=0,p=u.length;n<p;n++){const p=u[n],m=i[p.materialIndex];for(let n=Math.max(p.start,d.start),i=Math.min(p.start+p.count,d.start+d.count);n<i;n+=3){const i=r.getX(n),u=r.getX(n+1),d=r.getX(n+2);s=jn(this,m,t,Ln,a,o,l,c,h,i,u,d),s&&(s.faceIndex=Math.floor(n/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{for(let n=Math.max(0,d.start),u=Math.min(r.count,d.start+d.count);n<u;n+=3){const u=r.getX(n),d=r.getX(n+1),p=r.getX(n+2);s=jn(this,i,t,Ln,a,o,l,c,h,u,d,p),s&&(s.faceIndex=Math.floor(n/3),e.push(s))}}else if(void 0!==a)if(Array.isArray(i))for(let n=0,r=u.length;n<r;n++){const r=u[n],p=i[r.materialIndex];for(let n=Math.max(r.start,d.start),i=Math.min(r.start+r.count,d.start+d.count);n<i;n+=3){s=jn(this,p,t,Ln,a,o,l,c,h,n,n+1,n+2),s&&(s.faceIndex=Math.floor(n/3),s.face.materialIndex=r.materialIndex,e.push(s))}}else{for(let n=Math.max(0,d.start),r=Math.min(a.count,d.start+d.count);n<r;n+=3){s=jn(this,i,t,Ln,a,o,l,c,h,n,n+1,n+2),s&&(s.faceIndex=Math.floor(n/3),e.push(s))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}function jn(t,e,n,i,r,s,a,o,l,c,h,u){Cn.fromBufferAttribute(r,c),Pn.fromBufferAttribute(r,h),Dn.fromBufferAttribute(r,u);const d=t.morphTargetInfluences;if(e.morphTargets&&s&&d){zn.set(0,0,0),Fn.set(0,0,0),On.set(0,0,0);for(let t=0,e=s.length;t<e;t++){const e=d[t],n=s[t];0!==e&&(In.fromBufferAttribute(n,c),Nn.fromBufferAttribute(n,h),Bn.fromBufferAttribute(n,u),a?(zn.addScaledVector(In,e),Fn.addScaledVector(Nn,e),On.addScaledVector(Bn,e)):(zn.addScaledVector(In.sub(Cn),e),Fn.addScaledVector(Nn.sub(Pn),e),On.addScaledVector(Bn.sub(Dn),e)))}Cn.add(zn),Pn.add(Fn),Dn.add(On)}t.isSkinnedMesh&&e.skinning&&(t.boneTransform(c,Cn),t.boneTransform(h,Pn),t.boneTransform(u,Dn));const p=function(t,e,n,i,r,s,a,o){let l;if(l=1===e.side?i.intersectTriangle(a,s,r,!0,o):i.intersectTriangle(r,s,a,2!==e.side,o),null===l)return null;Vn.copy(o),Vn.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Vn);return c<n.near||c>n.far?null:{distance:c,point:Vn.clone(),object:t}}(t,e,n,i,Cn,Pn,Dn,kn);if(p){o&&(Hn.fromBufferAttribute(o,c),Gn.fromBufferAttribute(o,h),Un.fromBufferAttribute(o,u),p.uv=je.getUV(kn,Cn,Pn,Dn,Hn,Gn,Un,new vt)),l&&(Hn.fromBufferAttribute(l,c),Gn.fromBufferAttribute(l,h),Un.fromBufferAttribute(l,u),p.uv2=je.getUV(kn,Cn,Pn,Dn,Hn,Gn,Un,new vt));const t={a:c,b:h,c:u,normal:new Lt,materialIndex:0};je.getNormal(Cn,Pn,Dn,t.normal),p.face=t}return p}Wn.prototype.isMesh=!0;class qn extends En{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],h=[];let u=0,d=0;function p(t,e,n,i,r,s,p,m,f,g,v){const y=s/f,x=p/g,_=s/2,w=p/2,b=m/2,M=f+1,S=g+1;let T=0,E=0;const A=new Lt;for(let s=0;s<S;s++){const a=s*x-w;for(let o=0;o<M;o++){const u=o*y-_;A[t]=u*i,A[e]=a*r,A[n]=b,l.push(A.x,A.y,A.z),A[t]=0,A[e]=0,A[n]=m>0?1:-1,c.push(A.x,A.y,A.z),h.push(o/f),h.push(1-s/g),T+=1}}for(let t=0;t<g;t++)for(let e=0;e<f;e++){const n=u+e+M*t,i=u+e+M*(t+1),r=u+(e+1)+M*(t+1),s=u+(e+1)+M*t;o.push(n,i,s),o.push(i,r,s),E+=6}a.addGroup(d,E,v),d+=E,u+=T}p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new mn(l,3)),this.setAttribute("normal",new mn(c,3)),this.setAttribute("uv",new mn(h,2))}}function Xn(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Yn(t){const e={};for(let n=0;n<t.length;n++){const i=Xn(t[n]);for(const t in i)e[t]=i[t]}return e}const Zn={clone:Xn,merge:Yn};class Jn extends Xe{constructor(t){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==t&&(void 0!==t.attributes&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(t))}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xn(t.uniforms),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.lights=t.lights,this.clipping=t.clipping,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const i=this.uniforms[n].value;i&&i.isTexture?e.uniforms[n]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[n]={type:"m4",value:i.toArray()}:e.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const t in this.extensions)!0===this.extensions[t]&&(n[t]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}Jn.prototype.isShaderMaterial=!0;class Qn extends Ce{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){void 0===t&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),t=new Lt),this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return(new this.constructor).copy(this)}}Qn.prototype.isCamera=!0;class Kn extends Qn{constructor(t=50,e=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=2*lt*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(.5*ot*this.fov);return.5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*lt*Math.atan(Math.tan(.5*ot*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(.5*ot*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const s=this.view;if(null!==this.view&&this.view.enabled){const t=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/t,e-=s.offsetY*n/a,i*=s.width/t,n*=s.height/a}const a=this.filmOffset;0!==a&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}Kn.prototype.isPerspectiveCamera=!0;const $n=90;class ti extends Ce{constructor(t,e,n){if(super(),this.type="CubeCamera",!0!==n.isWebGLCubeRenderTarget)return void console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");this.renderTarget=n;const i=new Kn($n,1,t,e);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new Lt(1,0,0)),this.add(i);const r=new Kn($n,1,t,e);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new Lt(-1,0,0)),this.add(r);const s=new Kn($n,1,t,e);s.layers=this.layers,s.up.set(0,0,1),s.lookAt(new Lt(0,1,0)),this.add(s);const a=new Kn($n,1,t,e);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new Lt(0,-1,0)),this.add(a);const o=new Kn($n,1,t,e);o.layers=this.layers,o.up.set(0,-1,0),o.lookAt(new Lt(0,0,1)),this.add(o);const l=new Kn($n,1,t,e);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new Lt(0,0,-1)),this.add(l)}update(t,e){null===this.parent&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,s,a,o,l]=this.children,c=t.xr.enabled,h=t.getRenderTarget();t.xr.enabled=!1;const u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,s),t.setRenderTarget(n,3),t.render(e,a),t.setRenderTarget(n,4),t.render(e,o),n.texture.generateMipmaps=u,t.setRenderTarget(n,5),t.render(e,l),t.setRenderTarget(h),t.xr.enabled=c}}class ei extends bt{constructor(t,e,n,i,s,a,o,l,c,h){super(t=void 0!==t?t:[],e=void 0!==e?e:r,n,i,s,a,o=void 0!==o?o:T,l,c,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}ei.prototype.isCubeTexture=!0;class ni extends Tt{constructor(t,e,n){Number.isInteger(e)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),e=n),super(t,t,e),e=e||{},this.texture=new ei(void 0,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.generateMipmaps=void 0!==e.generateMipmaps&&e.generateMipmaps,this.texture.minFilter=void 0!==e.minFilter?e.minFilter:g,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.format=E,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:"\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t",fragmentShader:"\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t"},i=new qn(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Xn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const s=new Wn(i,r),a=e.minFilter;e.minFilter===y&&(e.minFilter=g);return new ti(1,10,this).update(t,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(r)}}ni.prototype.isWebGLCubeRenderTarget=!0;class ii extends bt{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.image={data:t||null,width:e||1,height:n||1},this.magFilter=void 0!==l?l:p,this.minFilter=void 0!==c?c:p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}ii.prototype.isDataTexture=!0;const ri=new Jt,si=new Lt;class ai{constructor(t=new Ne,e=new Ne,n=new Ne,i=new Ne,r=new Ne,s=new Ne){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],s=n[2],a=n[3],o=n[4],l=n[5],c=n[6],h=n[7],u=n[8],d=n[9],p=n[10],m=n[11],f=n[12],g=n[13],v=n[14],y=n[15];return e[0].setComponents(a-i,h-o,m-u,y-f).normalize(),e[1].setComponents(a+i,h+o,m+u,y+f).normalize(),e[2].setComponents(a+r,h+l,m+d,y+g).normalize(),e[3].setComponents(a-r,h-l,m-d,y-g).normalize(),e[4].setComponents(a-s,h-c,m-p,y-v).normalize(),e[5].setComponents(a+s,h+c,m+p,y+v).normalize(),this}intersectsObject(t){const e=t.geometry;return null===e.boundingSphere&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let t=0;t<6;t++){if(e[t].distanceToPoint(n)<i)return!1}return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(si.x=i.normal.x>0?t.max.x:t.min.x,si.y=i.normal.y>0?t.max.y:t.min.y,si.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(si)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return(new this.constructor).copy(this)}}function oi(){let t=null,e=!1,n=null,i=null;function r(e,s){n(e,s),i=t.requestAnimationFrame(r)}return{start:function(){!0!==e&&null!==n&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(t){n=t},setContext:function(e){t=e}}}function li(t,e){const n=e.isWebGL2,i=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),i.get(t)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);const n=i.get(e);n&&(t.deleteBuffer(n.buffer),i.delete(e))},update:function(e,r){if(e.isGLBufferAttribute){const t=i.get(e);return void((!t||t.version<e.version)&&i.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}e.isInterleavedBufferAttribute&&(e=e.data);const s=i.get(e);void 0===s?i.set(e,function(e,i){const r=e.array,s=e.usage,a=t.createBuffer();t.bindBuffer(i,a),t.bufferData(i,r,s),e.onUploadCallback();let o=5126;return r instanceof Float32Array?o=5126:r instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):r instanceof Uint16Array?e.isFloat16BufferAttribute?n?o=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):o=5123:r instanceof Int16Array?o=5122:r instanceof Uint32Array?o=5125:r instanceof Int32Array?o=5124:r instanceof Int8Array?o=5120:r instanceof Uint8Array&&(o=5121),{buffer:a,type:o,bytesPerElement:r.BYTES_PER_ELEMENT,version:e.version}}(e,r)):s.version<e.version&&(!function(e,i,r){const s=i.array,a=i.updateRange;t.bindBuffer(r,e),-1===a.count?t.bufferSubData(r,0,s):(n?t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s,a.offset,a.count):t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s.subarray(a.offset,a.offset+a.count)),a.count=-1)}(s.buffer,e,r),s.version=e.version)}}}class ci extends En{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],m=[],f=[];for(let t=0;t<c;t++){const e=t*u-s;for(let n=0;n<l;n++){const i=n*h-r;p.push(i,-e,0),m.push(0,0,1),f.push(n/a),f.push(1-t/o)}}for(let t=0;t<o;t++)for(let e=0;e<a;e++){const n=e+l*t,i=e+l*(t+1),r=e+1+l*(t+1),s=e+1+l*t;d.push(n,i,s),d.push(i,r,s)}this.setIndex(d),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(m,3)),this.setAttribute("uv",new mn(f,2))}}const hi={alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef ALPHATEST\n\tif ( diffuseColor.a < ALPHATEST ) discard;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",begin_vertex:"vec3 transformed = vec3( position );",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\treturn vec2( -1.04, 1.04 ) * a004 + r.zw;\n}\nfloat punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n#if defined ( PHYSICALLY_CORRECT_LIGHTS )\n\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\tif( cutoffDistance > 0.0 ) {\n\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t}\n\treturn distanceFalloff;\n#else\n\tif( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\treturn pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t}\n\treturn 1.0;\n#endif\n}\nvec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {\n\tfloat fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );\n\treturn ( 1.0 - specularColor ) * fresnel + specularColor;\n}\nvec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {\n\tfloat fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );\n\tvec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;\n\treturn Fr * fresnel + F0;\n}\nfloat G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\tfloat gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\treturn 1.0 / ( gl * gv );\n}\nfloat G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\nvec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( incidentLight.direction + viewDir );\n\tfloat dotNL = saturate( dot( normal, incidentLight.direction ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, dotLH );\n\tfloat G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\tfloat D = D_GGX( alpha, dotNH );\n\treturn F * ( G * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\nvec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tvec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n\treturn specularColor * brdf.x + brdf.y;\n}\nvoid BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n\tfloat dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n\tvec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );\n\tvec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n\tvec3 FssEss = F * brdf.x + brdf.y;\n\tfloat Ess = brdf.x + brdf.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\nfloat G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );\n\tfloat dotNH = saturate( dot( geometry.normal, halfDir ) );\n\tfloat dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, dotLH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n}\nfloat GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {\n\treturn ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );\n}\nfloat BlinnExponentToGGXRoughness( const in float blinnExponent ) {\n\treturn sqrt( 2.0 / ( blinnExponent + 2.0 ) );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie(float roughness, float NoH) {\n\tfloat invAlpha = 1.0 / roughness;\n\tfloat cos2h = NoH * NoH;\n\tfloat sin2h = max(1.0 - cos2h, 0.0078125);\treturn (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);\n}\nfloat V_Neubelt(float NoV, float NoL) {\n\treturn saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));\n}\nvec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {\n\tvec3 N = geometry.normal;\n\tvec3 V = geometry.viewDir;\n\tvec3 H = normalize( V + L );\n\tfloat dotNH = saturate( dot( N, H ) );\n\treturn specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );\n}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vUv );\n\t\tvec2 dSTdy = dFdy( vUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );\n\t\tvec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",color_fragment:"#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif",color_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif",common:"#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate(a) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement(a) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract(sin(sn) * c);\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\nstruct GeometricContext {\n\tvec3 position;\n\tvec3 normal;\n\tvec3 viewDir;\n#ifdef CLEARCOAT\n\tvec3 clearcoatNormal;\n#endif\n};\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nvec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\tfloat distance = dot( planeNormal, point - pointOnPlane );\n\treturn - distance * planeNormal + point;\n}\nfloat sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\treturn sign( dot( point - pointOnPlane, planeNormal ) );\n}\nvec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\treturn lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat linearToRelativeLuminance( const in vec3 color ) {\n\tvec3 weights = vec3( 0.2126, 0.7152, 0.0722 );\n\treturn dot( weights, color.rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_maxMipLevel 8.0\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_maxTileSize 256.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\tfloat texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );\n\t\tvec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );\n\t\tvec2 f = fract( uv );\n\t\tuv += 0.5 - f;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tif ( mipInt < cubeUV_maxMipLevel ) {\n\t\t\tuv.y += 2.0 * cubeUV_maxTileSize;\n\t\t}\n\t\tuv.y += filterInt * 2.0 * cubeUV_minTileSize;\n\t\tuv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );\n\t\tuv *= texelSize;\n\t\tvec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tuv.x += texelSize;\n\t\tvec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tuv.y += texelSize;\n\t\tvec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tuv.x -= texelSize;\n\t\tvec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n\t\tvec3 tm = mix( tl, tr, f.x );\n\t\tvec3 bm = mix( bl, br, f.x );\n\t\treturn mix( tm, bm, f.y );\n\t}\n\t#define r0 1.0\n\t#define v0 0.339\n\t#define m0 - 2.0\n\t#define r1 0.8\n\t#define v1 0.276\n\t#define m1 - 1.0\n\t#define r4 0.4\n\t#define v4 0.046\n\t#define m4 2.0\n\t#define r5 0.305\n\t#define v5 0.016\n\t#define m5 3.0\n\t#define r6 0.21\n\t#define v6 0.0038\n\t#define m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= r1 ) {\n\t\t\tmip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;\n\t\t} else if ( roughness >= r4 ) {\n\t\t\tmip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;\n\t\t} else if ( roughness >= r5 ) {\n\t\t\tmip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;\n\t\t} else if ( roughness >= r6 ) {\n\t\t\tmip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = objectNormal;\n#ifdef USE_INSTANCING\n\tmat3 m = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );\n\ttransformedNormal = m * transformedNormal;\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vUv );\n\temissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",encodings_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",encodings_pars_fragment:"\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 GammaToLinear( in vec4 value, in float gammaFactor ) {\n\treturn vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );\n}\nvec4 LinearToGamma( in vec4 value, in float gammaFactor ) {\n\treturn vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );\n}\nvec4 sRGBToLinear( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 RGBEToLinear( in vec4 value ) {\n\treturn vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );\n}\nvec4 LinearToRGBE( in vec4 value ) {\n\tfloat maxComponent = max( max( value.r, value.g ), value.b );\n\tfloat fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );\n\treturn vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );\n}\nvec4 RGBMToLinear( in vec4 value, in float maxRange ) {\n\treturn vec4( value.rgb * value.a * maxRange, 1.0 );\n}\nvec4 LinearToRGBM( in vec4 value, in float maxRange ) {\n\tfloat maxRGB = max( value.r, max( value.g, value.b ) );\n\tfloat M = clamp( maxRGB / maxRange, 0.0, 1.0 );\n\tM = ceil( M * 255.0 ) / 255.0;\n\treturn vec4( value.rgb / ( M * maxRange ), M );\n}\nvec4 RGBDToLinear( in vec4 value, in float maxRange ) {\n\treturn vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );\n}\nvec4 LinearToRGBD( in vec4 value, in float maxRange ) {\n\tfloat maxRGB = max( value.r, max( value.g, value.b ) );\n\tfloat D = max( maxRange / maxRGB, 1.0 );\n\tD = clamp( floor( D ) / 255.0, 0.0, 1.0 );\n\treturn vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );\n}\nconst mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );\nvec4 LinearToLogLuv( in vec4 value ) {\n\tvec3 Xp_Y_XYZp = cLogLuvM * value.rgb;\n\tXp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );\n\tvec4 vResult;\n\tvResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;\n\tfloat Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;\n\tvResult.w = fract( Le );\n\tvResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;\n\treturn vResult;\n}\nconst mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );\nvec4 LogLuvToLinear( in vec4 value ) {\n\tfloat Le = value.z * 255.0 + value.w;\n\tvec3 Xp_Y_XYZp;\n\tXp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );\n\tXp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;\n\tXp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;\n\tvec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;\n\treturn vec4( max( vRGB, 0.0 ), 1.0 );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifndef ENVMAP_TYPE_CUBE_UV\n\t\tenvColor = envMapTexelToLinear( envColor );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\tuniform int maxMipLevel;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#if defined( USE_ENVMAP )\n\t#ifdef ENVMAP_MODE_REFRACTION\n\t\tuniform float refractionRatio;\n\t#endif\n\tvec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {\n\t\tvec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n\t\t#ifdef ENVMAP_TYPE_CUBE\n\t\t\tvec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t#else\n\t\t\tvec4 envMapColor = vec4( 0.0 );\n\t\t#endif\n\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t}\n\tfloat getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {\n\t\tfloat maxMIPLevelScalar = float( maxMIPLevel );\n\t\tfloat sigma = PI * roughness * roughness / ( 1.0 + roughness );\n\t\tfloat desiredMIPLevel = maxMIPLevelScalar + log2( sigma );\n\t\treturn clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );\n\t}\n\tvec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( -viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( -viewDir, normal, refractionRatio );\n\t\t#endif\n\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\tfloat specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );\n\t\t#ifdef ENVMAP_TYPE_CUBE\n\t\t\tvec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t#endif\n\t\treturn envMapColor.rgb * envMapIntensity;\n\t}\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tfogDepth = - mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float fogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, fogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float fogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn texture2D( gradientMap, coord ).rgb;\n\t#else\n\t\treturn ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );\n\t#endif\n}",lightmap_fragment:"#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel= texture2D( lightMap, vUv2 );\n\treflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n#endif",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_vertex:"vec3 diffuse = vec3( 1.0 );\nGeometricContext geometry;\ngeometry.position = mvPosition.xyz;\ngeometry.normal = normalize( transformedNormal );\ngeometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );\nGeometricContext backGeometry;\nbackGeometry.position = geometry.position;\nbackGeometry.normal = -geometry.normal;\nbackGeometry.viewDir = geometry.viewDir;\nvLightFront = vec3( 0.0 );\nvIndirectFront = vec3( 0.0 );\n#ifdef DOUBLE_SIDED\n\tvLightBack = vec3( 0.0 );\n\tvIndirectBack = vec3( 0.0 );\n#endif\nIncidentLight directLight;\nfloat dotNL;\nvec3 directLightColor_Diffuse;\nvIndirectFront += getAmbientLightIrradiance( ambientLightColor );\nvIndirectFront += getLightProbeIrradiance( lightProbe, geometry );\n#ifdef DOUBLE_SIDED\n\tvIndirectBack += getAmbientLightIrradiance( ambientLightColor );\n\tvIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );\n#endif\n#if NUM_POINT_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tgetPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tgetSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if NUM_DIR_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tgetDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\tvIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );\n\t\t#endif\n\t}\n\t#pragma unroll_loop_end\n#endif",lights_pars_begin:"uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\nuniform vec3 lightProbe[ 9 ];\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {\n\tvec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treturn irradiance;\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tdirectLight.color = directionalLight.color;\n\t\tdirectLight.direction = directionalLight.direction;\n\t\tdirectLight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tvec3 lVector = pointLight.position - geometry.position;\n\t\tdirectLight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tdirectLight.color = pointLight.color;\n\t\tdirectLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );\n\t\tdirectLight.visible = ( directLight.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tvec3 lVector = spotLight.position - geometry.position;\n\t\tdirectLight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tfloat angleCos = dot( directLight.direction, spotLight.direction );\n\t\tif ( angleCos > spotLight.coneCos ) {\n\t\t\tfloat spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\t\tdirectLight.color = spotLight.color;\n\t\t\tdirectLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tdirectLight.visible = true;\n\t\t} else {\n\t\t\tdirectLight.color = vec3( 0.0 );\n\t\t\tdirectLight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {\n\t\tfloat dotNL = dot( geometry.normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tirradiance *= PI;\n\t\t#endif\n\t\treturn irradiance;\n\t}\n#endif",lights_toon_fragment:"ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",lights_toon_pars_fragment:"varying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon\n#define Material_LightProbeLOD( material )\t(0)",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong\n#define Material_LightProbeLOD( material )\t(0)",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;\nmaterial.specularRoughness = min( material.specularRoughness, 1.0 );\n#ifdef REFLECTIVITY\n\tmaterial.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );\n#endif\n#ifdef CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheen;\n#endif",lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat specularRoughness;\n\tvec3 specularColor;\n#ifdef CLEARCOAT\n\tfloat clearcoat;\n\tfloat clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n\tvec3 sheenColor;\n#endif\n};\n#define MAXIMUM_SPECULAR_COEFFICIENT 0.16\n#define DEFAULT_SPECULAR_COEFFICIENT 0.04\nfloat clearcoatDHRApprox( const in float roughness, const in float dotNL ) {\n\treturn DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometry.normal;\n\t\tvec3 viewDir = geometry.viewDir;\n\t\tvec3 position = geometry.position;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.specularRoughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(\t\t0, 1,\t\t0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\t#ifdef CLEARCOAT\n\t\tfloat ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = ccDotNL * directLight.color;\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tccIrradiance *= PI;\n\t\t#endif\n\t\tfloat clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n\t\treflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n\t#else\n\t\tfloat clearcoatDHR = 0.0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\treflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(\n\t\t\tmaterial.specularRoughness,\n\t\t\tdirectLight.direction,\n\t\t\tgeometry,\n\t\t\tmaterial.sheenColor\n\t\t);\n\t#else\n\t\treflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);\n\t#endif\n\treflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef CLEARCOAT\n\t\tfloat ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );\n\t\treflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n\t\tfloat ccDotNL = ccDotNV;\n\t\tfloat clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n\t#else\n\t\tfloat clearcoatDHR = 0.0;\n\t#endif\n\tfloat clearcoatInv = 1.0 - clearcoatDHR;\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\tBRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );\n\treflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nGeometricContext geometry;\ngeometry.position = - vViewPosition;\ngeometry.normal = normal;\ngeometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\n#ifdef CLEARCOAT\n\tgeometry.clearcoatNormal = clearcoatNormal;\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointDirectLightIrradiance( pointLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotDirectLightIrradiance( spotLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\tirradiance += getLightProbeIrradiance( lightProbe, geometry );\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel= texture2D( lightMap, vUv2 );\n\t\tvec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tlightMapIrradiance *= PI;\n\t\t#endif\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\tradiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );\n\t#ifdef CLEARCOAT\n\t\tclearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 texelColor = texture2D( map, vUv );\n\ttexelColor = mapTexelToLinear( texelColor );\n\tdiffuseColor *= texelColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n#endif\n#ifdef USE_MAP\n\tvec4 mapTexel = texture2D( map, uv );\n\tdiffuseColor *= mapTexelToLinear( mapTexel );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",map_particle_pars_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\tuniform mat3 uvTransform;\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifndef USE_MORPHNORMALS\n\t\tuniform float morphTargetInfluences[ 8 ];\n\t#else\n\t\tuniform float morphTargetInfluences[ 4 ];\n\t#endif\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t#ifndef USE_MORPHNORMALS\n\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t#endif\n#endif",normal_fragment_begin:"float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );\n\tvec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\t#ifdef USE_TANGENT\n\t\tvec3 tangent = normalize( vTangent );\n\t\tvec3 bitangent = normalize( vBitangent );\n\t\t#ifdef DOUBLE_SIDED\n\t\t\ttangent = tangent * faceDirection;\n\t\t\tbitangent = bitangent * faceDirection;\n\t\t#endif\n\t\t#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tmat3 vTBN = mat3( tangent, bitangent, normal );\n\t\t#endif\n\t#endif\n#endif\nvec3 geometryNormal = normal;",normal_fragment_maps:"#ifdef OBJECTSPACE_NORMALMAP\n\tnormal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( TANGENTSPACE_NORMALMAP )\n\tvec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\t#ifdef USE_TANGENT\n\t\tnormal = normalize( vTBN * mapN );\n\t#else\n\t\tnormal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );\n\t#endif\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef OBJECTSPACE_NORMALMAP\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )\n\tvec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {\n\t\tvec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );\n\t\tvec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );\n\t\tvec2 st0 = dFdx( vUv.st );\n\t\tvec2 st1 = dFdy( vUv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );\n\t\treturn normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef CLEARCOAT\n\tvec3 clearcoatNormal = geometryNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\t#ifdef USE_TANGENT\n\t\tclearcoatNormal = normalize( vTBN * clearcoatMapN );\n\t#else\n\t\tclearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );\n\t#endif\n#endif",clearcoat_pars_fragment:"#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {\n\treturn linearClipZ * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn (( near + viewZ ) * far ) / (( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * invClipZ - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );\n\t\tbool inFrustum = all( inFrustumVec );\n\t\tbvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );\n\t\tbool frustumTest = all( frustumTestVec );\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ), \n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ), \n\t\t\t\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t\tf.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ), \n\t\t\t\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t\tf.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",shadowmap_pars_vertex:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0\n\t\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\tvec4 shadowWorldPosition;\n\t#endif\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );\n\t\tvSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\t#ifdef BONE_TEXTURE\n\t\tuniform highp sampler2D boneTexture;\n\t\tuniform int boneTextureSize;\n\t\tmat4 getBoneMatrix( const in float i ) {\n\t\t\tfloat j = i * 4.0;\n\t\t\tfloat x = mod( j, float( boneTextureSize ) );\n\t\t\tfloat y = floor( j / float( boneTextureSize ) );\n\t\t\tfloat dx = 1.0 / float( boneTextureSize );\n\t\t\tfloat dy = 1.0 / float( boneTextureSize );\n\t\t\ty = dy * ( y + 0.5 );\n\t\t\tvec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );\n\t\t\tvec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );\n\t\t\tvec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );\n\t\t\tvec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );\n\t\t\tmat4 bone = mat4( v1, v2, v3, v4 );\n\t\t\treturn bone;\n\t\t}\n\t#else\n\t\tuniform mat4 boneMatrices[ MAX_BONES ];\n\t\tmat4 getBoneMatrix( const in float i ) {\n\t\t\tmat4 bone = boneMatrices[ int(i) ];\n\t\t\treturn bone;\n\t\t}\n\t#endif\n#endif",skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n#define saturate(a) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn toneMappingExposure * color;\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(\t1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,\t1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,\t1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",transmissionmap_fragment:"#ifdef USE_TRANSMISSIONMAP\n\ttotalTransmission *= texture2D( transmissionMap, vUv ).r;\n#endif",transmissionmap_pars_fragment:"#ifdef USE_TRANSMISSIONMAP\n\tuniform sampler2D transmissionMap;\n#endif",uv_pars_fragment:"#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )\n\tvarying vec2 vUv;\n#endif",uv_pars_vertex:"#ifdef USE_UV\n\t#ifdef UVS_VERTEX_ONLY\n\t\tvec2 vUv;\n\t#else\n\t\tvarying vec2 vUv;\n\t#endif\n\tuniform mat3 uvTransform;\n#endif",uv_vertex:"#ifdef USE_UV\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n#endif",uv2_pars_fragment:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tvarying vec2 vUv2;\n#endif",uv2_pars_vertex:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tattribute vec2 uv2;\n\tvarying vec2 vUv2;\n\tuniform mat3 uv2Transform;\n#endif",uv2_vertex:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tvUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",background_frag:"uniform sampler2D t2D;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\tgl_FragColor = mapTexelToLinear( texColor );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",cube_frag:"#include <envmap_common_pars_fragment>\nuniform float opacity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\tvec3 vReflect = vWorldDirection;\n\t#include <envmap_fragment>\n\tgl_FragColor = envColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}",depth_vert:"#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tvec4 texColor = texture2D( tEquirect, sampleUV );\n\tgl_FragColor = mapTexelToLinear( texColor );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <color_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\n\t\tvec4 lightMapTexel= texture2D( lightMap, vUv2 );\n\t\treflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshbasic_vert:"#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_ENVMAP\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"uniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n\tvarying vec3 vLightBack;\n\tvarying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <fog_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <emissivemap_fragment>\n\t#ifdef DOUBLE_SIDED\n\t\treflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;\n\t#else\n\t\treflectedLight.indirectDiffuse += vIndirectFront;\n\t#endif\n\t#include <lightmap_fragment>\n\treflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );\n\t#ifdef DOUBLE_SIDED\n\t\treflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;\n\t#else\n\t\treflectedLight.directDiffuse = vLightFront;\n\t#endif\n\treflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n\tvarying vec3 vLightBack;\n\tvarying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <lights_lambert_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t\tmatcapColor = matcapTexelToLinear( matcapColor );\n\t#else\n\t\tvec4 matcapColor = vec4( 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#ifndef FLAT_SHADED\n\t\tvNormal = normalize( transformedNormal );\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshtoon_frag:"#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshtoon_vert:"#define TOON\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define REFLECTIVITY\n\t#define CLEARCOAT\n\t#define TRANSMISSION\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef TRANSMISSION\n\tuniform float transmission;\n#endif\n#ifdef REFLECTIVITY\n\tuniform float reflectivity;\n#endif\n#ifdef CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheen;\n#endif\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <transmissionmap_pars_fragment>\n#include <bsdfs>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <lights_physical_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#ifdef TRANSMISSION\n\t\tfloat totalTransmission = transmission;\n\t#endif\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <transmissionmap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#ifdef TRANSMISSION\n\t\tdiffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );\n\t#endif\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",normal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvarying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n}",normal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvarying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <color_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",shadow_vert:"#include <common>\n#include <fog_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}"},ui={common:{diffuse:{value:new tn(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new yt},uv2Transform:{value:new yt},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tn(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new yt}},sprite:{diffuse:{value:new tn(15658734)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new yt}}},di={basic:{uniforms:Yn([ui.common,ui.specularmap,ui.envmap,ui.aomap,ui.lightmap,ui.fog]),vertexShader:hi.meshbasic_vert,fragmentShader:hi.meshbasic_frag},lambert:{uniforms:Yn([ui.common,ui.specularmap,ui.envmap,ui.aomap,ui.lightmap,ui.emissivemap,ui.fog,ui.lights,{emissive:{value:new tn(0)}}]),vertexShader:hi.meshlambert_vert,fragmentShader:hi.meshlambert_frag},phong:{uniforms:Yn([ui.common,ui.specularmap,ui.envmap,ui.aomap,ui.lightmap,ui.emissivemap,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.fog,ui.lights,{emissive:{value:new tn(0)},specular:{value:new tn(1118481)},shininess:{value:30}}]),vertexShader:hi.meshphong_vert,fragmentShader:hi.meshphong_frag},standard:{uniforms:Yn([ui.common,ui.envmap,ui.aomap,ui.lightmap,ui.emissivemap,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.roughnessmap,ui.metalnessmap,ui.fog,ui.lights,{emissive:{value:new tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hi.meshphysical_vert,fragmentShader:hi.meshphysical_frag},toon:{uniforms:Yn([ui.common,ui.aomap,ui.lightmap,ui.emissivemap,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.gradientmap,ui.fog,ui.lights,{emissive:{value:new tn(0)}}]),vertexShader:hi.meshtoon_vert,fragmentShader:hi.meshtoon_frag},matcap:{uniforms:Yn([ui.common,ui.bumpmap,ui.normalmap,ui.displacementmap,ui.fog,{matcap:{value:null}}]),vertexShader:hi.meshmatcap_vert,fragmentShader:hi.meshmatcap_frag},points:{uniforms:Yn([ui.points,ui.fog]),vertexShader:hi.points_vert,fragmentShader:hi.points_frag},dashed:{uniforms:Yn([ui.common,ui.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hi.linedashed_vert,fragmentShader:hi.linedashed_frag},depth:{uniforms:Yn([ui.common,ui.displacementmap]),vertexShader:hi.depth_vert,fragmentShader:hi.depth_frag},normal:{uniforms:Yn([ui.common,ui.bumpmap,ui.normalmap,ui.displacementmap,{opacity:{value:1}}]),vertexShader:hi.normal_vert,fragmentShader:hi.normal_frag},sprite:{uniforms:Yn([ui.sprite,ui.fog]),vertexShader:hi.sprite_vert,fragmentShader:hi.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null}},vertexShader:hi.background_vert,fragmentShader:hi.background_frag},cube:{uniforms:Yn([ui.envmap,{opacity:{value:1}}]),vertexShader:hi.cube_vert,fragmentShader:hi.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hi.equirect_vert,fragmentShader:hi.equirect_frag},distanceRGBA:{uniforms:Yn([ui.common,ui.displacementmap,{referencePosition:{value:new Lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hi.distanceRGBA_vert,fragmentShader:hi.distanceRGBA_frag},shadow:{uniforms:Yn([ui.lights,ui.fog,{color:{value:new tn(0)},opacity:{value:1}}]),vertexShader:hi.shadow_vert,fragmentShader:hi.shadow_frag}};function pi(t,e,n,i,r){const s=new tn(0);let a,o,c=0,h=null,u=0,d=null;function p(t,e){n.buffers.color.setClear(t.r,t.g,t.b,e,r)}return{getClearColor:function(){return s},setClearColor:function(t,e=1){s.set(t),c=e,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(t){c=t,p(s,c)},render:function(n,r,m,f){let g=!0===r.isScene?r.background:null;g&&g.isTexture&&(g=e.get(g));const v=t.xr,y=v.getSession&&v.getSession();y&&"additive"===y.environmentBlendMode&&(g=null),null===g?p(s,c):g&&g.isColor&&(p(g,1),f=!0),(t.autoClear||f)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),g&&(g.isCubeTexture||g.mapping===l)?(void 0===o&&(o=new Wn(new qn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Xn(di.cube.uniforms),vertexShader:di.cube.vertexShader,fragmentShader:di.cube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g._needsFlipEnvMap?-1:1,h===g&&u===g.version&&d===t.toneMapping||(o.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping),n.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(void 0===a&&(a=new Wn(new ci(2,2),new Jn({name:"BackgroundMaterial",uniforms:Xn(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=g,!0===g.matrixAutoUpdate&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&d===t.toneMapping||(a.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping),n.unshift(a,a.geometry,a.material,0,0,null))}}}function mi(t,e,n,i){const r=t.getParameter(34921),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||null!==s,o={},l=d(null);let c=l;function h(e){return i.isWebGL2?t.bindVertexArray(e):s.bindVertexArrayOES(e)}function u(e){return i.isWebGL2?t.deleteVertexArray(e):s.deleteVertexArrayOES(e)}function d(t){const e=[],n=[],i=[];for(let t=0;t<r;t++)e[t]=0,n[t]=0,i[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:e,enabledAttributes:n,attributeDivisors:i,object:t,attributes:{},index:null}}function p(){const t=c.newAttributes;for(let e=0,n=t.length;e<n;e++)t[e]=0}function m(t){f(t,0)}function f(n,r){const s=c.newAttributes,a=c.enabledAttributes,o=c.attributeDivisors;if(s[n]=1,0===a[n]&&(t.enableVertexAttribArray(n),a[n]=1),o[n]!==r){(i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](n,r),o[n]=r}}function g(){const e=c.newAttributes,n=c.enabledAttributes;for(let i=0,r=n.length;i<r;i++)n[i]!==e[i]&&(t.disableVertexAttribArray(i),n[i]=0)}function v(e,n,r,s,a,o){!0!==i.isWebGL2||5124!==r&&5125!==r?t.vertexAttribPointer(e,n,r,s,a,o):t.vertexAttribIPointer(e,n,r,a,o)}function y(){x(),c!==l&&(c=l,h(c.object))}function x(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(r,l,u,y,x){let _=!1;if(a){const e=function(e,n,r){const a=!0===r.wireframe;let l=o[e.id];void 0===l&&(l={},o[e.id]=l);let c=l[n.id];void 0===c&&(c={},l[n.id]=c);let h=c[a];void 0===h&&(h=d(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),c[a]=h);return h}(y,u,l);c!==e&&(c=e,h(c.object)),_=function(t,e){const n=c.attributes,i=t.attributes;let r=0;for(const t in i){const e=n[t],s=i[t];if(void 0===e)return!0;if(e.attribute!==s)return!0;if(e.data!==s.data)return!0;r++}return c.attributesNum!==r||c.index!==e}(y,x),_&&function(t,e){const n={},i=t.attributes;let r=0;for(const t in i){const e=i[t],s={};s.attribute=e,e.data&&(s.data=e.data),n[t]=s,r++}c.attributes=n,c.attributesNum=r,c.index=e}(y,x)}else{const t=!0===l.wireframe;c.geometry===y.id&&c.program===u.id&&c.wireframe===t||(c.geometry=y.id,c.program=u.id,c.wireframe=t,_=!0)}!0===r.isInstancedMesh&&(_=!0),null!==x&&n.update(x,34963),_&&(!function(r,s,a,o){if(!1===i.isWebGL2&&(r.isInstancedMesh||o.isInstancedBufferGeometry)&&null===e.get("ANGLE_instanced_arrays"))return;p();const l=o.attributes,c=a.getAttributes(),h=s.defaultAttributeValues;for(const e in c){const i=c[e];if(i>=0){const s=l[e];if(void 0!==s){const e=s.normalized,r=s.itemSize,a=n.get(s);if(void 0===a)continue;const l=a.buffer,c=a.type,h=a.bytesPerElement;if(s.isInterleavedBufferAttribute){const n=s.data,a=n.stride,u=s.offset;n&&n.isInstancedInterleavedBuffer?(f(i,n.meshPerAttribute),void 0===o._maxInstanceCount&&(o._maxInstanceCount=n.meshPerAttribute*n.count)):m(i),t.bindBuffer(34962,l),v(i,r,c,e,a*h,u*h)}else s.isInstancedBufferAttribute?(f(i,s.meshPerAttribute),void 0===o._maxInstanceCount&&(o._maxInstanceCount=s.meshPerAttribute*s.count)):m(i),t.bindBuffer(34962,l),v(i,r,c,e,0,0)}else if("instanceMatrix"===e){const e=n.get(r.instanceMatrix);if(void 0===e)continue;const s=e.buffer,a=e.type;f(i+0,1),f(i+1,1),f(i+2,1),f(i+3,1),t.bindBuffer(34962,s),t.vertexAttribPointer(i+0,4,a,!1,64,0),t.vertexAttribPointer(i+1,4,a,!1,64,16),t.vertexAttribPointer(i+2,4,a,!1,64,32),t.vertexAttribPointer(i+3,4,a,!1,64,48)}else if("instanceColor"===e){const e=n.get(r.instanceColor);if(void 0===e)continue;const s=e.buffer,a=e.type;f(i,1),t.bindBuffer(34962,s),t.vertexAttribPointer(i,3,a,!1,12,0)}else if(void 0!==h){const n=h[e];if(void 0!==n)switch(n.length){case 2:t.vertexAttrib2fv(i,n);break;case 3:t.vertexAttrib3fv(i,n);break;case 4:t.vertexAttrib4fv(i,n);break;default:t.vertexAttrib1fv(i,n)}}}}g()}(r,l,u,y),null!==x&&t.bindBuffer(34963,n.get(x).buffer))},reset:y,resetDefaultState:x,dispose:function(){y();for(const t in o){const e=o[t];for(const t in e){const n=e[t];for(const t in n)u(n[t].object),delete n[t];delete e[t]}delete o[t]}},releaseStatesOfGeometry:function(t){if(void 0===o[t.id])return;const e=o[t.id];for(const t in e){const n=e[t];for(const t in n)u(n[t].object),delete n[t];delete e[t]}delete o[t.id]},releaseStatesOfProgram:function(t){for(const e in o){const n=o[e];if(void 0===n[t.id])continue;const i=n[t.id];for(const t in i)u(i[t].object),delete i[t];delete n[t.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fi(t,e,n,i){const r=i.isWebGL2;let s;this.setMode=function(t){s=t},this.render=function(e,i){t.drawArrays(s,e,i),n.update(i,s,1)},this.renderInstances=function(i,a,o){if(0===o)return;let l,c;if(r)l=t,c="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",null===l)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[c](s,i,a,o),n.update(a,s,o)}}function gi(t,e,n){let i;function r(e){if("highp"===e){if(t.getShaderPrecisionFormat(35633,36338).precision>0&&t.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(35633,36337).precision>0&&t.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const s="undefined"!=typeof WebGL2RenderingContext&&t instanceof WebGL2RenderingContext||"undefined"!=typeof WebGL2ComputeRenderingContext&&t instanceof WebGL2ComputeRenderingContext;let a=void 0!==n.precision?n.precision:"highp";const o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);const l=!0===n.logarithmicDepthBuffer,c=t.getParameter(34930),h=t.getParameter(35660),u=t.getParameter(3379),d=t.getParameter(34076),p=t.getParameter(34921),m=t.getParameter(36347),f=t.getParameter(36348),g=t.getParameter(36349),v=h>0,y=s||e.has("OES_texture_float");return{isWebGL2:s,getMaxAnisotropy:function(){if(void 0!==i)return i;if(!0===e.has("EXT_texture_filter_anisotropic")){const n=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:c,maxVertexTextures:h,maxTextureSize:u,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:g,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:v&&y,maxSamples:s?t.getParameter(36183):0}}function vi(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Ne,o=new yt,l={value:null,needsUpdate:!1};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(t,n,i,r){const s=null!==t?t.length:0;let c=null;if(0!==s){if(c=l.value,!0!==r||null===c){const e=i+4*s,r=n.matrixWorldInverse;o.getNormalMatrix(r),(null===c||c.length<e)&&(c=new Float32Array(e));for(let e=0,n=i;e!==s;++e,n+=4)a.copy(t[e]).applyMatrix4(r,o),a.normal.toArray(c,n),c[n+3]=a.constant}l.value=c,l.needsUpdate=!0}return e.numPlanes=s,e.numIntersection=0,c}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,e,s){const a=0!==t.length||e||0!==i||r;return r=e,n=h(t,s,0),i=t.length,a},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,c()},this.setState=function(e,a,o){const u=e.clippingPlanes,d=e.clipIntersection,p=e.clipShadows,m=t.get(e);if(!r||null===u||0===u.length||s&&!p)s?h(null):c();else{const t=s?0:i,e=4*t;let r=m.clippingState||null;l.value=r,r=h(u,a,e,o);for(let t=0;t!==e;++t)r[t]=n[t];m.clippingState=r,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=t}}}function yi(t){let e=new WeakMap;function n(t,e){return e===a?t.mapping=r:e===o&&(t.mapping=s),t}function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping;if(s===a||s===o){if(e.has(r)){return n(e.get(r).texture,r.mapping)}{const s=r.image;if(s&&s.height>0){const a=t.getRenderTarget(),o=new ni(s.height/2);return o.fromEquirectangularTexture(t,r),e.set(r,o),t.setRenderTarget(a),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function xi(t){const e={};function n(n){if(void 0!==e[n])return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(t){return null!==n(t)},init:function(t){t.isWebGL2?n("EXT_color_buffer_float"):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float")},get:function(t){const e=n(t);return null===e&&console.warn("THREE.WebGLRenderer: "+t+" extension not supported."),e}}}function _i(t,e,n,i){const r={},s=new WeakMap;function a(t){const o=t.target;null!==o.index&&e.remove(o.index);for(const t in o.attributes)e.remove(o.attributes[t]);o.removeEventListener("dispose",a),delete r[o.id];const l=s.get(o);l&&(e.remove(l),s.delete(o)),i.releaseStatesOfGeometry(o),!0===o.isInstancedBufferGeometry&&delete o._maxInstanceCount,n.memory.geometries--}function o(t){const n=[],i=t.index,r=t.attributes.position;let a=0;if(null!==i){const t=i.array;a=i.version;for(let e=0,i=t.length;e<i;e+=3){const i=t[e+0],r=t[e+1],s=t[e+2];n.push(i,r,r,s,s,i)}}else{const t=r.array;a=r.version;for(let e=0,i=t.length/3-1;e<i;e+=3){const t=e+0,i=e+1,r=e+2;n.push(t,i,i,r,r,t)}}const o=new(gn(n)>65535?dn:hn)(n,1);o.version=a;const l=s.get(t);l&&e.remove(l),s.set(t,o)}return{get:function(t,e){return!0===r[e.id]||(e.addEventListener("dispose",a),r[e.id]=!0,n.memory.geometries++),e},update:function(t){const n=t.attributes;for(const t in n)e.update(n[t],34962);const i=t.morphAttributes;for(const t in i){const n=i[t];for(let t=0,i=n.length;t<i;t++)e.update(n[t],34962)}},getWireframeAttribute:function(t){const e=s.get(t);if(e){const n=t.index;null!==n&&e.version<n.version&&o(t)}else o(t);return s.get(t)}}}function wi(t,e,n,i){const r=i.isWebGL2;let s,a,o;this.setMode=function(t){s=t},this.setIndex=function(t){a=t.type,o=t.bytesPerElement},this.render=function(e,i){t.drawElements(s,i,a,e*o),n.update(i,s,1)},this.renderInstances=function(i,l,c){if(0===c)return;let h,u;if(r)h=t,u="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",null===h)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](s,l,a,i*o,c),n.update(l,s,c)}}function bi(t){const e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case 4:e.triangles+=i*(t/3);break;case 1:e.lines+=i*(t/2);break;case 3:e.lines+=i*(t-1);break;case 2:e.lines+=i*t;break;case 0:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Mi(t,e){return t[0]-e[0]}function Si(t,e){return Math.abs(e[1])-Math.abs(t[1])}function Ti(t){const e={},n=new Float32Array(8),i=[];for(let t=0;t<8;t++)i[t]=[t,0];return{update:function(r,s,a,o){const l=r.morphTargetInfluences,c=void 0===l?0:l.length;let h=e[s.id];if(void 0===h){h=[];for(let t=0;t<c;t++)h[t]=[t,0];e[s.id]=h}for(let t=0;t<c;t++){const e=h[t];e[0]=t,e[1]=l[t]}h.sort(Si);for(let t=0;t<8;t++)t<c&&h[t][1]?(i[t][0]=h[t][0],i[t][1]=h[t][1]):(i[t][0]=Number.MAX_SAFE_INTEGER,i[t][1]=0);i.sort(Mi);const u=a.morphTargets&&s.morphAttributes.position,d=a.morphNormals&&s.morphAttributes.normal;let p=0;for(let t=0;t<8;t++){const e=i[t],r=e[0],a=e[1];r!==Number.MAX_SAFE_INTEGER&&a?(u&&s.getAttribute("morphTarget"+t)!==u[r]&&s.setAttribute("morphTarget"+t,u[r]),d&&s.getAttribute("morphNormal"+t)!==d[r]&&s.setAttribute("morphNormal"+t,d[r]),n[t]=a,p+=a):(u&&!0===s.hasAttribute("morphTarget"+t)&&s.deleteAttribute("morphTarget"+t),d&&!0===s.hasAttribute("morphNormal"+t)&&s.deleteAttribute("morphNormal"+t),n[t]=0)}const m=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(t,"morphTargetBaseInfluence",m),o.getUniforms().setValue(t,"morphTargetInfluences",n)}}}function Ei(t,e,n,i){let r=new WeakMap;function s(t){const e=t.target;e.removeEventListener("dispose",s),n.remove(e.instanceMatrix),null!==e.instanceColor&&n.remove(e.instanceColor)}return{update:function(t){const a=i.render.frame,o=t.geometry,l=e.get(t,o);return r.get(l)!==a&&(e.update(l),r.set(l,a)),t.isInstancedMesh&&(!1===t.hasEventListener("dispose",s)&&t.addEventListener("dispose",s),n.update(t.instanceMatrix,34962),null!==t.instanceColor&&n.update(t.instanceColor,34962)),l},dispose:function(){r=new WeakMap}}}di.physical={uniforms:Yn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new vt(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new tn(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:hi.meshphysical_vert,fragmentShader:hi.meshphysical_frag};class Ai extends bt{constructor(t=null,e=1,n=1,i=1){super(null),this.image={data:t,width:e,height:n,depth:i},this.magFilter=p,this.minFilter=p,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Ai.prototype.isDataTexture2DArray=!0;class Li extends bt{constructor(t=null,e=1,n=1,i=1){super(null),this.image={data:t,width:e,height:n,depth:i},this.magFilter=p,this.minFilter=p,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Li.prototype.isDataTexture3D=!0;const Ri=new bt,Ci=new Ai,Pi=new Li,Di=new ei,Ii=[],Ni=[],Bi=new Float32Array(16),zi=new Float32Array(9),Fi=new Float32Array(4);function Oi(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Ii[r];if(void 0===s&&(s=new Float32Array(r),Ii[r]=s),0!==e){i.toArray(s,0);for(let i=1,r=0;i!==e;++i)r+=n,t[i].toArray(s,r)}return s}function Hi(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Gi(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ui(t,e){let n=Ni[e];void 0===n&&(n=new Int32Array(e),Ni[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function ki(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Vi(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Hi(n,e))return;t.uniform2fv(this.addr,e),Gi(n,e)}}function Wi(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Hi(n,e))return;t.uniform3fv(this.addr,e),Gi(n,e)}}function ji(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Hi(n,e))return;t.uniform4fv(this.addr,e),Gi(n,e)}}function qi(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(Hi(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Gi(n,e)}else{if(Hi(n,i))return;Fi.set(i),t.uniformMatrix2fv(this.addr,!1,Fi),Gi(n,i)}}function Xi(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(Hi(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Gi(n,e)}else{if(Hi(n,i))return;zi.set(i),t.uniformMatrix3fv(this.addr,!1,zi),Gi(n,i)}}function Yi(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(Hi(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Gi(n,e)}else{if(Hi(n,i))return;Bi.set(i),t.uniformMatrix4fv(this.addr,!1,Bi),Gi(n,i)}}function Zi(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Ji(t,e){const n=this.cache;Hi(n,e)||(t.uniform2iv(this.addr,e),Gi(n,e))}function Qi(t,e){const n=this.cache;Hi(n,e)||(t.uniform3iv(this.addr,e),Gi(n,e))}function Ki(t,e){const n=this.cache;Hi(n,e)||(t.uniform4iv(this.addr,e),Gi(n,e))}function $i(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function tr(t,e){const n=this.cache;Hi(n,e)||(t.uniform2uiv(this.addr,e),Gi(n,e))}function er(t,e){const n=this.cache;Hi(n,e)||(t.uniform3uiv(this.addr,e),Gi(n,e))}function nr(t,e){const n=this.cache;Hi(n,e)||(t.uniform4uiv(this.addr,e),Gi(n,e))}function ir(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.safeSetTexture2D(e||Ri,r)}function rr(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Pi,r)}function sr(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.safeSetTextureCube(e||Di,r)}function ar(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ci,r)}function or(t,e){t.uniform1fv(this.addr,e)}function lr(t,e){const n=Oi(e,this.size,2);t.uniform2fv(this.addr,n)}function cr(t,e){const n=Oi(e,this.size,3);t.uniform3fv(this.addr,n)}function hr(t,e){const n=Oi(e,this.size,4);t.uniform4fv(this.addr,n)}function ur(t,e){const n=Oi(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function dr(t,e){const n=Oi(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function pr(t,e){const n=Oi(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function mr(t,e){t.uniform1iv(this.addr,e)}function fr(t,e){t.uniform2iv(this.addr,e)}function gr(t,e){t.uniform3iv(this.addr,e)}function vr(t,e){t.uniform4iv(this.addr,e)}function yr(t,e){t.uniform1uiv(this.addr,e)}function xr(t,e){t.uniform2uiv(this.addr,e)}function _r(t,e){t.uniform3uiv(this.addr,e)}function wr(t,e){t.uniform4uiv(this.addr,e)}function br(t,e,n){const i=e.length,r=Ui(n,i);t.uniform1iv(this.addr,r);for(let t=0;t!==i;++t)n.safeSetTexture2D(e[t]||Ri,r[t])}function Mr(t,e,n){const i=e.length,r=Ui(n,i);t.uniform1iv(this.addr,r);for(let t=0;t!==i;++t)n.safeSetTextureCube(e[t]||Di,r[t])}function Sr(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=function(t){switch(t){case 5126:return ki;case 35664:return Vi;case 35665:return Wi;case 35666:return ji;case 35674:return qi;case 35675:return Xi;case 35676:return Yi;case 5124:case 35670:return Zi;case 35667:case 35671:return Ji;case 35668:case 35672:return Qi;case 35669:case 35673:return Ki;case 5125:return $i;case 36294:return tr;case 36295:return er;case 36296:return nr;case 35678:case 36198:case 36298:case 36306:case 35682:return ir;case 35679:case 36299:case 36307:return rr;case 35680:case 36300:case 36308:case 36293:return sr;case 36289:case 36303:case 36311:case 36292:return ar}}(e.type)}function Tr(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=function(t){switch(t){case 5126:return or;case 35664:return lr;case 35665:return cr;case 35666:return hr;case 35674:return ur;case 35675:return dr;case 35676:return pr;case 5124:case 35670:return mr;case 35667:case 35671:return fr;case 35668:case 35672:return gr;case 35669:case 35673:return vr;case 5125:return yr;case 36294:return xr;case 36295:return _r;case 36296:return wr;case 35678:case 36198:case 36298:case 36306:case 35682:return br;case 35680:case 36300:case 36308:case 36293:return Mr}}(e.type)}function Er(t){this.id=t,this.seq=[],this.map={}}Tr.prototype.updateCache=function(t){const e=this.cache;t instanceof Float32Array&&e.length!==t.length&&(this.cache=new Float32Array(t.length)),Gi(e,t)},Er.prototype.setValue=function(t,e,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const s=i[r];s.setValue(t,e[s.id],n)}};const Ar=/(\w+)(\])?(\[|\.)?/g;function Lr(t,e){t.seq.push(e),t.map[e.id]=e}function Rr(t,e,n){const i=t.name,r=i.length;for(Ar.lastIndex=0;;){const s=Ar.exec(i),a=Ar.lastIndex;let o=s[1];const l="]"===s[2],c=s[3];if(l&&(o|=0),void 0===c||"["===c&&a+2===r){Lr(n,void 0===c?new Sr(o,t,e):new Tr(o,t,e));break}{let t=n.map[o];void 0===t&&(t=new Er(o),Lr(n,t)),n=t}}}function Cr(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const n=t.getActiveUniform(e,i);Rr(n,t.getUniformLocation(e,n.name),this)}}function Pr(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}Cr.prototype.setValue=function(t,e,n,i){const r=this.map[e];void 0!==r&&r.setValue(t,n,i)},Cr.prototype.setOptional=function(t,e,n){const i=e[n];void 0!==i&&this.setValue(t,n,i)},Cr.upload=function(t,e,n,i){for(let r=0,s=e.length;r!==s;++r){const s=e[r],a=n[s.id];!1!==a.needsUpdate&&s.setValue(t,a.value,i)}},Cr.seqWithValue=function(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const r=t[i];r.id in e&&n.push(r)}return n};let Dr=0;function Ir(t){switch(t){case X:return["Linear","( value )"];case Y:return["sRGB","( value )"];case J:return["RGBE","( value )"];case Q:return["RGBM","( value, 7.0 )"];case K:return["RGBM","( value, 16.0 )"];case $:return["RGBD","( value, 256.0 )"];case Z:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case 3003:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",t),["Linear","( value )"]}}function Nr(t,e,n){const i=t.getShaderParameter(e,35713),r=t.getShaderInfoLog(e).trim();if(i&&""===r)return"";return"THREE.WebGLShader: gl.getShaderInfoLog() "+n+"\n"+r+function(t){const e=t.split("\n");for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join("\n")}(t.getShaderSource(e))}function Br(t,e){const n=Ir(e);return"vec4 "+t+"( vec4 value ) { return "+n[0]+"ToLinear"+n[1]+"; }"}function zr(t,e){const n=Ir(e);return"vec4 "+t+"( vec4 value ) { return LinearTo"+n[0]+n[1]+"; }"}function Fr(t,e){let n;switch(e){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="OptimizedCineon";break;case 4:n="ACESFilmic";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Or(t){return""!==t}function Hr(t,e){return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gr(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ur=/^[ \t]*#include +<([\w\d./]+)>/gm;function kr(t){return t.replace(Ur,Vr)}function Vr(t,e){const n=hi[e];if(void 0===n)throw new Error("Can not resolve #include <"+e+">");return kr(n)}const Wr=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,jr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qr(t){return t.replace(jr,Yr).replace(Wr,Xr)}function Xr(t,e,n,i){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),Yr(t,e,n,i)}function Yr(t,e,n,i){let r="";for(let t=parseInt(e);t<parseInt(n);t++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return r}function Zr(t){let e="precision "+t.precision+" float;\nprecision "+t.precision+" int;";return"highp"===t.precision?e+="\n#define HIGH_PRECISION":"mediump"===t.precision?e+="\n#define MEDIUM_PRECISION":"lowp"===t.precision&&(e+="\n#define LOW_PRECISION"),e}function Jr(t,e,n,i){const a=t.getContext(),o=n.defines;let h=n.vertexShader,u=n.fragmentShader;const d=function(t){let e="SHADOWMAP_TYPE_BASIC";return 1===t.shadowMapType?e="SHADOWMAP_TYPE_PCF":2===t.shadowMapType?e="SHADOWMAP_TYPE_PCF_SOFT":3===t.shadowMapType&&(e="SHADOWMAP_TYPE_VSM"),e}(n),p=function(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case r:case s:e="ENVMAP_TYPE_CUBE";break;case l:case c:e="ENVMAP_TYPE_CUBE_UV"}return e}(n),m=function(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case s:case c:e="ENVMAP_MODE_REFRACTION"}return e}(n),f=function(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD"}return e}(n),g=t.gammaFactor>0?t.gammaFactor:1,v=n.isWebGL2?"":function(t){return[t.extensionDerivatives||t.envMapCubeUV||t.bumpMap||t.tangentSpaceNormalMap||t.clearcoatNormalMap||t.flatShading||"physical"===t.shaderID?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Or).join("\n")}(n),y=function(t){const e=[];for(const n in t){const i=t[n];!1!==i&&e.push("#define "+n+" "+i)}return e.join("\n")}(o),x=a.createProgram();let _,w,b=n.glslVersion?"#version "+n.glslVersion+"\n":"";n.isRawShaderMaterial?(_=[y].filter(Or).join("\n"),_.length>0&&(_+="\n"),w=[v,y].filter(Or).join("\n"),w.length>0&&(w+="\n")):(_=[Zr(n),"#define SHADER_NAME "+n.shaderName,y,n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+g,"#define MAX_BONES "+n.maxBones,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.displacementMap&&n.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.useVertexTexture?"#define BONE_TEXTURE":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&!1===n.flatShading?"#define USE_MORPHNORMALS":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(Or).join("\n"),w=[v,Zr(n),"#define SHADER_NAME "+n.shaderName,y,n.alphaTest?"#define ALPHATEST "+n.alphaTest+(n.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+m:"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.sheen?"#define USE_SHEEN":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(n.extensionShaderTextureLOD||n.envMap)&&n.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",0!==n.toneMapping?"#define TONE_MAPPING":"",0!==n.toneMapping?hi.tonemapping_pars_fragment:"",0!==n.toneMapping?Fr("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",hi.encodings_pars_fragment,n.map?Br("mapTexelToLinear",n.mapEncoding):"",n.matcap?Br("matcapTexelToLinear",n.matcapEncoding):"",n.envMap?Br("envMapTexelToLinear",n.envMapEncoding):"",n.emissiveMap?Br("emissiveMapTexelToLinear",n.emissiveMapEncoding):"",n.lightMap?Br("lightMapTexelToLinear",n.lightMapEncoding):"",zr("linearToOutputTexel",n.outputEncoding),n.depthPacking?"#define DEPTH_PACKING "+n.depthPacking:"","\n"].filter(Or).join("\n")),h=kr(h),h=Hr(h,n),h=Gr(h,n),u=kr(u),u=Hr(u,n),u=Gr(u,n),h=qr(h),u=qr(u),n.isWebGL2&&!0!==n.isRawShaderMaterial&&(b="#version 300 es\n",_=["#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+_,w=["#define varying in",n.glslVersion===it?"":"out highp vec4 pc_fragColor;",n.glslVersion===it?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+w);const M=b+w+u,S=Pr(a,35633,b+_+h),T=Pr(a,35632,M);if(a.attachShader(x,S),a.attachShader(x,T),void 0!==n.index0AttributeName?a.bindAttribLocation(x,0,n.index0AttributeName):!0===n.morphTargets&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x),t.debug.checkShaderErrors){const t=a.getProgramInfoLog(x).trim(),e=a.getShaderInfoLog(S).trim(),n=a.getShaderInfoLog(T).trim();let i=!0,r=!0;if(!1===a.getProgramParameter(x,35714)){i=!1;const e=Nr(a,S,"vertex"),n=Nr(a,T,"fragment");console.error("THREE.WebGLProgram: shader error: ",a.getError(),"35715",a.getProgramParameter(x,35715),"gl.getProgramInfoLog",t,e,n)}else""!==t?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",t):""!==e&&""!==n||(r=!1);r&&(this.diagnostics={runnable:i,programLog:t,vertexShader:{log:e,prefix:_},fragmentShader:{log:n,prefix:w}})}let E,A;return a.deleteShader(S),a.deleteShader(T),this.getUniforms=function(){return void 0===E&&(E=new Cr(a,x)),E},this.getAttributes=function(){return void 0===A&&(A=function(t,e){const n={},i=t.getProgramParameter(e,35721);for(let r=0;r<i;r++){const i=t.getActiveAttrib(e,r).name;n[i]=t.getAttribLocation(e,i)}return n}(a,x)),A},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.name=n.shaderName,this.id=Dr++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}function Qr(t,e,n,i,r,s){const a=[],o=i.isWebGL2,h=i.logarithmicDepthBuffer,u=i.floatVertexTextures,d=i.maxVertexUniforms,p=i.vertexTextures;let m=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},g=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(t){let e;return t&&t.isTexture?e=t.encoding:t&&t.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),e=t.texture.encoding):e=X,e}return{getParameters:function(r,a,g,y,x){const _=y.fog,w=r.isMeshStandardMaterial?y.environment:null,b=e.get(r.envMap||w),M=f[r.type],S=x.isSkinnedMesh?function(t){const e=t.skeleton.bones;if(u)return 1024;{const t=d,n=Math.floor((t-20)/4),i=Math.min(n,e.length);return i<e.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+e.length+" bones. This GPU supports "+i+"."),0):i}}(x):0;let T,E;if(null!==r.precision&&(m=i.getMaxPrecision(r.precision),m!==r.precision&&console.warn("THREE.WebGLProgram.getParameters:",r.precision,"not supported, using",m,"instead.")),M){const t=di[M];T=t.vertexShader,E=t.fragmentShader}else T=r.vertexShader,E=r.fragmentShader;const A=t.getRenderTarget();return{isWebGL2:o,shaderID:M,shaderName:r.type,vertexShader:T,fragmentShader:E,defines:r.defines,isRawShaderMaterial:!0===r.isRawShaderMaterial,glslVersion:r.glslVersion,precision:m,instancing:!0===x.isInstancedMesh,instancingColor:!0===x.isInstancedMesh&&null!==x.instanceColor,supportsVertexTextures:p,outputEncoding:null!==A?v(A.texture):t.outputEncoding,map:!!r.map,mapEncoding:v(r.map),matcap:!!r.matcap,matcapEncoding:v(r.matcap),envMap:!!b,envMapMode:b&&b.mapping,envMapEncoding:v(b),envMapCubeUV:!!b&&(b.mapping===l||b.mapping===c),lightMap:!!r.lightMap,lightMapEncoding:v(r.lightMap),aoMap:!!r.aoMap,emissiveMap:!!r.emissiveMap,emissiveMapEncoding:v(r.emissiveMap),bumpMap:!!r.bumpMap,normalMap:!!r.normalMap,objectSpaceNormalMap:1===r.normalMapType,tangentSpaceNormalMap:0===r.normalMapType,clearcoatMap:!!r.clearcoatMap,clearcoatRoughnessMap:!!r.clearcoatRoughnessMap,clearcoatNormalMap:!!r.clearcoatNormalMap,displacementMap:!!r.displacementMap,roughnessMap:!!r.roughnessMap,metalnessMap:!!r.metalnessMap,specularMap:!!r.specularMap,alphaMap:!!r.alphaMap,gradientMap:!!r.gradientMap,sheen:!!r.sheen,transmissionMap:!!r.transmissionMap,combine:r.combine,vertexTangents:r.normalMap&&r.vertexTangents,vertexColors:r.vertexColors,vertexAlphas:!0===r.vertexColors&&x.geometry&&x.geometry.attributes.color&&4===x.geometry.attributes.color.itemSize,vertexUvs:!!(r.map||r.bumpMap||r.normalMap||r.specularMap||r.alphaMap||r.emissiveMap||r.roughnessMap||r.metalnessMap||r.clearcoatMap||r.clearcoatRoughnessMap||r.clearcoatNormalMap||r.displacementMap||r.transmissionMap),uvsVertexOnly:!(r.map||r.bumpMap||r.normalMap||r.specularMap||r.alphaMap||r.emissiveMap||r.roughnessMap||r.metalnessMap||r.clearcoatNormalMap||r.transmissionMap||!r.displacementMap),fog:!!_,useFog:r.fog,fogExp2:_&&_.isFogExp2,flatShading:!!r.flatShading,sizeAttenuation:r.sizeAttenuation,logarithmicDepthBuffer:h,skinning:r.skinning&&S>0,maxBones:S,useVertexTexture:u,morphTargets:r.morphTargets,morphNormals:r.morphNormals,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:r.dithering,shadowMapEnabled:t.shadowMap.enabled&&g.length>0,shadowMapType:t.shadowMap.type,toneMapping:r.toneMapped?t.toneMapping:0,physicallyCorrectLights:t.physicallyCorrectLights,premultipliedAlpha:r.premultipliedAlpha,alphaTest:r.alphaTest,doubleSided:2===r.side,flipSided:1===r.side,depthPacking:void 0!==r.depthPacking&&r.depthPacking,index0AttributeName:r.index0AttributeName,extensionDerivatives:r.extensions&&r.extensions.derivatives,extensionFragDepth:r.extensions&&r.extensions.fragDepth,extensionDrawBuffers:r.extensions&&r.extensions.drawBuffers,extensionShaderTextureLOD:r.extensions&&r.extensions.shaderTextureLOD,rendererExtensionFragDepth:o||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:o||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:o||n.has("EXT_shader_texture_lod"),customProgramCacheKey:r.customProgramCacheKey()}},getProgramCacheKey:function(e){const n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.fragmentShader),n.push(e.vertexShader)),void 0!==e.defines)for(const t in e.defines)n.push(t),n.push(e.defines[t]);if(!1===e.isRawShaderMaterial){for(let t=0;t<g.length;t++)n.push(e[g[t]]);n.push(t.outputEncoding),n.push(t.gammaFactor)}return n.push(e.customProgramCacheKey),n.join()},getUniforms:function(t){const e=f[t.type];let n;if(e){const t=di[e];n=Zn.clone(t.uniforms)}else n=t.uniforms;return n},acquireProgram:function(e,n){let i;for(let t=0,e=a.length;t<e;t++){const e=a[t];if(e.cacheKey===n){i=e,++i.usedTimes;break}}return void 0===i&&(i=new Jr(t,n,e,r),a.push(i)),i},releaseProgram:function(t){if(0==--t.usedTimes){const e=a.indexOf(t);a[e]=a[a.length-1],a.pop(),t.destroy()}},programs:a}}function Kr(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function $r(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.program!==e.program?t.program.id-e.program.id:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function ts(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function es(t){const e=[];let n=0;const i=[],r=[],s={id:-1};function a(i,r,a,o,l,c){let h=e[n];const u=t.get(a);return void 0===h?(h={id:i.id,object:i,geometry:r,material:a,program:u.program||s,groupOrder:o,renderOrder:i.renderOrder,z:l,group:c},e[n]=h):(h.id=i.id,h.object=i,h.geometry=r,h.material=a,h.program=u.program||s,h.groupOrder=o,h.renderOrder=i.renderOrder,h.z=l,h.group=c),n++,h}return{opaque:i,transparent:r,init:function(){n=0,i.length=0,r.length=0},push:function(t,e,n,s,o,l){const c=a(t,e,n,s,o,l);(!0===n.transparent?r:i).push(c)},unshift:function(t,e,n,s,o,l){const c=a(t,e,n,s,o,l);(!0===n.transparent?r:i).unshift(c)},finish:function(){for(let t=n,i=e.length;t<i;t++){const n=e[t];if(null===n.id)break;n.id=null,n.object=null,n.geometry=null,n.material=null,n.program=null,n.group=null}},sort:function(t,e){i.length>1&&i.sort(t||$r),r.length>1&&r.sort(e||ts)}}}function ns(t){let e=new WeakMap;return{get:function(n,i){let r;return!1===e.has(n)?(r=new es(t),e.set(n,[r])):i>=e.get(n).length?(r=new es(t),e.get(n).push(r)):r=e.get(n)[i],r},dispose:function(){e=new WeakMap}}}function is(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Lt,color:new tn};break;case"SpotLight":n={position:new Lt,direction:new Lt,color:new tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Lt,color:new tn,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Lt,skyColor:new tn,groundColor:new tn};break;case"RectAreaLight":n={color:new tn,position:new Lt,halfWidth:new Lt,halfHeight:new Lt}}return t[e.id]=n,n}}}let rs=0;function ss(t,e){return(e.castShadow?1:0)-(t.castShadow?1:0)}function as(t,e){const n=new is,i=function(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let t=0;t<9;t++)r.probe.push(new Lt);const s=new Lt,a=new se,o=new se;return{setup:function(s){let a=0,o=0,l=0;for(let t=0;t<9;t++)r.probe[t].set(0,0,0);let c=0,h=0,u=0,d=0,p=0,m=0,f=0,g=0;s.sort(ss);for(let t=0,e=s.length;t<e;t++){const e=s[t],v=e.color,y=e.intensity,x=e.distance,_=e.shadow&&e.shadow.map?e.shadow.map.texture:null;if(e.isAmbientLight)a+=v.r*y,o+=v.g*y,l+=v.b*y;else if(e.isLightProbe)for(let t=0;t<9;t++)r.probe[t].addScaledVector(e.sh.coefficients[t],y);else if(e.isDirectionalLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity),e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.directionalShadow[c]=n,r.directionalShadowMap[c]=_,r.directionalShadowMatrix[c]=e.shadow.matrix,m++}r.directional[c]=t,c++}else if(e.isSpotLight){const t=n.get(e);if(t.position.setFromMatrixPosition(e.matrixWorld),t.color.copy(v).multiplyScalar(y),t.distance=x,t.coneCos=Math.cos(e.angle),t.penumbraCos=Math.cos(e.angle*(1-e.penumbra)),t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.spotShadow[u]=n,r.spotShadowMap[u]=_,r.spotShadowMatrix[u]=e.shadow.matrix,g++}r.spot[u]=t,u++}else if(e.isRectAreaLight){const t=n.get(e);t.color.copy(v).multiplyScalar(y),t.halfWidth.set(.5*e.width,0,0),t.halfHeight.set(0,.5*e.height,0),r.rectArea[d]=t,d++}else if(e.isPointLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity),t.distance=e.distance,t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,r.pointShadow[h]=n,r.pointShadowMap[h]=_,r.pointShadowMatrix[h]=e.shadow.matrix,f++}r.point[h]=t,h++}else if(e.isHemisphereLight){const t=n.get(e);t.skyColor.copy(e.color).multiplyScalar(y),t.groundColor.copy(e.groundColor).multiplyScalar(y),r.hemi[p]=t,p++}}d>0&&(e.isWebGL2||!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=ui.LTC_FLOAT_1,r.rectAreaLTC2=ui.LTC_FLOAT_2):!0===t.has("OES_texture_half_float_linear")?(r.rectAreaLTC1=ui.LTC_HALF_1,r.rectAreaLTC2=ui.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=l;const v=r.hash;v.directionalLength===c&&v.pointLength===h&&v.spotLength===u&&v.rectAreaLength===d&&v.hemiLength===p&&v.numDirectionalShadows===m&&v.numPointShadows===f&&v.numSpotShadows===g||(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=h,r.hemi.length=p,r.directionalShadow.length=m,r.directionalShadowMap.length=m,r.pointShadow.length=f,r.pointShadowMap.length=f,r.spotShadow.length=g,r.spotShadowMap.length=g,r.directionalShadowMatrix.length=m,r.pointShadowMatrix.length=f,r.spotShadowMatrix.length=g,v.directionalLength=c,v.pointLength=h,v.spotLength=u,v.rectAreaLength=d,v.hemiLength=p,v.numDirectionalShadows=m,v.numPointShadows=f,v.numSpotShadows=g,r.version=rs++)},setupView:function(t,e){let n=0,i=0,l=0,c=0,h=0;const u=e.matrixWorldInverse;for(let e=0,d=t.length;e<d;e++){const d=t[e];if(d.isDirectionalLight){const t=r.directional[n];t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),n++}else if(d.isSpotLight){const t=r.spot[l];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),l++}else if(d.isRectAreaLight){const t=r.rectArea[c];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),o.identity(),a.copy(d.matrixWorld),a.premultiply(u),o.extractRotation(a),t.halfWidth.set(.5*d.width,0,0),t.halfHeight.set(0,.5*d.height,0),t.halfWidth.applyMatrix4(o),t.halfHeight.applyMatrix4(o),c++}else if(d.isPointLight){const t=r.point[i];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),i++}else if(d.isHemisphereLight){const t=r.hemi[h];t.direction.setFromMatrixPosition(d.matrixWorld),t.direction.transformDirection(u),t.direction.normalize(),h++}}},state:r}}function os(t,e){const n=new as(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(){n.setup(i)},setupLightsView:function(t){n.setupView(i,t)},pushLight:function(t){i.push(t)},pushShadow:function(t){r.push(t)}}}function ls(t,e){let n=new WeakMap;return{get:function(i,r=0){let s;return!1===n.has(i)?(s=new os(t,e),n.set(i,[s])):r>=n.get(i).length?(s=new os(t,e),n.get(i).push(s)):s=n.get(i)[r],s},dispose:function(){n=new WeakMap}}}class cs extends Xe{constructor(t){super(),this.type="MeshDepthMaterial",this.depthPacking=3200,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}cs.prototype.isMeshDepthMaterial=!0;class hs extends Xe{constructor(t){super(),this.type="MeshDistanceMaterial",this.referencePosition=new Lt,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}hs.prototype.isMeshDistanceMaterial=!0;function us(t,e,n){let i=new ai;const r=new vt,s=new vt,a=new St,o=[],l=[],c={},h=n.maxTextureSize,u={0:1,1:0,2:2},d=new Jn({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );\n\tfor ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean * HALF_SAMPLE_RATE;\n\tsquared_mean = squared_mean * HALF_SAMPLE_RATE;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const f=new En;f.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Wn(f,d),y=this;function x(n,i){const r=e.update(v);d.uniforms.shadow_pass.value=n.map.texture,d.uniforms.resolution.value=n.mapSize,d.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(i,null,r,d,v,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(i,null,r,m,v,null)}function _(t,e,n){const i=t<<0|e<<1|n<<2;let r=o[i];return void 0===r&&(r=new cs({depthPacking:3201,morphTargets:t,skinning:e}),o[i]=r),r}function w(t,e,n){const i=t<<0|e<<1|n<<2;let r=l[i];return void 0===r&&(r=new hs({morphTargets:t,skinning:e}),l[i]=r),r}function b(e,n,i,r,s,a,o){let l=null,h=_,d=e.customDepthMaterial;if(!0===r.isPointLight&&(h=w,d=e.customDistanceMaterial),void 0===d){let t=!1;!0===i.morphTargets&&(t=n.morphAttributes&&n.morphAttributes.position&&n.morphAttributes.position.length>0);let r=!1;!0===e.isSkinnedMesh&&(!0===i.skinning?r=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",e));l=h(t,r,!0===e.isInstancedMesh)}else l=d;if(t.localClippingEnabled&&!0===i.clipShadows&&0!==i.clippingPlanes.length){const t=l.uuid,e=i.uuid;let n=c[t];void 0===n&&(n={},c[t]=n);let r=n[e];void 0===r&&(r=l.clone(),n[e]=r),l=r}return l.visible=i.visible,l.wireframe=i.wireframe,l.side=3===o?null!==i.shadowSide?i.shadowSide:i.side:null!==i.shadowSide?i.shadowSide:u[i.side],l.clipShadows=i.clipShadows,l.clippingPlanes=i.clippingPlanes,l.clipIntersection=i.clipIntersection,l.wireframeLinewidth=i.wireframeLinewidth,l.linewidth=i.linewidth,!0===r.isPointLight&&!0===l.isMeshDistanceMaterial&&(l.referencePosition.setFromMatrixPosition(r.matrixWorld),l.nearDistance=s,l.farDistance=a),l}function M(n,r,s,a,o){if(!1===n.visible)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&3===o)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,n.matrixWorld);const i=e.update(n),r=n.material;if(Array.isArray(r)){const e=i.groups;for(let l=0,c=e.length;l<c;l++){const c=e[l],h=r[c.materialIndex];if(h&&h.visible){const e=b(n,i,h,a,s.near,s.far,o);t.renderBufferDirect(s,null,i,e,n,c)}}}else if(r.visible){const e=b(n,i,r,a,s.near,s.far,o);t.renderBufferDirect(s,null,i,e,n,null)}}const l=n.children;for(let t=0,e=l.length;t<e;t++)M(l[t],r,s,a,o)}this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1,this.render=function(e,n,o){if(!1===y.enabled)return;if(!1===y.autoUpdate&&!1===y.needsUpdate)return;if(0===e.length)return;const l=t.getRenderTarget(),c=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);for(let l=0,c=e.length;l<c;l++){const c=e[l],u=c.shadow;if(void 0===u){console.warn("THREE.WebGLShadowMap:",c,"has no shadow.");continue}if(!1===u.autoUpdate&&!1===u.needsUpdate)continue;r.copy(u.mapSize);const m=u.getFrameExtents();if(r.multiply(m),s.copy(u.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/m.x),r.x=s.x*m.x,u.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/m.y),r.y=s.y*m.y,u.mapSize.y=s.y)),null===u.map&&!u.isPointLightShadow&&3===this.type){const t={minFilter:g,magFilter:g,format:E};u.map=new Tt(r.x,r.y,t),u.map.texture.name=c.name+".shadowMap",u.mapPass=new Tt(r.x,r.y,t),u.camera.updateProjectionMatrix()}if(null===u.map){const t={minFilter:p,magFilter:p,format:E};u.map=new Tt(r.x,r.y,t),u.map.texture.name=c.name+".shadowMap",u.camera.updateProjectionMatrix()}t.setRenderTarget(u.map),t.clear();const f=u.getViewportCount();for(let t=0;t<f;t++){const e=u.getViewport(t);a.set(s.x*e.x,s.y*e.y,s.x*e.z,s.y*e.w),d.viewport(a),u.updateMatrices(c,t),i=u.getFrustum(),M(n,o,u.camera,c,this.type)}u.isPointLightShadow||3!==this.type||x(u,o),u.needsUpdate=!1}y.needsUpdate=!1,t.setRenderTarget(l,c,u)}}function ds(t,e,i){const r=i.isWebGL2;const s=new function(){let e=!1;const n=new St;let i=null;const r=new St(0,0,0,0);return{setMask:function(n){i===n||e||(t.colorMask(n,n,n,n),i=n)},setLocked:function(t){e=t},setClear:function(e,i,s,a,o){!0===o&&(e*=a,i*=a,s*=a),n.set(e,i,s,a),!1===r.equals(n)&&(t.clearColor(e,i,s,a),r.copy(n))},reset:function(){e=!1,i=null,r.set(-1,0,0,0)}}},a=new function(){let e=!1,n=null,i=null,r=null;return{setTest:function(t){t?z(2929):F(2929)},setMask:function(i){n===i||e||(t.depthMask(i),n=i)},setFunc:function(e){if(i!==e){if(e)switch(e){case 0:t.depthFunc(512);break;case 1:t.depthFunc(519);break;case 2:t.depthFunc(513);break;case 3:t.depthFunc(515);break;case 4:t.depthFunc(514);break;case 5:t.depthFunc(518);break;case 6:t.depthFunc(516);break;case 7:t.depthFunc(517);break;default:t.depthFunc(515)}else t.depthFunc(515);i=e}},setLocked:function(t){e=t},setClear:function(e){r!==e&&(t.clearDepth(e),r=e)},reset:function(){e=!1,n=null,i=null,r=null}}},o=new function(){let e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null;return{setTest:function(t){e||(t?z(2960):F(2960))},setMask:function(i){n===i||e||(t.stencilMask(i),n=i)},setFunc:function(e,n,a){i===e&&r===n&&s===a||(t.stencilFunc(e,n,a),i=e,r=n,s=a)},setOp:function(e,n,i){a===e&&o===n&&l===i||(t.stencilOp(e,n,i),a=e,o=n,l=i)},setLocked:function(t){e=t},setClear:function(e){c!==e&&(t.clearStencil(e),c=e)},reset:function(){e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null}}};let l={},c=null,h={},u=null,d=!1,p=null,m=null,f=null,g=null,v=null,y=null,x=null,_=!1,w=null,b=null,M=null,S=null,T=null;const E=t.getParameter(35661);let A=!1,L=0;const R=t.getParameter(7938);-1!==R.indexOf("WebGL")?(L=parseFloat(/^WebGL (\d)/.exec(R)[1]),A=L>=1):-1!==R.indexOf("OpenGL ES")&&(L=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),A=L>=2);let C=null,P={};const D=new St(0,0,t.canvas.width,t.canvas.height),I=new St(0,0,t.canvas.width,t.canvas.height);function N(e,n,i){const r=new Uint8Array(4),s=t.createTexture();t.bindTexture(e,s),t.texParameteri(e,10241,9728),t.texParameteri(e,10240,9728);for(let e=0;e<i;e++)t.texImage2D(n+e,0,6408,1,1,0,6408,5121,r);return s}const B={};function z(e){!0!==l[e]&&(t.enable(e),l[e]=!0)}function F(e){!1!==l[e]&&(t.disable(e),l[e]=!1)}B[3553]=N(3553,3553,1),B[34067]=N(34067,34069,6),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(2929),a.setFunc(3),U(!1),k(1),z(2884),G(0);const O={[n]:32774,101:32778,102:32779};if(r)O[103]=32775,O[104]=32776;else{const t=e.get("EXT_blend_minmax");null!==t&&(O[103]=t.MIN_EXT,O[104]=t.MAX_EXT)}const H={200:0,201:1,202:768,204:770,210:776,208:774,206:772,203:769,205:771,209:775,207:773};function G(e,i,r,s,a,o,l,c){if(0!==e){if(!1===d&&(z(3042),d=!0),5===e)a=a||i,o=o||r,l=l||s,i===m&&a===v||(t.blendEquationSeparate(O[i],O[a]),m=i,v=a),r===f&&s===g&&o===y&&l===x||(t.blendFuncSeparate(H[r],H[s],H[o],H[l]),f=r,g=s,y=o,x=l),p=e,_=null;else if(e!==p||c!==_){if(m===n&&v===n||(t.blendEquation(32774),m=n,v=n),c)switch(e){case 1:t.blendFuncSeparate(1,771,1,771);break;case 2:t.blendFunc(1,1);break;case 3:t.blendFuncSeparate(0,0,769,771);break;case 4:t.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(770,771,1,771);break;case 2:t.blendFunc(770,1);break;case 3:t.blendFunc(0,769);break;case 4:t.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}f=null,g=null,y=null,x=null,p=e,_=c}}else!0===d&&(F(3042),d=!1)}function U(e){w!==e&&(e?t.frontFace(2304):t.frontFace(2305),w=e)}function k(e){0!==e?(z(2884),e!==b&&(1===e?t.cullFace(1029):2===e?t.cullFace(1028):t.cullFace(1032))):F(2884),b=e}function V(e,n,i){e?(z(32823),S===n&&T===i||(t.polygonOffset(n,i),S=n,T=i)):F(32823)}function W(e){void 0===e&&(e=33984+E-1),C!==e&&(t.activeTexture(e),C=e)}return{buffers:{color:s,depth:a,stencil:o},enable:z,disable:F,bindFramebuffer:function(e,n){null===n&&null!==c&&(n=c),h[e]!==n&&(t.bindFramebuffer(e,n),h[e]=n,r&&(36009===e&&(h[36160]=n),36160===e&&(h[36009]=n)))},bindXRFramebuffer:function(e){e!==c&&(t.bindFramebuffer(36160,e),c=e)},useProgram:function(e){return u!==e&&(t.useProgram(e),u=e,!0)},setBlending:G,setMaterial:function(t,e){2===t.side?F(2884):z(2884);let n=1===t.side;e&&(n=!n),U(n),1===t.blending&&!1===t.transparent?G(0):G(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.premultipliedAlpha),a.setFunc(t.depthFunc),a.setTest(t.depthTest),a.setMask(t.depthWrite),s.setMask(t.colorWrite);const i=t.stencilWrite;o.setTest(i),i&&(o.setMask(t.stencilWriteMask),o.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),o.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),V(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),!0===t.alphaToCoverage?z(32926):F(32926)},setFlipSided:U,setCullFace:k,setLineWidth:function(e){e!==M&&(A&&t.lineWidth(e),M=e)},setPolygonOffset:V,setScissorTest:function(t){t?z(3089):F(3089)},activeTexture:W,bindTexture:function(e,n){null===C&&W();let i=P[C];void 0===i&&(i={type:void 0,texture:void 0},P[C]=i),i.type===e&&i.texture===n||(t.bindTexture(e,n||B[e]),i.type=e,i.texture=n)},unbindTexture:function(){const e=P[C];void 0!==e&&void 0!==e.type&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===D.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),D.copy(e))},viewport:function(e){!1===I.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),I.copy(e))},reset:function(){t.disable(3042),t.disable(2884),t.disable(2929),t.disable(32823),t.disable(3089),t.disable(2960),t.disable(32926),t.blendEquation(32774),t.blendFunc(1,0),t.blendFuncSeparate(1,0,1,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(513),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(519,0,4294967295),t.stencilOp(7680,7680,7680),t.clearStencil(0),t.cullFace(1029),t.frontFace(2305),t.polygonOffset(0,0),t.activeTexture(33984),t.bindFramebuffer(36160,null),!0===r&&(t.bindFramebuffer(36009,null),t.bindFramebuffer(36008,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),l={},C=null,P={},c=null,h={},u=null,d=!1,p=null,m=null,f=null,g=null,v=null,y=null,x=null,_=!1,w=null,b=null,M=null,S=null,T=null,D.set(0,0,t.canvas.width,t.canvas.height),I.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}}}function ps(t,e,n,i,r,s,a){const o=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,x=r.maxTextureSize,R=r.maxSamples,C=new WeakMap;let P,D=!1;try{D="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(t){}function I(t,e){return D?new OffscreenCanvas(t,e):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function N(t,e,n,i){let r=1;if((t.width>i||t.height>i)&&(r=i/Math.max(t.width,t.height)),r<1||!0===e){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const i=e?ft:Math.floor,s=i(r*t.width),a=i(r*t.height);void 0===P&&(P=I(s,a));const o=n?I(s,a):P;o.width=s,o.height=a;return o.getContext("2d").drawImage(t,0,0,s,a),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+s+"x"+a+")."),o}return"data"in t&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+")."),t}return t}function B(t){return pt(t.width)&&pt(t.height)}function z(t,e){return t.generateMipmaps&&e&&t.minFilter!==p&&t.minFilter!==g}function F(e,n,r,s){t.generateMipmap(e);i.get(n).__maxMipLevel=Math.log2(Math.max(r,s))}function O(n,i,r){if(!1===o)return i;if(null!==n){if(void 0!==t[n])return t[n];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+n+"'")}let s=i;return 6403===i&&(5126===r&&(s=33326),5131===r&&(s=33325),5121===r&&(s=33321)),6407===i&&(5126===r&&(s=34837),5131===r&&(s=34843),5121===r&&(s=32849)),6408===i&&(5126===r&&(s=34836),5131===r&&(s=34842),5121===r&&(s=32856)),33325!==s&&33326!==s&&34842!==s&&34836!==s||e.get("EXT_color_buffer_float"),s}function H(t){return t===p||t===m||t===f?9728:9729}function G(e){const n=e.target;n.removeEventListener("dispose",G),function(e){const n=i.get(e);if(void 0===n.__webglInit)return;t.deleteTexture(n.__webglTexture),i.remove(e)}(n),n.isVideoTexture&&C.delete(n),a.memory.textures--}function U(e){const n=e.target;n.removeEventListener("dispose",U),function(e){const n=e.texture,r=i.get(e),s=i.get(n);if(!e)return;void 0!==s.__webglTexture&&t.deleteTexture(s.__webglTexture);e.depthTexture&&e.depthTexture.dispose();if(e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++)t.deleteFramebuffer(r.__webglFramebuffer[e]),r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer[e]);else t.deleteFramebuffer(r.__webglFramebuffer),r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&t.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer&&t.deleteRenderbuffer(r.__webglColorRenderbuffer),r.__webglDepthRenderbuffer&&t.deleteRenderbuffer(r.__webglDepthRenderbuffer);i.remove(n),i.remove(e)}(n),a.memory.textures--}let k=0;function V(t,e){const r=i.get(t);if(t.isVideoTexture&&function(t){const e=a.render.frame;C.get(t)!==e&&(C.set(t,e),t.update())}(t),t.version>0&&r.__version!==t.version){const n=t.image;if(void 0===n)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else{if(!1!==n.complete)return void Z(r,t,e);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.activeTexture(33984+e),n.bindTexture(3553,r.__webglTexture)}function W(e,r){const a=i.get(e);e.version>0&&a.__version!==e.version?function(e,i,r){if(6!==i.image.length)return;Y(e,i),n.activeTexture(33984+r),n.bindTexture(34067,e.__webglTexture),t.pixelStorei(37440,i.flipY),t.pixelStorei(37441,i.premultiplyAlpha),t.pixelStorei(3317,i.unpackAlignment),t.pixelStorei(37443,0);const a=i&&(i.isCompressedTexture||i.image[0].isCompressedTexture),l=i.image[0]&&i.image[0].isDataTexture,h=[];for(let t=0;t<6;t++)h[t]=a||l?l?i.image[t].image:i.image[t]:N(i.image[t],!1,!0,c);const u=h[0],d=B(u)||o,p=s.convert(i.format),m=s.convert(i.type),f=O(i.internalFormat,p,m);let g;if(X(34067,i,d),a){for(let t=0;t<6;t++){g=h[t].mipmaps;for(let e=0;e<g.length;e++){const r=g[e];i.format!==E&&i.format!==T?null!==p?n.compressedTexImage2D(34069+t,e,f,r.width,r.height,0,r.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):n.texImage2D(34069+t,e,f,r.width,r.height,0,p,m,r.data)}}e.__maxMipLevel=g.length-1}else{g=i.mipmaps;for(let t=0;t<6;t++)if(l){n.texImage2D(34069+t,0,f,h[t].width,h[t].height,0,p,m,h[t].data);for(let e=0;e<g.length;e++){const i=g[e].image[t].image;n.texImage2D(34069+t,e+1,f,i.width,i.height,0,p,m,i.data)}}else{n.texImage2D(34069+t,0,f,p,m,h[t]);for(let e=0;e<g.length;e++){const i=g[e];n.texImage2D(34069+t,e+1,f,p,m,i.image[t])}}e.__maxMipLevel=g.length}z(i,d)&&F(34067,i,u.width,u.height);e.__version=i.version,i.onUpdate&&i.onUpdate(i)}(a,e,r):(n.activeTexture(33984+r),n.bindTexture(34067,a.__webglTexture))}const j={[h]:10497,[u]:33071,[d]:33648},q={[p]:9728,[m]:9984,[f]:9986,[g]:9729,[v]:9985,[y]:9987};function X(n,s,a){if(a?(t.texParameteri(n,10242,j[s.wrapS]),t.texParameteri(n,10243,j[s.wrapT]),32879!==n&&35866!==n||t.texParameteri(n,32882,j[s.wrapR]),t.texParameteri(n,10240,q[s.magFilter]),t.texParameteri(n,10241,q[s.minFilter])):(t.texParameteri(n,10242,33071),t.texParameteri(n,10243,33071),32879!==n&&35866!==n||t.texParameteri(n,32882,33071),s.wrapS===u&&s.wrapT===u||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(n,10240,H(s.magFilter)),t.texParameteri(n,10241,H(s.minFilter)),s.minFilter!==p&&s.minFilter!==g&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),!0===e.has("EXT_texture_filter_anisotropic")){const a=e.get("EXT_texture_filter_anisotropic");if(s.type===b&&!1===e.has("OES_texture_float_linear"))return;if(!1===o&&s.type===M&&!1===e.has("OES_texture_half_float_linear"))return;(s.anisotropy>1||i.get(s).__currentAnisotropy)&&(t.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy)}}function Y(e,n){void 0===e.__webglInit&&(e.__webglInit=!0,n.addEventListener("dispose",G),e.__webglTexture=t.createTexture(),a.memory.textures++)}function Z(e,i,r){let a=3553;i.isDataTexture2DArray&&(a=35866),i.isDataTexture3D&&(a=32879),Y(e,i),n.activeTexture(33984+r),n.bindTexture(a,e.__webglTexture),t.pixelStorei(37440,i.flipY),t.pixelStorei(37441,i.premultiplyAlpha),t.pixelStorei(3317,i.unpackAlignment),t.pixelStorei(37443,0);const l=function(t){return!o&&(t.wrapS!==u||t.wrapT!==u||t.minFilter!==p&&t.minFilter!==g)}(i)&&!1===B(i.image),c=N(i.image,l,!1,x),h=B(c)||o,d=s.convert(i.format);let m,f=s.convert(i.type),v=O(i.internalFormat,d,f);X(a,i,h);const y=i.mipmaps;if(i.isDepthTexture)v=6402,o?v=i.type===b?36012:i.type===w?33190:i.type===S?35056:33189:i.type===b&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),i.format===A&&6402===v&&i.type!==_&&i.type!==w&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),i.type=_,f=s.convert(i.type)),i.format===L&&6402===v&&(v=34041,i.type!==S&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),i.type=S,f=s.convert(i.type))),n.texImage2D(3553,0,v,c.width,c.height,0,d,f,null);else if(i.isDataTexture)if(y.length>0&&h){for(let t=0,e=y.length;t<e;t++)m=y[t],n.texImage2D(3553,t,v,m.width,m.height,0,d,f,m.data);i.generateMipmaps=!1,e.__maxMipLevel=y.length-1}else n.texImage2D(3553,0,v,c.width,c.height,0,d,f,c.data),e.__maxMipLevel=0;else if(i.isCompressedTexture){for(let t=0,e=y.length;t<e;t++)m=y[t],i.format!==E&&i.format!==T?null!==d?n.compressedTexImage2D(3553,t,v,m.width,m.height,0,m.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):n.texImage2D(3553,t,v,m.width,m.height,0,d,f,m.data);e.__maxMipLevel=y.length-1}else if(i.isDataTexture2DArray)n.texImage3D(35866,0,v,c.width,c.height,c.depth,0,d,f,c.data),e.__maxMipLevel=0;else if(i.isDataTexture3D)n.texImage3D(32879,0,v,c.width,c.height,c.depth,0,d,f,c.data),e.__maxMipLevel=0;else if(y.length>0&&h){for(let t=0,e=y.length;t<e;t++)m=y[t],n.texImage2D(3553,t,v,d,f,m);i.generateMipmaps=!1,e.__maxMipLevel=y.length-1}else n.texImage2D(3553,0,v,d,f,c),e.__maxMipLevel=0;z(i,h)&&F(a,i,c.width,c.height),e.__version=i.version,i.onUpdate&&i.onUpdate(i)}function J(e,r,a,o){const l=r.texture,c=s.convert(l.format),h=s.convert(l.type),u=O(l.internalFormat,c,h);32879===o||35866===o?n.texImage3D(o,0,u,r.width,r.height,r.depth,0,c,h,null):n.texImage2D(o,0,u,r.width,r.height,0,c,h,null),n.bindFramebuffer(36160,e),t.framebufferTexture2D(36160,a,o,i.get(l).__webglTexture,0),n.bindFramebuffer(36160,null)}function Q(e,n,i){if(t.bindRenderbuffer(36161,e),n.depthBuffer&&!n.stencilBuffer){let r=33189;if(i){const e=n.depthTexture;e&&e.isDepthTexture&&(e.type===b?r=36012:e.type===w&&(r=33190));const i=$(n);t.renderbufferStorageMultisample(36161,i,r,n.width,n.height)}else t.renderbufferStorage(36161,r,n.width,n.height);t.framebufferRenderbuffer(36160,36096,36161,e)}else if(n.depthBuffer&&n.stencilBuffer){if(i){const e=$(n);t.renderbufferStorageMultisample(36161,e,35056,n.width,n.height)}else t.renderbufferStorage(36161,34041,n.width,n.height);t.framebufferRenderbuffer(36160,33306,36161,e)}else{const e=n.texture,r=s.convert(e.format),a=s.convert(e.type),o=O(e.internalFormat,r,a);if(i){const e=$(n);t.renderbufferStorageMultisample(36161,e,o,n.width,n.height)}else t.renderbufferStorage(36161,o,n.width,n.height)}t.bindRenderbuffer(36161,null)}function K(e){const r=i.get(e),s=!0===e.isWebGLCubeRenderTarget;if(e.depthTexture){if(s)throw new Error("target.depthTexture not supported in Cube render targets");!function(e,r){if(r&&r.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(36160,e),!r.depthTexture||!r.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(r.depthTexture).__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),V(r.depthTexture,0);const s=i.get(r.depthTexture).__webglTexture;if(r.depthTexture.format===A)t.framebufferTexture2D(36160,36096,3553,s,0);else{if(r.depthTexture.format!==L)throw new Error("Unknown depthTexture format");t.framebufferTexture2D(36160,33306,3553,s,0)}}(r.__webglFramebuffer,e)}else if(s){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)n.bindFramebuffer(36160,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]=t.createRenderbuffer(),Q(r.__webglDepthbuffer[i],e,!1)}else n.bindFramebuffer(36160,r.__webglFramebuffer),r.__webglDepthbuffer=t.createRenderbuffer(),Q(r.__webglDepthbuffer,e,!1);n.bindFramebuffer(36160,null)}function $(t){return o&&t.isWebGLMultisampleRenderTarget?Math.min(R,t.samples):0}let tt=!1,et=!1;this.allocateTextureUnit=function(){const t=k;return t>=l&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+l),k+=1,t},this.resetTextureUnits=function(){k=0},this.setTexture2D=V,this.setTexture2DArray=function(t,e){const r=i.get(t);t.version>0&&r.__version!==t.version?Z(r,t,e):(n.activeTexture(33984+e),n.bindTexture(35866,r.__webglTexture))},this.setTexture3D=function(t,e){const r=i.get(t);t.version>0&&r.__version!==t.version?Z(r,t,e):(n.activeTexture(33984+e),n.bindTexture(32879,r.__webglTexture))},this.setTextureCube=W,this.setupRenderTarget=function(e){const r=e.texture,l=i.get(e),c=i.get(r);e.addEventListener("dispose",U),c.__webglTexture=t.createTexture(),c.__version=r.version,a.memory.textures++;const h=!0===e.isWebGLCubeRenderTarget,u=!0===e.isWebGLMultisampleRenderTarget,d=r.isDataTexture3D||r.isDataTexture2DArray,p=B(e)||o;if(!o||r.format!==T||r.type!==b&&r.type!==M||(r.format=E,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),h){l.__webglFramebuffer=[];for(let e=0;e<6;e++)l.__webglFramebuffer[e]=t.createFramebuffer()}else if(l.__webglFramebuffer=t.createFramebuffer(),u)if(o){l.__webglMultisampledFramebuffer=t.createFramebuffer(),l.__webglColorRenderbuffer=t.createRenderbuffer(),t.bindRenderbuffer(36161,l.__webglColorRenderbuffer);const i=s.convert(r.format),a=s.convert(r.type),o=O(r.internalFormat,i,a),c=$(e);t.renderbufferStorageMultisample(36161,c,o,e.width,e.height),n.bindFramebuffer(36160,l.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(36160,36064,36161,l.__webglColorRenderbuffer),t.bindRenderbuffer(36161,null),e.depthBuffer&&(l.__webglDepthRenderbuffer=t.createRenderbuffer(),Q(l.__webglDepthRenderbuffer,e,!0)),n.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(h){n.bindTexture(34067,c.__webglTexture),X(34067,r,p);for(let t=0;t<6;t++)J(l.__webglFramebuffer[t],e,36064,34069+t);z(r,p)&&F(34067,r,e.width,e.height),n.bindTexture(34067,null)}else{let t=3553;if(d)if(o){t=r.isDataTexture3D?32879:35866}else console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.");n.bindTexture(t,c.__webglTexture),X(t,r,p),J(l.__webglFramebuffer,e,36064,t),z(r,p)&&F(3553,r,e.width,e.height),n.bindTexture(3553,null)}e.depthBuffer&&K(e)},this.updateRenderTargetMipmap=function(t){const e=t.texture;if(z(e,B(t)||o)){const r=t.isWebGLCubeRenderTarget?34067:3553,s=i.get(e).__webglTexture;n.bindTexture(r,s),F(r,e,t.width,t.height),n.bindTexture(r,null)}},this.updateMultisampleRenderTarget=function(e){if(e.isWebGLMultisampleRenderTarget)if(o){const r=e.width,s=e.height;let a=16384;e.depthBuffer&&(a|=256),e.stencilBuffer&&(a|=1024);const o=i.get(e);n.bindFramebuffer(36008,o.__webglMultisampledFramebuffer),n.bindFramebuffer(36009,o.__webglFramebuffer),t.blitFramebuffer(0,0,r,s,0,0,r,s,a,9728),n.bindFramebuffer(36008,null),n.bindFramebuffer(36009,o.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")},this.safeSetTexture2D=function(t,e){t&&t.isWebGLRenderTarget&&(!1===tt&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),tt=!0),t=t.texture),V(t,e)},this.safeSetTextureCube=function(t,e){t&&t.isWebGLCubeRenderTarget&&(!1===et&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),et=!0),t=t.texture),W(t,e)}}function ms(t,e,n){const i=n.isWebGL2;return{convert:function(t){let n;if(t===x)return 5121;if(1017===t)return 32819;if(1018===t)return 32820;if(1019===t)return 33635;if(1010===t)return 5120;if(1011===t)return 5122;if(t===_)return 5123;if(1013===t)return 5124;if(t===w)return 5125;if(t===b)return 5126;if(t===M)return i?5131:(n=e.get("OES_texture_half_float"),null!==n?n.HALF_FLOAT_OES:null);if(1021===t)return 6406;if(t===T)return 6407;if(t===E)return 6408;if(1024===t)return 6409;if(1025===t)return 6410;if(t===A)return 6402;if(t===L)return 34041;if(1028===t)return 6403;if(1029===t)return 36244;if(1030===t)return 33319;if(1031===t)return 33320;if(1032===t)return 36248;if(1033===t)return 36249;if(t===R||t===C||t===P||t===D){if(n=e.get("WEBGL_compressed_texture_s3tc"),null===n)return null;if(t===R)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===C)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===P)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===D)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===I||t===N||t===B||t===z){if(n=e.get("WEBGL_compressed_texture_pvrtc"),null===n)return null;if(t===I)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===N)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===B)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===z)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(36196===t)return n=e.get("WEBGL_compressed_texture_etc1"),null!==n?n.COMPRESSED_RGB_ETC1_WEBGL:null;if((t===F||t===O)&&(n=e.get("WEBGL_compressed_texture_etc"),null!==n)){if(t===F)return n.COMPRESSED_RGB8_ETC2;if(t===O)return n.COMPRESSED_RGBA8_ETC2_EAC}return 37808===t||37809===t||37810===t||37811===t||37812===t||37813===t||37814===t||37815===t||37816===t||37817===t||37818===t||37819===t||37820===t||37821===t||37840===t||37841===t||37842===t||37843===t||37844===t||37845===t||37846===t||37847===t||37848===t||37849===t||37850===t||37851===t||37852===t||37853===t?(n=e.get("WEBGL_compressed_texture_astc"),null!==n?t:null):36492===t?(n=e.get("EXT_texture_compression_bptc"),null!==n?t:null):t===S?i?34042:(n=e.get("WEBGL_depth_texture"),null!==n?n.UNSIGNED_INT_24_8_WEBGL:null):void 0}}}class fs extends Kn{constructor(t=[]){super(),this.cameras=t}}fs.prototype.isArrayCamera=!0;class gs extends Ce{constructor(){super(),this.type="Group"}}gs.prototype.isGroup=!0;const vs={type:"move"};class ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Lt),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Lt),this._grip}dispatchEvent(t){return null!==this._targetRay&&this._targetRay.dispatchEvent(t),null!==this._grip&&this._grip.dispatchEvent(t),null!==this._hand&&this._hand.dispatchEvent(t),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&"visible-blurred"!==e.session.visibilityState)if(null!==a&&(i=e.getPose(t.targetRaySpace,n),null!==i&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vs))),l&&t.hand){s=!0;for(const i of t.hand.values()){const t=e.getJointPose(i,n);if(void 0===l.joints[i.jointName]){const t=new gs;t.matrixAutoUpdate=!1,t.visible=!1,l.joints[i.jointName]=t,l.add(t)}const r=l.joints[i.jointName];null!==t&&(r.matrix.fromArray(t.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.jointRadius=t.radius),r.visible=null!==t}const i=l.joints["index-finger-tip"],r=l.joints["thumb-tip"],a=i.position.distanceTo(r.position),o=.02,c=.005;l.inputState.pinching&&a>o+c?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&a<=o-c&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else null!==o&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),null!==r&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));return null!==a&&(a.visible=null!==i),null!==o&&(o.visible=null!==r),null!==l&&(l.visible=null!==s),this}}class xs extends rt{constructor(t,e){super();const n=this,i=t.state;let r=null,s=1,a=null,o="local-floor",l=null;const c=[],h=new Map,u=new Kn;u.layers.enable(1),u.viewport=new St;const d=new Kn;d.layers.enable(2),d.viewport=new St;const p=[u,d],m=new fs;m.layers.enable(1),m.layers.enable(2);let f=null,g=null;function v(t){const e=h.get(t.inputSource);e&&e.dispatchEvent({type:t.type,data:t.inputSource})}function y(){h.forEach((function(t,e){t.disconnect(e)})),h.clear(),f=null,g=null,i.bindXRFramebuffer(null),t.setRenderTarget(t.getRenderTarget()),S.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}function x(t){const e=r.inputSources;for(let t=0;t<c.length;t++)h.set(e[t],c[t]);for(let e=0;e<t.removed.length;e++){const n=t.removed[e],i=h.get(n);i&&(i.dispatchEvent({type:"disconnected",data:n}),h.delete(n))}for(let e=0;e<t.added.length;e++){const n=t.added[e],i=h.get(n);i&&i.dispatchEvent({type:"connected",data:n})}}this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let e=c[t];return void 0===e&&(e=new ys,c[t]=e),e.getTargetRaySpace()},this.getControllerGrip=function(t){let e=c[t];return void 0===e&&(e=new ys,c[t]=e),e.getGripSpace()},this.getHand=function(t){let e=c[t];return void 0===e&&(e=new ys,c[t]=e),e.getHandSpace()},this.setFramebufferScaleFactor=function(t){s=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){o=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return r},this.setSession=async function(t){if(r=t,null!==r){r.addEventListener("select",v),r.addEventListener("selectstart",v),r.addEventListener("selectend",v),r.addEventListener("squeeze",v),r.addEventListener("squeezestart",v),r.addEventListener("squeezeend",v),r.addEventListener("end",y),r.addEventListener("inputsourceschange",x);const t=e.getContextAttributes();!0!==t.xrCompatible&&await e.makeXRCompatible();const i={antialias:t.antialias,alpha:t.alpha,depth:t.depth,stencil:t.stencil,framebufferScaleFactor:s},l=new XRWebGLLayer(r,e,i);r.updateRenderState({baseLayer:l}),a=await r.requestReferenceSpace(o),S.setContext(r),S.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};const _=new Lt,w=new Lt;function b(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.getCamera=function(t){m.near=d.near=u.near=t.near,m.far=d.far=u.far=t.far,f===m.near&&g===m.far||(r.updateRenderState({depthNear:m.near,depthFar:m.far}),f=m.near,g=m.far);const e=t.parent,n=m.cameras;b(m,e);for(let t=0;t<n.length;t++)b(n[t],e);t.matrixWorld.copy(m.matrixWorld),t.matrix.copy(m.matrix),t.matrix.decompose(t.position,t.quaternion,t.scale);const i=t.children;for(let t=0,e=i.length;t<e;t++)i[t].updateMatrixWorld(!0);return 2===n.length?function(t,e,n){_.setFromMatrixPosition(e.matrixWorld),w.setFromMatrixPosition(n.matrixWorld);const i=_.distanceTo(w),r=e.projectionMatrix.elements,s=n.projectionMatrix.elements,a=r[14]/(r[10]-1),o=r[14]/(r[10]+1),l=(r[9]+1)/r[5],c=(r[9]-1)/r[5],h=(r[8]-1)/r[0],u=(s[8]+1)/s[0],d=a*h,p=a*u,m=i/(-h+u),f=m*-h;e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(f),t.translateZ(m),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert();const g=a+m,v=o+m,y=d-f,x=p+(i-f),b=l*o/v*g,M=c*o/v*g;t.projectionMatrix.makePerspective(y,x,b,M,g,v)}(m,u,d):m.projectionMatrix.copy(u.projectionMatrix),m};let M=null;const S=new oi;S.setAnimationLoop((function(t,e){if(l=e.getViewerPose(a),null!==l){const t=l.views,e=r.renderState.baseLayer;i.bindXRFramebuffer(e.framebuffer);let n=!1;t.length!==m.cameras.length&&(m.cameras.length=0,n=!0);for(let i=0;i<t.length;i++){const r=t[i],s=e.getViewport(r),a=p[i];a.matrix.fromArray(r.transform.matrix),a.projectionMatrix.fromArray(r.projectionMatrix),a.viewport.set(s.x,s.y,s.width,s.height),0===i&&m.matrix.copy(a.matrix),!0===n&&m.cameras.push(a)}}const n=r.inputSources;for(let t=0;t<c.length;t++){const i=c[t],r=n[t];i.update(r,e,a)}M&&M(t,e)})),this.setAnimationLoop=function(t){M=t},this.dispose=function(){}}}function _s(t){function e(e,n){e.opacity.value=n.opacity,n.color&&e.diffuse.value.copy(n.color),n.emissive&&e.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity),n.map&&(e.map.value=n.map),n.alphaMap&&(e.alphaMap.value=n.alphaMap),n.specularMap&&(e.specularMap.value=n.specularMap);const i=t.get(n).envMap;if(i){e.envMap.value=i,e.flipEnvMap.value=i.isCubeTexture&&i._needsFlipEnvMap?-1:1,e.reflectivity.value=n.reflectivity,e.refractionRatio.value=n.refractionRatio;const r=t.get(i).__maxMipLevel;void 0!==r&&(e.maxMipLevel.value=r)}let r,s;n.lightMap&&(e.lightMap.value=n.lightMap,e.lightMapIntensity.value=n.lightMapIntensity),n.aoMap&&(e.aoMap.value=n.aoMap,e.aoMapIntensity.value=n.aoMapIntensity),n.map?r=n.map:n.specularMap?r=n.specularMap:n.displacementMap?r=n.displacementMap:n.normalMap?r=n.normalMap:n.bumpMap?r=n.bumpMap:n.roughnessMap?r=n.roughnessMap:n.metalnessMap?r=n.metalnessMap:n.alphaMap?r=n.alphaMap:n.emissiveMap?r=n.emissiveMap:n.clearcoatMap?r=n.clearcoatMap:n.clearcoatNormalMap?r=n.clearcoatNormalMap:n.clearcoatRoughnessMap&&(r=n.clearcoatRoughnessMap),void 0!==r&&(r.isWebGLRenderTarget&&(r=r.texture),!0===r.matrixAutoUpdate&&r.updateMatrix(),e.uvTransform.value.copy(r.matrix)),n.aoMap?s=n.aoMap:n.lightMap&&(s=n.lightMap),void 0!==s&&(s.isWebGLRenderTarget&&(s=s.texture),!0===s.matrixAutoUpdate&&s.updateMatrix(),e.uv2Transform.value.copy(s.matrix))}function n(e,n){e.roughness.value=n.roughness,e.metalness.value=n.metalness,n.roughnessMap&&(e.roughnessMap.value=n.roughnessMap),n.metalnessMap&&(e.metalnessMap.value=n.metalnessMap),n.emissiveMap&&(e.emissiveMap.value=n.emissiveMap),n.bumpMap&&(e.bumpMap.value=n.bumpMap,e.bumpScale.value=n.bumpScale,1===n.side&&(e.bumpScale.value*=-1)),n.normalMap&&(e.normalMap.value=n.normalMap,e.normalScale.value.copy(n.normalScale),1===n.side&&e.normalScale.value.negate()),n.displacementMap&&(e.displacementMap.value=n.displacementMap,e.displacementScale.value=n.displacementScale,e.displacementBias.value=n.displacementBias);t.get(n).envMap&&(e.envMapIntensity.value=n.envMapIntensity)}return{refreshFogUniforms:function(t,e){t.fogColor.value.copy(e.color),e.isFog?(t.fogNear.value=e.near,t.fogFar.value=e.far):e.isFogExp2&&(t.fogDensity.value=e.density)},refreshMaterialUniforms:function(t,i,r,s){i.isMeshBasicMaterial?e(t,i):i.isMeshLambertMaterial?(e(t,i),function(t,e){e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap)}(t,i)):i.isMeshToonMaterial?(e(t,i),function(t,e){e.gradientMap&&(t.gradientMap.value=e.gradientMap);e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap);e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshPhongMaterial?(e(t,i),function(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4),e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap);e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshStandardMaterial?(e(t,i),i.isMeshPhysicalMaterial?function(t,e){n(t,e),t.reflectivity.value=e.reflectivity,t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.sheen&&t.sheen.value.copy(e.sheen);e.clearcoatMap&&(t.clearcoatMap.value=e.clearcoatMap);e.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=e.clearcoatRoughnessMap);e.clearcoatNormalMap&&(t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),t.clearcoatNormalMap.value=e.clearcoatNormalMap,1===e.side&&t.clearcoatNormalScale.value.negate());t.transmission.value=e.transmission,e.transmissionMap&&(t.transmissionMap.value=e.transmissionMap)}(t,i):n(t,i)):i.isMeshMatcapMaterial?(e(t,i),function(t,e){e.matcap&&(t.matcap.value=e.matcap);e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshDepthMaterial?(e(t,i),function(t,e){e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isMeshDistanceMaterial?(e(t,i),function(t,e){e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias);t.referencePosition.value.copy(e.referencePosition),t.nearDistance.value=e.nearDistance,t.farDistance.value=e.farDistance}(t,i)):i.isMeshNormalMaterial?(e(t,i),function(t,e){e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1));e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate());e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(t,i)):i.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity}(t,i),i.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(t,i)):i.isPointsMaterial?function(t,e,n,i){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*n,t.scale.value=.5*i,e.map&&(t.map.value=e.map);e.alphaMap&&(t.alphaMap.value=e.alphaMap);let r;e.map?r=e.map:e.alphaMap&&(r=e.alphaMap);void 0!==r&&(!0===r.matrixAutoUpdate&&r.updateMatrix(),t.uvTransform.value.copy(r.matrix))}(t,i,r,s):i.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,e.map&&(t.map.value=e.map);e.alphaMap&&(t.alphaMap.value=e.alphaMap);let n;e.map?n=e.map:e.alphaMap&&(n=e.alphaMap);void 0!==n&&(!0===n.matrixAutoUpdate&&n.updateMatrix(),t.uvTransform.value.copy(n.matrix))}(t,i):i.isShadowMaterial?(t.color.value.copy(i.color),t.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ws(t){const e=void 0!==(t=t||{}).canvas?t.canvas:function(){const t=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return t.style.display="block",t}(),n=void 0!==t.context?t.context:null,i=void 0!==t.alpha&&t.alpha,r=void 0===t.depth||t.depth,s=void 0===t.stencil||t.stencil,a=void 0!==t.antialias&&t.antialias,o=void 0===t.premultipliedAlpha||t.premultipliedAlpha,l=void 0!==t.preserveDrawingBuffer&&t.preserveDrawingBuffer,c=void 0!==t.powerPreference?t.powerPreference:"default",h=void 0!==t.failIfMajorPerformanceCaveat&&t.failIfMajorPerformanceCaveat;let u=null,d=null;const p=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=X,this.physicallyCorrectLights=!1,this.toneMapping=0,this.toneMappingExposure=1;const f=this;let g=!1,v=0,y=0,_=null,w=-1,S=null;const T=new St,A=new St;let L=null,R=e.width,C=e.height,P=1,D=null,I=null;const N=new St(0,0,R,C),B=new St(0,0,R,C);let z=!1;const F=new ai;let O=!1,H=!1;const G=new se,U=new Lt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function V(){return null===_?P:1}let W,j,q,Y,Z,J,Q,K,$,tt,et,nt,it,rt,st,at,ot,lt,ct,ht,ut,dt,pt=n;function ft(t,n){for(let i=0;i<t.length;i++){const r=t[i],s=e.getContext(r,n);if(null!==s)return s}return null}try{const t={alpha:i,depth:r,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",_t,!1),null===pt){const e=["webgl2","webgl","experimental-webgl"];if(!0===f.isWebGL1Renderer&&e.shift(),pt=ft(e,t),null===pt)throw ft(e)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}void 0===pt.getShaderPrecisionFormat&&(pt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}function gt(){W=new xi(pt),j=new gi(pt,W,t),W.init(j),ut=new ms(pt,W,j),q=new ds(pt,W,j),Y=new bi(pt),Z=new Kr,J=new ps(pt,W,q,Z,j,ut,Y),Q=new yi(f),K=new li(pt,j),dt=new mi(pt,W,K,j),$=new _i(pt,K,Y,dt),tt=new Ei(pt,$,K,Y),lt=new Ti(pt),st=new vi(Z),et=new Qr(f,Q,W,j,dt,st),nt=new _s(Z),it=new ns(Z),rt=new ls(W,j),ot=new pi(f,Q,q,tt,o),at=new us(f,tt,j),ct=new fi(pt,W,Y,j),ht=new wi(pt,W,Y,j),Y.programs=et.programs,f.capabilities=j,f.extensions=W,f.properties=Z,f.renderLists=it,f.shadowMap=at,f.state=q,f.info=Y}gt();const yt=new xs(f,pt);function xt(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const t=Y.autoReset,e=at.enabled,n=at.autoUpdate,i=at.needsUpdate,r=at.type;gt(),Y.autoReset=t,at.enabled=e,at.autoUpdate=n,at.needsUpdate=i,at.type=r}function wt(t){const e=t.target;e.removeEventListener("dispose",wt),function(t){(function(t){const e=Z.get(t).programs;void 0!==e&&e.forEach((function(t){et.releaseProgram(t)}))})(t),Z.remove(t)}(e)}this.xr=yt,this.getContext=function(){return pt},this.getContextAttributes=function(){return pt.getContextAttributes()},this.forceContextLoss=function(){const t=W.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){const t=W.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(t){void 0!==t&&(P=t,this.setSize(R,C,!1))},this.getSize=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),t=new vt),t.set(R,C)},this.setSize=function(t,n,i){yt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(R=t,C=n,e.width=Math.floor(t*P),e.height=Math.floor(n*P),!1!==i&&(e.style.width=t+"px",e.style.height=n+"px"),this.setViewport(0,0,t,n))},this.getDrawingBufferSize=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),t=new vt),t.set(R*P,C*P).floor()},this.setDrawingBufferSize=function(t,n,i){R=t,C=n,P=i,e.width=Math.floor(t*i),e.height=Math.floor(n*i),this.setViewport(0,0,t,n)},this.getCurrentViewport=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),t=new St),t.copy(T)},this.getViewport=function(t){return t.copy(N)},this.setViewport=function(t,e,n,i){t.isVector4?N.set(t.x,t.y,t.z,t.w):N.set(t,e,n,i),q.viewport(T.copy(N).multiplyScalar(P).floor())},this.getScissor=function(t){return t.copy(B)},this.setScissor=function(t,e,n,i){t.isVector4?B.set(t.x,t.y,t.z,t.w):B.set(t,e,n,i),q.scissor(A.copy(B).multiplyScalar(P).floor())},this.getScissorTest=function(){return z},this.setScissorTest=function(t){q.setScissorTest(z=t)},this.setOpaqueSort=function(t){D=t},this.setTransparentSort=function(t){I=t},this.getClearColor=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),t=new tn),t.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(t,e,n){let i=0;(void 0===t||t)&&(i|=16384),(void 0===e||e)&&(i|=256),(void 0===n||n)&&(i|=1024),pt.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",_t,!1),it.dispose(),rt.dispose(),Z.dispose(),Q.dispose(),tt.dispose(),dt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Mt),yt.removeEventListener("sessionend",Tt),Et.stop()},this.renderBufferImmediate=function(t,e){dt.initAttributes();const n=Z.get(t);t.hasPositions&&!n.position&&(n.position=pt.createBuffer()),t.hasNormals&&!n.normal&&(n.normal=pt.createBuffer()),t.hasUvs&&!n.uv&&(n.uv=pt.createBuffer()),t.hasColors&&!n.color&&(n.color=pt.createBuffer());const i=e.getAttributes();t.hasPositions&&(pt.bindBuffer(34962,n.position),pt.bufferData(34962,t.positionArray,35048),dt.enableAttribute(i.position),pt.vertexAttribPointer(i.position,3,5126,!1,0,0)),t.hasNormals&&(pt.bindBuffer(34962,n.normal),pt.bufferData(34962,t.normalArray,35048),dt.enableAttribute(i.normal),pt.vertexAttribPointer(i.normal,3,5126,!1,0,0)),t.hasUvs&&(pt.bindBuffer(34962,n.uv),pt.bufferData(34962,t.uvArray,35048),dt.enableAttribute(i.uv),pt.vertexAttribPointer(i.uv,2,5126,!1,0,0)),t.hasColors&&(pt.bindBuffer(34962,n.color),pt.bufferData(34962,t.colorArray,35048),dt.enableAttribute(i.color),pt.vertexAttribPointer(i.color,3,5126,!1,0,0)),dt.disableUnusedAttributes(),pt.drawArrays(4,0,t.count),t.count=0},this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=k);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=It(t,e,i,r);q.setMaterial(i,a);let l=n.index;const c=n.attributes.position;if(null===l){if(void 0===c||0===c.count)return}else if(0===l.count)return;let h,u=1;!0===i.wireframe&&(l=$.getWireframeAttribute(n),u=2),(i.morphTargets||i.morphNormals)&&lt.update(r,n,i,o),dt.setup(r,i,o,n,l);let d=ct;null!==l&&(h=K.get(l),d=ht,d.setIndex(h));const p=null!==l?l.count:c.count,m=n.drawRange.start*u,f=n.drawRange.count*u,g=null!==s?s.start*u:0,v=null!==s?s.count*u:1/0,y=Math.max(m,g),x=Math.min(p,m+f,g+v)-1,_=Math.max(0,x-y+1);if(0!==_){if(r.isMesh)!0===i.wireframe?(q.setLineWidth(i.wireframeLinewidth*V()),d.setMode(1)):d.setMode(4);else if(r.isLine){let t=i.linewidth;void 0===t&&(t=1),q.setLineWidth(t*V()),r.isLineSegments?d.setMode(1):r.isLineLoop?d.setMode(2):d.setMode(3)}else r.isPoints?d.setMode(0):r.isSprite&&d.setMode(4);if(r.isInstancedMesh)d.renderInstances(y,_,r.count);else if(n.isInstancedBufferGeometry){const t=Math.min(n.instanceCount,n._maxInstanceCount);d.renderInstances(y,_,t)}else d.render(y,_)}},this.compile=function(t,e){d=rt.get(t),d.init(),t.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(d.pushLight(t),t.castShadow&&d.pushShadow(t))})),d.setupLights(),t.traverse((function(e){const n=e.material;if(n)if(Array.isArray(n))for(let i=0;i<n.length;i++){Pt(n[i],t,e)}else Pt(n,t,e)}))};let bt=null;function Mt(){Et.stop()}function Tt(){Et.start()}const Et=new oi;function At(t,e,n,i){if(!1===t.visible)return;if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)d.pushLight(t),t.castShadow&&d.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||F.intersectsSprite(t)){i&&U.setFromMatrixPosition(t.matrixWorld).applyMatrix4(G);const e=tt.update(t),r=t.material;r.visible&&u.push(t,e,r,n,U.z,null)}}else if(t.isImmediateRenderObject)i&&U.setFromMatrixPosition(t.matrixWorld).applyMatrix4(G),u.push(t,null,t.material,n,U.z,null);else if((t.isMesh||t.isLine||t.isPoints)&&(t.isSkinnedMesh&&t.skeleton.frame!==Y.render.frame&&(t.skeleton.update(),t.skeleton.frame=Y.render.frame),!t.frustumCulled||F.intersectsObject(t))){i&&U.setFromMatrixPosition(t.matrixWorld).applyMatrix4(G);const e=tt.update(t),r=t.material;if(Array.isArray(r)){const i=e.groups;for(let s=0,a=i.length;s<a;s++){const a=i[s],o=r[a.materialIndex];o&&o.visible&&u.push(t,e,o,n,U.z,a)}}else r.visible&&u.push(t,e,r,n,U.z,null)}const r=t.children;for(let t=0,s=r.length;t<s;t++)At(r[t],e,n,i)}function Rt(t,e,n){const i=!0===e.isScene?e.overrideMaterial:null;for(let r=0,s=t.length;r<s;r++){const s=t[r],a=s.object,o=s.geometry,l=null===i?s.material:i,c=s.group;if(n.isArrayCamera){const t=n.cameras;for(let n=0,i=t.length;n<i;n++){const i=t[n];a.layers.test(i.layers)&&(q.viewport(T.copy(i.viewport)),d.setupLightsView(i),Ct(a,e,i,o,l,c))}}else Ct(a,e,n,o,l,c)}}function Ct(t,e,n,i,r,s){if(t.onBeforeRender(f,e,n,i,r,s),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),t.isImmediateRenderObject){const i=It(n,e,r,t);q.setMaterial(r),dt.reset(),function(t,e){t.render((function(t){f.renderBufferImmediate(t,e)}))}(t,i)}else f.renderBufferDirect(n,e,i,r,t,s);t.onAfterRender(f,e,n,i,r,s)}function Pt(t,e,n){!0!==e.isScene&&(e=k);const i=Z.get(t),r=d.state.lights,s=d.state.shadowsArray,a=r.state.version,o=et.getParameters(t,r.state,s,e,n),l=et.getProgramCacheKey(o);let c=i.programs;i.environment=t.isMeshStandardMaterial?e.environment:null,i.fog=e.fog,i.envMap=Q.get(t.envMap||i.environment),void 0===c&&(t.addEventListener("dispose",wt),c=new Map,i.programs=c);let h=c.get(l);if(void 0!==h){if(i.currentProgram===h&&i.lightsStateVersion===a)return Dt(t,o),h}else o.uniforms=et.getUniforms(t),t.onBuild(o,f),t.onBeforeCompile(o,f),h=et.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(u.clippingPlanes=st.uniform),Dt(t,o),i.needsLights=function(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&!0===t.lights}(t),i.lightsStateVersion=a,i.needsLights&&(u.ambientLightColor.value=r.state.ambient,u.lightProbe.value=r.state.probe,u.directionalLights.value=r.state.directional,u.directionalLightShadows.value=r.state.directionalShadow,u.spotLights.value=r.state.spot,u.spotLightShadows.value=r.state.spotShadow,u.rectAreaLights.value=r.state.rectArea,u.ltc_1.value=r.state.rectAreaLTC1,u.ltc_2.value=r.state.rectAreaLTC2,u.pointLights.value=r.state.point,u.pointLightShadows.value=r.state.pointShadow,u.hemisphereLights.value=r.state.hemi,u.directionalShadowMap.value=r.state.directionalShadowMap,u.directionalShadowMatrix.value=r.state.directionalShadowMatrix,u.spotShadowMap.value=r.state.spotShadowMap,u.spotShadowMatrix.value=r.state.spotShadowMatrix,u.pointShadowMap.value=r.state.pointShadowMap,u.pointShadowMatrix.value=r.state.pointShadowMatrix);const p=h.getUniforms(),m=Cr.seqWithValue(p.seq,u);return i.currentProgram=h,i.uniformsList=m,h}function Dt(t,e){const n=Z.get(t);n.outputEncoding=e.outputEncoding,n.instancing=e.instancing,n.numClippingPlanes=e.numClippingPlanes,n.numIntersection=e.numClipIntersection,n.vertexAlphas=e.vertexAlphas}function It(t,e,n,i){!0!==e.isScene&&(e=k),J.resetTextureUnits();const r=e.fog,s=n.isMeshStandardMaterial?e.environment:null,a=null===_?f.outputEncoding:_.texture.encoding,o=Q.get(n.envMap||s),l=!0===n.vertexColors&&i.geometry&&i.geometry.attributes.color&&4===i.geometry.attributes.color.itemSize,c=Z.get(n),h=d.state.lights;if(!0===O&&(!0===H||t!==S)){const e=t===S&&n.id===w;st.setState(n,t,e)}let u=!1;n.version===c.__version?c.needsLights&&c.lightsStateVersion!==h.state.version||c.outputEncoding!==a||i.isInstancedMesh&&!1===c.instancing?u=!0:i.isInstancedMesh||!0!==c.instancing?c.envMap!==o||n.fog&&c.fog!==r?u=!0:void 0===c.numClippingPlanes||c.numClippingPlanes===st.numPlanes&&c.numIntersection===st.numIntersection?c.vertexAlphas!==l&&(u=!0):u=!0:u=!0:(u=!0,c.__version=n.version);let p=c.currentProgram;!0===u&&(p=Pt(n,e,i));let m=!1,g=!1,v=!1;const y=p.getUniforms(),x=c.uniforms;if(q.useProgram(p.program)&&(m=!0,g=!0,v=!0),n.id!==w&&(w=n.id,g=!0),m||S!==t){if(y.setValue(pt,"projectionMatrix",t.projectionMatrix),j.logarithmicDepthBuffer&&y.setValue(pt,"logDepthBufFC",2/(Math.log(t.far+1)/Math.LN2)),S!==t&&(S=t,g=!0,v=!0),n.isShaderMaterial||n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshStandardMaterial||n.envMap){const e=y.map.cameraPosition;void 0!==e&&e.setValue(pt,U.setFromMatrixPosition(t.matrixWorld))}(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial)&&y.setValue(pt,"isOrthographic",!0===t.isOrthographicCamera),(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial||n.isShadowMaterial||n.skinning)&&y.setValue(pt,"viewMatrix",t.matrixWorldInverse)}if(n.skinning){y.setOptional(pt,i,"bindMatrix"),y.setOptional(pt,i,"bindMatrixInverse");const t=i.skeleton;if(t){const e=t.bones;if(j.floatVertexTextures){if(null===t.boneTexture){let n=Math.sqrt(4*e.length);n=mt(n),n=Math.max(n,4);const i=new Float32Array(n*n*4);i.set(t.boneMatrices);const r=new ii(i,n,n,E,b);t.boneMatrices=i,t.boneTexture=r,t.boneTextureSize=n}y.setValue(pt,"boneTexture",t.boneTexture,J),y.setValue(pt,"boneTextureSize",t.boneTextureSize)}else y.setOptional(pt,t,"boneMatrices")}}var M,T;return(g||c.receiveShadow!==i.receiveShadow)&&(c.receiveShadow=i.receiveShadow,y.setValue(pt,"receiveShadow",i.receiveShadow)),g&&(y.setValue(pt,"toneMappingExposure",f.toneMappingExposure),c.needsLights&&(T=v,(M=x).ambientLightColor.needsUpdate=T,M.lightProbe.needsUpdate=T,M.directionalLights.needsUpdate=T,M.directionalLightShadows.needsUpdate=T,M.pointLights.needsUpdate=T,M.pointLightShadows.needsUpdate=T,M.spotLights.needsUpdate=T,M.spotLightShadows.needsUpdate=T,M.rectAreaLights.needsUpdate=T,M.hemisphereLights.needsUpdate=T),r&&n.fog&&nt.refreshFogUniforms(x,r),nt.refreshMaterialUniforms(x,n,P,C),Cr.upload(pt,c.uniformsList,x,J)),n.isShaderMaterial&&!0===n.uniformsNeedUpdate&&(Cr.upload(pt,c.uniformsList,x,J),n.uniformsNeedUpdate=!1),n.isSpriteMaterial&&y.setValue(pt,"center",i.center),y.setValue(pt,"modelViewMatrix",i.modelViewMatrix),y.setValue(pt,"normalMatrix",i.normalMatrix),y.setValue(pt,"modelMatrix",i.matrixWorld),p}Et.setAnimationLoop((function(t){bt&&bt(t)})),"undefined"!=typeof window&&Et.setContext(window),this.setAnimationLoop=function(t){bt=t,yt.setAnimationLoop(t),null===t?Et.stop():Et.start()},yt.addEventListener("sessionstart",Mt),yt.addEventListener("sessionend",Tt),this.render=function(t,e){let n,i;if(void 0!==arguments[2]&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),n=arguments[2]),void 0!==arguments[3]&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),i=arguments[3]),void 0!==e&&!0!==e.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===g)return;!0===t.autoUpdate&&t.updateMatrixWorld(),null===e.parent&&e.updateMatrixWorld(),!0===yt.enabled&&!0===yt.isPresenting&&(e=yt.getCamera(e)),!0===t.isScene&&t.onBeforeRender(f,t,e,n||_),d=rt.get(t,m.length),d.init(),m.push(d),G.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),F.setFromProjectionMatrix(G),H=this.localClippingEnabled,O=st.init(this.clippingPlanes,H,e),u=it.get(t,p.length),u.init(),p.push(u),At(t,e,0,f.sortObjects),u.finish(),!0===f.sortObjects&&u.sort(D,I),!0===O&&st.beginShadows();const r=d.state.shadowsArray;at.render(r,t,e),d.setupLights(),d.setupLightsView(e),!0===O&&st.endShadows(),!0===this.info.autoReset&&this.info.reset(),void 0!==n&&this.setRenderTarget(n),ot.render(u,t,e,i);const s=u.opaque,a=u.transparent;s.length>0&&Rt(s,t,e),a.length>0&&Rt(a,t,e),null!==_&&(J.updateRenderTargetMipmap(_),J.updateMultisampleRenderTarget(_)),!0===t.isScene&&t.onAfterRender(f,t,e),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1),dt.resetDefaultState(),w=-1,S=null,m.pop(),d=m.length>0?m[m.length-1]:null,p.pop(),u=p.length>0?p[p.length-1]:null},this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return _},this.setRenderTarget=function(t,e=0,n=0){_=t,v=e,y=n,t&&void 0===Z.get(t).__webglFramebuffer&&J.setupRenderTarget(t);let i=null,r=!1,s=!1;if(t){const n=t.texture;(n.isDataTexture3D||n.isDataTexture2DArray)&&(s=!0);const a=Z.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(i=a[e],r=!0):i=t.isWebGLMultisampleRenderTarget?Z.get(t).__webglMultisampledFramebuffer:a,T.copy(t.viewport),A.copy(t.scissor),L=t.scissorTest}else T.copy(N).multiplyScalar(P).floor(),A.copy(B).multiplyScalar(P).floor(),L=z;if(q.bindFramebuffer(36160,i),q.viewport(T),q.scissor(A),q.setScissorTest(L),r){const i=Z.get(t.texture);pt.framebufferTexture2D(36160,36064,34069+e,i.__webglTexture,n)}else if(s){const i=Z.get(t.texture),r=e||0;pt.framebufferTextureLayer(36160,36064,i.__webglTexture,n||0,r)}},this.readRenderTargetPixels=function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=Z.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){q.bindFramebuffer(36160,o);try{const a=t.texture,o=a.format,l=a.type;if(o!==E&&ut.convert(o)!==pt.getParameter(35739))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");const c=l===M&&(W.has("EXT_color_buffer_half_float")||j.isWebGL2&&W.has("EXT_color_buffer_float"));if(!(l===x||ut.convert(l)===pt.getParameter(35738)||l===b&&(j.isWebGL2||W.has("OES_texture_float")||W.has("WEBGL_color_buffer_float"))||c))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");36053===pt.checkFramebufferStatus(36160)?e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r&&pt.readPixels(e,n,i,r,ut.convert(o),ut.convert(l),s):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const t=null!==_?Z.get(_).__webglFramebuffer:null;q.bindFramebuffer(36160,t)}}},this.copyFramebufferToTexture=function(t,e,n=0){const i=Math.pow(2,-n),r=Math.floor(e.image.width*i),s=Math.floor(e.image.height*i),a=ut.convert(e.format);J.setTexture2D(e,0),pt.copyTexImage2D(3553,n,a,t.x,t.y,r,s,0),q.unbindTexture()},this.copyTextureToTexture=function(t,e,n,i=0){const r=e.image.width,s=e.image.height,a=ut.convert(n.format),o=ut.convert(n.type);J.setTexture2D(n,0),pt.pixelStorei(37440,n.flipY),pt.pixelStorei(37441,n.premultiplyAlpha),pt.pixelStorei(3317,n.unpackAlignment),e.isDataTexture?pt.texSubImage2D(3553,i,t.x,t.y,r,s,a,o,e.image.data):e.isCompressedTexture?pt.compressedTexSubImage2D(3553,i,t.x,t.y,e.mipmaps[0].width,e.mipmaps[0].height,a,e.mipmaps[0].data):pt.texSubImage2D(3553,i,t.x,t.y,a,o,e.image),0===i&&n.generateMipmaps&&pt.generateMipmap(3553),q.unbindTexture()},this.copyTextureToTexture3D=function(t,e,n,i,r=0){if(f.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");const{width:s,height:a,data:o}=n.image,l=ut.convert(i.format),c=ut.convert(i.type);let h;if(i.isDataTexture3D)J.setTexture3D(i,0),h=32879;else{if(!i.isDataTexture2DArray)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");J.setTexture2DArray(i,0),h=35866}pt.pixelStorei(37440,i.flipY),pt.pixelStorei(37441,i.premultiplyAlpha),pt.pixelStorei(3317,i.unpackAlignment);const u=pt.getParameter(3314),d=pt.getParameter(32878),p=pt.getParameter(3316),m=pt.getParameter(3315),g=pt.getParameter(32877);pt.pixelStorei(3314,s),pt.pixelStorei(32878,a),pt.pixelStorei(3316,t.min.x),pt.pixelStorei(3315,t.min.y),pt.pixelStorei(32877,t.min.z),pt.texSubImage3D(h,r,e.x,e.y,e.z,t.max.x-t.min.x+1,t.max.y-t.min.y+1,t.max.z-t.min.z+1,l,c,o),pt.pixelStorei(3314,u),pt.pixelStorei(32878,d),pt.pixelStorei(3316,p),pt.pixelStorei(3315,m),pt.pixelStorei(32877,g),0===r&&i.generateMipmaps&&pt.generateMipmap(h),q.unbindTexture()},this.initTexture=function(t){J.setTexture2D(t,0),q.unbindTexture()},this.resetState=function(){v=0,y=0,_=null,q.reset(),dt.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class bs extends ws{}bs.prototype.isWebGL1Renderer=!0;class Ms{constructor(t,e=25e-5){this.name="",this.color=new tn(t),this.density=e}clone(){return new Ms(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}Ms.prototype.isFogExp2=!0;class Ss{constructor(t,e=1,n=1e3){this.name="",this.color=new tn(t),this.near=e,this.far=n}clone(){return new Ss(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}Ss.prototype.isFog=!0;class Ts extends Ce{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.autoUpdate=t.autoUpdate,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return null!==this.background&&(e.object.background=this.background.toJSON(t)),null!==this.environment&&(e.object.environment=this.environment.toJSON(t)),null!==this.fog&&(e.object.fog=this.fog.toJSON()),e}}Ts.prototype.isScene=!0;class Es{constructor(t,e){this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.usage=et,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=ct(),this.onUploadCallback=function(){}}set needsUpdate(t){!0===t&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=ct()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new Es(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=ct()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}Es.prototype.isInterleavedBuffer=!0;const As=new Lt;class Ls{constructor(t,e,n,i){this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=!0===i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)As.x=this.getX(e),As.y=this.getY(e),As.z=this.getZ(e),As.applyMatrix4(t),this.setXYZ(e,As.x,As.y,As.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)As.x=this.getX(e),As.y=this.getY(e),As.z=this.getZ(e),As.applyNormalMatrix(t),this.setXYZ(e,As.x,As.y,As.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)As.x=this.getX(e),As.y=this.getY(e),As.z=this.getZ(e),As.transformDirection(t),this.setXYZ(e,As.x,As.y,As.z);return this}setX(t,e){return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){return this.data.array[t*this.data.stride+this.offset]}getY(t){return this.data.array[t*this.data.stride+this.offset+1]}getZ(t){return this.data.array[t*this.data.stride+this.offset+2]}getW(t){return this.data.array[t*this.data.stride+this.offset+3]}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ls(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}Ls.prototype.isInterleavedBufferAttribute=!0;class Rs extends Xe{constructor(t){super(),this.type="SpriteMaterial",this.color=new tn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this}}let Cs;Rs.prototype.isSpriteMaterial=!0;const Ps=new Lt,Ds=new Lt,Is=new Lt,Ns=new vt,Bs=new vt,zs=new se,Fs=new Lt,Os=new Lt,Hs=new Lt,Gs=new vt,Us=new vt,ks=new vt;class Vs extends Ce{constructor(t){if(super(),this.type="Sprite",void 0===Cs){Cs=new En;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new Es(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Ls(e,3,0,!1)),Cs.setAttribute("uv",new Ls(e,2,3,!1))}this.geometry=Cs,this.material=void 0!==t?t:new Rs,this.center=new vt(.5,.5)}raycast(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),zs.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&Ds.multiplyScalar(-Is.z);const n=this.material.rotation;let i,r;0!==n&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;Ws(Fs.set(-.5,-.5,0),Is,s,Ds,i,r),Ws(Os.set(.5,-.5,0),Is,s,Ds,i,r),Ws(Hs.set(.5,.5,0),Is,s,Ds,i,r),Gs.set(0,0),Us.set(1,0),ks.set(1,1);let a=t.ray.intersectTriangle(Fs,Os,Hs,!1,Ps);if(null===a&&(Ws(Os.set(-.5,.5,0),Is,s,Ds,i,r),Us.set(0,1),a=t.ray.intersectTriangle(Fs,Hs,Os,!1,Ps),null===a))return;const o=t.ray.origin.distanceTo(Ps);o<t.near||o>t.far||e.push({distance:o,point:Ps.clone(),uv:je.getUV(Ps,Fs,Os,Hs,Gs,Us,ks,new vt),face:null,object:this})}copy(t){return super.copy(t),void 0!==t.center&&this.center.copy(t.center),this.material=t.material,this}}function Ws(t,e,n,i,r,s){Ns.subVectors(t,n).addScalar(.5).multiply(i),void 0!==r?(Bs.x=s*Ns.x-r*Ns.y,Bs.y=r*Ns.x+s*Ns.y):Bs.copy(Ns),t.copy(e),t.x+=Bs.x,t.y+=Bs.y,t.applyMatrix4(zs)}Vs.prototype.isSprite=!0;const js=new Lt,qs=new Lt;class Xs extends Ce{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let t=0,n=e.length;t<n;t++){const n=e[t];this.addLevel(n.object.clone(),n.distance)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0){e=Math.abs(e);const n=this.levels;let i;for(i=0;i<n.length&&!(e<n[i].distance);i++);return n.splice(i,0,{distance:e,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i&&!(t<e[n].distance);n++);return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){js.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(js);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){js.setFromMatrixPosition(t.matrixWorld),qs.setFromMatrixPosition(this.matrixWorld);const n=js.distanceTo(qs)/t.zoom;let i,r;for(e[0].object.visible=!0,i=1,r=e.length;i<r&&n>=e[i].distance;i++)e[i-1].object.visible=!1,e[i].object.visible=!0;for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);!1===this.autoUpdate&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let t=0,i=n.length;t<i;t++){const i=n[t];e.object.levels.push({object:i.object.uuid,distance:i.distance})}return e}}const Ys=new Lt,Zs=new St,Js=new St,Qs=new Lt,Ks=new se;class $s extends Wn{constructor(t,e){super(t,e),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new se,this.bindMatrixInverse=new se}copy(t){return super.copy(t),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this}bind(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new St,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.x=e.getX(n),t.y=e.getY(n),t.z=e.getZ(n),t.w=e.getW(n);const i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),"attached"===this.bindMode?this.bindMatrixInverse.copy(this.matrixWorld).invert():"detached"===this.bindMode?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(t,e){const n=this.skeleton,i=this.geometry;Zs.fromBufferAttribute(i.attributes.skinIndex,t),Js.fromBufferAttribute(i.attributes.skinWeight,t),Ys.fromBufferAttribute(i.attributes.position,t).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let t=0;t<4;t++){const i=Js.getComponent(t);if(0!==i){const r=Zs.getComponent(t);Ks.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Qs.copy(Ys).applyMatrix4(Ks),i)}}return e.applyMatrix4(this.bindMatrixInverse)}}$s.prototype.isSkinnedMesh=!0;class ta extends Ce{constructor(){super(),this.type="Bone"}}ta.prototype.isBone=!0;const ea=new se,na=new se;class ia{constructor(t=[],e=[]){this.uuid=ct(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),0===e.length)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,e=this.bones.length;t<e;t++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const e=new se;this.bones[t]&&e.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&e.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let i=0,r=t.length;i<r;i++){const r=t[i]?t[i].matrixWorld:na;ea.multiplyMatrices(r,e[i]),ea.toArray(n,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new ia(this.bones,this.boneInverses)}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const i=t.bones[n];let r=e[i];void 0===r&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new ta),this.bones.push(r),this.boneInverses.push((new se).fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const r=e[i];t.bones.push(r.uuid);const s=n[i];t.boneInverses.push(s.toArray())}return t}}const ra=new se,sa=new se,aa=[],oa=new Wn;class la extends Wn{constructor(t,e,n){super(t,e),this.instanceMatrix=new sn(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(t){return super.copy(t),this.instanceMatrix.copy(t.instanceMatrix),null!==t.instanceColor&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(oa.geometry=this.geometry,oa.material=this.material,void 0!==oa.material)for(let r=0;r<i;r++){this.getMatrixAt(r,ra),sa.multiplyMatrices(n,ra),oa.matrixWorld=sa,oa.raycast(t,aa);for(let t=0,n=aa.length;t<n;t++){const n=aa[t];n.instanceId=r,n.object=this,e.push(n)}aa.length=0}}setColorAt(t,e){null===this.instanceColor&&(this.instanceColor=new sn(new Float32Array(3*this.count),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}la.prototype.isInstancedMesh=!0;class ca extends Xe{constructor(t){super(),this.type="LineBasicMaterial",this.color=new tn(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.morphTargets=t.morphTargets,this}}ca.prototype.isLineBasicMaterial=!0;const ha=new Lt,ua=new Lt,da=new se,pa=new re,ma=new Jt;class fa extends Ce{constructor(t=new En,e=new ca){super(),this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t){return super.copy(t),this.material=t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.isBufferGeometry)if(null===t.index){const e=t.attributes.position,n=[0];for(let t=1,i=e.count;t<i;t++)ha.fromBufferAttribute(e,t-1),ua.fromBufferAttribute(e,t),n[t]=n[t-1],n[t]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new mn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else t.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=r,!1===t.ray.intersectsSphere(ma))return;da.copy(i).invert(),pa.copy(t.ray).applyMatrix4(da);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=new Lt,c=new Lt,h=new Lt,u=new Lt,d=this.isLineSegments?2:1;if(n.isBufferGeometry){const i=n.index,r=n.attributes.position;if(null!==i){for(let n=Math.max(0,s.start),a=Math.min(i.count,s.start+s.count)-1;n<a;n+=d){const s=i.getX(n),a=i.getX(n+1);l.fromBufferAttribute(r,s),c.fromBufferAttribute(r,a);if(pa.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const d=t.ray.origin.distanceTo(u);d<t.near||d>t.far||e.push({distance:d,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}else{for(let n=Math.max(0,s.start),i=Math.min(r.count,s.start+s.count)-1;n<i;n+=d){l.fromBufferAttribute(r,n),c.fromBufferAttribute(r,n+1);if(pa.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const i=t.ray.origin.distanceTo(u);i<t.near||i>t.far||e.push({distance:i,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const t=this.geometry;if(t.isBufferGeometry){const e=t.morphAttributes,n=Object.keys(e);if(n.length>0){const t=e[n[0]];if(void 0!==t){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,n=t.length;e<n;e++){const n=t[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=e}}}}else{const e=t.morphTargets;void 0!==e&&e.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}fa.prototype.isLine=!0;const ga=new Lt,va=new Lt;class ya extends fa{constructor(t,e){super(t,e),this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.isBufferGeometry)if(null===t.index){const e=t.attributes.position,n=[];for(let t=0,i=e.count;t<i;t+=2)ga.fromBufferAttribute(e,t),va.fromBufferAttribute(e,t+1),n[t]=0===t?0:n[t-1],n[t+1]=n[t]+ga.distanceTo(va);t.setAttribute("lineDistance",new mn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else t.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}ya.prototype.isLineSegments=!0;class xa extends fa{constructor(t,e){super(t,e),this.type="LineLoop"}}xa.prototype.isLineLoop=!0;class _a extends Xe{constructor(t){super(),this.type="PointsMaterial",this.color=new tn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.morphTargets=t.morphTargets,this}}_a.prototype.isPointsMaterial=!0;const wa=new se,ba=new re,Ma=new Jt,Sa=new Lt;class Ta extends Ce{constructor(t=new En,e=new _a){super(),this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t){return super.copy(t),this.material=t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=r,!1===t.ray.intersectsSphere(Ma))return;wa.copy(i).invert(),ba.copy(t.ray).applyMatrix4(wa);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a;if(n.isBufferGeometry){const r=n.index,a=n.attributes.position;if(null!==r){for(let n=Math.max(0,s.start),l=Math.min(r.count,s.start+s.count);n<l;n++){const s=r.getX(n);Sa.fromBufferAttribute(a,s),Ea(Sa,s,o,i,t,e,this)}}else{for(let n=Math.max(0,s.start),r=Math.min(a.count,s.start+s.count);n<r;n++)Sa.fromBufferAttribute(a,n),Ea(Sa,n,o,i,t,e,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const t=this.geometry;if(t.isBufferGeometry){const e=t.morphAttributes,n=Object.keys(e);if(n.length>0){const t=e[n[0]];if(void 0!==t){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,n=t.length;e<n;e++){const n=t[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=e}}}}else{const e=t.morphTargets;void 0!==e&&e.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}function Ea(t,e,n,i,r,s,a){const o=ba.distanceSqToPoint(t);if(o<n){const n=new Lt;ba.closestPointToPoint(t,n),n.applyMatrix4(i);const l=r.ray.origin.distanceTo(n);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:n,index:e,face:null,object:a})}}Ta.prototype.isPoints=!0;class Aa extends bt{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.format=void 0!==a?a:T,this.minFilter=void 0!==s?s:g,this.magFilter=void 0!==r?r:g,this.generateMipmaps=!1;const c=this;"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback((function e(){c.needsUpdate=!0,t.requestVideoFrameCallback(e)}))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;!1==="requestVideoFrameCallback"in t&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}Aa.prototype.isVideoTexture=!0;class La extends bt{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}La.prototype.isCompressedTexture=!0;class Ra extends bt{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.needsUpdate=!0}}Ra.prototype.isCanvasTexture=!0;class Ca extends bt{constructor(t,e,n,i,r,s,a,o,l,c){if((c=void 0!==c?c:A)!==A&&c!==L)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&c===A&&(n=_),void 0===n&&c===L&&(n=S),super(null,i,r,s,a,o,c,n,l),this.image={width:t,height:e},this.magFilter=void 0!==a?a:p,this.minFilter=void 0!==o?o:p,this.flipY=!1,this.generateMipmaps=!1}}Ca.prototype.isDepthTexture=!0;class Pa extends En{constructor(t=1,e=8,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],s=[],a=[],o=[],l=new Lt,c=new vt;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let r=0,h=3;r<=e;r++,h+=3){const u=n+r/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,o.push(c.x,c.y)}for(let t=1;t<=e;t++)r.push(t,t+1,0);this.setIndex(r),this.setAttribute("position",new mn(s,3)),this.setAttribute("normal",new mn(a,3)),this.setAttribute("uv",new mn(o,2))}}class Da extends En{constructor(t=1,e=1,n=1,i=8,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[];let p=0;const m=[],f=n/2;let g=0;function v(n){const r=p,s=new vt,m=new Lt;let v=0;const y=!0===n?t:e,x=!0===n?1:-1;for(let t=1;t<=i;t++)h.push(0,f*x,0),u.push(0,x,0),d.push(.5,.5),p++;const _=p;for(let t=0;t<=i;t++){const e=t/i*o+a,n=Math.cos(e),r=Math.sin(e);m.x=y*r,m.y=f*x,m.z=y*n,h.push(m.x,m.y,m.z),u.push(0,x,0),s.x=.5*n+.5,s.y=.5*r*x+.5,d.push(s.x,s.y),p++}for(let t=0;t<i;t++){const e=r+t,i=_+t;!0===n?c.push(i,i+1,e):c.push(i+1,i,e),v+=3}l.addGroup(g,v,!0===n?1:2),g+=v}!function(){const s=new Lt,v=new Lt;let y=0;const x=(e-t)/n;for(let l=0;l<=r;l++){const c=[],g=l/r,y=g*(e-t)+t;for(let t=0;t<=i;t++){const e=t/i,r=e*o+a,l=Math.sin(r),m=Math.cos(r);v.x=y*l,v.y=-g*n+f,v.z=y*m,h.push(v.x,v.y,v.z),s.set(l,x,m).normalize(),u.push(s.x,s.y,s.z),d.push(e,1-g),c.push(p++)}m.push(c)}for(let t=0;t<i;t++)for(let e=0;e<r;e++){const n=m[e][t],i=m[e+1][t],r=m[e+1][t+1],s=m[e][t+1];c.push(n,i,s),c.push(i,r,s),y+=6}l.addGroup(g,y,0),g+=y}(),!1===s&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new mn(h,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(d,2))}}class Ia extends Da{constructor(t=1,e=1,n=8,i=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}}class Na extends En{constructor(t,e,n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],s=[];function a(t,e,n,i){const r=i+1,s=[];for(let i=0;i<=r;i++){s[i]=[];const a=t.clone().lerp(n,i/r),o=e.clone().lerp(n,i/r),l=r-i;for(let t=0;t<=l;t++)s[i][t]=0===t&&i===r?a:a.clone().lerp(o,t/l)}for(let t=0;t<r;t++)for(let e=0;e<2*(r-t)-1;e++){const n=Math.floor(e/2);e%2==0?(o(s[t][n+1]),o(s[t+1][n]),o(s[t][n])):(o(s[t][n+1]),o(s[t+1][n+1]),o(s[t+1][n]))}}function o(t){r.push(t.x,t.y,t.z)}function l(e,n){const i=3*e;n.x=t[i+0],n.y=t[i+1],n.z=t[i+2]}function c(t,e,n,i){i<0&&1===t.x&&(s[e]=t.x-1),0===n.x&&0===n.z&&(s[e]=i/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}!function(t){const n=new Lt,i=new Lt,r=new Lt;for(let s=0;s<e.length;s+=3)l(e[s+0],n),l(e[s+1],i),l(e[s+2],r),a(n,i,r,t)}(i),function(t){const e=new Lt;for(let n=0;n<r.length;n+=3)e.x=r[n+0],e.y=r[n+1],e.z=r[n+2],e.normalize().multiplyScalar(t),r[n+0]=e.x,r[n+1]=e.y,r[n+2]=e.z}(n),function(){const t=new Lt;for(let n=0;n<r.length;n+=3){t.x=r[n+0],t.y=r[n+1],t.z=r[n+2];const i=h(t)/2/Math.PI+.5,a=(e=t,Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))/Math.PI+.5);s.push(i,1-a)}var e;(function(){const t=new Lt,e=new Lt,n=new Lt,i=new Lt,a=new vt,o=new vt,l=new vt;for(let u=0,d=0;u<r.length;u+=9,d+=6){t.set(r[u+0],r[u+1],r[u+2]),e.set(r[u+3],r[u+4],r[u+5]),n.set(r[u+6],r[u+7],r[u+8]),a.set(s[d+0],s[d+1]),o.set(s[d+2],s[d+3]),l.set(s[d+4],s[d+5]),i.copy(t).add(e).add(n).divideScalar(3);const p=h(i);c(a,d+0,t,p),c(o,d+2,e,p),c(l,d+4,n,p)}})(),function(){for(let t=0;t<s.length;t+=6){const e=s[t+0],n=s[t+2],i=s[t+4],r=Math.max(e,n,i),a=Math.min(e,n,i);r>.9&&a<.1&&(e<.2&&(s[t+0]+=1),n<.2&&(s[t+2]+=1),i<.2&&(s[t+4]+=1))}}()}(),this.setAttribute("position",new mn(r,3)),this.setAttribute("normal",new mn(r.slice(),3)),this.setAttribute("uv",new mn(s,2)),0===i?this.computeVertexNormals():this.normalizeNormals()}}class Ba extends Na{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}}const za=new Lt,Fa=new Lt,Oa=new Lt,Ha=new je;class Ga extends En{constructor(t,e){if(super(),this.type="EdgesGeometry",this.parameters={thresholdAngle:e},e=void 0!==e?e:1,!0===t.isGeometry)return void console.error("THREE.EdgesGeometry no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");const n=Math.pow(10,4),i=Math.cos(ot*e),r=t.getIndex(),s=t.getAttribute("position"),a=r?r.count:s.count,o=[0,0,0],l=["a","b","c"],c=new Array(3),h={},u=[];for(let t=0;t<a;t+=3){r?(o[0]=r.getX(t),o[1]=r.getX(t+1),o[2]=r.getX(t+2)):(o[0]=t,o[1]=t+1,o[2]=t+2);const{a:e,b:a,c:d}=Ha;if(e.fromBufferAttribute(s,o[0]),a.fromBufferAttribute(s,o[1]),d.fromBufferAttribute(s,o[2]),Ha.getNormal(Oa),c[0]=`${Math.round(e.x*n)},${Math.round(e.y*n)},${Math.round(e.z*n)}`,c[1]=`${Math.round(a.x*n)},${Math.round(a.y*n)},${Math.round(a.z*n)}`,c[2]=`${Math.round(d.x*n)},${Math.round(d.y*n)},${Math.round(d.z*n)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let t=0;t<3;t++){const e=(t+1)%3,n=c[t],r=c[e],s=Ha[l[t]],a=Ha[l[e]],d=`${n}_${r}`,p=`${r}_${n}`;p in h&&h[p]?(Oa.dot(h[p].normal)<=i&&(u.push(s.x,s.y,s.z),u.push(a.x,a.y,a.z)),h[p]=null):d in h||(h[d]={index0:o[t],index1:o[e],normal:Oa.clone()})}}for(const t in h)if(h[t]){const{index0:e,index1:n}=h[t];za.fromBufferAttribute(s,e),Fa.fromBufferAttribute(s,n),u.push(za.x,za.y,za.z),u.push(Fa.x,Fa.y,Fa.z)}this.setAttribute("position",new mn(u,3))}}const Ua=function(t,e,n){n=n||2;const i=e&&e.length,r=i?e[0]*n:t.length;let s=ka(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=function(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=ka(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push($a(c));for(r.sort(Za),s=0;s<r.length;s++)Ja(r[s],n),n=Va(n,n.next);return n}(t,e,s,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let e=n;e<r;e+=n)u=t[e],d=t[e+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=0!==p?1/p:0}return Wa(s,a,n,o,l,p),a};function ka(t,e,n,i,r){let s,a;if(r===function(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}(t,e,n,i)>0)for(s=e;s<n;s+=i)a=co(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=co(s,t[s],t[s+1],a);return a&&io(a,a.next)&&(ho(a),a=a.next),a}function Va(t,e){if(!t)return t;e||(e=t);let n,i=t;do{if(n=!1,i.steiner||!io(i,i.next)&&0!==no(i.prev,i,i.next))i=i.next;else{if(ho(i),i=e=i.prev,i===i.next)break;n=!0}}while(n||i!==e);return e}function Wa(t,e,n,i,r,s,a){if(!t)return;!a&&s&&function(t,e,n,i){let r=t;do{null===r.z&&(r.z=Ka(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,function(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,i);e++);for(l=c;o>0||l>0&&i;)0!==o&&(0===l||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1)}(r)}(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?qa(t,i,r,s):ja(t))e.push(o.i/n),e.push(t.i/n),e.push(l.i/n),ho(t),t=l.next,c=l.next;else if((t=l)===c){a?1===a?Wa(t=Xa(Va(t),e,n),e,n,i,r,s,2):2===a&&Ya(t,e,n,i,r,s):Wa(Va(t),e,n,i,r,s,1);break}}function ja(t){const e=t.prev,n=t,i=t.next;if(no(e,n,i)>=0)return!1;let r=t.next.next;for(;r!==t.prev;){if(to(e.x,e.y,n.x,n.y,i.x,i.y,r.x,r.y)&&no(r.prev,r,r.next)>=0)return!1;r=r.next}return!0}function qa(t,e,n,i){const r=t.prev,s=t,a=t.next;if(no(r,s,a)>=0)return!1;const o=r.x<s.x?r.x<a.x?r.x:a.x:s.x<a.x?s.x:a.x,l=r.y<s.y?r.y<a.y?r.y:a.y:s.y<a.y?s.y:a.y,c=r.x>s.x?r.x>a.x?r.x:a.x:s.x>a.x?s.x:a.x,h=r.y>s.y?r.y>a.y?r.y:a.y:s.y>a.y?s.y:a.y,u=Ka(o,l,e,n,i),d=Ka(c,h,e,n,i);let p=t.prevZ,m=t.nextZ;for(;p&&p.z>=u&&m&&m.z<=d;){if(p!==t.prev&&p!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,p.x,p.y)&&no(p.prev,p,p.next)>=0)return!1;if(p=p.prevZ,m!==t.prev&&m!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,m.x,m.y)&&no(m.prev,m,m.next)>=0)return!1;m=m.nextZ}for(;p&&p.z>=u;){if(p!==t.prev&&p!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,p.x,p.y)&&no(p.prev,p,p.next)>=0)return!1;p=p.prevZ}for(;m&&m.z<=d;){if(m!==t.prev&&m!==t.next&&to(r.x,r.y,s.x,s.y,a.x,a.y,m.x,m.y)&&no(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Xa(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!io(r,s)&&ro(r,i,i.next,s)&&oo(r,s)&&oo(s,r)&&(e.push(r.i/n),e.push(i.i/n),e.push(s.i/n),ho(i),ho(i.next),i=t=s),i=i.next}while(i!==t);return Va(i)}function Ya(t,e,n,i,r,s){let a=t;do{let t=a.next.next;for(;t!==a.prev;){if(a.i!==t.i&&eo(a,t)){let o=lo(a,t);return a=Va(a,a.next),o=Va(o,o.next),Wa(a,e,n,i,r,s),void Wa(o,e,n,i,r,s)}t=t.next}a=a.next}while(a!==t)}function Za(t,e){return t.x-e.x}function Ja(t,e){if(e=function(t,e){let n=e;const i=t.x,r=t.y;let s,a=-1/0;do{if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const t=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(t<=i&&t>a){if(a=t,t===i){if(r===n.y)return n;if(r===n.next.y)return n.next}s=n.x<n.next.x?n:n.next}}n=n.next}while(n!==e);if(!s)return null;if(i===a)return s;const o=s,l=s.x,c=s.y;let h,u=1/0;n=s;do{i>=n.x&&n.x>=l&&i!==n.x&&to(r<c?i:a,r,l,c,r<c?a:i,r,n.x,n.y)&&(h=Math.abs(r-n.y)/(i-n.x),oo(n,t)&&(h<u||h===u&&(n.x>s.x||n.x===s.x&&Qa(s,n)))&&(s=n,u=h)),n=n.next}while(n!==o);return s}(t,e)){const n=lo(e,t);Va(e,e.next),Va(n,n.next)}}function Qa(t,e){return no(t.prev,t,e.prev)<0&&no(e.next,t,t.next)<0}function Ka(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=32767*(t-n)*r)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=32767*(e-i)*r)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function $a(t){let e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function to(t,e,n,i,r,s,a,o){return(r-a)*(e-o)-(t-a)*(s-o)>=0&&(t-a)*(i-o)-(n-a)*(e-o)>=0&&(n-a)*(s-o)-(r-a)*(i-o)>=0}function eo(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ro(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&(oo(t,e)&&oo(e,t)&&function(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next}while(n!==t);return i}(t,e)&&(no(t.prev,t,e.prev)||no(t,e.prev,e))||io(t,e)&&no(t.prev,t,t.next)>0&&no(e.prev,e,e.next)>0)}function no(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function io(t,e){return t.x===e.x&&t.y===e.y}function ro(t,e,n,i){const r=ao(no(t,e,n)),s=ao(no(t,e,i)),a=ao(no(n,i,t)),o=ao(no(n,i,e));return r!==s&&a!==o||(!(0!==r||!so(t,n,e))||(!(0!==s||!so(t,i,e))||(!(0!==a||!so(n,t,i))||!(0!==o||!so(n,e,i)))))}function so(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function ao(t){return t>0?1:t<0?-1:0}function oo(t,e){return no(t.prev,t,t.next)<0?no(t,e,t.next)>=0&&no(t,t.prev,e)>=0:no(t,e,t.prev)<0||no(t,t.next,e)<0}function lo(t,e){const n=new uo(t.i,t.x,t.y),i=new uo(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function co(t,e,n,i){const r=new uo(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ho(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function uo(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}class po{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return.5*n}static isClockWise(t){return po.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];mo(t),fo(n,t);let s=t.length;e.forEach(mo);for(let t=0;t<e.length;t++)i.push(s),s+=e[t].length,fo(n,e[t]);const a=Ua(n,i);for(let t=0;t<a.length;t+=3)r.push(a.slice(t,t+3));return r}}function mo(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function fo(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class go extends En{constructor(t,e){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let e=0,n=t.length;e<n;e++){s(t[e])}function s(t){const s=[],a=void 0!==e.curveSegments?e.curveSegments:12,o=void 0!==e.steps?e.steps:1;let l=void 0!==e.depth?e.depth:100,c=void 0===e.bevelEnabled||e.bevelEnabled,h=void 0!==e.bevelThickness?e.bevelThickness:6,u=void 0!==e.bevelSize?e.bevelSize:h-2,d=void 0!==e.bevelOffset?e.bevelOffset:0,p=void 0!==e.bevelSegments?e.bevelSegments:3;const m=e.extrudePath,f=void 0!==e.UVGenerator?e.UVGenerator:vo;void 0!==e.amount&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),l=e.amount);let g,v,y,x,_,w=!1;m&&(g=m.getSpacedPoints(o),w=!0,c=!1,v=m.computeFrenetFrames(o,!1),y=new Lt,x=new Lt,_=new Lt),c||(p=0,h=0,u=0,d=0);const b=t.extractPoints(a);let M=b.shape;const S=b.holes;if(!po.isClockWise(M)){M=M.reverse();for(let t=0,e=S.length;t<e;t++){const e=S[t];po.isClockWise(e)&&(S[t]=e.reverse())}}const T=po.triangulateShape(M,S),E=M;for(let t=0,e=S.length;t<e;t++){const e=S[t];M=M.concat(e)}function A(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),e.clone().multiplyScalar(n).add(t)}const L=M.length,R=T.length;function C(t,e,n){let i,r,s;const a=t.x-e.x,o=t.y-e.y,l=n.x-t.x,c=n.y-t.y,h=a*a+o*o,u=a*c-o*l;if(Math.abs(u)>Number.EPSILON){const u=Math.sqrt(h),d=Math.sqrt(l*l+c*c),p=e.x-o/u,m=e.y+a/u,f=((n.x-c/d-p)*c-(n.y+l/d-m)*l)/(a*c-o*l);i=p+a*f-t.x,r=m+o*f-t.y;const g=i*i+r*r;if(g<=2)return new vt(i,r);s=Math.sqrt(g/2)}else{let t=!1;a>Number.EPSILON?l>Number.EPSILON&&(t=!0):a<-Number.EPSILON?l<-Number.EPSILON&&(t=!0):Math.sign(o)===Math.sign(c)&&(t=!0),t?(i=-o,r=a,s=Math.sqrt(h)):(i=a,r=o,s=Math.sqrt(h/2))}return new vt(i/s,r/s)}const P=[];for(let t=0,e=E.length,n=e-1,i=t+1;t<e;t++,n++,i++)n===e&&(n=0),i===e&&(i=0),P[t]=C(E[t],E[n],E[i]);const D=[];let I,N=P.concat();for(let t=0,e=S.length;t<e;t++){const e=S[t];I=[];for(let t=0,n=e.length,i=n-1,r=t+1;t<n;t++,i++,r++)i===n&&(i=0),r===n&&(r=0),I[t]=C(e[t],e[i],e[r]);D.push(I),N=N.concat(I)}for(let t=0;t<p;t++){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=E.length;t<e;t++){const e=A(E[t],P[t],i);F(e.x,e.y,-n)}for(let t=0,e=S.length;t<e;t++){const e=S[t];I=D[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],I[t],i);F(r.x,r.y,-n)}}}const B=u+d;for(let t=0;t<L;t++){const e=c?A(M[t],N[t],B):M[t];w?(x.copy(v.normals[0]).multiplyScalar(e.x),y.copy(v.binormals[0]).multiplyScalar(e.y),_.copy(g[0]).add(x).add(y),F(_.x,_.y,_.z)):F(e.x,e.y,0)}for(let t=1;t<=o;t++)for(let e=0;e<L;e++){const n=c?A(M[e],N[e],B):M[e];w?(x.copy(v.normals[t]).multiplyScalar(n.x),y.copy(v.binormals[t]).multiplyScalar(n.y),_.copy(g[t]).add(x).add(y),F(_.x,_.y,_.z)):F(n.x,n.y,l/o*t)}for(let t=p-1;t>=0;t--){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=E.length;t<e;t++){const e=A(E[t],P[t],i);F(e.x,e.y,l+n)}for(let t=0,e=S.length;t<e;t++){const e=S[t];I=D[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],I[t],i);w?F(r.x,r.y+g[o-1].y,g[o-1].x+n):F(r.x,r.y,l+n)}}}function z(t,e){let n=t.length;for(;--n>=0;){const i=n;let r=n-1;r<0&&(r=t.length-1);for(let t=0,n=o+2*p;t<n;t++){const n=L*t,s=L*(t+1);H(e+i+n,e+r+n,e+r+s,e+i+s)}}}function F(t,e,n){s.push(t),s.push(e),s.push(n)}function O(t,e,r){G(t),G(e),G(r);const s=i.length/3,a=f.generateTopUV(n,i,s-3,s-2,s-1);U(a[0]),U(a[1]),U(a[2])}function H(t,e,r,s){G(t),G(e),G(s),G(e),G(r),G(s);const a=i.length/3,o=f.generateSideWallUV(n,i,a-6,a-3,a-2,a-1);U(o[0]),U(o[1]),U(o[3]),U(o[1]),U(o[2]),U(o[3])}function G(t){i.push(s[3*t+0]),i.push(s[3*t+1]),i.push(s[3*t+2])}function U(t){r.push(t.x),r.push(t.y)}!function(){const t=i.length/3;if(c){let t=0,e=L*t;for(let t=0;t<R;t++){const n=T[t];O(n[2]+e,n[1]+e,n[0]+e)}t=o+2*p,e=L*t;for(let t=0;t<R;t++){const n=T[t];O(n[0]+e,n[1]+e,n[2]+e)}}else{for(let t=0;t<R;t++){const e=T[t];O(e[2],e[1],e[0])}for(let t=0;t<R;t++){const e=T[t];O(e[0]+L*o,e[1]+L*o,e[2]+L*o)}}n.addGroup(t,i.length/3-t,0)}(),function(){const t=i.length/3;let e=0;z(E,e),e+=E.length;for(let t=0,n=S.length;t<n;t++){const n=S[t];z(n,e),e+=n.length}n.addGroup(t,i.length/3-t,1)}()}this.setAttribute("position",new mn(i,3)),this.setAttribute("uv",new mn(r,2)),this.computeVertexNormals()}toJSON(){const t=En.prototype.toJSON.call(this);return function(t,e,n){if(n.shapes=[],Array.isArray(t))for(let e=0,i=t.length;e<i;e++){const i=t[e];n.shapes.push(i.uuid)}else n.shapes.push(t.uuid);void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON());return n}(this.parameters.shapes,this.parameters.options,t)}}const vo={generateTopUV:function(t,e,n,i,r){const s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new vt(s,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],f=e[3*s],g=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<.01?[new vt(a,1-l),new vt(c,1-u),new vt(d,1-m),new vt(f,1-v)]:[new vt(o,1-l),new vt(h,1-u),new vt(p,1-m),new vt(g,1-v)]}};class yo extends Na{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}}class xo extends En{constructor(t,e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ht(i,0,2*Math.PI);const r=[],s=[],a=[],o=1/e,l=new Lt,c=new vt;for(let r=0;r<=e;r++){const h=n+r*o*i,u=Math.sin(h),d=Math.cos(h);for(let n=0;n<=t.length-1;n++)l.x=t[n].x*u,l.y=t[n].y,l.z=t[n].x*d,s.push(l.x,l.y,l.z),c.x=r/e,c.y=n/(t.length-1),a.push(c.x,c.y)}for(let n=0;n<e;n++)for(let e=0;e<t.length-1;e++){const i=e+n*t.length,s=i,a=i+t.length,o=i+t.length+1,l=i+1;r.push(s,a,l),r.push(a,o,l)}if(this.setIndex(r),this.setAttribute("position",new mn(s,3)),this.setAttribute("uv",new mn(a,2)),this.computeVertexNormals(),i===2*Math.PI){const n=this.attributes.normal.array,i=new Lt,r=new Lt,s=new Lt,a=e*t.length*3;for(let e=0,o=0;e<t.length;e++,o+=3)i.x=n[o+0],i.y=n[o+1],i.z=n[o+2],r.x=n[a+o+0],r.y=n[a+o+1],r.z=n[a+o+2],s.addVectors(i,r).normalize(),n[o+0]=n[a+o+0]=s.x,n[o+1]=n[a+o+1]=s.y,n[o+2]=n[a+o+2]=s.z}}}class _o extends Na{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}}class wo extends En{constructor(t,e,n){super(),this.type="ParametricGeometry",this.parameters={func:t,slices:e,stacks:n};const i=[],r=[],s=[],a=[],o=1e-5,l=new Lt,c=new Lt,h=new Lt,u=new Lt,d=new Lt;t.length<3&&console.error("THREE.ParametricGeometry: Function must now modify a Vector3 as third parameter.");const p=e+1;for(let i=0;i<=n;i++){const p=i/n;for(let n=0;n<=e;n++){const i=n/e;t(i,p,c),r.push(c.x,c.y,c.z),i-o>=0?(t(i-o,p,h),u.subVectors(c,h)):(t(i+o,p,h),u.subVectors(h,c)),p-o>=0?(t(i,p-o,h),d.subVectors(c,h)):(t(i,p+o,h),d.subVectors(h,c)),l.crossVectors(u,d).normalize(),s.push(l.x,l.y,l.z),a.push(i,p)}}for(let t=0;t<n;t++)for(let n=0;n<e;n++){const e=t*p+n,r=t*p+n+1,s=(t+1)*p+n+1,a=(t+1)*p+n;i.push(e,r,a),i.push(r,s,a)}this.setIndex(i),this.setAttribute("position",new mn(r,3)),this.setAttribute("normal",new mn(s,3)),this.setAttribute("uv",new mn(a,2))}}class bo extends En{constructor(t=.5,e=1,n=8,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);const a=[],o=[],l=[],c=[];let h=t;const u=(e-t)/(i=Math.max(1,i)),d=new Lt,p=new vt;for(let t=0;t<=i;t++){for(let t=0;t<=n;t++){const i=r+t/n*s;d.x=h*Math.cos(i),d.y=h*Math.sin(i),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let t=0;t<i;t++){const e=t*(n+1);for(let t=0;t<n;t++){const i=t+e,r=i,s=i+n+1,o=i+n+2,l=i+1;a.push(r,s,l),a.push(s,o,l)}}this.setIndex(a),this.setAttribute("position",new mn(o,3)),this.setAttribute("normal",new mn(l,3)),this.setAttribute("uv",new mn(c,2))}}class Mo extends En{constructor(t,e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],s=[];let a=0,o=0;if(!1===Array.isArray(t))l(t);else for(let e=0;e<t.length;e++)l(t[e]),this.addGroup(a,o,e),a+=o,o=0;function l(t){const a=i.length/3,l=t.extractPoints(e);let c=l.shape;const h=l.holes;!1===po.isClockWise(c)&&(c=c.reverse());for(let t=0,e=h.length;t<e;t++){const e=h[t];!0===po.isClockWise(e)&&(h[t]=e.reverse())}const u=po.triangulateShape(c,h);for(let t=0,e=h.length;t<e;t++){const e=h[t];c=c.concat(e)}for(let t=0,e=c.length;t<e;t++){const e=c[t];i.push(e.x,e.y,0),r.push(0,0,1),s.push(e.x,e.y)}for(let t=0,e=u.length;t<e;t++){const e=u[t],i=e[0]+a,r=e[1]+a,s=e[2]+a;n.push(i,r,s),o+=3}}this.setIndex(n),this.setAttribute("position",new mn(i,3)),this.setAttribute("normal",new mn(r,3)),this.setAttribute("uv",new mn(s,2))}toJSON(){const t=En.prototype.toJSON.call(this);return function(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}(this.parameters.shapes,t)}}class So extends En{constructor(t=1,e=8,n=6,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(s+a,Math.PI);let l=0;const c=[],h=new Lt,u=new Lt,d=[],p=[],m=[],f=[];for(let d=0;d<=n;d++){const g=[],v=d/n;let y=0;0==d&&0==s?y=.5/e:d==n&&o==Math.PI&&(y=-.5/e);for(let n=0;n<=e;n++){const o=n/e;h.x=-t*Math.cos(i+o*r)*Math.sin(s+v*a),h.y=t*Math.cos(s+v*a),h.z=t*Math.sin(i+o*r)*Math.sin(s+v*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(o+y,1-v),g.push(l++)}c.push(g)}for(let t=0;t<n;t++)for(let i=0;i<e;i++){const e=c[t][i+1],r=c[t][i],a=c[t+1][i],l=c[t+1][i+1];(0!==t||s>0)&&d.push(e,r,l),(t!==n-1||o<Math.PI)&&d.push(r,a,l)}this.setIndex(d),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(m,3)),this.setAttribute("uv",new mn(f,2))}}class To extends Na{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}}class Eo extends go{constructor(t,e={}){const n=e.font;if(!n||!n.isFont)return console.error("THREE.TextGeometry: font parameter is not an instance of THREE.Font."),new En;const i=n.generateShapes(t,e.size);e.depth=void 0!==e.height?e.height:50,void 0===e.bevelThickness&&(e.bevelThickness=10),void 0===e.bevelSize&&(e.bevelSize=8),void 0===e.bevelEnabled&&(e.bevelEnabled=!1),super(i,e),this.type="TextGeometry"}}class Ao extends En{constructor(t=1,e=.4,n=8,i=6,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new Lt,h=new Lt,u=new Lt;for(let s=0;s<=n;s++)for(let d=0;d<=i;d++){const p=d/i*r,m=s/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(p),h.y=(t+e*Math.cos(m))*Math.sin(p),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(d/i),l.push(s/n)}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*t+e-1,r=(i+1)*(t-1)+e-1,a=(i+1)*(t-1)+e,o=(i+1)*t+e;s.push(n,r,o),s.push(r,a,o)}this.setIndex(s),this.setAttribute("position",new mn(a,3)),this.setAttribute("normal",new mn(o,3)),this.setAttribute("uv",new mn(l,2))}}class Lo extends En{constructor(t=1,e=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new Lt,u=new Lt,d=new Lt,p=new Lt,m=new Lt,f=new Lt,g=new Lt;for(let a=0;a<=n;++a){const y=a/n*r*Math.PI*2;v(y,r,s,t,d),v(y+.01,r,s,t,p),f.subVectors(p,d),g.addVectors(p,d),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let t=0;t<=i;++t){const r=t/i*Math.PI*2,s=-e*Math.cos(r),p=e*Math.sin(r);h.x=d.x+(s*g.x+p*m.x),h.y=d.y+(s*g.y+p*m.y),h.z=d.z+(s*g.z+p*m.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(a/n),c.push(t/i)}}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,o=(i+1)*(t-1)+e;a.push(n,r,o),a.push(r,s,o)}function v(t,e,n,i,r){const s=Math.cos(t),a=Math.sin(t),o=n/e*t,l=Math.cos(o);r.x=i*(2+l)*.5*s,r.y=i*(2+l)*a*.5,r.z=i*Math.sin(o)*.5}this.setIndex(a),this.setAttribute("position",new mn(o,3)),this.setAttribute("normal",new mn(l,3)),this.setAttribute("uv",new mn(c,2))}}class Ro extends En{constructor(t,e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new Lt,o=new Lt,l=new vt;let c=new Lt;const h=[],u=[],d=[],p=[];function m(r){c=t.getPointAt(r/e,c);const l=s.normals[r],d=s.binormals[r];for(let t=0;t<=i;t++){const e=t/i*Math.PI*2,r=Math.sin(e),s=-Math.cos(e);o.x=s*l.x+r*d.x,o.y=s*l.y+r*d.y,o.z=s*l.z+r*d.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}!function(){for(let t=0;t<e;t++)m(t);m(!1===r?e:0),function(){for(let t=0;t<=e;t++)for(let n=0;n<=i;n++)l.x=t/e,l.y=n/i,d.push(l.x,l.y)}(),function(){for(let t=1;t<=e;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,a=(i+1)*(t-1)+e;p.push(n,r,a),p.push(r,s,a)}}()}(),this.setIndex(p),this.setAttribute("position",new mn(h,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(d,2))}toJSON(){const t=En.prototype.toJSON.call(this);return t.path=this.parameters.path.toJSON(),t}}class Co extends En{constructor(t){if(super(),this.type="WireframeGeometry",!0===t.isGeometry)return void console.error("THREE.WireframeGeometry no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");const e=[],n=[0,0],i={},r=new Lt;if(null!==t.index){const s=t.attributes.position,a=t.index;let o=t.groups;0===o.length&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let t=0,e=o.length;t<e;++t){const e=o[t],r=e.start;for(let t=r,s=r+e.count;t<s;t+=3)for(let e=0;e<3;e++){const r=a.getX(t+e),s=a.getX(t+(e+1)%3);n[0]=Math.min(r,s),n[1]=Math.max(r,s);const o=n[0]+","+n[1];void 0===i[o]&&(i[o]={index1:n[0],index2:n[1]})}}for(const t in i){const n=i[t];r.fromBufferAttribute(s,n.index1),e.push(r.x,r.y,r.z),r.fromBufferAttribute(s,n.index2),e.push(r.x,r.y,r.z)}}else{const n=t.attributes.position;for(let t=0,i=n.count/3;t<i;t++)for(let i=0;i<3;i++){const s=3*t+i;r.fromBufferAttribute(n,s),e.push(r.x,r.y,r.z);const a=3*t+(i+1)%3;r.fromBufferAttribute(n,a),e.push(r.x,r.y,r.z)}}this.setAttribute("position",new mn(e,3))}}var Po=Object.freeze({__proto__:null,BoxGeometry:qn,BoxBufferGeometry:qn,CircleGeometry:Pa,CircleBufferGeometry:Pa,ConeGeometry:Ia,ConeBufferGeometry:Ia,CylinderGeometry:Da,CylinderBufferGeometry:Da,DodecahedronGeometry:Ba,DodecahedronBufferGeometry:Ba,EdgesGeometry:Ga,ExtrudeGeometry:go,ExtrudeBufferGeometry:go,IcosahedronGeometry:yo,IcosahedronBufferGeometry:yo,LatheGeometry:xo,LatheBufferGeometry:xo,OctahedronGeometry:_o,OctahedronBufferGeometry:_o,ParametricGeometry:wo,ParametricBufferGeometry:wo,PlaneGeometry:ci,PlaneBufferGeometry:ci,PolyhedronGeometry:Na,PolyhedronBufferGeometry:Na,RingGeometry:bo,RingBufferGeometry:bo,ShapeGeometry:Mo,ShapeBufferGeometry:Mo,SphereGeometry:So,SphereBufferGeometry:So,TetrahedronGeometry:To,TetrahedronBufferGeometry:To,TextGeometry:Eo,TextBufferGeometry:Eo,TorusGeometry:Ao,TorusBufferGeometry:Ao,TorusKnotGeometry:Lo,TorusKnotBufferGeometry:Lo,TubeGeometry:Ro,TubeBufferGeometry:Ro,WireframeGeometry:Co});class Do extends Xe{constructor(t){super(),this.type="ShadowMaterial",this.color=new tn(0),this.transparent=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this}}Do.prototype.isShadowMaterial=!0;class Io extends Jn{constructor(t){super(t),this.type="RawShaderMaterial"}}Io.prototype.isRawShaderMaterial=!0;class No extends Xe{constructor(t){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new tn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this.vertexTangents=t.vertexTangents,this}}No.prototype.isMeshStandardMaterial=!0;class Bo extends No{constructor(t){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=ht(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.reflectivity=t.reflectivity,t.sheen?this.sheen=(this.sheen||new tn).copy(t.sheen):this.sheen=null,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this}}Bo.prototype.isMeshPhysicalMaterial=!0;class zo extends Xe{constructor(t){super(),this.type="MeshPhongMaterial",this.color=new tn(16777215),this.specular=new tn(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this}}zo.prototype.isMeshPhongMaterial=!0;class Fo extends Xe{constructor(t){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new tn(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this}}Fo.prototype.isMeshToonMaterial=!0;class Oo extends Xe{constructor(t){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this}}Oo.prototype.isMeshNormalMaterial=!0;class Ho extends Xe{constructor(t){super(),this.type="MeshLambertMaterial",this.color=new tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this}}Ho.prototype.isMeshLambertMaterial=!0;class Go extends Xe{constructor(t){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new tn(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.flatShading=t.flatShading,this}}Go.prototype.isMeshMatcapMaterial=!0;class Uo extends ca{constructor(t){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}Uo.prototype.isLineDashedMaterial=!0;var ko=Object.freeze({__proto__:null,ShadowMaterial:Do,SpriteMaterial:Rs,RawShaderMaterial:Io,ShaderMaterial:Jn,PointsMaterial:_a,MeshPhysicalMaterial:Bo,MeshStandardMaterial:No,MeshPhongMaterial:zo,MeshToonMaterial:Fo,MeshNormalMaterial:Oo,MeshLambertMaterial:Ho,MeshDepthMaterial:cs,MeshDistanceMaterial:hs,MeshBasicMaterial:en,MeshMatcapMaterial:Go,LineDashedMaterial:Uo,LineBasicMaterial:ca,Material:Xe});const Vo={arraySlice:function(t,e,n){return Vo.isTypedArray(t)?new t.constructor(t.subarray(e,void 0!==n?n:t.length)):t.slice(e,n)},convertArray:function(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)},isTypedArray:function(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)},getKeyframeOrder:function(t){const e=t.length,n=new Array(e);for(let t=0;t!==e;++t)n[t]=t;return n.sort((function(e,n){return t[e]-t[n]})),n},sortedArray:function(t,e,n){const i=t.length,r=new t.constructor(i);for(let s=0,a=0;a!==i;++s){const i=n[s]*e;for(let n=0;n!==e;++n)r[a++]=t[i+n]}return r},flattenJSON:function(t,e,n,i){let r=1,s=t[0];for(;void 0!==s&&void 0===s[i];)s=t[r++];if(void 0===s)return;let a=s[i];if(void 0!==a)if(Array.isArray(a))do{a=s[i],void 0!==a&&(e.push(s.time),n.push.apply(n,a)),s=t[r++]}while(void 0!==s);else if(void 0!==a.toArray)do{a=s[i],void 0!==a&&(e.push(s.time),a.toArray(n,n.length)),s=t[r++]}while(void 0!==s);else do{a=s[i],void 0!==a&&(e.push(s.time),n.push(a)),s=t[r++]}while(void 0!==s)},subclip:function(t,e,n,i,r=30){const s=t.clone();s.name=e;const a=[];for(let t=0;t<s.tracks.length;++t){const e=s.tracks[t],o=e.getValueSize(),l=[],c=[];for(let t=0;t<e.times.length;++t){const s=e.times[t]*r;if(!(s<n||s>=i)){l.push(e.times[t]);for(let n=0;n<o;++n)c.push(e.values[t*o+n])}}0!==l.length&&(e.times=Vo.convertArray(l,e.times.constructor),e.values=Vo.convertArray(c,e.values.constructor),a.push(e))}s.tracks=a;let o=1/0;for(let t=0;t<s.tracks.length;++t)o>s.tracks[t].times[0]&&(o=s.tracks[t].times[0]);for(let t=0;t<s.tracks.length;++t)s.tracks[t].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(t,e=0,n=t,i=30){i<=0&&(i=30);const r=n.tracks.length,s=e/i;for(let e=0;e<r;++e){const i=n.tracks[e],r=i.ValueTypeName;if("bool"===r||"string"===r)continue;const a=t.tracks.find((function(t){return t.name===i.name&&t.ValueTypeName===r}));if(void 0===a)continue;let o=0;const l=i.getValueSize();i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=l/3);let c=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);const u=i.times.length-1;let d;if(s<=i.times[0]){const t=o,e=l-o;d=Vo.arraySlice(i.values,t,e)}else if(s>=i.times[u]){const t=u*l+o,e=t+l-o;d=Vo.arraySlice(i.values,t,e)}else{const t=i.createInterpolant(),e=o,n=l-o;t.evaluate(s),d=Vo.arraySlice(t.resultBuffer,e,n)}if("quaternion"===r){(new At).fromArray(d).normalize().conjugate().toArray(d)}const p=a.times.length;for(let t=0;t<p;++t){const e=t*h+c;if("quaternion"===r)At.multiplyQuaternionsFlat(a.values,e,d,0,a.values,e);else{const t=h-2*c;for(let n=0;n<t;++n)a.values[e+n]-=d[n]}}}return t.blendMode=q,t}};class Wo{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let s;n:{i:if(!(t<i)){for(let s=n+2;;){if(void 0===i){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,t,r)}if(n===s)break;if(r=i,i=e[++n],t<i)break e}s=e.length;break n}if(t>=r)break t;{const a=e[1];t<a&&(n=2,r=a);for(let s=n-2;;){if(void 0===r)return this._cachedIndex=0,this.beforeStart_(0,t,i);if(n===s)break;if(i=r,r=e[--n-1],t>=r)break e}s=n,n=0}}for(;n<s;){const i=n+s>>>1;t<e[i]?s=i:n=i+1}if(i=e[n],r=e[n-1],void 0===r)return this._cachedIndex=0,this.beforeStart_(0,t,i);if(void 0===i)return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,r,t)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let t=0;t!==i;++t)e[t]=n[r+t];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}Wo.prototype.beforeStart_=Wo.prototype.copySampleValue_,Wo.prototype.afterEnd_=Wo.prototype.copySampleValue_;class jo extends Wo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:k,endingEnd:k}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,s=t+1,a=i[r],o=i[s];if(void 0===a)switch(this.getSettings_().endingStart){case V:r=t,a=2*e-n;break;case W:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(void 0===o)switch(this.getSettings_().endingEnd){case V:s=t,o=2*n-e;break;case W:s=1,o=n+i[1]-i[0];break;default:s=t-1,o=e}const l=.5*(n-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,v=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,y=(-1-d)*f+(1.5+d)*m+.5*p,x=d*f-d*m;for(let t=0;t!==a;++t)r[t]=g*s[c+t]+v*s[l+t]+y*s[o+t]+x*s[h+t];return r}}class qo extends Wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let t=0;t!==a;++t)r[t]=s[l+t]*h+s[o+t]*c;return r}}class Xo extends Wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Yo{constructor(t,e,n,i){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo.convertArray(e,this.TimeBufferType),this.values=Vo.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo.convertArray(t.times,Array),values:Vo.convertArray(t.values,Array)};const e=t.getInterpolation();e!==t.DefaultInterpolation&&(n.interpolation=e)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case H:e=this.InterpolantFactoryMethodDiscrete;break;case G:e=this.InterpolantFactoryMethodLinear;break;case U:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){const e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(e);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return H;case this.InterpolantFactoryMethodLinear:return G;case this.InterpolantFactoryMethodSmooth:return U}}getValueSize(){return this.values.length/this.times.length}shift(t){if(0!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(1!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;-1!==s&&n[s]>e;)--s;if(++s,0!==r||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const t=this.getValueSize();this.times=Vo.arraySlice(n,r,s),this.values=Vo.arraySlice(this.values,r*t,s*t)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;0===r&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let e=0;e!==r;e++){const i=n[e];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,e,i),t=!1;break}if(null!==s&&s>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,e,i,s),t=!1;break}s=i}if(void 0!==i&&Vo.isTypedArray(i))for(let e=0,n=i.length;e!==n;++e){const n=i[e];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,e,n),t=!1;break}}return t}optimize(){const t=Vo.arraySlice(this.times),e=Vo.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===U,r=t.length-1;let s=1;for(let a=1;a<r;++a){let r=!1;const o=t[a];if(o!==t[a+1]&&(1!==a||o!==t[0]))if(i)r=!0;else{const t=a*n,i=t-n,s=t+n;for(let a=0;a!==n;++a){const n=e[t+a];if(n!==e[i+a]||n!==e[s+a]){r=!0;break}}}if(r){if(a!==s){t[s]=t[a];const i=a*n,r=s*n;for(let t=0;t!==n;++t)e[r+t]=e[i+t]}++s}}if(r>0){t[s]=t[r];for(let t=r*n,i=s*n,a=0;a!==n;++a)e[i+a]=e[t+a];++s}return s!==t.length?(this.times=Vo.arraySlice(t,0,s),this.values=Vo.arraySlice(e,0,s*n)):(this.times=t,this.values=e),this}clone(){const t=Vo.arraySlice(this.times,0),e=Vo.arraySlice(this.values,0),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}Yo.prototype.TimeBufferType=Float32Array,Yo.prototype.ValueBufferType=Float32Array,Yo.prototype.DefaultInterpolation=G;class Zo extends Yo{}Zo.prototype.ValueTypeName="bool",Zo.prototype.ValueBufferType=Array,Zo.prototype.DefaultInterpolation=H,Zo.prototype.InterpolantFactoryMethodLinear=void 0,Zo.prototype.InterpolantFactoryMethodSmooth=void 0;class Jo extends Yo{}Jo.prototype.ValueTypeName="color";class Qo extends Yo{}Qo.prototype.ValueTypeName="number";class Ko extends Wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e);let l=t*a;for(let t=l+a;l!==t;l+=4)At.slerpFlat(r,0,s,l-a,s,l,o);return r}}class $o extends Yo{InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}}$o.prototype.ValueTypeName="quaternion",$o.prototype.DefaultInterpolation=G,$o.prototype.InterpolantFactoryMethodSmooth=void 0;class tl extends Yo{}tl.prototype.ValueTypeName="string",tl.prototype.ValueBufferType=Array,tl.prototype.DefaultInterpolation=H,tl.prototype.InterpolantFactoryMethodLinear=void 0,tl.prototype.InterpolantFactoryMethodSmooth=void 0;class el extends Yo{}el.prototype.ValueTypeName="vector";class nl{constructor(t,e=-1,n,i=2500){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ct(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let t=0,r=n.length;t!==r;++t)e.push(il(n[t]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let t=0,i=n.length;t!==i;++t)e.push(Yo.toJSON(n[t]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,s=[];for(let t=0;t<r;t++){let a=[],o=[];a.push((t+r-1)%r,t,(t+1)%r),o.push(0,1,0);const l=Vo.getKeyframeOrder(a);a=Vo.sortedArray(a,1,l),o=Vo.sortedArray(o,1,l),i||0!==a[0]||(a.push(r),o.push(o[0])),s.push(new Qo(".morphTargetInfluences["+e[t].name+"]",a,o).scale(1/n))}return new this(t,-1,s)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const e=t;n=e.geometry&&e.geometry.animations||e.animations}for(let t=0;t<n.length;t++)if(n[t].name===e)return n[t];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let e=0,n=t.length;e<n;e++){const n=t[e],s=n.name.match(r);if(s&&s.length>1){const t=s[1];let e=i[t];e||(i[t]=e=[]),e.push(n)}}const s=[];for(const t in i)s.push(this.CreateFromMorphTargetSequence(t,i[t],e,n));return s}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(t,e,n,i,r){if(0!==n.length){const s=[],a=[];Vo.flattenJSON(n,s,a,i),0!==s.length&&r.push(new t(e,s,a))}},i=[],r=t.name||"default",s=t.fps||30,a=t.blendMode;let o=t.length||-1;const l=t.hierarchy||[];for(let t=0;t<l.length;t++){const r=l[t].keys;if(r&&0!==r.length)if(r[0].morphTargets){const t={};let e;for(e=0;e<r.length;e++)if(r[e].morphTargets)for(let n=0;n<r[e].morphTargets.length;n++)t[r[e].morphTargets[n]]=-1;for(const n in t){const t=[],s=[];for(let i=0;i!==r[e].morphTargets.length;++i){const i=r[e];t.push(i.time),s.push(i.morphTarget===n?1:0)}i.push(new Qo(".morphTargetInfluence["+n+"]",t,s))}o=t.length*(s||1)}else{const s=".bones["+e[t].name+"]";n(el,s+".position",r,"pos",i),n($o,s+".quaternion",r,"rot",i),n(el,s+".scale",r,"scl",i)}}if(0===i.length)return null;return new this(r,o,i,a)}resetDuration(){let t=0;for(let e=0,n=this.tracks.length;e!==n;++e){const n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function il(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qo;case"vector":case"vector2":case"vector3":case"vector4":return el;case"color":return Jo;case"quaternion":return $o;case"bool":case"boolean":return Zo;case"string":return tl}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type);if(void 0===t.times){const e=[],n=[];Vo.flattenJSON(t.keys,e,n,"value"),t.times=e,t.values=n}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}const rl={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class sl{constructor(t,e,n){const i=this;let r,s=!1,a=0,o=0;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===s&&void 0!==i.onStart&&i.onStart(t,a,o),s=!0},this.itemEnd=function(t){a++,void 0!==i.onProgress&&i.onProgress(t,a,o),a===o&&(s=!1,void 0!==i.onLoad&&i.onLoad())},this.itemError=function(t){void 0!==i.onError&&i.onError(t)},this.resolveURL=function(t){return r?r(t):t},this.setURLModifier=function(t){return r=t,this},this.addHandler=function(t,e){return l.push(t,e),this},this.removeHandler=function(t){const e=l.indexOf(t);return-1!==e&&l.splice(e,2),this},this.getHandler=function(t){for(let e=0,n=l.length;e<n;e+=2){const n=l[e],i=l[e+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null}}}const al=new sl;class ol{constructor(t){this.manager=void 0!==t?t:al,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise((function(i,r){n.load(t,i,e,r)}))}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}const ll={};class cl extends ol{constructor(t){super(t)}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=rl.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;if(void 0!==ll[t])return void ll[t].push({onLoad:e,onProgress:n,onError:i});const a=t.match(/^data:(.*?)(;base64)?,(.*)$/);let o;if(a){const n=a[1],s=!!a[2];let o=a[3];o=decodeURIComponent(o),s&&(o=atob(o));try{let i;const s=(this.responseType||"").toLowerCase();switch(s){case"arraybuffer":case"blob":const t=new Uint8Array(o.length);for(let e=0;e<o.length;e++)t[e]=o.charCodeAt(e);i="blob"===s?new Blob([t.buffer],{type:n}):t.buffer;break;case"document":const e=new DOMParser;i=e.parseFromString(o,n);break;case"json":i=JSON.parse(o);break;default:i=o}setTimeout((function(){e&&e(i),r.manager.itemEnd(t)}),0)}catch(e){setTimeout((function(){i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}),0)}}else{ll[t]=[],ll[t].push({onLoad:e,onProgress:n,onError:i}),o=new XMLHttpRequest,o.open("GET",t,!0),o.addEventListener("load",(function(e){const n=this.response,i=ll[t];if(delete ll[t],200===this.status||0===this.status){0===this.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),rl.add(t,n);for(let t=0,e=i.length;t<e;t++){const e=i[t];e.onLoad&&e.onLoad(n)}r.manager.itemEnd(t)}else{for(let t=0,n=i.length;t<n;t++){const n=i[t];n.onError&&n.onError(e)}r.manager.itemError(t),r.manager.itemEnd(t)}}),!1),o.addEventListener("progress",(function(e){const n=ll[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onProgress&&i.onProgress(e)}}),!1),o.addEventListener("error",(function(e){const n=ll[t];delete ll[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}r.manager.itemError(t),r.manager.itemEnd(t)}),!1),o.addEventListener("abort",(function(e){const n=ll[t];delete ll[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}r.manager.itemError(t),r.manager.itemEnd(t)}),!1),void 0!==this.responseType&&(o.responseType=this.responseType),void 0!==this.withCredentials&&(o.withCredentials=this.withCredentials),o.overrideMimeType&&o.overrideMimeType(void 0!==this.mimeType?this.mimeType:"text/plain");for(const t in this.requestHeader)o.setRequestHeader(t,this.requestHeader[t]);o.send(null)}return r.manager.itemStart(t),o}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class hl extends ol{constructor(t){super(t)}load(t,e,n,i){void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=rl.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function o(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1),rl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(e){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1),i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),"data:"!==t.substr(0,5)&&void 0!==this.crossOrigin&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class ul extends ol{constructor(t){super(t)}load(t,e,n,i){const r=new ei,s=new hl(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function o(n){s.load(t[n],(function(t){r.images[n]=t,a++,6===a&&(r.needsUpdate=!0,e&&e(r))}),void 0,i)}for(let e=0;e<t.length;++e)o(e);return r}}class dl extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new ii,a=new cl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,(function(t){const n=r.parse(t);n&&(void 0!==n.image?s.image=n.image:void 0!==n.data&&(s.image.width=n.width,s.image.height=n.height,s.image.data=n.data),s.wrapS=void 0!==n.wrapS?n.wrapS:u,s.wrapT=void 0!==n.wrapT?n.wrapT:u,s.magFilter=void 0!==n.magFilter?n.magFilter:g,s.minFilter=void 0!==n.minFilter?n.minFilter:g,s.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.encoding&&(s.encoding=n.encoding),void 0!==n.flipY&&(s.flipY=n.flipY),void 0!==n.format&&(s.format=n.format),void 0!==n.type&&(s.type=n.type),void 0!==n.mipmaps&&(s.mipmaps=n.mipmaps,s.minFilter=y),1===n.mipmapCount&&(s.minFilter=g),void 0!==n.generateMipmaps&&(s.generateMipmaps=n.generateMipmaps),s.needsUpdate=!0,e&&e(s,n))}),n,i),s}}class pl extends ol{constructor(t){super(t)}load(t,e,n,i){const r=new bt,s=new hl(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,(function(n){r.image=n;const i=t.search(/\.jpe?g($|\?)/i)>0||0===t.search(/^data\:image\/jpeg/);r.format=i?T:E,r.needsUpdate=!0,void 0!==e&&e(r)}),n,i),r}}class ml{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let s;s=e||t*n[r-1];let a,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(r-1);const c=n[i];return(i+(s-c)/(n[i+1]-c))/(r-1)}getTangent(t,e){const n=1e-4;let i=t-n,r=t+n;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new vt:new Lt);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new Lt,i=[],r=[],s=[],a=new Lt,o=new se;for(let e=0;e<=t;e++){const n=e/t;i[e]=this.getTangentAt(n,new Lt),i[e].normalize()}r[0]=new Lt,s[0]=new Lt;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let e=1;e<=t;e++){if(r[e]=r[e-1].clone(),s[e]=s[e-1].clone(),a.crossVectors(i[e-1],i[e]),a.length()>Number.EPSILON){a.normalize();const t=Math.acos(ht(i[e-1].dot(i[e]),-1,1));r[e].applyMatrix4(o.makeRotationAxis(a,t))}s[e].crossVectors(i[e],r[e])}if(!0===e){let e=Math.acos(ht(r[0].dot(r[t]),-1,1));e/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(e=-e);for(let n=1;n<=t;n++)r[n].applyMatrix4(o.makeRotationAxis(i[n],e*n)),s[n].crossVectors(i[n],r[n])}return{tangents:i,normals:r,binormals:s}}clone(){return(new this.constructor).copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fl extends ml{constructor(t=0,e=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e){const n=e||new vt,i=2*Math.PI;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),!0!==this.aClockwise||s||(r===i?r=-i:r-=i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(0!==this.aRotation){const t=Math.cos(this.aRotation),e=Math.sin(this.aRotation),n=o-this.aX,i=l-this.aY;o=n*t-i*e+this.aX,l=n*e+i*t+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}fl.prototype.isEllipseCurve=!0;class gl extends fl{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.type="ArcCurve"}}function vl(){let t=0,e=0,n=0,i=0;function r(r,s,a,o){t=r,e=a,n=-3*r+3*s-2*a-o,i=2*r-2*s+a+o}return{initCatmullRom:function(t,e,n,i,s){r(e,n,s*(n-t),s*(i-e))},initNonuniformCatmullRom:function(t,e,n,i,s,a,o){let l=(e-t)/s-(n-t)/(s+a)+(n-e)/a,c=(n-e)/a-(i-e)/(a+o)+(i-n)/o;l*=a,c*=a,r(e,n,l,c)},calc:function(r){const s=r*r;return t+e*r+n*s+i*(s*r)}}}gl.prototype.isArcCurve=!0;const yl=new Lt,xl=new vl,_l=new vl,wl=new vl;class bl extends ml{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Lt){const n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:0===c&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=i[(l-1)%r]:(yl.subVectors(i[0],i[1]).add(i[0]),a=yl);const h=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(yl.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=yl),"centripetal"===this.curveType||"chordal"===this.curveType){const t="chordal"===this.curveType?.5:.25;let e=Math.pow(a.distanceToSquared(h),t),n=Math.pow(h.distanceToSquared(u),t),i=Math.pow(u.distanceToSquared(o),t);n<1e-4&&(n=1),e<1e-4&&(e=n),i<1e-4&&(i=n),xl.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,e,n,i),_l.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,e,n,i),wl.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,e,n,i)}else"catmullrom"===this.curveType&&(xl.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),_l.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),wl.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return n.set(xl.calc(c),_l.calc(c),wl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new Lt).fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ml(t,e,n,i,r){const s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function Sl(t,e,n,i){return function(t,e){const n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,i)}function Tl(t,e,n,i,r){return function(t,e){const n=1-t;return n*n*n*e}(t,e)+function(t,e){const n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,i)+function(t,e){return t*t*t*e}(t,r)}bl.prototype.isCatmullRomCurve3=!0;class El extends ml{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Tl(t,i.x,r.x,s.x,a.x),Tl(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}El.prototype.isCubicBezierCurve=!0;class Al extends ml{constructor(t=new Lt,e=new Lt,n=new Lt,i=new Lt){super(),this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Lt){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Tl(t,i.x,r.x,s.x,a.x),Tl(t,i.y,r.y,s.y,a.y),Tl(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}Al.prototype.isCubicBezierCurve3=!0;class Ll extends ml{constructor(t=new vt,e=new vt){super(),this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e){const n=e||new vt;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}Ll.prototype.isLineCurve=!0;class Rl extends ml{constructor(t=new Lt,e=new Lt){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cl extends ml{constructor(t=new vt,e=new vt,n=new vt){super(),this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Sl(t,i.x,r.x,s.x),Sl(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}Cl.prototype.isQuadraticBezierCurve=!0;class Pl extends ml{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Sl(t,i.x,r.x,s.x),Sl(t,i.y,r.y,s.y),Sl(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}Pl.prototype.isQuadraticBezierCurve3=!0;class Dl extends ml{constructor(t=[]){super(),this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[0===s?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(Ml(a,o.x,l.x,c.x,h.x),Ml(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new vt).fromArray(n))}return this}}Dl.prototype.isSplineCurve=!0;var Il=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:bl,CubicBezierCurve:El,CubicBezierCurve3:Al,EllipseCurve:fl,LineCurve:Ll,LineCurve3:Rl,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Pl,SplineCurve:Dl});class Nl extends ml{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new Ll(e,t))}getPoint(t){const e=t*this.getLength(),n=this.getCurveLengths();let i=0;for(;i<n.length;){if(n[i]>=e){const t=n[i]-e,r=this.curves[i],s=r.getLength(),a=0===s?0:1-t/s;return r.getPointAt(a)}i++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s&&s.isEllipseCurve?2*t:s&&(s.isLineCurve||s.isLineCurve3)?1:s&&s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let t=0;t<o.length;t++){const i=o[t];n&&n.equals(i)||(e.push(i),n=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push((new Il[n.type]).fromJSON(n))}return this}}class Bl extends Nl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ll(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Cl(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){const a=new El(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Dl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,r,s,a,o),this}absellipse(t,e,n,i,r,s,a,o){const l=new fl(t,e,n,i,r,s,a,o);if(this.curves.length>0){const t=l.getPoint(0);t.equals(this.currentPoint)||this.lineTo(t.x,t.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zl extends Bl{constructor(t){super(t),this.uuid=ct(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push((new Bl).fromJSON(n))}return this}}class Fl extends Ce{constructor(t,e=1){super(),this.type="Light",this.color=new tn(t),this.intensity=e}dispose(){}copy(t){return super.copy(t),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),e}}Fl.prototype.isLight=!0;class Ol extends Fl{constructor(t,e,n){super(t,n),this.type="HemisphereLight",this.position.copy(Ce.DefaultUp),this.updateMatrix(),this.groundColor=new tn(e)}copy(t){return Fl.prototype.copy.call(this,t),this.groundColor.copy(t.groundColor),this}}Ol.prototype.isHemisphereLight=!0;const Hl=new se,Gl=new Lt,Ul=new Lt;class kl{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ul),e.updateMatrixWorld(),Hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(e.projectionMatrix),n.multiply(e.matrixWorldInverse)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return(new this.constructor).copy(this)}toJSON(){const t={};return 0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vl extends kl{constructor(){super(new Kn(50,1,.5,500)),this.focus=1}updateMatrices(t){const e=this.camera,n=2*lt*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;n===e.fov&&i===e.aspect&&r===e.far||(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}Vl.prototype.isSpotLightShadow=!0;class Wl extends Fl{constructor(t,e,n=0,i=Math.PI/3,r=0,s=1){super(t,e),this.type="SpotLight",this.position.copy(Ce.DefaultUp),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}Wl.prototype.isSpotLight=!0;const jl=new se,ql=new Lt,Xl=new Lt;class Yl extends kl{constructor(){super(new Kn(90,1,.5,500)),this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new Lt(1,0,0),new Lt(-1,0,0),new Lt(0,0,1),new Lt(0,0,-1),new Lt(0,1,0),new Lt(0,-1,0)],this._cubeUps=[new Lt(0,1,0),new Lt(0,1,0),new Lt(0,1,0),new Lt(0,1,0),new Lt(0,0,1),new Lt(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ql.setFromMatrixPosition(t.matrixWorld),n.position.copy(ql),Xl.copy(n.position),Xl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xl),n.updateMatrixWorld(),i.makeTranslation(-ql.x,-ql.y,-ql.z),jl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl)}}Yl.prototype.isPointLightShadow=!0;class Zl extends Fl{constructor(t,e,n=0,i=1){super(t,e),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}Zl.prototype.isPointLight=!0;class Jl extends Qn{constructor(t=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,s){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,s=n+t,a=i+e,o=i-e;if(null!==this.view&&this.view.enabled){const t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=t*this.view.offsetX,s=r+t*this.view.width,a-=e*this.view.offsetY,o=a-e*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}Jl.prototype.isOrthographicCamera=!0;class Ql extends kl{constructor(){super(new Jl(-5,5,5,-5,.5,500))}}Ql.prototype.isDirectionalLightShadow=!0;class Kl extends Fl{constructor(t,e){super(t,e),this.type="DirectionalLight",this.position.copy(Ce.DefaultUp),this.updateMatrix(),this.target=new Ce,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}Kl.prototype.isDirectionalLight=!0;class $l extends Fl{constructor(t,e){super(t,e),this.type="AmbientLight"}}$l.prototype.isAmbientLight=!0;class tc extends Fl{constructor(t,e,n=10,i=10){super(t,e),this.type="RectAreaLight",this.width=n,this.height=i}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}tc.prototype.isRectAreaLight=!0;class ec{constructor(){this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new Lt)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],n*i*1.092548),e.addScaledVector(s[5],i*r*1.092548),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],n*r*1.092548),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],1.023328*i),e.addScaledVector(s[2],1.023328*r),e.addScaledVector(s[3],1.023328*n),e.addScaledVector(s[4],.858086*n*i),e.addScaledVector(s[5],.858086*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],.858086*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return(new this.constructor).copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+3*i);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+3*i);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}ec.prototype.isSphericalHarmonics3=!0;class nc extends Fl{constructor(t=new ec,e=1){super(void 0,e),this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}nc.prototype.isLightProbe=!0;class ic extends ol{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,s=new cl(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=this.textures;function n(t){return void 0===e[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),e[t]}const i=new ko[t.type];if(void 0!==t.uuid&&(i.uuid=t.uuid),void 0!==t.name&&(i.name=t.name),void 0!==t.color&&void 0!==i.color&&i.color.setHex(t.color),void 0!==t.roughness&&(i.roughness=t.roughness),void 0!==t.metalness&&(i.metalness=t.metalness),void 0!==t.sheen&&(i.sheen=(new tn).setHex(t.sheen)),void 0!==t.emissive&&void 0!==i.emissive&&i.emissive.setHex(t.emissive),void 0!==t.specular&&void 0!==i.specular&&i.specular.setHex(t.specular),void 0!==t.shininess&&(i.shininess=t.shininess),void 0!==t.clearcoat&&(i.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(i.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.fog&&(i.fog=t.fog),void 0!==t.flatShading&&(i.flatShading=t.flatShading),void 0!==t.blending&&(i.blending=t.blending),void 0!==t.combine&&(i.combine=t.combine),void 0!==t.side&&(i.side=t.side),void 0!==t.shadowSide&&(i.shadowSide=t.shadowSide),void 0!==t.opacity&&(i.opacity=t.opacity),void 0!==t.transparent&&(i.transparent=t.transparent),void 0!==t.alphaTest&&(i.alphaTest=t.alphaTest),void 0!==t.depthTest&&(i.depthTest=t.depthTest),void 0!==t.depthWrite&&(i.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(i.colorWrite=t.colorWrite),void 0!==t.stencilWrite&&(i.stencilWrite=t.stencilWrite),void 0!==t.stencilWriteMask&&(i.stencilWriteMask=t.stencilWriteMask),void 0!==t.stencilFunc&&(i.stencilFunc=t.stencilFunc),void 0!==t.stencilRef&&(i.stencilRef=t.stencilRef),void 0!==t.stencilFuncMask&&(i.stencilFuncMask=t.stencilFuncMask),void 0!==t.stencilFail&&(i.stencilFail=t.stencilFail),void 0!==t.stencilZFail&&(i.stencilZFail=t.stencilZFail),void 0!==t.stencilZPass&&(i.stencilZPass=t.stencilZPass),void 0!==t.wireframe&&(i.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(i.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(i.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(i.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(i.rotation=t.rotation),1!==t.linewidth&&(i.linewidth=t.linewidth),void 0!==t.dashSize&&(i.dashSize=t.dashSize),void 0!==t.gapSize&&(i.gapSize=t.gapSize),void 0!==t.scale&&(i.scale=t.scale),void 0!==t.polygonOffset&&(i.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(i.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(i.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.skinning&&(i.skinning=t.skinning),void 0!==t.morphTargets&&(i.morphTargets=t.morphTargets),void 0!==t.morphNormals&&(i.morphNormals=t.morphNormals),void 0!==t.dithering&&(i.dithering=t.dithering),void 0!==t.alphaToCoverage&&(i.alphaToCoverage=t.alphaToCoverage),void 0!==t.premultipliedAlpha&&(i.premultipliedAlpha=t.premultipliedAlpha),void 0!==t.vertexTangents&&(i.vertexTangents=t.vertexTangents),void 0!==t.visible&&(i.visible=t.visible),void 0!==t.toneMapped&&(i.toneMapped=t.toneMapped),void 0!==t.userData&&(i.userData=t.userData),void 0!==t.vertexColors&&("number"==typeof t.vertexColors?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),void 0!==t.uniforms)for(const e in t.uniforms){const r=t.uniforms[e];switch(i.uniforms[e]={},r.type){case"t":i.uniforms[e].value=n(r.value);break;case"c":i.uniforms[e].value=(new tn).setHex(r.value);break;case"v2":i.uniforms[e].value=(new vt).fromArray(r.value);break;case"v3":i.uniforms[e].value=(new Lt).fromArray(r.value);break;case"v4":i.uniforms[e].value=(new St).fromArray(r.value);break;case"m3":i.uniforms[e].value=(new yt).fromArray(r.value);break;case"m4":i.uniforms[e].value=(new se).fromArray(r.value);break;default:i.uniforms[e].value=r.value}}if(void 0!==t.defines&&(i.defines=t.defines),void 0!==t.vertexShader&&(i.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(i.fragmentShader=t.fragmentShader),void 0!==t.extensions)for(const e in t.extensions)i.extensions[e]=t.extensions[e];if(void 0!==t.shading&&(i.flatShading=1===t.shading),void 0!==t.size&&(i.size=t.size),void 0!==t.sizeAttenuation&&(i.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(i.map=n(t.map)),void 0!==t.matcap&&(i.matcap=n(t.matcap)),void 0!==t.alphaMap&&(i.alphaMap=n(t.alphaMap)),void 0!==t.bumpMap&&(i.bumpMap=n(t.bumpMap)),void 0!==t.bumpScale&&(i.bumpScale=t.bumpScale),void 0!==t.normalMap&&(i.normalMap=n(t.normalMap)),void 0!==t.normalMapType&&(i.normalMapType=t.normalMapType),void 0!==t.normalScale){let e=t.normalScale;!1===Array.isArray(e)&&(e=[e,e]),i.normalScale=(new vt).fromArray(e)}return void 0!==t.displacementMap&&(i.displacementMap=n(t.displacementMap)),void 0!==t.displacementScale&&(i.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(i.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(i.roughnessMap=n(t.roughnessMap)),void 0!==t.metalnessMap&&(i.metalnessMap=n(t.metalnessMap)),void 0!==t.emissiveMap&&(i.emissiveMap=n(t.emissiveMap)),void 0!==t.emissiveIntensity&&(i.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(i.specularMap=n(t.specularMap)),void 0!==t.envMap&&(i.envMap=n(t.envMap)),void 0!==t.envMapIntensity&&(i.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(i.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(i.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(i.lightMap=n(t.lightMap)),void 0!==t.lightMapIntensity&&(i.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(i.aoMap=n(t.aoMap)),void 0!==t.aoMapIntensity&&(i.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(i.gradientMap=n(t.gradientMap)),void 0!==t.clearcoatMap&&(i.clearcoatMap=n(t.clearcoatMap)),void 0!==t.clearcoatRoughnessMap&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),void 0!==t.clearcoatNormalMap&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(i.clearcoatNormalScale=(new vt).fromArray(t.clearcoatNormalScale)),void 0!==t.transmission&&(i.transmission=t.transmission),void 0!==t.transmissionMap&&(i.transmissionMap=n(t.transmissionMap)),i}setTextures(t){return this.textures=t,this}}class rc{static decodeText(t){if("undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return-1===e?"./":t.substr(0,e+1)}}class sc extends En{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}clone(){return(new this.constructor).copy(this)}toJSON(){const t=super.toJSON(this);return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}sc.prototype.isInstancedBufferGeometry=!0;class ac extends sn{constructor(t,e,n,i){"number"==typeof n&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(t,e,n),this.meshPerAttribute=i||1}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}ac.prototype.isInstancedBufferAttribute=!0;class oc extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e={},n={};function i(t,i){if(void 0!==e[i])return e[i];const r=t.interleavedBuffers[i],s=function(t,e){if(void 0!==n[e])return n[e];const i=t.arrayBuffers[e],r=new Uint32Array(i).buffer;return n[e]=r,r}(t,r.buffer),a=yn(r.type,s),o=new Es(a,r.stride);return o.uuid=r.uuid,e[i]=o,o}const r=t.isInstancedBufferGeometry?new sc:new En,s=t.data.index;if(void 0!==s){const t=yn(s.type,s.array);r.setIndex(new sn(t,1))}const a=t.data.attributes;for(const e in a){const n=a[e];let s;if(n.isInterleavedBufferAttribute){const e=i(t.data,n.data);s=new Ls(e,n.itemSize,n.offset,n.normalized)}else{const t=yn(n.type,n.array);s=new(n.isInstancedBufferAttribute?ac:sn)(t,n.itemSize,n.normalized)}void 0!==n.name&&(s.name=n.name),void 0!==n.usage&&s.setUsage(n.usage),void 0!==n.updateRange&&(s.updateRange.offset=n.updateRange.offset,s.updateRange.count=n.updateRange.count),r.setAttribute(e,s)}const o=t.data.morphAttributes;if(o)for(const e in o){const n=o[e],s=[];for(let e=0,r=n.length;e<r;e++){const r=n[e];let a;if(r.isInterleavedBufferAttribute){const e=i(t.data,r.data);a=new Ls(e,r.itemSize,r.offset,r.normalized)}else{const t=yn(r.type,r.array);a=new sn(t,r.itemSize,r.normalized)}void 0!==r.name&&(a.name=r.name),s.push(a)}r.morphAttributes[e]=s}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const l=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==l)for(let t=0,e=l.length;t!==e;++t){const e=l[t];r.addGroup(e.start,e.count,e.materialIndex)}const c=t.data.boundingSphere;if(void 0!==c){const t=new Lt;void 0!==c.center&&t.fromArray(c.center),r.boundingSphere=new Jt(t,c.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}const lc={UVMapping:i,CubeReflectionMapping:r,CubeRefractionMapping:s,EquirectangularReflectionMapping:a,EquirectangularRefractionMapping:o,CubeUVReflectionMapping:l,CubeUVRefractionMapping:c},cc={RepeatWrapping:h,ClampToEdgeWrapping:u,MirroredRepeatWrapping:d},hc={NearestFilter:p,NearestMipmapNearestFilter:m,NearestMipmapLinearFilter:f,LinearFilter:g,LinearMipmapNearestFilter:v,LinearMipmapLinearFilter:y};class uc extends ol{constructor(t){super(t),"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=rl.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a={};a.credentials="anonymous"===this.crossOrigin?"same-origin":"include",a.headers=this.requestHeader,fetch(t,a).then((function(t){return t.blob()})).then((function(t){return createImageBitmap(t,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(n){rl.add(t,n),e&&e(n),r.manager.itemEnd(t)})).catch((function(e){i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)})),r.manager.itemStart(t)}}uc.prototype.isImageBitmapLoader=!0;class dc{constructor(){this.type="ShapePath",this.color=new tn,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Bl,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t,e){function n(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n],r=new zl;r.curves=i.curves,e.push(r)}return e}function i(t,e){const n=e.length;let i=!1;for(let r=n-1,s=0;s<n;r=s++){let n=e[r],a=e[s],o=a.x-n.x,l=a.y-n.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(n=e[s],o=-o,a=e[r],l=-l),t.y<n.y||t.y>a.y)continue;if(t.y===n.y){if(t.x===n.x)return!0}else{const e=l*(t.x-n.x)-o*(t.y-n.y);if(0===e)return!0;if(e<0)continue;i=!i}}else{if(t.y!==n.y)continue;if(a.x<=t.x&&t.x<=n.x||n.x<=t.x&&t.x<=a.x)return!0}}return i}const r=po.isClockWise,s=this.subPaths;if(0===s.length)return[];if(!0===e)return n(s);let a,o,l;const c=[];if(1===s.length)return o=s[0],l=new zl,l.curves=o.curves,c.push(l),c;let h=!r(s[0].getPoints());h=t?!h:h;const u=[],d=[];let p,m,f=[],g=0;d[g]=void 0,f[g]=[];for(let e=0,n=s.length;e<n;e++)o=s[e],p=o.getPoints(),a=r(p),a=t?!a:a,a?(!h&&d[g]&&g++,d[g]={s:new zl,p:p},d[g].s.curves=o.curves,h&&g++,f[g]=[]):f[g].push({h:o,p:p[0]});if(!d[0])return n(s);if(d.length>1){let t=!1;const e=[];for(let t=0,e=d.length;t<e;t++)u[t]=[];for(let n=0,r=d.length;n<r;n++){const r=f[n];for(let s=0;s<r.length;s++){const a=r[s];let o=!0;for(let r=0;r<d.length;r++)i(a.p,d[r].p)&&(n!==r&&e.push({froms:n,tos:r,hole:s}),o?(o=!1,u[r].push(a)):t=!0);o&&u[n].push(a)}}e.length>0&&(t||(f=u))}for(let t=0,e=d.length;t<e;t++){l=d[t].s,c.push(l),m=f[t];for(let t=0,e=m.length;t<e;t++)l.holes.push(m[t].h)}return c}}class pc{constructor(t){this.type="Font",this.data=t}generateShapes(t,e=100){const n=[],i=function(t,e,n){const i=Array.from(t),r=e/n.resolution,s=(n.boundingBox.yMax-n.boundingBox.yMin+n.underlineThickness)*r,a=[];let o=0,l=0;for(let t=0;t<i.length;t++){const e=i[t];if("\n"===e)o=0,l-=s;else{const t=mc(e,r,o,l,n);o+=t.offsetX,a.push(t.path)}}return a}(t,e,this.data);for(let t=0,e=i.length;t<e;t++)Array.prototype.push.apply(n,i[t].toShapes());return n}}function mc(t,e,n,i,r){const s=r.glyphs[t]||r.glyphs["?"];if(!s)return void console.error('THREE.Font: character "'+t+'" does not exists in font family '+r.familyName+".");const a=new dc;let o,l,c,h,u,d,p,m;if(s.o){const t=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let r=0,s=t.length;r<s;){switch(t[r++]){case"m":o=t[r++]*e+n,l=t[r++]*e+i,a.moveTo(o,l);break;case"l":o=t[r++]*e+n,l=t[r++]*e+i,a.lineTo(o,l);break;case"q":c=t[r++]*e+n,h=t[r++]*e+i,u=t[r++]*e+n,d=t[r++]*e+i,a.quadraticCurveTo(u,d,c,h);break;case"b":c=t[r++]*e+n,h=t[r++]*e+i,u=t[r++]*e+n,d=t[r++]*e+i,p=t[r++]*e+n,m=t[r++]*e+i,a.bezierCurveTo(u,d,p,m,c,h)}}}return{offsetX:s.ha*e,path:a}}pc.prototype.isFont=!0;let fc;const gc={getContext:function(){return void 0===fc&&(fc=new(window.AudioContext||window.webkitAudioContext)),fc},setContext:function(t){fc=t}};class vc extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(this.manager);s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{const t=n.slice(0);gc.getContext().decodeAudioData(t,(function(t){e(t)}))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}}class yc extends nc{constructor(t,e,n=1){super(void 0,n);const i=(new tn).set(t),r=(new tn).set(e),s=new Lt(i.r,i.g,i.b),a=new Lt(r.r,r.g,r.b),o=Math.sqrt(Math.PI),l=o*Math.sqrt(.75);this.sh.coefficients[0].copy(s).add(a).multiplyScalar(o),this.sh.coefficients[1].copy(s).sub(a).multiplyScalar(l)}}yc.prototype.isHemisphereLightProbe=!0;class xc extends nc{constructor(t,e=1){super(void 0,e);const n=(new tn).set(t);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}xc.prototype.isAmbientLightProbe=!0;const _c=new se,wc=new se;class bc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Mc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Mc(){return("undefined"==typeof performance?Date:performance).now()}const Sc=new Lt,Tc=new At,Ec=new Lt,Ac=new Lt;class Lc extends Ce{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(!0===this.isPlaying)return void console.warn("THREE.Audio: Audio is already playing.");if(!1===this.hasPlaybackControl)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,!0===this.loop&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(!1!==this.hasPlaybackControl)return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(t){return t||(t=[]),!0===this._connected?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,void 0!==this.source.detune)return!0===this.isPlaying&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const Rc=new Lt,Cc=new At,Pc=new Lt,Dc=new Lt;class Ic{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}}class Nc{constructor(t,e,n){let i,r,s;switch(this.binding=t,this.valueSize=n,e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let s=this.cumulativeWeight;if(0===s){for(let t=0;t!==i;++t)n[r+t]=n[t];s=e}else{s+=e;const t=e/s;this._mixBufferRegion(n,r,0,t,i)}this.cumulativeWeight=s}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;0===this.cumulativeWeightAdditive&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const t=e*this._origIndex;this._mixBufferRegion(n,i,t,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let t=e,r=e+e;t!==r;++t)if(n[t]!==n[t+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let t=n,r=i;t!==r;++t)e[t]=e[i+t%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let i=0;i!==r;++i)t[e+i]=t[n+i]}_slerp(t,e,n,i){At.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const s=this._workIndex*r;At.multiplyQuaternionsFlat(t,s,t,e,t,n),At.slerpFlat(t,e,t,e,t,s,i)}_lerp(t,e,n,i,r){const s=1-i;for(let a=0;a!==r;++a){const r=e+a;t[r]=t[r]*s+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let s=0;s!==r;++s){const r=e+s;t[r]=t[r]+t[n+s]*i}}}const Bc="\\[\\]\\.:\\/",zc=new RegExp("[\\[\\]\\.:\\/]","g"),Fc="[^\\[\\]\\.:\\/]",Oc="[^"+Bc.replace("\\.","")+"]",Hc=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Gc=/(WCOD+)?/.source.replace("WCOD",Oc),Uc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),kc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Vc=new RegExp("^"+Hc+Gc+Uc+kc+"$"),Wc=["material","materials","bones"];class jc{constructor(t,e,n){this.path=e,this.parsedPath=n||jc.parseTrackName(e),this.node=jc.findNode(t,this.parsedPath.nodeName)||t,this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new jc.Composite(t,e,n):new jc(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zc,"")}static parseTrackName(t){const e=Vc.exec(t);if(!e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){const t=n.nodeName.substring(i+1);-1!==Wc.indexOf(t)&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=t)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(!e||""===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){const n=function(t){for(let i=0;i<t.length;i++){const r=t[i];if(r.name===e||r.uuid===e)return r;const s=n(r.children);if(s)return s}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.node[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=jc.findNode(this.rootNode,e.nodeName)||this.rootNode,this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");if(n){let i=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let e=0;e<t.length;e++)if(t[e].name===i){i=e;break}break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==i){if(void 0===t[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[i]}}const s=t[i];if(void 0===s){const n=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?a=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(void 0!==r){if("morphTargetInfluences"===i){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.isBufferGeometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==t.morphTargetDictionary[r]&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else void 0!==s.fromArray&&void 0!==s.toArray?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}jc.Composite=class{constructor(t,e,n){const i=n||jc.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];void 0!==i&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},jc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},jc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},jc.prototype.GetterByBindingType=[jc.prototype._getValue_direct,jc.prototype._getValue_array,jc.prototype._getValue_arrayElement,jc.prototype._getValue_toArray],jc.prototype.SetterByBindingTypeAndVersioning=[[jc.prototype._setValue_direct,jc.prototype._setValue_direct_setNeedsUpdate,jc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_array,jc.prototype._setValue_array_setNeedsUpdate,jc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_arrayElement,jc.prototype._setValue_arrayElement_setNeedsUpdate,jc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_fromArray,jc.prototype._setValue_fromArray_setNeedsUpdate,jc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class qc{constructor(){this.uuid=ct(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let e=0,n=arguments.length;e!==n;++e)t[arguments[e].uuid]=e;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length;let a,o=t.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){const h=arguments[c],u=h.uuid;let d=e[u];if(void 0===d){d=o++,e[u]=d,t.push(h);for(let t=0,e=s;t!==e;++t)r[t].push(new jc(h,n[t],i[t]))}else if(d<l){a=t[d];const o=--l,c=t[o];e[c.uuid]=d,t[d]=c,e[u]=o,t[o]=h;for(let t=0,e=s;t!==e;++t){const e=r[t],s=e[o];let a=e[d];e[d]=s,void 0===a&&(a=new jc(h,n[t],i[t])),e[o]=a}}else t[d]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const a=arguments[s],o=a.uuid,l=e[o];if(void 0!==l&&l>=r){const s=r++,c=t[s];e[c.uuid]=l,t[l]=c,e[o]=s,t[s]=a;for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[s],r=e[l];e[l]=i,e[s]=r}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,s=t.length;for(let a=0,o=arguments.length;a!==o;++a){const o=arguments[a].uuid,l=e[o];if(void 0!==l)if(delete e[o],l<r){const a=--r,o=t[a],c=--s,h=t[c];e[o.uuid]=l,t[l]=o,e[h.uuid]=a,t[a]=h,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[a],r=e[c];e[l]=i,e[a]=r,e.pop()}}else{const r=--s,a=t[r];r>0&&(e[a.uuid]=l),t[l]=a,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t];e[l]=e[r],e.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(void 0!==i)return r[i];const s=this._paths,a=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);i=r.length,n[t]=i,s.push(t),a.push(e),r.push(h);for(let n=c,i=o.length;n!==i;++n){const i=o[n];h[n]=new jc(i,t,e)}return h}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){const i=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length-1,o=s[a];e[t[a]]=n,s[n]=o,s.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}}qc.prototype.isAnimationObjectGroup=!0;class Xc{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,s=r.length,a=new Array(s),o={endingStart:k,endingEnd:k};for(let t=0;t!==s;++t){const e=r[t].createInterpolant(null);a[t]=e,e.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const n=this._clip.duration,i=t._clip.duration,r=i/n,s=n/i;t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,s=this.timeScale;let a=this._timeScaleInterpolant;null===a&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,o[1]=r+n,l[0]=t/s,l[1]=e/s,this}stopWarping(){const t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled)return void this._updateWeight(t);const r=this._startTime;if(null!==r){const i=(t-r)*n;if(i<0||0===n)return;this._startTime=null,e=n*i}e*=this._updateTimeScale(t);const s=this._updateTime(e),a=this._updateWeight(t);if(a>0){const t=this._interpolants,e=this._propertyBindings;switch(this.blendMode){case q:for(let n=0,i=t.length;n!==i;++n)t[n].evaluate(s),e[n].accumulateAdditive(a);break;case j:default:for(let n=0,r=t.length;n!==r;++n)t[n].evaluate(s),e[n].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(null!==n){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),0===i&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(null!==n){e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const s=2202===n;if(0===t)return-1===r?i:s&&1==(1&r)?e-i:i;if(2200===n){-1===r&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else{if(!(i<0)){this.time=i;break t}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===r&&(t>=0?(r=0,this._setEndings(!0,0===this.repetitions,s)):this._setEndings(0===this.repetitions,!0,s)),i>=e||i<0){const n=Math.floor(i/e);i-=e*n,r+=Math.abs(n);const a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===a){const e=t<0;this._setEndings(e,!e,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:n})}}else this.time=i;if(s&&1==(1&r))return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=V,i.endingEnd=V):(i.endingStart=t?this.zeroSlopeAtStart?V:k:W,i.endingEnd=e?this.zeroSlopeAtEnd?V:k:W)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let s=this._weightInterpolant;null===s&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,o=s.sampleValues;return a[0]=r,o[0]=e,a[1]=r+t,o[1]=n,this}}class Yc extends rt{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,s=t._propertyBindings,a=t._interpolants,o=n.uuid,l=this._bindingsByRootAndName;let c=l[o];void 0===c&&(c={},l[o]=c);for(let t=0;t!==r;++t){const r=i[t],l=r.name;let h=c[l];if(void 0!==h)s[t]=h;else{if(h=s[t],void 0!==h){null===h._cacheIndex&&(++h.referenceCount,this._addInactiveBinding(h,o,l));continue}const i=e&&e._propertyBindings[t].binding.parsedPath;h=new Nc(jc.create(n,l,i),r.ValueTypeName,r.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,o,l),s[t]=h}a[t].resultBuffer=h.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){const e=(t._localRoot||this._root).uuid,n=t._clip.uuid,i=this._actionsByClip[n];this._bindAction(t,i&&i.knownActions[0]),this._addInactiveAction(t,n,e)}const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==n.useCount++&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.useCount&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return null!==e&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let s=r[e];if(void 0===s)s={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=s;else{const e=s.knownActions;t._byClipCacheIndex=e.length,e.push(t)}t._cacheIndex=i.length,i.push(t),s.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,s=this._actionsByClip,a=s[r],o=a.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;delete a.actionByRoot[(t._localRoot||this._root).uuid],0===o.length&&delete s[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.referenceCount&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let s=i[e];void 0===s&&(s={},i[e]=s),s[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,a=s[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete a[r],0===Object.keys(a).length&&delete s[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return void 0===n&&(n=new qo(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let s="string"==typeof t?nl.findByName(i,t):t;const a=null!==s?s.uuid:t,o=this._actionsByClip[a];let l=null;if(void 0===n&&(n=null!==s?s.blendMode:j),void 0!==o){const t=o.actionByRoot[r];if(void 0!==t&&t.blendMode===n)return t;l=o.knownActions[0],null===s&&(s=l._clip)}if(null===s)return null;const c=new Xc(this,s,e,n);return this._bindAction(c,l),this._addInactiveAction(c,a,r),c}existingAction(t,e){const n=e||this._root,i=n.uuid,r="string"==typeof t?nl.findByName(n,t):t,s=r?r.uuid:t,a=this._actionsByClip[s];return void 0!==a&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),s=this._accuIndex^=1;for(let a=0;a!==n;++a){e[a]._update(i,t,r,s)}const a=this._bindings,o=this._nActiveBindings;for(let t=0;t!==o;++t)a[t].apply(s);return this}setTime(t){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(void 0!==r){const t=r.knownActions;for(let n=0,i=t.length;n!==i;++n){const i=t[n];this._deactivateAction(i);const r=i._cacheIndex,s=e[e.length-1];i._cacheIndex=null,i._byClipCacheIndex=null,s._cacheIndex=r,e[r]=s,e.pop(),this._removeInactiveBindingsForAction(i)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const t in n){const i=n[t].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}const i=this._bindingsByRootAndName[e];if(void 0!==i)for(const t in i){const e=i[t];e.restoreOriginalState(),this._removeInactiveBinding(e)}}uncacheAction(t,e){const n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}}Yc.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class Zc{constructor(t){"string"==typeof t&&(console.warn("THREE.Uniform: Type parameter is no longer needed."),t=arguments[1]),this.value=t}clone(){return new Zc(void 0===this.value.clone?this.value:this.value.clone())}}class Jc extends Es{constructor(t,e,n=1){super(t,e),this.meshPerAttribute=n||1}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}Jc.prototype.isInstancedInterleavedBuffer=!0;class Qc{constructor(t,e,n,i,r){this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){!0===t&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}Qc.prototype.isGLBufferAttribute=!0;function Kc(t,e){return t.distance-e.distance}function $c(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),!0===i){const i=t.children;for(let t=0,r=i.length;t<r;t++)$c(i[t],e,n,!0)}}const th=new vt;class eh{constructor(t=new vt(1/0,1/0),e=new vt(-1/0,-1/0)){this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=th.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return void 0===t&&(console.warn("THREE.Box2: .getCenter() target is now required"),t=new vt),this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return void 0===t&&(console.warn("THREE.Box2: .getSize() target is now required"),t=new vt),this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return void 0===e&&(console.warn("THREE.Box2: .getParameter() target is now required"),e=new vt),e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return void 0===e&&(console.warn("THREE.Box2: .clampPoint() target is now required"),e=new vt),e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return th.copy(t).clamp(this.min,this.max).sub(t).length()}intersect(t){return this.min.max(t.min),this.max.min(t.max),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}eh.prototype.isBox2=!0;const nh=new Lt,ih=new Lt;class rh{constructor(t=new Lt,e=new Lt){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return void 0===t&&(console.warn("THREE.Line3: .getCenter() target is now required"),t=new Lt),t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return void 0===t&&(console.warn("THREE.Line3: .delta() target is now required"),t=new Lt),t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return void 0===e&&(console.warn("THREE.Line3: .at() target is now required"),e=new Lt),this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){nh.subVectors(t,this.start),ih.subVectors(this.end,this.start);const n=ih.dot(ih);let i=ih.dot(nh)/n;return e&&(i=ht(i,0,1)),i}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return void 0===n&&(console.warn("THREE.Line3: .closestPointToPoint() target is now required"),n=new Lt),this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return(new this.constructor).copy(this)}}class sh extends Ce{constructor(t){super(),this.material=t,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}sh.prototype.isImmediateRenderObject=!0;const ah=new Lt;const oh=new Lt,lh=new se,ch=new se;class hh extends ya{constructor(t){const e=uh(t),n=new En,i=[],r=[],s=new tn(0,0,1),a=new tn(0,1,0);for(let t=0;t<e.length;t++){const n=e[t];n.parent&&n.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new mn(i,3)),n.setAttribute("color",new mn(r,3));super(n,new ca({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");ch.copy(this.root.matrixWorld).invert();for(let t=0,n=0;t<e.length;t++){const r=e[t];r.parent&&r.parent.isBone&&(lh.multiplyMatrices(ch,r.matrixWorld),oh.setFromMatrixPosition(lh),i.setXYZ(n,oh.x,oh.y,oh.z),lh.multiplyMatrices(ch,r.parent.matrixWorld),oh.setFromMatrixPosition(lh),i.setXYZ(n+1,oh.x,oh.y,oh.z),n+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}}function uh(t){const e=[];t&&t.isBone&&e.push(t);for(let n=0;n<t.children.length;n++)e.push.apply(e,uh(t.children[n]));return e}const dh=new Lt,ph=new tn,mh=new tn;class fh extends ya{constructor(t=10,e=10,n=4473924,i=8947848){n=new tn(n),i=new tn(i);const r=e/2,s=t/e,a=t/2,o=[],l=[];for(let t=0,c=0,h=-a;t<=e;t++,h+=s){o.push(-a,0,h,a,0,h),o.push(h,0,-a,h,0,a);const e=t===r?n:i;e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3}const c=new En;c.setAttribute("position",new mn(o,3)),c.setAttribute("color",new mn(l,3));super(c,new ca({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}}const gh=new Lt,vh=new Lt,yh=new Lt;const xh=new Lt,_h=new Qn;function wh(t,e,n,i,r,s,a){xh.set(r,s,a).unproject(i);const o=e[t];if(void 0!==o){const t=n.getAttribute("position");for(let e=0,n=o.length;e<n;e++)t.setXYZ(o[e],xh.x,xh.y,xh.z)}}const bh=new Pt;class Mh extends ya{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new En;r.setIndex(new sn(n,1)),r.setAttribute("position",new sn(i,3)),super(r,new ca({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&bh.setFromObject(this.object),bh.isEmpty())return;const e=bh.min,n=bh.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t){return ya.prototype.copy.call(this,t),this.object=t.object,this}}const Sh=new Lt;let Th,Eh;class Ah extends ya{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new En;n.setAttribute("position",new mn(e,3)),n.setAttribute("color",new mn([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));super(n,new ca({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Lh=new Float32Array(1),Rh=new Int32Array(Lh.buffer);const Ch=Math.pow(2,8),Ph=[.125,.215,.35,.446,.526,.582],Dh=5+Ph.length,Ih=20,Nh={[X]:0,[Y]:1,[J]:2,[Q]:3,[K]:4,[$]:5,[Z]:6},Bh=new en({side:1,depthWrite:!1,depthTest:!1}),zh=new Wn(new qn,Bh),Fh=new Jl,{_lodPlanes:Oh,_sizeLods:Hh,_sigmas:Gh}=Yh(),Uh=new tn;let kh=null;const Vh=(1+Math.sqrt(5))/2,Wh=1/Vh,jh=[new Lt(1,1,1),new Lt(-1,1,1),new Lt(1,1,-1),new Lt(-1,1,-1),new Lt(0,Vh,Wh),new Lt(0,Vh,-Wh),new Lt(Wh,0,Vh),new Lt(-Wh,0,Vh),new Lt(Vh,Wh,0),new Lt(-Vh,Wh,0)];function qh(t){const e=Math.max(t.r,t.g,t.b),n=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);t.multiplyScalar(Math.pow(2,-n));return(n+128)/255}function Xh(t){return void 0!==t&&t.type===x&&(t.encoding===X||t.encoding===Y||t.encoding===Z)}function Yh(){const t=[],e=[],n=[];let i=8;for(let r=0;r<Dh;r++){const s=Math.pow(2,i);e.push(s);let a=1/s;r>4?a=Ph[r-8+4-1]:0==r&&(a=0),n.push(a);const o=1/(s-1),l=-o/2,c=1+o/2,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,p=3,m=2,f=1,g=new Float32Array(p*d*u),v=new Float32Array(m*d*u),y=new Float32Array(f*d*u);for(let t=0;t<u;t++){const e=t%3*2/3-1,n=t>2?0:-1,i=[e,n,0,e+2/3,n,0,e+2/3,n+1,0,e,n,0,e+2/3,n+1,0,e,n+1,0];g.set(i,p*d*t),v.set(h,m*d*t);const r=[t,t,t,t,t,t];y.set(r,f*d*t)}const x=new En;x.setAttribute("position",new sn(g,p)),x.setAttribute("uv",new sn(v,m)),x.setAttribute("faceIndex",new sn(y,f)),t.push(x),i>4&&i--}return{_lodPlanes:t,_sizeLods:e,_sigmas:n}}function Zh(t){const e=new Tt(3*Ch,3*Ch,t);return e.texture.mapping=l,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function Jh(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Qh(){const t=new vt(1,1);return new Io({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:t},inputEncoding:{value:Nh[3e3]},outputEncoding:{value:Nh[3e3]}},vertexShader:$h(),fragmentShader:`\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform vec2 texelSize;\n\n\t\t\t${tu()}\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tvec2 f = fract( uv / texelSize - 0.5 );\n\t\t\t\tuv -= f * texelSize;\n\t\t\t\tvec3 tl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\t\t\t\tuv.x += texelSize.x;\n\t\t\t\tvec3 tr = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\t\t\t\tuv.y += texelSize.y;\n\t\t\t\tvec3 br = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\t\t\t\tuv.x -= texelSize.x;\n\t\t\t\tvec3 bl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;\n\n\t\t\t\tvec3 tm = mix( tl, tr, f.x );\n\t\t\t\tvec3 bm = mix( bl, br, f.x );\n\t\t\t\tgl_FragColor.rgb = mix( tm, bm, f.y );\n\n\t\t\t\tgl_FragColor = linearToOutputTexel( gl_FragColor );\n\n\t\t\t}\n\t\t`,blending:0,depthTest:!1,depthWrite:!1})}function Kh(){return new Io({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:Nh[3e3]},outputEncoding:{value:Nh[3e3]}},vertexShader:$h(),fragmentShader:`\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\t${tu()}\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;\n\t\t\t\tgl_FragColor = linearToOutputTexel( gl_FragColor );\n\n\t\t\t}\n\t\t`,blending:0,depthTest:!1,depthWrite:!1})}function $h(){return"\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute vec3 position;\n\t\tattribute vec2 uv;\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t"}function tu(){return"\n\n\t\tuniform int inputEncoding;\n\t\tuniform int outputEncoding;\n\n\t\t#include <encodings_pars_fragment>\n\n\t\tvec4 inputTexelToLinear( vec4 value ) {\n\n\t\t\tif ( inputEncoding == 0 ) {\n\n\t\t\t\treturn value;\n\n\t\t\t} else if ( inputEncoding == 1 ) {\n\n\t\t\t\treturn sRGBToLinear( value );\n\n\t\t\t} else if ( inputEncoding == 2 ) {\n\n\t\t\t\treturn RGBEToLinear( value );\n\n\t\t\t} else if ( inputEncoding == 3 ) {\n\n\t\t\t\treturn RGBMToLinear( value, 7.0 );\n\n\t\t\t} else if ( inputEncoding == 4 ) {\n\n\t\t\t\treturn RGBMToLinear( value, 16.0 );\n\n\t\t\t} else if ( inputEncoding == 5 ) {\n\n\t\t\t\treturn RGBDToLinear( value, 256.0 );\n\n\t\t\t} else {\n\n\t\t\t\treturn GammaToLinear( value, 2.2 );\n\n\t\t\t}\n\n\t\t}\n\n\t\tvec4 linearToOutputTexel( vec4 value ) {\n\n\t\t\tif ( outputEncoding == 0 ) {\n\n\t\t\t\treturn value;\n\n\t\t\t} else if ( outputEncoding == 1 ) {\n\n\t\t\t\treturn LinearTosRGB( value );\n\n\t\t\t} else if ( outputEncoding == 2 ) {\n\n\t\t\t\treturn LinearToRGBE( value );\n\n\t\t\t} else if ( outputEncoding == 3 ) {\n\n\t\t\t\treturn LinearToRGBM( value, 7.0 );\n\n\t\t\t} else if ( outputEncoding == 4 ) {\n\n\t\t\t\treturn LinearToRGBM( value, 16.0 );\n\n\t\t\t} else if ( outputEncoding == 5 ) {\n\n\t\t\t\treturn LinearToRGBD( value, 256.0 );\n\n\t\t\t} else {\n\n\t\t\t\treturn LinearToGamma( value, 2.2 );\n\n\t\t\t}\n\n\t\t}\n\n\t\tvec4 envMapTexelToLinear( vec4 color ) {\n\n\t\t\treturn inputTexelToLinear( color );\n\n\t\t}\n\t"}ml.create=function(t,e){return console.log("THREE.Curve.create() has been deprecated"),t.prototype=Object.create(ml.prototype),t.prototype.constructor=t,t.prototype.getPoint=e,t},Bl.prototype.fromPoints=function(t){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(t)},fh.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")},hh.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")},ol.prototype.extractUrlBase=function(t){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),rc.extractUrlBase(t)},ol.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}},eh.prototype.center=function(t){return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."),this.getCenter(t)},eh.prototype.empty=function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()},eh.prototype.isIntersectionBox=function(t){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},eh.prototype.size=function(t){return console.warn("THREE.Box2: .size() has been renamed to .getSize()."),this.getSize(t)},Pt.prototype.center=function(t){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(t)},Pt.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()},Pt.prototype.isIntersectionBox=function(t){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},Pt.prototype.isIntersectionSphere=function(t){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)},Pt.prototype.size=function(t){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(t)},Jt.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()},ai.prototype.setFromMatrix=function(t){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(t)},rh.prototype.center=function(t){return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."),this.getCenter(t)},yt.prototype.flattenToArrayOffset=function(t,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,e)},yt.prototype.multiplyVector3=function(t){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),t.applyMatrix3(this)},yt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")},yt.prototype.applyToBufferAttribute=function(t){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),t.applyMatrix3(this)},yt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")},yt.prototype.getInverse=function(t){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(t).invert()},se.prototype.extractPosition=function(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)},se.prototype.flattenToArrayOffset=function(t,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,e)},se.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),(new Lt).setFromMatrixColumn(this,3)},se.prototype.setRotationFromQuaternion=function(t){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(t)},se.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")},se.prototype.multiplyVector3=function(t){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.multiplyVector4=function(t){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")},se.prototype.rotateAxis=function(t){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),t.transformDirection(this)},se.prototype.crossVector=function(t){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")},se.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")},se.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")},se.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")},se.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")},se.prototype.applyToBufferAttribute=function(t){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},se.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")},se.prototype.makeFrustum=function(t,e,n,i,r,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(t,e,i,n,r,s)},se.prototype.getInverse=function(t){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(t).invert()},Ne.prototype.isIntersectionLine=function(t){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(t)},At.prototype.multiplyVector3=function(t){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),t.applyQuaternion(this)},At.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()},re.prototype.isIntersectionBox=function(t){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},re.prototype.isIntersectionPlane=function(t){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(t)},re.prototype.isIntersectionSphere=function(t){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)},je.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()},je.prototype.barycoordFromPoint=function(t,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(t,e)},je.prototype.midpoint=function(t){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(t)},je.prototypenormal=function(t){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(t)},je.prototype.plane=function(t){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(t)},je.barycoordFromPoint=function(t,e,n,i,r){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),je.getBarycoord(t,e,n,i,r)},je.normal=function(t,e,n,i){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),je.getNormal(t,e,n,i)},zl.prototype.extractAllPoints=function(t){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(t)},zl.prototype.extrude=function(t){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new go(this,t)},zl.prototype.makeGeometry=function(t){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new Mo(this,t)},vt.prototype.fromAttribute=function(t,e,n){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},vt.prototype.distanceToManhattan=function(t){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)},vt.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()},Lt.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")},Lt.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")},Lt.prototype.getPositionFromMatrix=function(t){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(t)},Lt.prototype.getScaleFromMatrix=function(t){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(t)},Lt.prototype.getColumnFromMatrix=function(t,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,t)},Lt.prototype.applyProjection=function(t){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(t)},Lt.prototype.fromAttribute=function(t,e,n){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},Lt.prototype.distanceToManhattan=function(t){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)},Lt.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()},St.prototype.fromAttribute=function(t,e,n){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},St.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()},Ce.prototype.getChildByName=function(t){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(t)},Ce.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")},Ce.prototype.translate=function(t,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,t)},Ce.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")},Ce.prototype.applyMatrix=function(t){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(t)},Object.defineProperties(Ce.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(t){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=t}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}}),Wn.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")},Object.defineProperties(Wn.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),0},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}}),$s.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")},Kn.prototype.setLens=function(t,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),void 0!==e&&(this.filmGauge=e),this.setFocalLength(t)},Object.defineProperties(Fl.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(t){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=t}},shadowCameraLeft:{set:function(t){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=t}},shadowCameraRight:{set:function(t){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=t}},shadowCameraTop:{set:function(t){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=t}},shadowCameraBottom:{set:function(t){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=t}},shadowCameraNear:{set:function(t){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=t}},shadowCameraFar:{set:function(t){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=t}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(t){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=t}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(t){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=t}},shadowMapHeight:{set:function(t){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=t}}}),Object.defineProperties(sn.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===nt},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(nt)}}}),sn.prototype.setDynamic=function(t){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(!0===t?nt:et),this},sn.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},sn.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")},En.prototype.addIndex=function(t){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(t)},En.prototype.addAttribute=function(t,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),e&&e.isBufferAttribute||e&&e.isInterleavedBufferAttribute?"index"===t?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(t,e):(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(t,new sn(arguments[1],arguments[2])))},En.prototype.addDrawCall=function(t,e,n){void 0!==n&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(t,e)},En.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()},En.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")},En.prototype.removeAttribute=function(t){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(t)},En.prototype.applyMatrix=function(t){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(t)},Object.defineProperties(En.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}}),Es.prototype.setDynamic=function(t){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(!0===t?nt:et),this},Es.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")},go.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")},go.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")},go.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")},Ts.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")},Zc.prototype.onUpdate=function(){return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."),this},Object.defineProperties(Xe.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new tn}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(t){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=1===t}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(t){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=t}}}),Object.defineProperties(Jn.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(t){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=t}}}),ws.prototype.clearTarget=function(t,e,n,i){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(t),this.clear(e,n,i)},ws.prototype.animate=function(t){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(t)},ws.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()},ws.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()},ws.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision},ws.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()},ws.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")},ws.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")},ws.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")},ws.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")},ws.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")},ws.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")},ws.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures},ws.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")},ws.prototype.enableScissorTest=function(t){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(t)},ws.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")},ws.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")},ws.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")},ws.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")},ws.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")},ws.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")},ws.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")},ws.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")},ws.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")},ws.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()},Object.defineProperties(ws.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=t}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=t}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(t){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=!0===t?Y:X}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}}),Object.defineProperties(us.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}}),Object.defineProperties(Tt.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=t}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=t}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=t}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=t}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(t){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=t}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(t){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=t}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(t){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=t}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(t){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=t}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(t){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=t}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(t){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=t}}}),Lc.prototype.load=function(t){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return(new vc).load(t,(function(t){e.setBuffer(t)})),this},Ic.prototype.getData=function(){return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."),this.getFrequencyData()},ti.prototype.updateCubeMap=function(t,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(t,e)},ti.prototype.clear=function(t,e,n,i){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(t,e,n,i)},_t.crossOrigin=void 0,_t.loadTexture=function(t,e,n,i){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const r=new pl;r.setCrossOrigin(this.crossOrigin);const s=r.load(t,n,void 0,i);return e&&(s.mapping=e),s},_t.loadTextureCube=function(t,e,n,i){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const r=new ul;r.setCrossOrigin(this.crossOrigin);const s=r.load(t,n,void 0,i);return e&&(s.mapping=e),s},_t.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")},_t.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};const eu={createMultiMaterialObject:function(){console.error("THREE.SceneUtils has been moved to /examples/jsm/utils/SceneUtils.js")},detach:function(){console.error("THREE.SceneUtils has been moved to /examples/jsm/utils/SceneUtils.js")},attach:function(){console.error("THREE.SceneUtils has been moved to /examples/jsm/utils/SceneUtils.js")}};"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e}})),"undefined"!=typeof window&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e),t.ACESFilmicToneMapping=4,t.AddEquation=n,t.AddOperation=2,t.AdditiveAnimationBlendMode=q,t.AdditiveBlending=2,t.AlphaFormat=1021,t.AlwaysDepth=1,t.AlwaysStencilFunc=519,t.AmbientLight=$l,t.AmbientLightProbe=xc,t.AnimationClip=nl,t.AnimationLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=nl.parse(t[n]);e.push(i)}return e}},t.AnimationMixer=Yc,t.AnimationObjectGroup=qc,t.AnimationUtils=Vo,t.ArcCurve=gl,t.ArrayCamera=fs,t.ArrowHelper=class extends Ce{constructor(t=new Lt(0,0,1),e=new Lt(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",void 0===Th&&(Th=new En,Th.setAttribute("position",new mn([0,0,0,0,1,0],3)),Eh=new Da(0,.5,1,5,1),Eh.translate(0,-.5,0)),this.position.copy(e),this.line=new fa(Th,new ca({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Wn(Eh,new en({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,s)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Sh.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Sh,e)}}setLength(t,e=.2*t,n=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}},t.Audio=Lc,t.AudioAnalyser=Ic,t.AudioContext=gc,t.AudioListener=class extends Ce{constructor(){super(),this.type="AudioListener",this.context=gc.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new bc}getInput(){return this.gain}removeFilter(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Sc,Tc,Ec),Ac.set(0,0,-1).applyQuaternion(Tc),e.positionX){const t=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Sc.x,t),e.positionY.linearRampToValueAtTime(Sc.y,t),e.positionZ.linearRampToValueAtTime(Sc.z,t),e.forwardX.linearRampToValueAtTime(Ac.x,t),e.forwardY.linearRampToValueAtTime(Ac.y,t),e.forwardZ.linearRampToValueAtTime(Ac.z,t),e.upX.linearRampToValueAtTime(n.x,t),e.upY.linearRampToValueAtTime(n.y,t),e.upZ.linearRampToValueAtTime(n.z,t)}else e.setPosition(Sc.x,Sc.y,Sc.z),e.setOrientation(Ac.x,Ac.y,Ac.z,n.x,n.y,n.z)}},t.AudioLoader=vc,t.AxesHelper=Ah,t.AxisHelper=function(t){return console.warn("THREE.AxisHelper has been renamed to THREE.AxesHelper."),new Ah(t)},t.BackSide=1,t.BasicDepthPacking=3200,t.BasicShadowMap=0,t.BinaryTextureLoader=function(t){return console.warn("THREE.BinaryTextureLoader has been renamed to THREE.DataTextureLoader."),new dl(t)},t.Bone=ta,t.BooleanKeyframeTrack=Zo,t.BoundingBoxHelper=function(t,e){return console.warn("THREE.BoundingBoxHelper has been deprecated. Creating a THREE.BoxHelper instead."),new Mh(t,e)},t.Box2=eh,t.Box3=Pt,t.Box3Helper=class extends ya{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new En;i.setIndex(new sn(n,1)),i.setAttribute("position",new mn([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new ca({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}},t.BoxBufferGeometry=qn,t.BoxGeometry=qn,t.BoxHelper=Mh,t.BufferAttribute=sn,t.BufferGeometry=En,t.BufferGeometryLoader=oc,t.ByteType=1010,t.Cache=rl,t.Camera=Qn,t.CameraHelper=class extends ya{constructor(t){const e=new En,n=new ca({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={},a=new tn(16755200),o=new tn(16711680),l=new tn(43775),c=new tn(16777215),h=new tn(3355443);function u(t,e,n){d(t,n),d(e,n)}function d(t,e){i.push(0,0,0),r.push(e.r,e.g,e.b),void 0===s[t]&&(s[t]=[]),s[t].push(i.length/3-1)}u("n1","n2",a),u("n2","n4",a),u("n4","n3",a),u("n3","n1",a),u("f1","f2",a),u("f2","f4",a),u("f4","f3",a),u("f3","f1",a),u("n1","f1",a),u("n2","f2",a),u("n3","f3",a),u("n4","f4",a),u("p","n1",o),u("p","n2",o),u("p","n3",o),u("p","n4",o),u("u1","u2",l),u("u2","u3",l),u("u3","u1",l),u("c","t",c),u("p","c",h),u("cn1","cn2",h),u("cn3","cn4",h),u("cf1","cf2",h),u("cf3","cf4",h),e.setAttribute("position",new mn(i,3)),e.setAttribute("color",new mn(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update()}update(){const t=this.geometry,e=this.pointMap;_h.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),wh("c",e,t,_h,0,0,-1),wh("t",e,t,_h,0,0,1),wh("n1",e,t,_h,-1,-1,-1),wh("n2",e,t,_h,1,-1,-1),wh("n3",e,t,_h,-1,1,-1),wh("n4",e,t,_h,1,1,-1),wh("f1",e,t,_h,-1,-1,1),wh("f2",e,t,_h,1,-1,1),wh("f3",e,t,_h,-1,1,1),wh("f4",e,t,_h,1,1,1),wh("u1",e,t,_h,.7,1.1,-1),wh("u2",e,t,_h,-.7,1.1,-1),wh("u3",e,t,_h,0,2,-1),wh("cf1",e,t,_h,-1,0,1),wh("cf2",e,t,_h,1,0,1),wh("cf3",e,t,_h,0,-1,1),wh("cf4",e,t,_h,0,1,1),wh("cn1",e,t,_h,-1,0,-1),wh("cn2",e,t,_h,1,0,-1),wh("cn3",e,t,_h,0,-1,-1),wh("cn4",e,t,_h,0,1,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},t.CanvasRenderer=function(){console.error("THREE.CanvasRenderer has been removed")},t.CanvasTexture=Ra,t.CatmullRomCurve3=bl,t.CineonToneMapping=3,t.CircleBufferGeometry=Pa,t.CircleGeometry=Pa,t.ClampToEdgeWrapping=u,t.Clock=bc,t.Color=tn,t.ColorKeyframeTrack=Jo,t.CompressedTexture=La,t.CompressedTextureLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=[],a=new La,o=new cl(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials);let l=0;function c(c){o.load(t[c],(function(t){const n=r.parse(t,!0);s[c]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},l+=1,6===l&&(1===n.mipmapCount&&(a.minFilter=g),a.image=s,a.format=n.format,a.needsUpdate=!0,e&&e(a))}),n,i)}if(Array.isArray(t))for(let e=0,n=t.length;e<n;++e)c(e);else o.load(t,(function(t){const n=r.parse(t,!0);if(n.isCubemap){const t=n.mipmaps.length/n.mipmapCount;for(let e=0;e<t;e++){s[e]={mipmaps:[]};for(let t=0;t<n.mipmapCount;t++)s[e].mipmaps.push(n.mipmaps[e*n.mipmapCount+t]),s[e].format=n.format,s[e].width=n.width,s[e].height=n.height}a.image=s}else a.image.width=n.width,a.image.height=n.height,a.mipmaps=n.mipmaps;1===n.mipmapCount&&(a.minFilter=g),a.format=n.format,a.needsUpdate=!0,e&&e(a)}),n,i);return a}},t.ConeBufferGeometry=Ia,t.ConeGeometry=Ia,t.CubeCamera=ti,t.CubeReflectionMapping=r,t.CubeRefractionMapping=s,t.CubeTexture=ei,t.CubeTextureLoader=ul,t.CubeUVReflectionMapping=l,t.CubeUVRefractionMapping=c,t.CubicBezierCurve=El,t.CubicBezierCurve3=Al,t.CubicInterpolant=jo,t.CullFaceBack=1,t.CullFaceFront=2,t.CullFaceFrontBack=3,t.CullFaceNone=0,t.Curve=ml,t.CurvePath=Nl,t.CustomBlending=5,t.CustomToneMapping=5,t.CylinderBufferGeometry=Da,t.CylinderGeometry=Da,t.Cylindrical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return(new this.constructor).copy(this)}},t.DataTexture=ii,t.DataTexture2DArray=Ai,t.DataTexture3D=Li,t.DataTextureLoader=dl,t.DataUtils=class{static toHalfFloat(t){Lh[0]=t;const e=Rh[0];let n=e>>16&32768,i=e>>12&2047;const r=e>>23&255;return r<103?n:r>142?(n|=31744,n|=(255==r?0:1)&&8388607&e,n):r<113?(i|=2048,n|=(i>>114-r)+(i>>113-r&1),n):(n|=r-112<<10|i>>1,n+=1&i,n)}},t.DecrementStencilOp=7683,t.DecrementWrapStencilOp=34056,t.DefaultLoadingManager=al,t.DepthFormat=A,t.DepthStencilFormat=L,t.DepthTexture=Ca,t.DirectionalLight=Kl,t.DirectionalLightHelper=class extends Ce{constructor(t,e,n){super(),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,void 0===e&&(e=1);let i=new En;i.setAttribute("position",new mn([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new ca({fog:!1,toneMapped:!1});this.lightPlane=new fa(i,r),this.add(this.lightPlane),i=new En,i.setAttribute("position",new mn([0,0,0,0,0,1],3)),this.targetLine=new fa(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){gh.setFromMatrixPosition(this.light.matrixWorld),vh.setFromMatrixPosition(this.light.target.matrixWorld),yh.subVectors(vh,gh),this.lightPlane.lookAt(vh),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(vh),this.targetLine.scale.z=yh.length()}},t.DiscreteInterpolant=Xo,t.DodecahedronBufferGeometry=Ba,t.DodecahedronGeometry=Ba,t.DoubleSide=2,t.DstAlphaFactor=206,t.DstColorFactor=208,t.DynamicBufferAttribute=function(t,e){return console.warn("THREE.DynamicBufferAttribute has been removed. Use new THREE.BufferAttribute().setUsage( THREE.DynamicDrawUsage ) instead."),new sn(t,e).setUsage(nt)},t.DynamicCopyUsage=35050,t.DynamicDrawUsage=nt,t.DynamicReadUsage=35049,t.EdgesGeometry=Ga,t.EdgesHelper=function(t,e){return console.warn("THREE.EdgesHelper has been removed. Use THREE.EdgesGeometry instead."),new ya(new Ga(t.geometry),new ca({color:void 0!==e?e:16777215}))},t.EllipseCurve=fl,t.EqualDepth=4,t.EqualStencilFunc=514,t.EquirectangularReflectionMapping=a,t.EquirectangularRefractionMapping=o,t.Euler=fe,t.EventDispatcher=rt,t.ExtrudeBufferGeometry=go,t.ExtrudeGeometry=go,t.FaceColors=1,t.FileLoader=cl,t.FlatShading=1,t.Float16BufferAttribute=pn,t.Float32Attribute=function(t,e){return console.warn("THREE.Float32Attribute has been removed. Use new THREE.Float32BufferAttribute() instead."),new mn(t,e)},t.Float32BufferAttribute=mn,t.Float64Attribute=function(t,e){return console.warn("THREE.Float64Attribute has been removed. Use new THREE.Float64BufferAttribute() instead."),new fn(t,e)},t.Float64BufferAttribute=fn,t.FloatType=b,t.Fog=Ss,t.FogExp2=Ms,t.Font=pc,t.FontLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new cl(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(t){let n;try{n=JSON.parse(t)}catch(e){console.warn("THREE.FontLoader: typeface.js support is being deprecated. Use typeface.json instead."),n=JSON.parse(t.substring(65,t.length-2))}const i=r.parse(n);e&&e(i)}),n,i)}parse(t){return new pc(t)}},t.FrontSide=0,t.Frustum=ai,t.GLBufferAttribute=Qc,t.GLSL1="100",t.GLSL3=it,t.GammaEncoding=Z,t.GreaterDepth=6,t.GreaterEqualDepth=5,t.GreaterEqualStencilFunc=518,t.GreaterStencilFunc=516,t.GridHelper=fh,t.Group=gs,t.HalfFloatType=M,t.HemisphereLight=Ol,t.HemisphereLightHelper=class extends Ce{constructor(t,e,n){super(),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n;const i=new _o(e);i.rotateY(.5*Math.PI),this.material=new en({wireframe:!0,fog:!1,toneMapped:!1}),void 0===this.color&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new sn(s,3)),this.add(new Wn(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");ph.copy(this.light.color),mh.copy(this.light.groundColor);for(let t=0,n=e.count;t<n;t++){const i=t<n/2?ph:mh;e.setXYZ(t,i.r,i.g,i.b)}e.needsUpdate=!0}t.lookAt(dh.setFromMatrixPosition(this.light.matrixWorld).negate())}},t.HemisphereLightProbe=yc,t.IcosahedronBufferGeometry=yo,t.IcosahedronGeometry=yo,t.ImageBitmapLoader=uc,t.ImageLoader=hl,t.ImageUtils=_t,t.ImmediateRenderObject=sh,t.IncrementStencilOp=7682,t.IncrementWrapStencilOp=34055,t.InstancedBufferAttribute=ac,t.InstancedBufferGeometry=sc,t.InstancedInterleavedBuffer=Jc,t.InstancedMesh=la,t.Int16Attribute=function(t,e){return console.warn("THREE.Int16Attribute has been removed. Use new THREE.Int16BufferAttribute() instead."),new cn(t,e)},t.Int16BufferAttribute=cn,t.Int32Attribute=function(t,e){return console.warn("THREE.Int32Attribute has been removed. Use new THREE.Int32BufferAttribute() instead."),new un(t,e)},t.Int32BufferAttribute=un,t.Int8Attribute=function(t,e){return console.warn("THREE.Int8Attribute has been removed. Use new THREE.Int8BufferAttribute() instead."),new an(t,e)},t.Int8BufferAttribute=an,t.IntType=1013,t.InterleavedBuffer=Es,t.InterleavedBufferAttribute=Ls,t.Interpolant=Wo,t.InterpolateDiscrete=H,t.InterpolateLinear=G,t.InterpolateSmooth=U,t.InvertStencilOp=5386,t.JSONLoader=function(){console.error("THREE.JSONLoader has been removed.")},t.KeepStencilOp=tt,t.KeyframeTrack=Yo,t.LOD=Xs,t.LatheBufferGeometry=xo,t.LatheGeometry=xo,t.Layers=ge,t.LensFlare=function(){console.error("THREE.LensFlare has been moved to /examples/jsm/objects/Lensflare.js")},t.LessDepth=2,t.LessEqualDepth=3,t.LessEqualStencilFunc=515,t.LessStencilFunc=513,t.Light=Fl,t.LightProbe=nc,t.Line=fa,t.Line3=rh,t.LineBasicMaterial=ca,t.LineCurve=Ll,t.LineCurve3=Rl,t.LineDashedMaterial=Uo,t.LineLoop=xa,t.LinePieces=1,t.LineSegments=ya,t.LineStrip=0,t.LinearEncoding=X,t.LinearFilter=g,t.LinearInterpolant=qo,t.LinearMipMapLinearFilter=1008,t.LinearMipMapNearestFilter=1007,t.LinearMipmapLinearFilter=y,t.LinearMipmapNearestFilter=v,t.LinearToneMapping=1,t.Loader=ol,t.LoaderUtils=rc,t.LoadingManager=sl,t.LogLuvEncoding=3003,t.LoopOnce=2200,t.LoopPingPong=2202,t.LoopRepeat=2201,t.LuminanceAlphaFormat=1025,t.LuminanceFormat=1024,t.MOUSE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t.Material=Xe,t.MaterialLoader=ic,t.Math=gt,t.MathUtils=gt,t.Matrix3=yt,t.Matrix4=se,t.MaxEquation=104,t.Mesh=Wn,t.MeshBasicMaterial=en,t.MeshDepthMaterial=cs,t.MeshDistanceMaterial=hs,t.MeshFaceMaterial=function(t){return console.warn("THREE.MeshFaceMaterial has been removed. Use an Array instead."),t},t.MeshLambertMaterial=Ho,t.MeshMatcapMaterial=Go,t.MeshNormalMaterial=Oo,t.MeshPhongMaterial=zo,t.MeshPhysicalMaterial=Bo,t.MeshStandardMaterial=No,t.MeshToonMaterial=Fo,t.MinEquation=103,t.MirroredRepeatWrapping=d,t.MixOperation=1,t.MultiMaterial=function(t=[]){return console.warn("THREE.MultiMaterial has been removed. Use an Array instead."),t.isMultiMaterial=!0,t.materials=t,t.clone=function(){return t.slice()},t},t.MultiplyBlending=4,t.MultiplyOperation=0,t.NearestFilter=p,t.NearestMipMapLinearFilter=1005,t.NearestMipMapNearestFilter=1004,t.NearestMipmapLinearFilter=f,t.NearestMipmapNearestFilter=m,t.NeverDepth=0,t.NeverStencilFunc=512,t.NoBlending=0,t.NoColors=0,t.NoToneMapping=0,t.NormalAnimationBlendMode=j,t.NormalBlending=1,t.NotEqualDepth=7,t.NotEqualStencilFunc=517,t.NumberKeyframeTrack=Qo,t.Object3D=Ce,t.ObjectLoader=class extends ol{constructor(t){super(t)}load(t,e,n,i){const r=this,s=""===this.path?rc.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const a=new cl(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,(function(n){let s=null;try{s=JSON.parse(n)}catch(e){return void 0!==i&&i(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}const a=s.metadata;void 0!==a&&void 0!==a.type&&"geometry"!==a.type.toLowerCase()?r.parse(s,e):console.error("THREE.ObjectLoader: Can't load "+t)}),n,i)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),s=this.parseImages(t.images,(function(){void 0!==e&&e(l)})),a=this.parseTextures(t.textures,s),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,o,n),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),void 0!==e){let t=!1;for(const e in s)if(s[e]instanceof HTMLImageElement){t=!0;break}!1===t&&e(l)}return l}parseShapes(t){const e={};if(void 0!==t)for(let n=0,i=t.length;n<i;n++){const i=(new zl).fromJSON(t[n]);e[i.uuid]=i}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse((function(t){t.isBone&&(i[t.uuid]=t)})),void 0!==t)for(let e=0,r=t.length;e<r;e++){const r=(new ia).fromJSON(t[e],i);n[r.uuid]=r}return n}parseGeometries(t,e){const n={};let i;if(void 0!==t){const r=new oc;for(let s=0,a=t.length;s<a;s++){let a;const o=t[s];switch(o.type){case"PlaneGeometry":case"PlaneBufferGeometry":a=new Po[o.type](o.width,o.height,o.widthSegments,o.heightSegments);break;case"BoxGeometry":case"BoxBufferGeometry":a=new Po[o.type](o.width,o.height,o.depth,o.widthSegments,o.heightSegments,o.depthSegments);break;case"CircleGeometry":case"CircleBufferGeometry":a=new Po[o.type](o.radius,o.segments,o.thetaStart,o.thetaLength);break;case"CylinderGeometry":case"CylinderBufferGeometry":a=new Po[o.type](o.radiusTop,o.radiusBottom,o.height,o.radialSegments,o.heightSegments,o.openEnded,o.thetaStart,o.thetaLength);break;case"ConeGeometry":case"ConeBufferGeometry":a=new Po[o.type](o.radius,o.height,o.radialSegments,o.heightSegments,o.openEnded,o.thetaStart,o.thetaLength);break;case"SphereGeometry":case"SphereBufferGeometry":a=new Po[o.type](o.radius,o.widthSegments,o.heightSegments,o.phiStart,o.phiLength,o.thetaStart,o.thetaLength);break;case"DodecahedronGeometry":case"DodecahedronBufferGeometry":case"IcosahedronGeometry":case"IcosahedronBufferGeometry":case"OctahedronGeometry":case"OctahedronBufferGeometry":case"TetrahedronGeometry":case"TetrahedronBufferGeometry":a=new Po[o.type](o.radius,o.detail);break;case"RingGeometry":case"RingBufferGeometry":a=new Po[o.type](o.innerRadius,o.outerRadius,o.thetaSegments,o.phiSegments,o.thetaStart,o.thetaLength);break;case"TorusGeometry":case"TorusBufferGeometry":a=new Po[o.type](o.radius,o.tube,o.radialSegments,o.tubularSegments,o.arc);break;case"TorusKnotGeometry":case"TorusKnotBufferGeometry":a=new Po[o.type](o.radius,o.tube,o.tubularSegments,o.radialSegments,o.p,o.q);break;case"TubeGeometry":case"TubeBufferGeometry":a=new Po[o.type]((new Il[o.path.type]).fromJSON(o.path),o.tubularSegments,o.radius,o.radialSegments,o.closed);break;case"LatheGeometry":case"LatheBufferGeometry":a=new Po[o.type](o.points,o.segments,o.phiStart,o.phiLength);break;case"PolyhedronGeometry":case"PolyhedronBufferGeometry":a=new Po[o.type](o.vertices,o.indices,o.radius,o.details);break;case"ShapeGeometry":case"ShapeBufferGeometry":i=[];for(let t=0,n=o.shapes.length;t<n;t++){const n=e[o.shapes[t]];i.push(n)}a=new Po[o.type](i,o.curveSegments);break;case"ExtrudeGeometry":case"ExtrudeBufferGeometry":i=[];for(let t=0,n=o.shapes.length;t<n;t++){const n=e[o.shapes[t]];i.push(n)}const t=o.options.extrudePath;void 0!==t&&(o.options.extrudePath=(new Il[t.type]).fromJSON(t)),a=new Po[o.type](i,o.options);break;case"BufferGeometry":case"InstancedBufferGeometry":a=r.parse(o);break;case"Geometry":console.error('THREE.ObjectLoader: Loading "Geometry" is not supported anymore.');break;default:console.warn('THREE.ObjectLoader: Unsupported geometry type "'+o.type+'"');continue}a.uuid=o.uuid,void 0!==o.name&&(a.name=o.name),!0===a.isBufferGeometry&&void 0!==o.userData&&(a.userData=o.userData),n[o.uuid]=a}}return n}parseMaterials(t,e){const n={},i={};if(void 0!==t){const r=new ic;r.setTextures(e);for(let e=0,s=t.length;e<s;e++){const s=t[e];if("MultiMaterial"===s.type){const t=[];for(let e=0;e<s.materials.length;e++){const i=s.materials[e];void 0===n[i.uuid]&&(n[i.uuid]=r.parse(i)),t.push(n[i.uuid])}i[s.uuid]=t}else void 0===n[s.uuid]&&(n[s.uuid]=r.parse(s)),i[s.uuid]=n[s.uuid]}}return i}parseAnimations(t){const e={};if(void 0!==t)for(let n=0;n<t.length;n++){const i=t[n],r=nl.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function s(t){if("string"==typeof t){const e=t;return function(t){return n.manager.itemStart(t),r.load(t,(function(){n.manager.itemEnd(t)}),void 0,(function(){n.manager.itemError(t),n.manager.itemEnd(t)}))}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e)}return t.data?{data:yn(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){const n=new sl(e);r=new hl(n),r.setCrossOrigin(this.crossOrigin);for(let e=0,n=t.length;e<n;e++){const n=t[e],r=n.url;if(Array.isArray(r)){i[n.uuid]=[];for(let t=0,e=r.length;t<e;t++){const e=s(r[t]);null!==e&&(e instanceof HTMLImageElement?i[n.uuid].push(e):i[n.uuid].push(new ii(e.data,e.width,e.height)))}}else{const t=s(n.url);null!==t&&(i[n.uuid]=t)}}}return i}parseTextures(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}const i={};if(void 0!==t)for(let r=0,s=t.length;r<s;r++){const s=t[r];let a;void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image);const o=e[s.image];Array.isArray(o)?(a=new ei(o),6===o.length&&(a.needsUpdate=!0)):(a=o&&o.data?new ii(o.data,o.width,o.height):new bt(o),o&&(a.needsUpdate=!0)),a.uuid=s.uuid,void 0!==s.name&&(a.name=s.name),void 0!==s.mapping&&(a.mapping=n(s.mapping,lc)),void 0!==s.offset&&a.offset.fromArray(s.offset),void 0!==s.repeat&&a.repeat.fromArray(s.repeat),void 0!==s.center&&a.center.fromArray(s.center),void 0!==s.rotation&&(a.rotation=s.rotation),void 0!==s.wrap&&(a.wrapS=n(s.wrap[0],cc),a.wrapT=n(s.wrap[1],cc)),void 0!==s.format&&(a.format=s.format),void 0!==s.type&&(a.type=s.type),void 0!==s.encoding&&(a.encoding=s.encoding),void 0!==s.minFilter&&(a.minFilter=n(s.minFilter,hc)),void 0!==s.magFilter&&(a.magFilter=n(s.magFilter,hc)),void 0!==s.anisotropy&&(a.anisotropy=s.anisotropy),void 0!==s.flipY&&(a.flipY=s.flipY),void 0!==s.premultiplyAlpha&&(a.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(a.unpackAlignment=s.unpackAlignment),i[s.uuid]=a}return i}parseObject(t,e,n,i){let r,s,a;function o(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function l(t){if(void 0!==t){if(Array.isArray(t)){const e=[];for(let i=0,r=t.length;i<r;i++){const r=t[i];void 0===n[r]&&console.warn("THREE.ObjectLoader: Undefined material",r),e.push(n[r])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}switch(t.type){case"Scene":r=new Ts,void 0!==t.background&&Number.isInteger(t.background)&&(r.background=new tn(t.background)),void 0!==t.fog&&("Fog"===t.fog.type?r.fog=new Ss(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(r.fog=new Ms(t.fog.color,t.fog.density)));break;case"PerspectiveCamera":r=new Kn(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(r.focus=t.focus),void 0!==t.zoom&&(r.zoom=t.zoom),void 0!==t.filmGauge&&(r.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(r.filmOffset=t.filmOffset),void 0!==t.view&&(r.view=Object.assign({},t.view));break;case"OrthographicCamera":r=new Jl(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(r.zoom=t.zoom),void 0!==t.view&&(r.view=Object.assign({},t.view));break;case"AmbientLight":r=new $l(t.color,t.intensity);break;case"DirectionalLight":r=new Kl(t.color,t.intensity);break;case"PointLight":r=new Zl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":r=new tc(t.color,t.intensity,t.width,t.height);break;case"SpotLight":r=new Wl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":r=new Ol(t.color,t.groundColor,t.intensity);break;case"LightProbe":r=(new nc).fromJSON(t);break;case"SkinnedMesh":s=o(t.geometry),a=l(t.material),r=new $s(s,a),void 0!==t.bindMode&&(r.bindMode=t.bindMode),void 0!==t.bindMatrix&&r.bindMatrix.fromArray(t.bindMatrix),void 0!==t.skeleton&&(r.skeleton=t.skeleton);break;case"Mesh":s=o(t.geometry),a=l(t.material),r=new Wn(s,a);break;case"InstancedMesh":s=o(t.geometry),a=l(t.material);const e=t.count,n=t.instanceMatrix,i=t.instanceColor;r=new la(s,a,e),r.instanceMatrix=new sn(new Float32Array(n.array),16),void 0!==i&&(r.instanceColor=new sn(new Float32Array(i.array),i.itemSize));break;case"LOD":r=new Xs;break;case"Line":r=new fa(o(t.geometry),l(t.material));break;case"LineLoop":r=new xa(o(t.geometry),l(t.material));break;case"LineSegments":r=new ya(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":r=new Ta(o(t.geometry),l(t.material));break;case"Sprite":r=new Vs(l(t.material));break;case"Group":r=new gs;break;case"Bone":r=new ta;break;default:r=new Ce}if(r.uuid=t.uuid,void 0!==t.name&&(r.name=t.name),void 0!==t.matrix?(r.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(r.matrixAutoUpdate=t.matrixAutoUpdate),r.matrixAutoUpdate&&r.matrix.decompose(r.position,r.quaternion,r.scale)):(void 0!==t.position&&r.position.fromArray(t.position),void 0!==t.rotation&&r.rotation.fromArray(t.rotation),void 0!==t.quaternion&&r.quaternion.fromArray(t.quaternion),void 0!==t.scale&&r.scale.fromArray(t.scale)),void 0!==t.castShadow&&(r.castShadow=t.castShadow),void 0!==t.receiveShadow&&(r.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.bias&&(r.shadow.bias=t.shadow.bias),void 0!==t.shadow.normalBias&&(r.shadow.normalBias=t.shadow.normalBias),void 0!==t.shadow.radius&&(r.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&r.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(r.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(r.visible=t.visible),void 0!==t.frustumCulled&&(r.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(r.renderOrder=t.renderOrder),void 0!==t.userData&&(r.userData=t.userData),void 0!==t.layers&&(r.layers.mask=t.layers),void 0!==t.children){const s=t.children;for(let t=0;t<s.length;t++)r.add(this.parseObject(s[t],e,n,i))}if(void 0!==t.animations){const e=t.animations;for(let t=0;t<e.length;t++){const n=e[t];r.animations.push(i[n])}}if("LOD"===t.type){void 0!==t.autoUpdate&&(r.autoUpdate=t.autoUpdate);const e=t.levels;for(let t=0;t<e.length;t++){const n=e[t],i=r.getObjectByProperty("uuid",n.object);void 0!==i&&r.addLevel(i,n.distance)}}return r}bindSkeletons(t,e){0!==Object.keys(e).length&&t.traverse((function(t){if(!0===t.isSkinnedMesh&&void 0!==t.skeleton){const n=e[t.skeleton];void 0===n?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",t.skeleton):t.bind(n,t.bindMatrix)}}))}setTexturePath(t){return console.warn("THREE.ObjectLoader: .setTexturePath() has been renamed to .setResourcePath()."),this.setResourcePath(t)}},t.ObjectSpaceNormalMap=1,t.OctahedronBufferGeometry=_o,t.OctahedronGeometry=_o,t.OneFactor=201,t.OneMinusDstAlphaFactor=207,t.OneMinusDstColorFactor=209,t.OneMinusSrcAlphaFactor=205,t.OneMinusSrcColorFactor=203,t.OrthographicCamera=Jl,t.PCFShadowMap=1,t.PCFSoftShadowMap=2,t.PMREMGenerator=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._blurMaterial=function(t){const e=new Float32Array(t),n=new Lt(0,1,0);return new Io({name:"SphericalGaussianBlur",defines:{n:t},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n},inputEncoding:{value:Nh[3e3]},outputEncoding:{value:Nh[3e3]}},vertexShader:$h(),fragmentShader:`\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t${tu()}\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t\tgl_FragColor = linearToOutputTexel( gl_FragColor );\n\n\t\t\t}\n\t\t`,blending:0,depthTest:!1,depthWrite:!1})}(Ih),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){kh=this._renderer.getRenderTarget();const r=this._allocateTargets();return this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t){return this._fromTexture(t)}fromCubemap(t){return this._fromTexture(t)}compileCubemapShader(){null===this._cubemapShader&&(this._cubemapShader=Kh(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){null===this._equirectShader&&(this._equirectShader=Qh(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),null!==this._cubemapShader&&this._cubemapShader.dispose(),null!==this._equirectShader&&this._equirectShader.dispose();for(let t=0;t<Oh.length;t++)Oh[t].dispose()}_cleanup(t){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(kh),t.scissorTest=!1,Jh(t,0,0,t.width,t.height)}_fromTexture(t){kh=this._renderer.getRenderTarget();const e=this._allocateTargets(t);return this._textureToCubeUV(t,e),this._applyPMREM(e),this._cleanup(e),e}_allocateTargets(t){const e={magFilter:p,minFilter:p,generateMipmaps:!1,type:x,format:1023,encoding:Xh(t)?t.encoding:J,depthBuffer:!1},n=Zh(e);return n.depthBuffer=!t,this._pingPongRenderTarget=Zh(e),n}_compileMaterial(t){const e=new Wn(Oh[0],t);this._renderer.compile(e,Fh)}_sceneToCubeUV(t,e,n,i){const r=new Kn(90,1,e,n),s=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,c=o.outputEncoding,h=o.toneMapping;o.getClearColor(Uh),o.toneMapping=0,o.outputEncoding=X,o.autoClear=!1;let u=!1;const d=t.background;if(d){if(d.isColor){Bh.color.copy(d).convertSRGBToLinear(),t.background=null;const e=qh(Bh.color);Bh.opacity=e,u=!0}}else{Bh.color.copy(Uh).convertSRGBToLinear();const t=qh(Bh.color);Bh.opacity=t,u=!0}for(let e=0;e<6;e++){const n=e%3;0==n?(r.up.set(0,s[e],0),r.lookAt(a[e],0,0)):1==n?(r.up.set(0,0,s[e]),r.lookAt(0,a[e],0)):(r.up.set(0,s[e],0),r.lookAt(0,0,a[e])),Jh(i,n*Ch,e>2?Ch:0,Ch,Ch),o.setRenderTarget(i),u&&o.render(zh,r),o.render(t,r)}o.toneMapping=h,o.outputEncoding=c,o.autoClear=l}_textureToCubeUV(t,e){const n=this._renderer;t.isCubeTexture?null==this._cubemapShader&&(this._cubemapShader=Kh()):null==this._equirectShader&&(this._equirectShader=Qh());const i=t.isCubeTexture?this._cubemapShader:this._equirectShader,r=new Wn(Oh[0],i),s=i.uniforms;s.envMap.value=t,t.isCubeTexture||s.texelSize.value.set(1/t.image.width,1/t.image.height),s.inputEncoding.value=Nh[t.encoding],s.outputEncoding.value=Nh[e.texture.encoding],Jh(e,0,0,3*Ch,2*Ch),n.setRenderTarget(e),n.render(r,Fh)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let e=1;e<Dh;e++){const n=Math.sqrt(Gh[e]*Gh[e]-Gh[e-1]*Gh[e-1]),i=jh[(e-1)%jh.length];this._blur(t,e-1,e,n,i)}e.autoClear=n}_blur(t,e,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,i,"latitudinal",r),this._halfBlur(s,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,s,a){const o=this._renderer,l=this._blurMaterial;"latitudinal"!==s&&"longitudinal"!==s&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new Wn(Oh[i],l),h=l.uniforms,u=Hh[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,p=r/d,m=isFinite(r)?1+Math.floor(3*p):Ih;m>Ih&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);const f=[];let g=0;for(let t=0;t<Ih;++t){const e=t/p,n=Math.exp(-e*e/2);f.push(n),0==t?g+=n:t<m&&(g+=2*n)}for(let t=0;t<f.length;t++)f[t]=f[t]/g;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value="latitudinal"===s,a&&(h.poleAxis.value=a),h.dTheta.value=d,h.mipInt.value=8-n,h.inputEncoding.value=Nh[t.texture.encoding],h.outputEncoding.value=Nh[t.texture.encoding];const v=Hh[i];Jh(e,3*Math.max(0,Ch-2*v),(0===i?0:2*Ch)+2*v*(i>4?i-8+4:0),3*v,2*v),o.setRenderTarget(e),o.render(c,Fh)}},t.ParametricBufferGeometry=wo,t.ParametricGeometry=wo,t.Particle=function(t){return console.warn("THREE.Particle has been renamed to THREE.Sprite."),new Vs(t)},t.ParticleBasicMaterial=function(t){return console.warn("THREE.ParticleBasicMaterial has been renamed to THREE.PointsMaterial."),new _a(t)},t.ParticleSystem=function(t,e){return console.warn("THREE.ParticleSystem has been renamed to THREE.Points."),new Ta(t,e)},t.ParticleSystemMaterial=function(t){return console.warn("THREE.ParticleSystemMaterial has been renamed to THREE.PointsMaterial."),new _a(t)},t.Path=Bl,t.PerspectiveCamera=Kn,t.Plane=Ne,t.PlaneBufferGeometry=ci,t.PlaneGeometry=ci,t.PlaneHelper=class extends fa{constructor(t,e=1,n=16776960){const i=n,r=new En;r.setAttribute("position",new mn([1,-1,1,-1,1,1,-1,-1,1,1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,1,0,0,1,0,0,0],3)),r.computeBoundingSphere(),super(r,new ca({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const s=new En;s.setAttribute("position",new mn([1,1,1,-1,1,1,-1,-1,1,1,1,1,-1,-1,1,1,-1,1],3)),s.computeBoundingSphere(),this.add(new Wn(s,new en({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){let e=-this.plane.constant;Math.abs(e)<1e-8&&(e=1e-8),this.scale.set(.5*this.size,.5*this.size,e),this.children[0].material.side=e<0?1:0,this.lookAt(this.plane.normal),super.updateMatrixWorld(t)}},t.PointCloud=function(t,e){return console.warn("THREE.PointCloud has been renamed to THREE.Points."),new Ta(t,e)},t.PointCloudMaterial=function(t){return console.warn("THREE.PointCloudMaterial has been renamed to THREE.PointsMaterial."),new _a(t)},t.PointLight=Zl,t.PointLightHelper=class extends Wn{constructor(t,e,n){super(new So(e,4,2),new en({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.light.updateMatrixWorld(),this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},t.Points=Ta,t.PointsMaterial=_a,t.PolarGridHelper=class extends ya{constructor(t=10,e=16,n=8,i=64,r=4473924,s=8947848){r=new tn(r),s=new tn(s);const a=[],o=[];for(let n=0;n<=e;n++){const i=n/e*(2*Math.PI),l=Math.sin(i)*t,c=Math.cos(i)*t;a.push(0,0,0),a.push(l,0,c);const h=1&n?r:s;o.push(h.r,h.g,h.b),o.push(h.r,h.g,h.b)}for(let e=0;e<=n;e++){const l=1&e?r:s,c=t-t/n*e;for(let t=0;t<i;t++){let e=t/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c;a.push(n,0,r),o.push(l.r,l.g,l.b),e=(t+1)/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c,a.push(n,0,r),o.push(l.r,l.g,l.b)}}const l=new En;l.setAttribute("position",new mn(a,3)),l.setAttribute("color",new mn(o,3));super(l,new ca({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}},t.PolyhedronBufferGeometry=Na,t.PolyhedronGeometry=Na,t.PositionalAudio=class extends Lc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),!0===this.hasPlaybackControl&&!1===this.isPlaying)return;this.matrixWorld.decompose(Rc,Cc,Pc),Dc.set(0,0,1).applyQuaternion(Cc);const e=this.panner;if(e.positionX){const t=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Rc.x,t),e.positionY.linearRampToValueAtTime(Rc.y,t),e.positionZ.linearRampToValueAtTime(Rc.z,t),e.orientationX.linearRampToValueAtTime(Dc.x,t),e.orientationY.linearRampToValueAtTime(Dc.y,t),e.orientationZ.linearRampToValueAtTime(Dc.z,t)}else e.setPosition(Rc.x,Rc.y,Rc.z),e.setOrientation(Dc.x,Dc.y,Dc.z)}},t.PropertyBinding=jc,t.PropertyMixer=Nc,t.QuadraticBezierCurve=Cl,t.QuadraticBezierCurve3=Pl,t.Quaternion=At,t.QuaternionKeyframeTrack=$o,t.QuaternionLinearInterpolant=Ko,t.REVISION=e,t.RGBADepthPacking=3201,t.RGBAFormat=E,t.RGBAIntegerFormat=1033,t.RGBA_ASTC_10x10_Format=37819,t.RGBA_ASTC_10x5_Format=37816,t.RGBA_ASTC_10x6_Format=37817,t.RGBA_ASTC_10x8_Format=37818,t.RGBA_ASTC_12x10_Format=37820,t.RGBA_ASTC_12x12_Format=37821,t.RGBA_ASTC_4x4_Format=37808,t.RGBA_ASTC_5x4_Format=37809,t.RGBA_ASTC_5x5_Format=37810,t.RGBA_ASTC_6x5_Format=37811,t.RGBA_ASTC_6x6_Format=37812,t.RGBA_ASTC_8x5_Format=37813,t.RGBA_ASTC_8x6_Format=37814,t.RGBA_ASTC_8x8_Format=37815,t.RGBA_BPTC_Format=36492,t.RGBA_ETC2_EAC_Format=O,t.RGBA_PVRTC_2BPPV1_Format=z,t.RGBA_PVRTC_4BPPV1_Format=B,t.RGBA_S3TC_DXT1_Format=C,t.RGBA_S3TC_DXT3_Format=P,t.RGBA_S3TC_DXT5_Format=D,t.RGBDEncoding=$,t.RGBEEncoding=J,t.RGBEFormat=1023,t.RGBFormat=T,t.RGBIntegerFormat=1032,t.RGBM16Encoding=K,t.RGBM7Encoding=Q,t.RGB_ETC1_Format=36196,t.RGB_ETC2_Format=F,t.RGB_PVRTC_2BPPV1_Format=N,t.RGB_PVRTC_4BPPV1_Format=I,t.RGB_S3TC_DXT1_Format=R,t.RGFormat=1030,t.RGIntegerFormat=1031,t.RawShaderMaterial=Io,t.Ray=re,t.Raycaster=class{constructor(t,e,n=0,i=1/0){this.ray=new re(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ge,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e&&e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e&&e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!1,n=[]){return $c(t,this,n,e),n.sort(Kc),n}intersectObjects(t,e=!1,n=[]){for(let i=0,r=t.length;i<r;i++)$c(t[i],this,n,e);return n.sort(Kc),n}},t.RectAreaLight=tc,t.RedFormat=1028,t.RedIntegerFormat=1029,t.ReinhardToneMapping=2,t.RepeatWrapping=h,t.ReplaceStencilOp=7681,t.ReverseSubtractEquation=102,t.RingBufferGeometry=bo,t.RingGeometry=bo,t.SRGB8_ALPHA8_ASTC_10x10_Format=37851,t.SRGB8_ALPHA8_ASTC_10x5_Format=37848,t.SRGB8_ALPHA8_ASTC_10x6_Format=37849,t.SRGB8_ALPHA8_ASTC_10x8_Format=37850,t.SRGB8_ALPHA8_ASTC_12x10_Format=37852,t.SRGB8_ALPHA8_ASTC_12x12_Format=37853,t.SRGB8_ALPHA8_ASTC_4x4_Format=37840,t.SRGB8_ALPHA8_ASTC_5x4_Format=37841,t.SRGB8_ALPHA8_ASTC_5x5_Format=37842,t.SRGB8_ALPHA8_ASTC_6x5_Format=37843,t.SRGB8_ALPHA8_ASTC_6x6_Format=37844,t.SRGB8_ALPHA8_ASTC_8x5_Format=37845,t.SRGB8_ALPHA8_ASTC_8x6_Format=37846,t.SRGB8_ALPHA8_ASTC_8x8_Format=37847,t.Scene=Ts,t.SceneUtils=eu,t.ShaderChunk=hi,t.ShaderLib=di,t.ShaderMaterial=Jn,t.ShadowMaterial=Do,t.Shape=zl,t.ShapeBufferGeometry=Mo,t.ShapeGeometry=Mo,t.ShapePath=dc,t.ShapeUtils=po,t.ShortType=1011,t.Skeleton=ia,t.SkeletonHelper=hh,t.SkinnedMesh=$s,t.SmoothShading=2,t.Sphere=Jt,t.SphereBufferGeometry=So,t.SphereGeometry=So,t.Spherical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){const t=1e-6;return this.phi=Math.max(t,Math.min(Math.PI-t,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ht(e/this.radius,-1,1))),this}clone(){return(new this.constructor).copy(this)}},t.SphericalHarmonics3=ec,t.SplineCurve=Dl,t.SpotLight=Wl,t.SpotLightHelper=class extends Ce{constructor(t,e){super(),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e;const n=new En,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let t=0,e=1,n=32;t<n;t++,e++){const r=t/n*Math.PI*2,s=e/n*Math.PI*2;i.push(Math.cos(r),Math.sin(r),1,Math.cos(s),Math.sin(s),1)}n.setAttribute("position",new mn(i,3));const r=new ca({fog:!1,toneMapped:!1});this.cone=new ya(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateMatrixWorld();const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),ah.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ah),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},t.Sprite=Vs,t.SpriteMaterial=Rs,t.SrcAlphaFactor=204,t.SrcAlphaSaturateFactor=210,t.SrcColorFactor=202,t.StaticCopyUsage=35046,t.StaticDrawUsage=et,t.StaticReadUsage=35045,t.StereoCamera=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Kn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Kn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep;const n=t.projectionMatrix.clone(),i=e.eyeSep/2,r=i*e.near/e.focus,s=e.near*Math.tan(ot*e.fov*.5)/e.zoom;let a,o;wc.elements[12]=-i,_c.elements[12]=i,a=-s*e.aspect+r,o=s*e.aspect+r,n.elements[0]=2*e.near/(o-a),n.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(n),a=-s*e.aspect-r,o=s*e.aspect-r,n.elements[0]=2*e.near/(o-a),n.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(n)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(wc),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(_c)}},t.StreamCopyUsage=35042,t.StreamDrawUsage=35040,t.StreamReadUsage=35041,t.StringKeyframeTrack=tl,t.SubtractEquation=101,t.SubtractiveBlending=3,t.TOUCH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},t.TangentSpaceNormalMap=0,t.TetrahedronBufferGeometry=To,t.TetrahedronGeometry=To,t.TextBufferGeometry=Eo,t.TextGeometry=Eo,t.Texture=bt,t.TextureLoader=pl,t.TorusBufferGeometry=Ao,t.TorusGeometry=Ao,t.TorusKnotBufferGeometry=Lo,t.TorusKnotGeometry=Lo,t.Triangle=je,t.TriangleFanDrawMode=2,t.TriangleStripDrawMode=1,t.TrianglesDrawMode=0,t.TubeBufferGeometry=Ro,t.TubeGeometry=Ro,t.UVMapping=i,t.Uint16Attribute=function(t,e){return console.warn("THREE.Uint16Attribute has been removed. Use new THREE.Uint16BufferAttribute() instead."),new hn(t,e)},t.Uint16BufferAttribute=hn,t.Uint32Attribute=function(t,e){return console.warn("THREE.Uint32Attribute has been removed. Use new THREE.Uint32BufferAttribute() instead."),new dn(t,e)},t.Uint32BufferAttribute=dn,t.Uint8Attribute=function(t,e){return console.warn("THREE.Uint8Attribute has been removed. Use new THREE.Uint8BufferAttribute() instead."),new on(t,e)},t.Uint8BufferAttribute=on,t.Uint8ClampedAttribute=function(t,e){return console.warn("THREE.Uint8ClampedAttribute has been removed. Use new THREE.Uint8ClampedBufferAttribute() instead."),new ln(t,e)},t.Uint8ClampedBufferAttribute=ln,t.Uniform=Zc,t.UniformsLib=ui,t.UniformsUtils=Zn,t.UnsignedByteType=x,t.UnsignedInt248Type=S,t.UnsignedIntType=w,t.UnsignedShort4444Type=1017,t.UnsignedShort5551Type=1018,t.UnsignedShort565Type=1019,t.UnsignedShortType=_,t.VSMShadowMap=3,t.Vector2=vt,t.Vector3=Lt,t.Vector4=St,t.VectorKeyframeTrack=el,t.Vertex=function(t,e,n){return console.warn("THREE.Vertex has been removed. Use THREE.Vector3 instead."),new Lt(t,e,n)},t.VertexColors=2,t.VideoTexture=Aa,t.WebGL1Renderer=bs,t.WebGLCubeRenderTarget=ni,t.WebGLMultisampleRenderTarget=Et,t.WebGLRenderTarget=Tt,t.WebGLRenderTargetCube=function(t,e,n){return console.warn("THREE.WebGLRenderTargetCube( width, height, options ) is now WebGLCubeRenderTarget( size, options )."),new ni(t,n)},t.WebGLRenderer=ws,t.WebGLUtils=ms,t.WireframeGeometry=Co,t.WireframeHelper=function(t,e){return console.warn("THREE.WireframeHelper has been removed. Use THREE.WireframeGeometry instead."),new ya(new Co(t.geometry),new ca({color:void 0!==e?e:16777215}))},t.WrapAroundEnding=W,t.XHRLoader=function(t){return console.warn("THREE.XHRLoader has been renamed to THREE.FileLoader."),new cl(t)},t.ZeroCurvatureEnding=k,t.ZeroFactor=200,t.ZeroSlopeEnding=V,t.ZeroStencilOp=0,t.sRGBEncoding=Y,Object.defineProperty(t,"__esModule",{value:!0})}));

;
/* ===== lib/CopyShader.js ===== */
( function () {

	/**
 * Full-screen textured quad shader
 */
	var CopyShader = {
		uniforms: {
			'tDiffuse': {
				value: null
			},
			'opacity': {
				value: 1.0
			}
		},
		vertexShader:
  /* glsl */
  `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
		fragmentShader:
  /* glsl */
  `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;

		}`
	};

	THREE.CopyShader = CopyShader;

} )();

;
/* ===== lib/LuminosityHighPassShader.js ===== */
( function () {

	/**
 * Luminosity
 * http://en.wikipedia.org/wiki/Luminosity
 */

	const LuminosityHighPassShader = {
		shaderID: 'luminosityHighPass',
		uniforms: {
			'tDiffuse': {
				value: null
			},
			'luminosityThreshold': {
				value: 1.0
			},
			'smoothWidth': {
				value: 1.0
			},
			'defaultColor': {
				value: new THREE.Color( 0x000000 )
			},
			'defaultOpacity': {
				value: 0.0
			}
		},
		vertexShader:
  /* glsl */
  `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
		fragmentShader:
  /* glsl */
  `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`
	};

	THREE.LuminosityHighPassShader = LuminosityHighPassShader;

} )();

;
/* ===== lib/EffectComposer.js ===== */
( function () {

	class EffectComposer {

		constructor( renderer, renderTarget ) {

			this.renderer = renderer;

			if ( renderTarget === undefined ) {

				const parameters = {
					minFilter: THREE.LinearFilter,
					magFilter: THREE.LinearFilter,
					format: THREE.RGBAFormat
				};
				const size = renderer.getSize( new THREE.Vector2() );
				this._pixelRatio = renderer.getPixelRatio();
				this._width = size.width;
				this._height = size.height;
				renderTarget = new THREE.WebGLRenderTarget( this._width * this._pixelRatio, this._height * this._pixelRatio, parameters );
				renderTarget.texture.name = 'EffectComposer.rt1';

			} else {

				this._pixelRatio = 1;
				this._width = renderTarget.width;
				this._height = renderTarget.height;

			}

			this.renderTarget1 = renderTarget;
			this.renderTarget2 = renderTarget.clone();
			this.renderTarget2.texture.name = 'EffectComposer.rt2';
			this.writeBuffer = this.renderTarget1;
			this.readBuffer = this.renderTarget2;
			this.renderToScreen = true;
			this.passes = []; // dependencies

			if ( THREE.CopyShader === undefined ) {

				console.error( 'THREE.EffectComposer relies on THREE.CopyShader' );

			}

			if ( THREE.ShaderPass === undefined ) {

				console.error( 'THREE.EffectComposer relies on THREE.ShaderPass' );

			}

			this.copyPass = new THREE.ShaderPass( THREE.CopyShader );
			this.clock = new THREE.Clock();

		}

		swapBuffers() {

			const tmp = this.readBuffer;
			this.readBuffer = this.writeBuffer;
			this.writeBuffer = tmp;

		}

		addPass( pass ) {

			this.passes.push( pass );
			pass.setSize( this._width * this._pixelRatio, this._height * this._pixelRatio );

		}

		insertPass( pass, index ) {

			this.passes.splice( index, 0, pass );
			pass.setSize( this._width * this._pixelRatio, this._height * this._pixelRatio );

		}

		removePass( pass ) {

			const index = this.passes.indexOf( pass );

			if ( index !== - 1 ) {

				this.passes.splice( index, 1 );

			}

		}

		isLastEnabledPass( passIndex ) {

			for ( let i = passIndex + 1; i < this.passes.length; i ++ ) {

				if ( this.passes[ i ].enabled ) {

					return false;

				}

			}

			return true;

		}

		render( deltaTime ) {

			// deltaTime value is in seconds
			if ( deltaTime === undefined ) {

				deltaTime = this.clock.getDelta();

			}

			const currentRenderTarget = this.renderer.getRenderTarget();
			let maskActive = false;

			for ( let i = 0, il = this.passes.length; i < il; i ++ ) {

				const pass = this.passes[ i ];
				if ( pass.enabled === false ) continue;
				pass.renderToScreen = this.renderToScreen && this.isLastEnabledPass( i );
				pass.render( this.renderer, this.writeBuffer, this.readBuffer, deltaTime, maskActive );

				if ( pass.needsSwap ) {

					if ( maskActive ) {

						const context = this.renderer.getContext();
						const stencil = this.renderer.state.buffers.stencil; //context.stencilFunc( context.NOTEQUAL, 1, 0xffffffff );

						stencil.setFunc( context.NOTEQUAL, 1, 0xffffffff );
						this.copyPass.render( this.renderer, this.writeBuffer, this.readBuffer, deltaTime ); //context.stencilFunc( context.EQUAL, 1, 0xffffffff );

						stencil.setFunc( context.EQUAL, 1, 0xffffffff );

					}

					this.swapBuffers();

				}

				if ( THREE.MaskPass !== undefined ) {

					if ( pass instanceof THREE.MaskPass ) {

						maskActive = true;

					} else if ( pass instanceof THREE.ClearMaskPass ) {

						maskActive = false;

					}

				}

			}

			this.renderer.setRenderTarget( currentRenderTarget );

		}

		reset( renderTarget ) {

			if ( renderTarget === undefined ) {

				const size = this.renderer.getSize( new THREE.Vector2() );
				this._pixelRatio = this.renderer.getPixelRatio();
				this._width = size.width;
				this._height = size.height;
				renderTarget = this.renderTarget1.clone();
				renderTarget.setSize( this._width * this._pixelRatio, this._height * this._pixelRatio );

			}

			this.renderTarget1.dispose();
			this.renderTarget2.dispose();
			this.renderTarget1 = renderTarget;
			this.renderTarget2 = renderTarget.clone();
			this.writeBuffer = this.renderTarget1;
			this.readBuffer = this.renderTarget2;

		}

		setSize( width, height ) {

			this._width = width;
			this._height = height;
			const effectiveWidth = this._width * this._pixelRatio;
			const effectiveHeight = this._height * this._pixelRatio;
			this.renderTarget1.setSize( effectiveWidth, effectiveHeight );
			this.renderTarget2.setSize( effectiveWidth, effectiveHeight );

			for ( let i = 0; i < this.passes.length; i ++ ) {

				this.passes[ i ].setSize( effectiveWidth, effectiveHeight );

			}

		}

		setPixelRatio( pixelRatio ) {

			this._pixelRatio = pixelRatio;
			this.setSize( this._width, this._height );

		}

	}

	class Pass {

		constructor() {

			// if set to true, the pass is processed by the composer
			this.enabled = true; // if set to true, the pass indicates to swap read and write buffer after rendering

			this.needsSwap = true; // if set to true, the pass clears its buffer before rendering

			this.clear = false; // if set to true, the result of the pass is rendered to screen. This is set automatically by EffectComposer.

			this.renderToScreen = false;

		}

		setSize( ) {}

		render( ) {

			console.error( 'THREE.Pass: .render() must be implemented in derived pass.' );

		}

	} // Helper for passes that need to fill the viewport with a single quad.


	const _camera = new THREE.OrthographicCamera( - 1, 1, 1, - 1, 0, 1 ); // https://github.com/mrdoob/three.js/pull/21358


	const _geometry = new THREE.BufferGeometry();

	_geometry.setAttribute( 'position', new THREE.Float32BufferAttribute( [ - 1, 3, 0, - 1, - 1, 0, 3, - 1, 0 ], 3 ) );

	_geometry.setAttribute( 'uv', new THREE.Float32BufferAttribute( [ 0, 2, 0, 0, 2, 0 ], 2 ) );

	class FullScreenQuad {

		constructor( material ) {

			this._mesh = new THREE.Mesh( _geometry, material );

		}

		dispose() {

			this._mesh.geometry.dispose();

		}

		render( renderer ) {

			renderer.render( this._mesh, _camera );

		}

		get material() {

			return this._mesh.material;

		}

		set material( value ) {

			this._mesh.material = value;

		}

	}

	THREE.EffectComposer = EffectComposer;
	THREE.FullScreenQuad = FullScreenQuad;
	THREE.Pass = Pass;

} )();

;
/* ===== lib/RenderPass.js ===== */
( function () {

	class RenderPass extends THREE.Pass {

		constructor( scene, camera, overrideMaterial, clearColor, clearAlpha ) {

			super();
			this.scene = scene;
			this.camera = camera;
			this.overrideMaterial = overrideMaterial;
			this.clearColor = clearColor;
			this.clearAlpha = clearAlpha !== undefined ? clearAlpha : 0;
			this.clear = true;
			this.clearDepth = false;
			this.needsSwap = false;
			this._oldClearColor = new THREE.Color();

		}

		render( renderer, writeBuffer, readBuffer
			/*, deltaTime, maskActive */
		) {

			const oldAutoClear = renderer.autoClear;
			renderer.autoClear = false;
			let oldClearAlpha, oldOverrideMaterial;

			if ( this.overrideMaterial !== undefined ) {

				oldOverrideMaterial = this.scene.overrideMaterial;
				this.scene.overrideMaterial = this.overrideMaterial;

			}

			if ( this.clearColor ) {

				renderer.getClearColor( this._oldClearColor );
				oldClearAlpha = renderer.getClearAlpha();
				renderer.setClearColor( this.clearColor, this.clearAlpha );

			}

			if ( this.clearDepth ) {

				renderer.clearDepth();

			}

			renderer.setRenderTarget( this.renderToScreen ? null : readBuffer ); // TODO: Avoid using autoClear properties, see https://github.com/mrdoob/three.js/pull/15571#issuecomment-465669600

			if ( this.clear ) renderer.clear( renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil );
			renderer.render( this.scene, this.camera );

			if ( this.clearColor ) {

				renderer.setClearColor( this._oldClearColor, oldClearAlpha );

			}

			if ( this.overrideMaterial !== undefined ) {

				this.scene.overrideMaterial = oldOverrideMaterial;

			}

			renderer.autoClear = oldAutoClear;

		}

	}

	THREE.RenderPass = RenderPass;

} )();

;
/* ===== lib/ShaderPass.js ===== */
( function () {

	class ShaderPass extends THREE.Pass {

		constructor( shader, textureID ) {

			super();
			this.textureID = textureID !== undefined ? textureID : 'tDiffuse';

			if ( shader instanceof THREE.ShaderMaterial ) {

				this.uniforms = shader.uniforms;
				this.material = shader;

			} else if ( shader ) {

				this.uniforms = THREE.UniformsUtils.clone( shader.uniforms );
				this.material = new THREE.ShaderMaterial( {
					defines: Object.assign( {}, shader.defines ),
					uniforms: this.uniforms,
					vertexShader: shader.vertexShader,
					fragmentShader: shader.fragmentShader
				} );

			}

			this.fsQuad = new THREE.FullScreenQuad( this.material );

		}

		render( renderer, writeBuffer, readBuffer
			/*, deltaTime, maskActive */
		) {

			if ( this.uniforms[ this.textureID ] ) {

				this.uniforms[ this.textureID ].value = readBuffer.texture;

			}

			this.fsQuad.material = this.material;

			if ( this.renderToScreen ) {

				renderer.setRenderTarget( null );
				this.fsQuad.render( renderer );

			} else {

				renderer.setRenderTarget( writeBuffer ); // TODO: Avoid using autoClear properties, see https://github.com/mrdoob/three.js/pull/15571#issuecomment-465669600

				if ( this.clear ) renderer.clear( renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil );
				this.fsQuad.render( renderer );

			}

		}

	}

	THREE.ShaderPass = ShaderPass;

} )();

;
/* ===== lib/UnrealBloomPass.js ===== */
( function () {

	/**
 * UnrealBloomPass is inspired by the bloom pass of Unreal Engine. It creates a
 * mip map chain of bloom textures and blurs them with different radii. Because
 * of the weighted combination of mips, and because larger blurs are done on
 * higher mips, this effect provides good quality and performance.
 *
 * Reference:
 * - https://docs.unrealengine.com/latest/INT/Engine/Rendering/PostProcessEffects/Bloom/
 */

	class UnrealBloomPass extends THREE.Pass {

		constructor( resolution, strength, radius, threshold ) {

			super();
			this.strength = strength !== undefined ? strength : 1;
			this.radius = radius;
			this.threshold = threshold;
			this.resolution = resolution !== undefined ? new THREE.Vector2( resolution.x, resolution.y ) : new THREE.Vector2( 256, 256 ); // create color only once here, reuse it later inside the render function

			this.clearColor = new THREE.Color( 0, 0, 0 ); // render targets

			const pars = {
				minFilter: THREE.LinearFilter,
				magFilter: THREE.LinearFilter,
				format: THREE.RGBAFormat
			};
			this.renderTargetsHorizontal = [];
			this.renderTargetsVertical = [];
			this.nMips = 5;
			let resx = Math.round( this.resolution.x / 2 );
			let resy = Math.round( this.resolution.y / 2 );
			this.renderTargetBright = new THREE.WebGLRenderTarget( resx, resy, pars );
			this.renderTargetBright.texture.name = 'UnrealBloomPass.bright';
			this.renderTargetBright.texture.generateMipmaps = false;

			for ( let i = 0; i < this.nMips; i ++ ) {

				const renderTargetHorizonal = new THREE.WebGLRenderTarget( resx, resy, pars );
				renderTargetHorizonal.texture.name = 'UnrealBloomPass.h' + i;
				renderTargetHorizonal.texture.generateMipmaps = false;
				this.renderTargetsHorizontal.push( renderTargetHorizonal );
				const renderTargetVertical = new THREE.WebGLRenderTarget( resx, resy, pars );
				renderTargetVertical.texture.name = 'UnrealBloomPass.v' + i;
				renderTargetVertical.texture.generateMipmaps = false;
				this.renderTargetsVertical.push( renderTargetVertical );
				resx = Math.round( resx / 2 );
				resy = Math.round( resy / 2 );

			} // luminosity high pass material


			if ( THREE.LuminosityHighPassShader === undefined ) console.error( 'THREE.UnrealBloomPass relies on THREE.LuminosityHighPassShader' );
			const highPassShader = THREE.LuminosityHighPassShader;
			this.highPassUniforms = THREE.UniformsUtils.clone( highPassShader.uniforms );
			this.highPassUniforms[ 'luminosityThreshold' ].value = threshold;
			this.highPassUniforms[ 'smoothWidth' ].value = 0.01;
			this.materialHighPassFilter = new THREE.ShaderMaterial( {
				uniforms: this.highPassUniforms,
				vertexShader: highPassShader.vertexShader,
				fragmentShader: highPassShader.fragmentShader,
				defines: {}
			} ); // Gaussian Blur Materials

			this.separableBlurMaterials = [];
			const kernelSizeArray = [ 3, 5, 7, 9, 11 ];
			resx = Math.round( this.resolution.x / 2 );
			resy = Math.round( this.resolution.y / 2 );

			for ( let i = 0; i < this.nMips; i ++ ) {

				this.separableBlurMaterials.push( this.getSeperableBlurMaterial( kernelSizeArray[ i ] ) );
				this.separableBlurMaterials[ i ].uniforms[ 'texSize' ].value = new THREE.Vector2( resx, resy );
				resx = Math.round( resx / 2 );
				resy = Math.round( resy / 2 );

			} // Composite material


			this.compositeMaterial = this.getCompositeMaterial( this.nMips );
			this.compositeMaterial.uniforms[ 'blurTexture1' ].value = this.renderTargetsVertical[ 0 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture2' ].value = this.renderTargetsVertical[ 1 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture3' ].value = this.renderTargetsVertical[ 2 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture4' ].value = this.renderTargetsVertical[ 3 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture5' ].value = this.renderTargetsVertical[ 4 ].texture;
			this.compositeMaterial.uniforms[ 'bloomStrength' ].value = strength;
			this.compositeMaterial.uniforms[ 'bloomRadius' ].value = 0.1;
			this.compositeMaterial.needsUpdate = true;
			const bloomFactors = [ 1.0, 0.8, 0.6, 0.4, 0.2 ];
			this.compositeMaterial.uniforms[ 'bloomFactors' ].value = bloomFactors;
			this.bloomTintColors = [ new THREE.Vector3( 1, 1, 1 ), new THREE.Vector3( 1, 1, 1 ), new THREE.Vector3( 1, 1, 1 ), new THREE.Vector3( 1, 1, 1 ), new THREE.Vector3( 1, 1, 1 ) ];
			this.compositeMaterial.uniforms[ 'bloomTintColors' ].value = this.bloomTintColors; // copy material

			if ( THREE.CopyShader === undefined ) {

				console.error( 'THREE.UnrealBloomPass relies on THREE.CopyShader' );

			}

			const copyShader = THREE.CopyShader;
			this.copyUniforms = THREE.UniformsUtils.clone( copyShader.uniforms );
			this.copyUniforms[ 'opacity' ].value = 1.0;
			this.materialCopy = new THREE.ShaderMaterial( {
				uniforms: this.copyUniforms,
				vertexShader: copyShader.vertexShader,
				fragmentShader: copyShader.fragmentShader,
				blending: THREE.AdditiveBlending,
				depthTest: false,
				depthWrite: false,
				transparent: true
			} );
			this.enabled = true;
			this.needsSwap = false;
			this._oldClearColor = new THREE.Color();
			this.oldClearAlpha = 1;
			this.basic = new THREE.MeshBasicMaterial();
			this.fsQuad = new THREE.FullScreenQuad( null );

		}

		dispose() {

			for ( let i = 0; i < this.renderTargetsHorizontal.length; i ++ ) {

				this.renderTargetsHorizontal[ i ].dispose();

			}

			for ( let i = 0; i < this.renderTargetsVertical.length; i ++ ) {

				this.renderTargetsVertical[ i ].dispose();

			}

			this.renderTargetBright.dispose();

		}

		setSize( width, height ) {

			let resx = Math.round( width / 2 );
			let resy = Math.round( height / 2 );
			this.renderTargetBright.setSize( resx, resy );

			for ( let i = 0; i < this.nMips; i ++ ) {

				this.renderTargetsHorizontal[ i ].setSize( resx, resy );
				this.renderTargetsVertical[ i ].setSize( resx, resy );
				this.separableBlurMaterials[ i ].uniforms[ 'texSize' ].value = new THREE.Vector2( resx, resy );
				resx = Math.round( resx / 2 );
				resy = Math.round( resy / 2 );

			}

		}

		render( renderer, writeBuffer, readBuffer, deltaTime, maskActive ) {

			renderer.getClearColor( this._oldClearColor );
			this.oldClearAlpha = renderer.getClearAlpha();
			const oldAutoClear = renderer.autoClear;
			renderer.autoClear = false;
			renderer.setClearColor( this.clearColor, 0 );
			if ( maskActive ) renderer.state.buffers.stencil.setTest( false ); // Render input to screen

			if ( this.renderToScreen ) {

				this.fsQuad.material = this.basic;
				this.basic.map = readBuffer.texture;
				renderer.setRenderTarget( null );
				renderer.clear();
				this.fsQuad.render( renderer );

			} // 1. Extract Bright Areas


			this.highPassUniforms[ 'tDiffuse' ].value = readBuffer.texture;
			this.highPassUniforms[ 'luminosityThreshold' ].value = this.threshold;
			this.fsQuad.material = this.materialHighPassFilter;
			renderer.setRenderTarget( this.renderTargetBright );
			renderer.clear();
			this.fsQuad.render( renderer ); // 2. Blur All the mips progressively

			let inputRenderTarget = this.renderTargetBright;

			for ( let i = 0; i < this.nMips; i ++ ) {

				this.fsQuad.material = this.separableBlurMaterials[ i ];
				this.separableBlurMaterials[ i ].uniforms[ 'colorTexture' ].value = inputRenderTarget.texture;
				this.separableBlurMaterials[ i ].uniforms[ 'direction' ].value = UnrealBloomPass.BlurDirectionX;
				renderer.setRenderTarget( this.renderTargetsHorizontal[ i ] );
				renderer.clear();
				this.fsQuad.render( renderer );
				this.separableBlurMaterials[ i ].uniforms[ 'colorTexture' ].value = this.renderTargetsHorizontal[ i ].texture;
				this.separableBlurMaterials[ i ].uniforms[ 'direction' ].value = UnrealBloomPass.BlurDirectionY;
				renderer.setRenderTarget( this.renderTargetsVertical[ i ] );
				renderer.clear();
				this.fsQuad.render( renderer );
				inputRenderTarget = this.renderTargetsVertical[ i ];

			} // Composite All the mips


			this.fsQuad.material = this.compositeMaterial;
			this.compositeMaterial.uniforms[ 'bloomStrength' ].value = this.strength;
			this.compositeMaterial.uniforms[ 'bloomRadius' ].value = this.radius;
			this.compositeMaterial.uniforms[ 'bloomTintColors' ].value = this.bloomTintColors;
			renderer.setRenderTarget( this.renderTargetsHorizontal[ 0 ] );
			renderer.clear();
			this.fsQuad.render( renderer ); // Blend it additively over the input texture

			this.fsQuad.material = this.materialCopy;
			this.copyUniforms[ 'tDiffuse' ].value = this.renderTargetsHorizontal[ 0 ].texture;
			if ( maskActive ) renderer.state.buffers.stencil.setTest( true );

			if ( this.renderToScreen ) {

				renderer.setRenderTarget( null );
				this.fsQuad.render( renderer );

			} else {

				renderer.setRenderTarget( readBuffer );
				this.fsQuad.render( renderer );

			} // Restore renderer settings


			renderer.setClearColor( this._oldClearColor, this.oldClearAlpha );
			renderer.autoClear = oldAutoClear;

		}

		getSeperableBlurMaterial( kernelRadius ) {

			return new THREE.ShaderMaterial( {
				defines: {
					'KERNEL_RADIUS': kernelRadius,
					'SIGMA': kernelRadius
				},
				uniforms: {
					'colorTexture': {
						value: null
					},
					'texSize': {
						value: new THREE.Vector2( 0.5, 0.5 )
					},
					'direction': {
						value: new THREE.Vector2( 0.5, 0.5 )
					}
				},
				vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
				fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 texSize;
				uniform vec2 direction;

				float gaussianPdf(in float x, in float sigma) {
					return 0.39894 * exp( -0.5 * x * x/( sigma * sigma))/sigma;
				}
				void main() {
					vec2 invSize = 1.0 / texSize;
					float fSigma = float(SIGMA);
					float weightSum = gaussianPdf(0.0, fSigma);
					vec3 diffuseSum = texture2D( colorTexture, vUv).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianPdf(x, fSigma);
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`
			} );

		}

		getCompositeMaterial( nMips ) {

			return new THREE.ShaderMaterial( {
				defines: {
					'NUM_MIPS': nMips
				},
				uniforms: {
					'blurTexture1': {
						value: null
					},
					'blurTexture2': {
						value: null
					},
					'blurTexture3': {
						value: null
					},
					'blurTexture4': {
						value: null
					},
					'blurTexture5': {
						value: null
					},
					'dirtTexture': {
						value: null
					},
					'bloomStrength': {
						value: 1.0
					},
					'bloomFactors': {
						value: null
					},
					'bloomTintColors': {
						value: null
					},
					'bloomRadius': {
						value: 0.0
					}
				},
				vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
				fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform sampler2D dirtTexture;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`
			} );

		}

	}

	UnrealBloomPass.BlurDirectionX = new THREE.Vector2( 1.0, 0.0 );
	UnrealBloomPass.BlurDirectionY = new THREE.Vector2( 0.0, 1.0 );

	THREE.UnrealBloomPass = UnrealBloomPass;

} )();

;
/* ===== js/core.js ===== */
/* 喵不可罐：抓開宇宙的縫 ── 核心設定、工具、存檔
   所有數值都是「測試起點」，集中在這裡方便調整。長度單位：公尺（1 格 = 1 公尺）。 */
(function(){
'use strict';
const noop=function(){};
const PH=window.PH={VERSION:3,LEVELS:{},ORDER:['prologue','kitchen','laundry','museum','market','moon','escape']};
// 裝置判斷：mobile＝觸控為主（手機、平板），phone＝螢幕短邊小於 600px 的手機
(function(){
  let coarse=false;try{coarse=window.matchMedia('(pointer:coarse)').matches;}catch(e){}
  const ua=navigator.userAgent||'',touchUA=/Android|iPhone|iPad|iPod|Mobile/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua));
  PH.mobile=coarse||touchUA;
  PH.phone=PH.mobile&&Math.min(screen.width||999,screen.height||999)<600;
})();

const U=PH.U={
  clamp:function(v,a,b){return v<a?a:v>b?b:v;},
  lerp:function(a,b,t){return a+(b-a)*t;},
  dist:function(ax,ay,bx,by){return Math.hypot(bx-ax,by-ay);},
  angd:function(a,b){let d=(b-a)%6.283185307;if(d>Math.PI)d-=6.283185307;if(d<-Math.PI)d+=6.283185307;return d;},
  turn:function(a,b,m){const d=U.angd(a,b);return Math.abs(d)<=m?b:a+Math.sign(d)*m;},
  rand:function(a,b){return a+Math.random()*(b-a);},
  pick:function(a){return a[Math.floor(Math.random()*a.length)];},
  inRect:function(x,y,r){return x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3];},
  // 點到線段的距離
  segDist:function(px,py,ax,ay,bx,by){
    const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy;let t=l2?((px-ax)*dx+(py-ay)*dy)/l2:0;t=t<0?0:t>1?1:t;
    return Math.hypot(px-(ax+dx*t),py-(ay+dy*t));
  },
  fmtTime:function(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
};

/* ===== 遊戲數值（設計總書的原型測試值） ===== */
PH.CFG={
  energyMax:100,regen:10,                    // 奇妙值上限、普通形態每秒回復
  seam:{cost:20,maxDist:8,build:0.6,life:12,uses:2,   // 貓縫：成本、最大距離、建立秒數、持續秒數、可用次數
    reach:3.4,snap:56,tutorSnap:110,         // 起點要多近、指標吸附半徑（像素）
    slow:0.3,focusMax:2,focusRegen:0.5,      // 畫縫專注：時間倍率、最長 2 秒現實時間
    sealTime:3,sealDur:25,wipeTime:2.5,wipeDur:20,   // 封縫施工 3 秒、封多久；洗痕
    extreme:1.9,extremeBonus:12},            // 極限鑽縫：狗在這個距離內才算
  dog:{seeNear:0.28,seeFar:0.95,scan:1.5,calm:6,
    pounceRange:1.75,pounceWind:0.4,pounceDash:0.28,pounceSpeed:9,recover:0.8,
    immune:8},
  burp:{every:9,warn:1.8,soothe:1.0,rad:8},  // 打嗝罐
  scent:{every:7,warn:1.2},                  // 超香罐
  echo:{cost:8,cd:3,range:11,rad:8},         // 喵聲投射
  meow:{cd:1.2,rad:7},
  boss:{pounceTele:1.35,gap:[4,6],window:5.5,faults:3,assistMul:1.5}
};
PH.FORMS={
  normal:{name:'普通貓',r:0.3,speed:3.7,noise:2.2,drain:0,h:0.5,vis:1,scale:1,cam:{d:2.3,h:0.95,l:0.5}},
  mini:{name:'迷你貓',r:0.13,speed:2.7,noise:0,drain:3,h:0.15,vis:0.6,scale:0.32,cam:{d:1.05,h:0.3,l:0.14}},
  giant:{name:'巨大貓',r:0.62,speed:2.4,noise:5,drain:15,h:1.4,vis:1.4,scale:2.7,cam:{d:4.4,h:2.4,l:1.1}},
  liquid:{name:'液體貓',r:0.28,speed:3.0,noise:0,drain:6,h:0.12,vis:0.75,scale:1,cam:{d:2.1,h:0.85,l:0.2}},
  shadow:{name:'影子貓',r:0.26,speed:4.0,noise:0,drain:8,h:0.02,vis:0,scale:1,cam:{d:2.3,h:1.0,l:0.2}}
};
PH.FORM_ORDER=['normal','mini','giant','liquid','shadow'];
PH.ITEMS={furball:'毛球替身',sticker:'魚影貼紙',fish:'小魚乾',handle:'魚骨把手'};

/* 其他模組還沒載入前的空殼，方便在 Node 裡單獨驗證關卡資料 */
PH.FX={poof:noop,ring:noop,text:noop,shake:noop,flash:noop};
PH.UI={say:noop,once:noop,cue:noop,sync:noop};
PH.AU={play:noop,note:noop,mood:noop};
PH.IN={mx:0,my:0};
PH.S={mode:'title',yaw:0,pitch:0,level:null,practice:false};

/* ===== 設定與存檔（只存在本機） ===== */
const KEY='purrfect-heist-v3';
function defSave(){return {v:PH.VERSION,unl:{},cleared:{},collect:{},bowls:{},flavor:{},best:{},ended:0,hidden:0,egg:0,at:'prologue',opt:{}};}
PH.opt={music:0.55,sfx:0.7,mute:false,calm:false,flash:false,cap:true,cone:false,assist:false,lowfx:false,hints:true,sens:1};
PH.SAVE=defSave();
PH.loadSave=function(){
  try{
    const s=JSON.parse(localStorage.getItem(KEY)||'null');
    if(s&&s.v===PH.VERSION){const d=defSave();for(const k in d)if(s[k]!==undefined)d[k]=s[k];PH.SAVE=d;}
    if(PH.SAVE.opt)for(const k in PH.opt)if(PH.SAVE.opt[k]!==undefined)PH.opt[k]=PH.SAVE.opt[k];
    if(!PH.SAVE.opt){   // 第一次開：依裝置給預設值
      if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)PH.opt.calm=true;
      if(PH.phone)PH.opt.lowfx=true;   // 手機預設省電畫質，覺得順可以在設定關掉
    }
  }catch(e){}
};
PH.saveGame=function(){try{PH.SAVE.opt=Object.assign({},PH.opt);localStorage.setItem(KEY,JSON.stringify(PH.SAVE));}catch(e){}};
PH.wipeSave=function(){const o=PH.SAVE.opt;PH.SAVE=defSave();PH.SAVE.opt=o;PH.saveGame();};
PH.defLevel=function(d){PH.LEVELS[d.id]=d;};
// 體驗關（allForms）把所有能力借給玩家，但不寫進存檔
PH.has=function(f){return f==='normal'||!!PH.SAVE.unl[f]||!!PH.cheat||!!(PH.L&&PH.L.def&&PH.L.def.allForms);};
})();

;
/* ===== js/world.js ===== */
/* 世界：格子地圖、碰撞、視線、尋路、機關、警戒與檢查點
   邏輯都在 2D 平面上（x 向東、y 向南），3D 只負責把狀態擺出來。 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,CFG=PH.CFG;
const W=PH.World={};
let L=null;

/* 圖例：k 種類、h 高度（擋視線與鏡頭）、lo 底部離地、m 模型、see 不擋視線 */
PH.LEGEND={
  '#':{k:'solid',h:3.2,m:'wall'},
  ' ':{k:'solid',h:3.2,m:'none'},
  '.':{k:'floor',h:0,fl:0},
  ',':{k:'floor',h:0,fl:1},
  'w':{k:'water',h:0,fl:2},
  '~':{k:'hazard',h:0,m:'none'},
  'C':{k:'solid',h:1.0,m:'block'},
  'c':{k:'gap',h:1.0,lo:0.34,m:'gapblock'},
  'T':{k:'gap',h:0.62,lo:0.5,m:'table'},
  'L':{k:'solid',h:0.55,m:'block'},
  'H':{k:'solid',h:2.2,m:'block'},
  'P':{k:'solid',h:0.8,m:'block'},
  '=':{k:'pipe',h:0.3,m:'grate',see:1},
  '%':{k:'shade',h:1.2,m:'fence',see:1},
  'o':{k:'solid',h:3,m:'pillar'}
};
const TYPES=['box','anchor','ped','sw','push','plate','pipe','towel','soap','toy','knock','item','light','mover','wind','plant','shy','gate','zone','exit','bell','door','chute'];

function buildGrid(def){
  const w=def.size[0],h=def.size[1],g=new Array(w*h).fill(def.fill||'#');
  for(const o of def.ops){
    const ch=o[0];
    if(o[1]==='o'){for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(Math.hypot(x+.5-o[2],y+.5-o[3])<=o[4])g[y*w+x]=ch;}
    else for(let y=o[2];y<=o[4];y++)for(let x=o[1];x<=o[3];x++)if(x>=0&&y>=0&&x<w&&y<h)g[y*w+x]=ch;
  }
  return g;
}
function resetEnt(e){
  switch(e.t){
    case 'anchor':e.found=!!e.found0;e.known=false;e.link=false;e.sealUntil=0;e.sealing=0;e.wipedUntil=0;e.marked=false;break;
    case 'push':{if(e.slot==null)e.slot=0;const s=e.slots[e.slot];e.px=s[0]+.5;e.py=s[1]+.5;e.anim=0;break;}
    case 'toy':e.x=e.x0;e.y=e.y0;e.vx=e.vy=0;e.rolling=false;break;
    case 'mover':e.u=0;e.dir=1;e.state='wait';e.timer=e.wait*0.5;e.x=e.pts[0][0];e.y=e.pts[0][1];e.dx=e.dy=0;break;
    case 'towel':case 'knock':e.fall=0;break;
    case 'soap':case 'bell':e.cd=0;break;
    case 'shy':e.tt=0;e.openT=0;break;
    case 'light':e.sx=e.pts[0][0];e.sy=e.pts[0][1];e.active=false;break;
  }
}
function addEnt(d){
  const e=Object.assign({},d);
  if(e.t==='toy'){e.x0=e.x;e.y0=e.y;}
  if(e.t==='mover'){
    e.seg=[];e.len=0;
    for(let i=1;i<e.pts.length;i++){const l=Math.hypot(e.pts[i][0]-e.pts[i-1][0],e.pts[i][1]-e.pts[i-1][1]);e.seg.push(l);e.len+=l;}
    e.r=e.r||0.6;e.wait=e.wait==null?2.4:e.wait;e.speed=e.speed||1.5;
  }
  if(e.t==='light'&&!e.pts)e.pts=[[e.x,e.y],[e.x,e.y]];
  L.ents.push(e);if(e.id)L.E[e.id]=e;L.by[e.t].push(e);resetEnt(e);
  return e;
}
function moverPos(m,u){
  for(let i=0;i<m.seg.length;i++){
    if(u<=m.seg[i]||i===m.seg.length-1){const t=m.seg[i]?Math.min(1,u/m.seg[i]):0,a=m.pts[i],b=m.pts[i+1];return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t};}
    u-=m.seg[i];
  }
  return {x:m.pts[0][0],y:m.pts[0][1]};
}

/* ---------- 載入 ---------- */
W.load=function(id){
  const def=PH.LEVELS[id];
  L=PH.L={id:id,def:def,w:def.size[0],h:def.size[1],t:0,f:{},T:{},alert:0,theft:false,can:null,crumbs:[],
    ents:[],E:{},by:{},dogs:[],amb:{loud:false},spotT:0,rev:0,cp:null,lastNoise:null,
    stats:{time:0,detected:0,caught:0,falls:0,forms:{},extreme:0,seams:0,stuns:0,hides:0,faults:0}};
  TYPES.forEach(function(t){L.by[t]=[];});
  L.leg=Object.assign({},PH.LEGEND,def.legend||{});
  L.base=buildGrid(def);L.dyn=new Array(L.w*L.h);
  L.shade=new Uint8Array(L.w*L.h);
  (def.shade||[]).forEach(function(r){for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)L.shade[y*L.w+x]=1;});
  for(let i=0;i<L.base.length;i++)if(L.leg[L.base[i]].k==='shade')L.shade[i]=1;
  (def.ents||[]).forEach(addEnt);
  if(def.init)def.init(L);
  L.by.gate.forEach(evalGate);
  W.rebuild();
  return L;
};
W.addEnt=function(d){return addEnt(d);};

/* ---------- 動態地形：閘門、可推物、關卡自訂 ---------- */
function evalGate(g){
  let c=!!g.base;
  if(g.open)c=!L.f[g.open];
  if(g.close&&L.f[g.close])c=true;
  g.warn=false;
  if(g.cycle&&(!g.cycle.on||L.f[g.cycle.on])&&!(g.cycle.off&&L.f[g.cycle.off])){
    const cy=g.cycle,ph=(L.t+(cy.phase||0))%cy.period;
    c=!(ph>=cy.from&&ph<cy.to);g.warn=!c&&ph>cy.to-1.3;
  }
  g.closed=c;
}
W.rebuild=function(){
  L.dyn.fill(undefined);
  const set=function(c,r,k,h,lo,dp){if(c>=0&&r>=0&&c<L.w&&r<L.h)L.dyn[r*L.w+c]={k:k,h:h||0,lo:lo||0,dp:!!dp};};
  if(L.def.dyn)L.def.dyn(L,set);
  for(const g of L.by.gate)if(g.closed)for(const q of g.tiles)set(q[0],q[1],g.k||'solid',g.h==null?1.4:g.h,g.lo||0,g.dp);
  for(const p of L.by.push){const s=p.slots[p.slot];set(s[0],s[1],'solid',p.h||1.0);}
  L.rev++;
};
W.set=function(k,v){
  v=v===undefined?true:!!v;
  if(!!L.f[k]===v)return false;
  L.f[k]=v;
  for(const g of L.by.gate){const was=g.closed;evalGate(g);if(was!==g.closed)onGate(g);}
  W.rebuild();
  if(L.def.onFlag)L.def.onFlag(L,k,v);
  return true;
};
function onGate(g){
  const P=PH.P;
  if(!P||!g.closed)return;
  // 門關上時貓剛好站在裡面：推到最近的合法位置，不把貓夾在物件裡
  for(const q of g.tiles)if(Math.floor(P.x)===q[0]&&Math.floor(P.y)===q[1]&&!P.hidden)L.T.unstick=1;
}

/* ---------- 查詢 ---------- */
W.kind=function(c,r){
  if(c<0||r<0||c>=L.w||r>=L.h)return 'solid';
  const d=L.dyn[r*L.w+c];return d?d.k:L.leg[L.base[r*L.w+c]].k;
};
// 擋視線的高度
W.hgt=function(c,r){
  if(c<0||r<0||c>=L.w||r>=L.h)return 9;
  const d=L.dyn[r*L.w+c];if(d)return d.h;
  const g=L.leg[L.base[r*L.w+c]];return g.see?0:g.h;
};
// 鏡頭碰撞用：[底, 頂]
W.camBox=function(c,r){
  if(c<0||r<0||c>=L.w||r>=L.h)return [0,9];
  const d=L.dyn[r*L.w+c];if(d)return d.h>0?[d.lo||0,d.h]:null;
  const g=L.leg[L.base[r*L.w+c]];if(!g.h||g.m==='fence'||g.m==='grate')return null;
  return [g.lo||0,g.h];
};
W.isShade=function(c,r){return c>=0&&r>=0&&c<L.w&&r<L.h&&L.shade[r*L.w+c]===1;};
W.pass=function(form,c,r){
  const k=W.kind(c,r);
  if(form==='shadow')return k!=='solid'&&k!=='gap'&&k!=='pipe'&&k!=='hazard'&&W.isShade(c,r);
  if(k==='floor'||k==='water'||k==='hazard')return true;
  if(k==='gap')return form==='mini';
  if(k==='pipe')return form==='liquid';
  return false;
};
// 圓形對方格：只有真的碰到格子才算擋住，轉角不會被方框的角勾住
W.fits=function(x,y,r,form){
  const c0=Math.floor(x-r),c1=Math.floor(x+r),r0=Math.floor(y-r),r1=Math.floor(y+r),r2=r*r;
  for(let rr=r0;rr<=r1;rr++)for(let cc=c0;cc<=c1;cc++){
    if(W.pass(form,cc,rr))continue;
    const dx=x-U.clamp(x,cc,cc+1),dy=y-U.clamp(y,rr,rr+1);
    if(dx*dx+dy*dy<r2)return false;
  }
  return true;
};
// 腳下是不是穩固的地面（不是湯、海、縫隙），用來記錄落水後的重生點
W.ground=function(x,y,r){
  const c0=Math.floor(x-r),c1=Math.floor(x+r),r0=Math.floor(y-r),r1=Math.floor(y+r);
  for(let rr=r0;rr<=r1;rr++)for(let cc=c0;cc<=c1;cc++){const k=W.kind(cc,rr);if(k!=='floor'&&k!=='water')return false;}
  return true;
};
// 在附近找一個站得下的位置；找不到就回傳 null
W.findFit=function(x,y,form,maxR){
  const r=PH.FORMS[form].r;maxR=maxR||1.2;
  if(W.fits(x,y,r,form)&&(form==='shadow'||W.kind(Math.floor(x),Math.floor(y))!=='hazard'))return {x:x,y:y};
  for(let d=0.1;d<=maxR;d+=0.1)for(let a=0;a<16;a++){
    const px=x+Math.cos(a*0.3927)*d,py=y+Math.sin(a*0.3927)*d;
    if(W.fits(px,py,r,form)&&W.kind(Math.floor(px),Math.floor(py))!=='hazard')return {x:px,y:py};
  }
  return null;
};
// 全圖找最近的合法落腳點（能量耗盡、門關上時的保底）
W.nearest=function(x,y,form){
  const q=W.findFit(x,y,form,1.6);if(q)return q;
  const r=PH.FORMS[form].r;let best=null,bd=1e9;
  for(let rr=0;rr<L.h;rr++)for(let cc=0;cc<L.w;cc++){
    const k=W.kind(cc,rr);if(k!=='floor'&&k!=='water')continue;
    const px=cc+.5,py=rr+.5;if(!W.fits(px,py,r,form))continue;
    const d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best={x:px,y:py};}
  }
  return best||{x:x,y:y};
};
W.los=function(x0,y0,x1,y1,minH){
  minH=minH||0.5;
  const dx=x1-x0,dy=y1-y0,n=Math.ceil(Math.hypot(dx,dy)/0.2);
  for(let i=1;i<n;i++){const t=i/n;if(W.hgt(Math.floor(x0+dx*t),Math.floor(y0+dy*t))>=minH)return false;}
  return true;
};
W.dogPass=function(c,r){
  if(c<0||r<0||c>=L.w||r>=L.h)return false;
  const d=L.dyn[r*L.w+c];if(d&&d.dp)return true;
  const k=d?d.k:L.leg[L.base[r*L.w+c]].k;
  return k==='floor'||k==='water'||(k==='hazard'&&!!L.def.dogBoat&&L.theft);
};
// BFS：回傳走到「到得了、且離目標最近」那一格的路徑
W.path=function(sx,sy,tx,ty,passFn){
  passFn=passFn||W.dogPass;
  const w=L.w,N=w*L.h,sc=Math.floor(sx),sr=Math.floor(sy);
  const prev=new Int32Array(N),seen=new Uint8Array(N),q=[sr*w+sc];
  let head=0,best=q[0],bd=1e9;seen[q[0]]=1;prev[q[0]]=-1;
  const DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1];
  while(head<q.length){
    const cur=q[head++],c=cur%w,r=(cur-c)/w,d=Math.hypot(c+.5-tx,r+.5-ty);
    if(d<bd){bd=d;best=cur;}
    for(let i=0;i<8;i++){
      const nc=c+DX[i],nr=r+DY[i];
      if(nc<0||nr<0||nc>=w||nr>=L.h||!passFn(nc,nr))continue;
      if(i>3&&(!passFn(c+DX[i],r)||!passFn(c,r+DY[i])))continue;
      const ni=nr*w+nc;if(seen[ni])continue;seen[ni]=1;prev[ni]=cur;q.push(ni);
    }
  }
  const out=[];
  for(let k=best;k!==-1&&prev[k]!==-1;k=prev[k]){const kc=k%w;out.unshift({x:kc+.5,y:(k-kc)/w+.5});}
  out.reach=bd<0.8;
  return out;
};
// 驗證用：某形態從 (x,y) 走得到哪些格子
W.reach=function(x,y,form){
  const w=L.w,seen=new Uint8Array(w*L.h),q=[Math.floor(y)*w+Math.floor(x)];seen[q[0]]=1;let head=0;
  while(head<q.length){
    const cur=q[head++],c=cur%w,r=(cur-c)/w;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      const nc=c+d[0],nr=r+d[1];if(nc<0||nr<0||nc>=w||nr>=L.h)return;
      const ni=nr*w+nc;if(seen[ni])return;
      const k=W.kind(nc,nr);if(k==='hazard'||!W.pass(form,nc,nr))return;
      seen[ni]=1;q.push(ni);
    });
  }
  return seen;
};
W.moverAt=function(x,y){
  for(const m of L.by.mover)if(m.present&&Math.hypot(x-m.x,y-m.y)<=m.r+0.05)return m;
  return null;
};
// 這個點有沒有被光照到（聚光燈、貴賓的燈、BOSS 掃射）
W.lit=function(x,y){
  for(const l of L.by.light)if(l.active&&Math.hypot(x-l.sx,y-l.sy)<l.r&&W.los(l.mx,l.my,x,y,1.5))return l;
  for(const d of L.dogs){
    if(!d.active||!d.K.lamp||d.stunT>0||d.state==='sleep')continue;
    const dd=Math.hypot(x-d.x,y-d.y);
    if(dd<6.5&&dd>0.1&&Math.abs(U.angd(d.ang,Math.atan2(y-d.y,x-d.x)))<0.45&&W.los(d.x,d.y,x,y,1.5))return d;
  }
  if(PH.Boss&&PH.Boss.lit(x,y))return PH.Boss;
  return null;
};
W.finishBox=function(){for(const b of L.by.box)if(b.finish)return b;return L.by.box[0];};
W.anchorOn=function(a){return (!a.on||!!L.f[a.on])&&!(a.off&&L.f[a.off]);};

/* ---------- 聲音、氣味、通報：只給「事件位置」，不給貓的即時座標 ---------- */
W.noise=function(x,y,rad,kind){
  if(L.amb.loud&&kind!=='burp'&&kind!=='echo'&&kind!=='alarm')rad*=0.4;
  if(rad<0.3)return;
  if(kind!=='step')PH.FX.ring(x,y,rad,kind);
  L.lastNoise={x:x,y:y,t:L.t,kind:kind};
  PH.Dogs.hearAll(x,y,rad,kind);
  if(PH.Boss)PH.Boss.hear(x,y,rad,kind);
};
W.scentPulse=function(x,y){
  PH.FX.ring(x,y,6,'scent');PH.AU.play('scent');
  PH.Dogs.smellAll(x,y);
  if(PH.Boss)PH.Boss.hear(x,y,99,'scent');
};
W.report=function(x,y){PH.Dogs.hearAll(x,y,14,'alarm');};
W.kick=function(b,dx,dy){b.vx=dx*6.5;b.vy=dy*6.5;b.rolling=true;PH.AU.play('kick');};

/* ---------- 警戒 ---------- */
W.setAlert=function(n,msg){
  const mx=L.def.maxAlert==null?4:L.def.maxAlert;
  if(n>mx||n<=L.alert)return false;
  L.alert=n;if(msg)PH.UI.say(msg,5.5);PH.AU.play('alarm');return true;
};
W.theft=function(ped){
  const P=PH.P,def=L.def;
  if(L.theft)return;
  L.theft=true;ped.taken=true;P.hasCan=true;
  L.T.burp=CFG.burp.every;L.T.scent=CFG.scent.every;
  W.set('theft');
  W.setAlert(1,def.theftMsg||'底座空了！附近的狗會過來查看。');
  PH.Dogs.onTheft(ped);
  if(def.onTheft)def.onTheft(L);
  const cp=def.cpTheft||[ped.fx||ped.x,ped.fy||ped.y];
  W.checkpoint('theft',cp[0],cp[1]);
  PH.AU.play('take');PH.AU.mood('escape');
};
W.lockdown=function(){
  if(!W.setAlert(2,L.def.lockMsg||'秩序局廣播：罐罐失竊！三秒後封鎖部分通道。'))return;
  L.T.lock=3;
};
W.reinforce=function(){
  if(!L.theft||!W.setAlert(3,'警報成功，增援要從側門進來了！'))return;
  L.T.reinf=2.5;L.T.calm=0;
};

/* ---------- 檢查點：以快照一致還原 ---------- */
W.checkpoint=function(name,x,y){
  const P=PH.P;
  L.cp={name:name,x:x,y:y,f:Object.assign({},L.f),alert:Math.min(L.alert,2),theft:L.theft,T:Object.assign({},L.T),
    ents:L.ents.map(function(e){return {taken:e.taken,slot:e.slot,used:e.used,done:e.done};}),
    P:{hasCan:P.hasCan||!!L.can,item:P.item,tickets:P.tickets},
    dogs:L.dogs.map(function(d){return d.active;}),
    boss:PH.Boss&&PH.Boss.snap?PH.Boss.snap():null};
};
W.restore=function(){
  const c=L.cp;
  L.f=Object.assign({},c.f);L.alert=c.alert;L.theft=c.theft;L.T=Object.assign({},c.T);L.T.chase=0;L.T.confirm=0;
  L.can=null;L.crumbs=[];L.spotT=0;
  L.ents.forEach(function(e,i){const s=c.ents[i];if(!s)return;e.taken=s.taken;e.slot=s.slot;e.used=s.used;e.done=s.done;resetEnt(e);});
  L.by.gate.forEach(evalGate);
  PH.Seams.reset();
  W.rebuild();
  PH.Player.respawn(c.x,c.y,c.P);
  PH.Dogs.reset(c.dogs);
  if(PH.Boss&&c.boss)PH.Boss.restore(c.boss);
  if(L.def.onRestore)L.def.onRestore(L);
};

/* ---------- 每幀更新 ---------- */
function updMover(m,dt){
  const act=(!m.on||L.f[m.on])&&!(m.off&&L.f[m.off]);
  m.present=act||!!m.park;m.dx=m.dy=0;
  if(!act)return;
  if(m.state==='wait'){m.timer-=dt;if(m.timer<=0)m.state='move';return;}
  const ox=m.x,oy=m.y;m.u+=m.dir*m.speed*dt;
  if(m.u>=m.len){m.u=m.len;m.dir=-1;m.state='wait';m.timer=m.wait;}
  else if(m.u<=0){m.u=0;m.dir=1;m.state='wait';m.timer=m.wait;}
  const p=moverPos(m,m.u);m.x=p.x;m.y=p.y;m.dx=m.x-ox;m.dy=m.y-oy;
}
function updLight(l){
  let a=(!l.on||L.f[l.on])&&!(l.off&&L.f[l.off]);
  l.warn=false;
  if(a&&l.blink){const tot=l.blink.on+l.blink.off,ph=(L.t+(l.blink.phase||0))%tot;a=ph<l.blink.on;l.warn=!a&&ph>tot-1;}
  l.active=a;
  let k=0;
  if(l.period){k=((L.t+(l.phase||0))%l.period)/l.period;k=k<0.5?k*2:2-k*2;k=k*k*(3-2*k);}
  l.sx=U.lerp(l.pts[0][0],l.pts[1][0],k);l.sy=U.lerp(l.pts[0][1],l.pts[1][1],k);
}
function updToys(dt){
  for(const b of L.by.toy){
    if(!b.rolling)continue;
    const nx=b.x+b.vx*dt,ny=b.y+b.vy*dt,k=W.kind(Math.floor(nx),Math.floor(ny));
    if(k==='floor'||k==='water'){b.x=nx;b.y=ny;}else{b.vx=-b.vx*0.3;b.vy=-b.vy*0.3;}
    const f=Math.pow(0.22,dt);b.vx*=f;b.vy*=f;
    if(Math.hypot(b.vx,b.vy)<0.5){b.rolling=false;b.vx=b.vy=0;PH.AU.play('squeak');W.noise(b.x,b.y,7.5,'toy');}
  }
}
function updTraps(dt){
  const P=PH.P;
  for(const tw of L.by.towel)if(tw.fall>0){
    tw.fall-=dt;
    if(tw.fall<=0){
      tw.used=true;let hit=false;
      for(const d of L.dogs)if(d.active&&U.dist(d.x,d.y,tw.dx,tw.dy)<1.35){if(PH.Dogs.stun(d,'towel',5.5))hit=true;}
      PH.AU.play('thud');PH.FX.poof(tw.dx,tw.dy,10,'#ff5fa2');
      if(!hit){W.noise(tw.dx,tw.dy,4,'thud');PH.UI.say('毛巾掉在地上，沒蓋到狗。',3);}
    }
  }
  for(const k of L.by.knock)if(k.fall>0){k.fall-=dt;if(k.fall<=0){PH.AU.play('thud');W.noise(k.fx,k.fy,7.5,'knock');}}
  for(const s of L.by.soap){
    s.cd=Math.max(0,s.cd-dt);if(s.cd>0)continue;
    for(const d of L.dogs)if(d.active&&(d.state==='chase'||d.state==='pounce')&&U.dist(d.x,d.y,s.x,s.y)<0.7&&PH.Dogs.stun(d,'slip',4.5)){
      d.slide={x:s.bx,y:s.by};s.cd=6;PH.AU.play('slip');PH.FX.text(d.x,d.y,'滑——！','#7fd0e6');
    }
    if(s.cd<=0&&P.moving&&!P.hidden&&P.form!=='shadow'&&P.form!=='liquid'&&U.dist(P.x,P.y,s.x,s.y)<0.42){P.slip=0.7;s.cd=3;PH.AU.play('slip');PH.UI.once('soap','肥皂會讓衝過來的狗滑進籃子——貓踩到也會滑。');}
  }
  for(const b of L.by.bell){
    b.cd=Math.max(0,b.cd-dt);
    if(b.cd<=0&&P.moving&&!P.sneak&&!P.hidden&&P.form!=='shadow'&&U.dist(P.x,P.y,b.x,b.y)<0.5){
      b.cd=2;PH.AU.play('bell');PH.FX.text(b.x,b.y,'叮鈴！','#ffd23f');W.noise(b.x,b.y,6.5,'bell');
      PH.UI.once('bell','硬幣鈴鐺！按住 Shift 輕腳走過去就不會響。');
    }
  }
}
function updZones(){
  const P=PH.P,def=L.def;
  for(const z of L.by.zone){
    if(z.done&&z.once!==false)continue;
    if(z.need&&!L.f[z.need])continue;
    if(z.not&&L.f[z.not])continue;
    if(P.hidden||!U.inRect(P.x,P.y,z.rect))continue;
    z.done=true;
    if(z.flag)W.set(z.flag);
    if(z.say)PH.UI.say(z.say,5.5);
    if(z.fn&&def[z.fn])def[z.fn](L,z);
    if(z.cp)W.checkpoint(z.cp[0],z.cp[1],z.cp[2]);
  }
  for(const p of L.by.plate){
    if(p.done)continue;
    if(p.need&&!L.f[p.need])continue;
    let on=false;
    if(p.by==='dog'){for(const d of L.dogs)if(d.active&&U.dist(d.x,d.y,p.x,p.y)<(p.r||0.8))on=true;}
    else on=!P.hidden&&P.form===(p.form||'giant')&&U.dist(P.x,P.y,p.x,p.y)<(p.r||1.0);
    if(on){p.done=true;PH.AU.play('clunk');PH.FX.shake(4);PH.FX.poof(p.x,p.y,10,'#ffd23f');W.set(p.flag);if(p.say)PH.UI.say(p.say,5);}
  }
}
function updWind(){
  const P=PH.P;
  for(const w of L.by.wind){
    const ph=(L.t+(w.phase||0))%w.period,ok=!L.T.captAwake&&(!w.on||L.f[w.on]);
    w.blow=ok&&ph<w.dur;w.warn=ok&&!w.blow&&ph>w.period-1.4;
    if(w.blow&&P.form==='mini'&&!P.fly&&!P.hidden&&U.dist(P.x,P.y,w.from[0],w.from[1])<0.75){
      P.fly={x0:P.x,y0:P.y,x1:w.to[0],y1:w.to[1],t:0,dur:1.6,h:1.4};PH.AU.play('whoosh');
      PH.UI.once('wind','迷你貓搭上泡泡，順著呼嚕風飄過去了！');
    }
  }
}
function updShy(dt){
  const P=PH.P,S=PH.S;
  for(const s of L.by.shy){
    const inz=!P.hidden&&U.inRect(P.x,P.y,s.zone);
    const away=(Math.cos(S.yaw)*s.dir[0]+Math.sin(S.yaw)*s.dir[1])<-0.25&&(Math.cos(P.face)*s.dir[0]+Math.sin(P.face)*s.dir[1])<-0.25;
    if(inz&&!L.f[s.flag]){
      if(away){s.tt+=dt;if(s.tt>=(s.time||2)){s.tt=0;s.openT=8;W.set(s.flag,true);PH.AU.play('door');PH.UI.say('害羞門趁你沒看的時候，悄悄打開了。',4);}}
      else{s.tt=Math.max(0,s.tt-dt*2);PH.UI.once('shy','害羞門被盯著就不敢開。背對它站一下（鏡頭也要轉開）。',6);}
    }else if(!inz)s.tt=0;
    if(L.f[s.flag]){
      s.openT-=dt;
      const c=Math.floor(P.x),r=Math.floor(P.y);let inDoor=false;
      for(const q of s.tiles)if(q[0]===c&&q[1]===r)inDoor=true;
      if(s.openT<=0&&!inDoor&&!inz)W.set(s.flag,false);
    }
  }
}
function updLightDetect(dt){
  const P=PH.P;
  const vis=P.grace<=0&&(!P.hidden||(P.hidden.t==='plant'&&P.moving))&&P.form!=='shadow'&&!P.warp&&!P.pipe;
  let l=null;
  if(vis)for(const q of L.by.light)if(q.active&&q.detect!==false&&Math.hypot(P.x-q.sx,P.y-q.sy)<q.r&&W.los(q.mx,q.my,P.x,P.y,1.5)){l=q;break;}
  if(l){
    L.spotT+=dt;
    if(L.spotT>0.5){
      L.spotT=-2;L.stats.detected++;
      PH.UI.say('被探照燈照到了！狗會過來查看這個位置。',4);PH.AU.play('alarm');PH.FX.flash('#fff6c0');
      W.report(P.x,P.y);if(L.theft)L.T.confirm=1;
    }
  }else if(L.spotT>0)L.spotT=Math.max(0,L.spotT-dt*2);else L.spotT=Math.min(0,L.spotT+dt);
}
// 罐罐麻煩：打嗝、超香、夢遊
function updCan(dt){
  const P=PH.P,tr=L.def.trouble;
  if(!L.theft||!tr)return;
  const c=L.can||(P.hasCan?P:null);if(!c)return;
  if(tr==='burp'){
    L.T.burp-=dt;
    if(L.T.burp<CFG.burp.warn&&P.hasCan&&!P.moving){
      L.T.still=(L.T.still||0)+dt;
      if(L.T.still>=CFG.burp.soothe){L.T.burp=CFG.burp.every*0.85;L.T.still=0;PH.AU.play('purr');PH.FX.text(P.x,P.y,'乖～','#8fc3b4');PH.UI.once('soothed','安撫成功，打嗝延後了。也可以停下來長按互動，把罐罐放下，故意讓它在別處出聲。',6);}
    }else L.T.still=0;
    if(L.T.burp<=0){
      L.T.burp=CFG.burp.every;PH.AU.play('burp');PH.FX.text(c.x,c.y,'嗝！','#ffd23f');
      W.noise(c.x,c.y,CFG.burp.rad,'burp');
      PH.UI.once('burp','罐罐打嗝了！看到預告時停下來不動，就能安撫它。',6);
    }
  }else if(tr==='scent'){
    L.T.scent-=dt;
    if(L.T.scent<=0){L.T.scent=CFG.scent.every;W.scentPulse(c.x,c.y);PH.UI.once('scent','超香罐每隔幾秒飄一次香。狗只會查「剛剛飄香的位置」；走過淺水可以洗掉地上的氣味。',7);}
    if(P.hasCan&&!P.hidden){
      if(W.kind(Math.floor(P.x),Math.floor(P.y))==='water'){L.T.wet=1.5;L.crumbs.length=0;}
      else{
        L.T.wet=Math.max(0,(L.T.wet||0)-dt);
        const last=L.crumbs[L.crumbs.length-1];
        if(!L.T.wet&&(!last||U.dist(last.x,last.y,P.x,P.y)>1)){L.crumbs.push({x:P.x,y:P.y,t:L.t});if(L.crumbs.length>36)L.crumbs.shift();}
      }
    }
    while(L.crumbs.length&&L.t-L.crumbs[0].t>26)L.crumbs.shift();
  }else if(tr==='walk'&&L.can){
    // 夢遊罐：放下後短距離亂走，但不會走到拿不回來的地方
    const k=L.can;k.wt=(k.wt||0)-dt;
    if(k.wt<=0){k.wt=U.rand(1,2.2);const a=Math.random()*6.283;k.vx=Math.cos(a)*0.9;k.vy=Math.sin(a)*0.9;}
    const nx=k.x+k.vx*dt,ny=k.y+k.vy*dt;
    if(W.ground(nx,ny,0.3)&&U.dist(nx,ny,k.hx,k.hy)<2.6){k.x=nx;k.y=ny;}else k.wt=0;
  }
}
function updAlert(dt){
  const P=PH.P,def=L.def,D=PH.Dogs;
  if(L.T.lock>0){L.T.lock-=dt;if(L.T.lock<=0){W.set('lockdown');D.spawnAt('lockdown');D.routes();PH.AU.play('clunk');PH.FX.shake(5);}}
  if(L.T.reinf>0){L.T.reinf-=dt;if(L.T.reinf<=0)D.spawnAt('reinforce');}
  if(!L.theft)return;
  if(L.alert<2&&(P.hasCan||L.can)){
    const p=L.E[def.ped||'ped'],c=L.can||P;
    if((p&&U.dist(c.x,c.y,p.x,p.y)>(def.coreR||4.5))||L.T.confirm)W.lockdown();
  }
  const hot=D.any(['chase','pounce','bark']);
  if(hot){L.T.chase=(L.T.chase||0)+dt;if(L.T.chase>7&&L.alert>=2)W.reinforce();}
  if(L.alert===3){
    if(!hot&&!D.any(['search','inv'])){L.T.calm=(L.T.calm||0)+dt;if(L.T.calm>CFG.dog.calm){L.alert=2;L.T.calm=0;L.T.chase=0;PH.UI.say('風頭稍微過去了。但已經封住的路不會恢復。',4);}}
    else L.T.calm=0;
  }
  if(L.alert>=2&&def.exitRoute&&!L.T.exit4&&L.f.lockdown){
    const fb=W.finishBox();
    if(U.dist(P.x,P.y,fb.x,fb.y)<(def.exitR||7)&&W.setAlert(4,'出口區域開始搜查！可以用聲音或玩具把牠引開。')){L.T.exit4=1;D.exitSearch();}
  }
}
W.update=function(dt){
  const P=PH.P,def=L.def;
  L.t+=dt;L.stats.time+=dt;
  if(def.ambient){const ph=L.t%def.ambient.period;L.amb.loud=ph<def.ambient.on;L.amb.warn=!L.amb.loud&&ph>def.ambient.period-1.5;}
  for(const m of L.by.mover)updMover(m,dt);
  for(const l of L.by.light)updLight(l);
  let ch=false;
  for(const g of L.by.gate){const was=g.closed;evalGate(g);if(was!==g.closed){ch=true;onGate(g);}}
  if(ch)W.rebuild();
  if(L.T.unstick){L.T.unstick=0;if(!W.fits(P.x,P.y,P.r,P.form)){const q=W.nearest(P.x,P.y,P.form);P.x=q.x;P.y=q.y;P.vx=P.vy=0;}}
  for(const p of L.by.push)if(p.anim>0){
    p.anim=Math.max(0,p.anim-dt/0.8);const s=p.slots[p.slot],k=1-p.anim;
    p.px=U.lerp(p.fx0,s[0]+.5,k);p.py=U.lerp(p.fy0,s[1]+.5,k);
  }
  for(const a of L.by.anchor){
    if(a.follow){const p=L.E[a.follow[0]];a.x=p.px+a.follow[1];a.y=p.py+a.follow[2];}
    if(a.sealUntil&&L.t>a.sealUntil)a.sealUntil=0;
    if(a.wipedUntil&&L.t>a.wipedUntil)a.wipedUntil=0;
  }
  updToys(dt);updTraps(dt);updZones();updWind();updShy(dt);updLightDetect(dt);updCan(dt);updAlert(dt);
  if(def.update)def.update(L,dt);
};
// 推動可推物到下一個卡位
W.push=function(p){
  const n=p.slots.length,to=n===2?1-p.slot:Math.min(n-1,p.slot+1);
  if(to===p.slot)return false;
  const s=p.slots[to];
  for(const d of L.dogs)if(d.active&&Math.floor(d.x)===s[0]&&Math.floor(d.y)===s[1])return false;
  p.fx0=p.px;p.fy0=p.py;p.slot=to;p.anim=1;
  W.rebuild();
  PH.AU.play('push');PH.FX.shake(3);
  W.noise(p.px,p.py,p.form==='giant'?6:3.5,'push');
  if(p.flags&&p.flags[to])W.set(p.flags[to]);
  if(p.unflag)for(const k in p.unflag)if(+k!==to)W.set(p.unflag[k],false);
  return true;
};
})();

;
/* ===== js/seams.js ===== */
/* 貓縫：預設縫點、點選連接、同時一組、合法性預覽、穿越、被封與洗痕 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,CFG=PH.CFG,W=PH.World;
const SM=PH.Seams={seam:null,draw:null,screen:[]};

SM.reset=function(){SM.seam=null;SM.draw=null;};

// 靠近才會發現縫點；沒發現的縫點不會顯示，也不能連
SM.discover=function(){
  const L=PH.L,P=PH.P;if(P.hidden)return;
  const rr=L.def.tutorial?6:4.8;
  for(const a of L.by.anchor){
    if(a.found||(a.off&&L.f[a.off])||(a.on&&a.found0&&!L.f[a.on]))continue;
    if(U.dist(P.x,P.y,a.x,a.y)<rr&&W.los(P.x,P.y,a.x,a.y,1.5)){
      a.found=true;PH.AU.play('blip');PH.FX.text(a.x,a.y,'魚骨縫線','#7fd0e6');
      PH.UI.once('anchor','發現魚骨縫線！走到它旁邊點一下開始畫縫，再點另一個縫點就完成。',7);
    }
  }
};
SM.usable=function(a){return a.found&&W.anchorOn(a)&&!(a.off&&PH.L.f[a.off]);};
SM.startable=function(a){const P=PH.P;return a.found&&!(a.off&&PH.L.f[a.off])&&U.dist(P.x,P.y,a.x,a.y)<=CFG.seam.reach+P.r;};
// 合法性：回傳距離、消耗與不合法的原因
SM.check=function(a,b){
  const L=PH.L,P=PH.P,cost=L.def.free?0:CFG.seam.cost;
  const r={ok:false,cost:cost,dist:U.dist(a.x,a.y,b.x,b.y),why:''};
  const pairs=[].concat(a.pair);
  if(!W.anchorOn(a))r.why=a.offMsg||'這個縫點現在不能用。';
  else if(!W.anchorOn(b))r.why=b.offMsg||'另一端現在不能用。';
  else if(pairs.indexOf(b.id)<0)r.why='這兩個縫點接不起來。';
  else if(a.sealUntil||b.sealUntil||a.sealing>0||b.sealing>0)r.why='被膠帶封住了，要等一陣子。';
  else if(a.wipedUntil||b.wipedUntil)r.why='爪痕被擦掉了，還沒乾。';
  else if(r.dist>CFG.seam.maxDist+1e-6)r.why='太遠了（'+r.dist.toFixed(1)+' 公尺，上限 '+CFG.seam.maxDist+'）。';
  else if(P.energy<cost)r.why='奇妙值不足（需要 '+cost+'）。';
  else r.ok=true;
  return r;
};
SM.begin=function(){
  const L=PH.L,P=PH.P;
  if(SM.draw)return true;
  if(PH.S.mode!=='play'||P.hidden||P.warp||P.pipe||P.fly)return false;
  if(P.form==='shadow'||P.form==='liquid'){PH.UI.say('這個形態抓不開縫，先變回來。',2.5);PH.AU.play('no');return false;}
  let any=false;for(const a of L.by.anchor)if(SM.startable(a))any=true;
  if(!any){PH.UI.say('附近沒有發現魚骨縫線。要先走近縫點。',2.5);PH.AU.play('no');return false;}
  // 起點自動選最近、能用的縫點；玩家只要點終點
  let from=null;
  for(const a of L.by.anchor)if(SM.startable(a)&&(!from||U.dist(P.x,P.y,a.x,a.y)<U.dist(P.x,P.y,from.x,from.y)))from=a;
  SM.draw={from:from,cx:-1,cy:-1,hover:null,res:null,fresh:true,downA:null};
  PH.AU.play('scratch');
  PH.UI.once('drawhow','畫縫模式：起點已經選好（黃色），指標也停在建議的縫點上——直接點一下就完成。點空白處取消。時間會變慢最多 2 秒。',8);
  return true;
};
SM.end=function(){SM.draw=null;};
// 起點能接的縫點（已發現的）
SM.cands=function(a){
  if(!a)return [];
  const out=[],pairs=[].concat(a.pair);
  for(const b of PH.L.by.anchor)if(b!==a&&b.found&&pairs.indexOf(b.id)>=0&&!(b.off&&PH.L.f[b.off]))out.push(b);
  return out;
};
function setHover(D,b){D.hover=b&&b!==D.from?b:null;D.res=D.hover&&D.from?SM.check(D.from,D.hover):null;}
function tryLink(D,b){
  const r=SM.check(D.from,b);
  if(r.ok){SM.create(D.from,b,r);SM.end();return true;}
  if(SM.startable(b)&&[].concat(D.from.pair).indexOf(b.id)<0){D.from=b;setHover(D,null);PH.AU.play('scratch');return false;}   // 點到另一個起點：改用它當起點
  PH.UI.say(r.why+'（沒有扣奇妙值）',3.2);PH.AU.play('no');   // 無效操作顯示原因，不扣能量
  return false;
}
// 點一下縫點：沒有起點就設為起點；點起點本身取消選取；點別的就嘗試連接
SM.click=function(a){
  const D=SM.draw;if(!D||!a)return;
  if(!D.from){
    if(SM.startable(a)){D.from=a;PH.AU.play('scratch');}
    else{PH.UI.say('起點要選你身邊的縫點（亮藍色的）。',2.6);PH.AU.play('no');}
    return;
  }
  if(a===D.from){D.from=null;setHover(D,null);return;}
  tryLink(D,a);
};
// E 確認：接到滑鼠指著的縫點，沒有的話接到建議的縫點
SM.confirm=function(){
  const D=SM.draw;if(!D)return;
  if(!D.from){PH.UI.say('先點你身邊的縫點當起點。',2.6);PH.AU.play('no');return;}
  let b=D.hover;
  if(!b){const c=SM.cands(D.from);let best=null;for(const x of c){const ok=SM.check(D.from,x).ok;if(!best||(ok&&!best.ok))best={a:x,ok:ok};}b=best&&best.a;}
  if(!b){PH.UI.say('這個縫點附近還沒發現能接的另一端。',2.8);PH.AU.play('no');return;}
  tryLink(D,b);
};
SM.pick=function(x,y,needStart){
  let best=null,bd=PH.L.def.tutorial?CFG.seam.tutorSnap:CFG.seam.snap;
  for(const s of SM.screen){
    if(needStart&&!s.start)continue;
    const d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;best=s.a;}
  }
  return best;
};
// 指標事件（座標是舞台像素）。畫縫模式裡滑鼠／手指只用來選縫點，不轉鏡頭。
// 主要是「點一下」；從起點拖到終點放開也可以（觸控習慣）。
SM.ptr=function(type,x,y){
  const D=SM.draw;if(!D)return;
  D.cx=x;D.cy=y;
  const a=SM.pick(x,y,false);
  if(type==='down'){D.downA=a;D.pressed=true;return;}
  if(type==='move'){if(D.from)setHover(D,a);return;}
  if(type==='up'){
    if(!D.pressed)return;   // 進入畫縫模式的那一下點擊，放開時不算數
    const s=D.downA;D.downA=null;D.pressed=false;
    if(s&&a&&s!==a&&SM.startable(s)){D.from=s;tryLink(D,a);return;}   // 拖曳連接
    if(a&&a===s)SM.click(a);
    else if(!a&&!s)SM.end();   // 點空白處：取消畫縫
  }
};
SM.create=function(a,b,r){
  const L=PH.L,P=PH.P;
  P.energy-=r.cost;
  SM.seam={a:a,b:b,t:0,state:'build',life:CFG.seam.life,uses:CFG.seam.uses};   // 新的一組取代舊的一組
  a.marked=b.marked=true;L.stats.seams++;
  PH.AU.play('seam');PH.AU.note(0);
  PH.FX.poof(a.x,a.y,8,'#7fd0e6');PH.FX.poof(b.x,b.y,8,'#7fd0e6');
};
SM.close=function(msg){
  if(!SM.seam)return;
  SM.seam=null;if(msg)PH.UI.say(msg,2.6);PH.AU.play('seamclose');
};
SM.update=function(dt){
  const s=SM.seam;if(!s)return;
  s.t+=dt;
  if(s.state==='build'&&s.t>=CFG.seam.build){s.state='open';PH.AU.play('seamopen');}
  if(s.state==='open'){
    s.life-=dt;
    if(!W.anchorOn(s.a)||!W.anchorOn(s.b))return SM.close('縫點移位了，貓縫合起來了。');
    if((s.life<=0||s.uses<=0)&&!PH.P.warp)SM.close(s.uses<=0?'貓縫用了兩次，合起來了。':'貓縫時間到，合起來了。');
  }
};
SM.other=function(a){const s=SM.seam;return s.a===a?s.b:s.a;};
SM.nearEnd=function(){
  const s=SM.seam,P=PH.P;if(!s||s.state!=='open')return null;
  const da=U.dist(P.x,P.y,s.a.x,s.a.y),db=U.dist(P.x,P.y,s.b.x,s.b.y);
  const d=Math.min(da,db);
  return d<1.05+P.r?{a:da<db?s.a:s.b,d:d}:null;
};
SM.enter=function(a){
  const L=PH.L,P=PH.P;if(!SM.seam||P.warp)return;
  const b=SM.other(a);
  if(P.form==='shadow'||P.form==='liquid'){PH.UI.say('這個形態鑽不了貓縫。',2.5);PH.AU.play('no');return;}
  const land=W.findFit(b.x,b.y,P.form,0.75);
  if(!land){PH.UI.say('出口被堵住了，鑽不過去。',3);PH.AU.play('no');return;}   // 不把貓擠進物件
  let danger=false,ext=null;
  for(const d of L.dogs){
    if(!d.active)continue;
    if(U.dist(d.x,d.y,b.x,b.y)<1.7&&d.stunT<=0&&d.state!=='sleep')danger=true;
    if((d.state==='chase'||d.state==='pounce')&&U.dist(d.x,d.y,P.x,P.y)<CFG.seam.extreme)ext=d;
  }
  const bossExt=PH.Boss&&PH.Boss.extreme&&PH.Boss.extreme();
  P.warp={from:a,to:b,land:land,t:0,done:false};P.vx=P.vy=0;
  PH.Dogs.sawSeam(a,b,'enter');
  PH.AU.play('warp');PH.AU.note(1);
  if(ext||bossExt){
    // 極限鑽縫：小量回能＋毛球假尾巴，不是必須才能逃脫
    L.stats.extreme++;P.energy=Math.min(CFG.energyMax,P.energy+CFG.seam.extremeBonus);
    PH.FX.text(P.x,P.y,'極限鑽縫！','#ffd23f');PH.AU.note(2);
    if(ext)PH.Dogs.stun(ext,'faketail',1.8);
    PH.UI.once('extreme','極限鑽縫！狗只咬到一條毛球假尾巴。',5);
  }
  if(danger)PH.UI.say('小心，出口旁邊有狗！',2.5);
};
// 穿越：前半段還在入口（可被抓），後半段已經在出口
SM.warpTick=function(dt){
  const P=PH.P,w=P.warp;w.t+=dt;
  if(!w.done&&w.t>=0.32){
    w.done=true;P.x=w.land.x;P.y=w.land.y;P.lastSafe.x=P.x;P.lastSafe.y=P.y;
    if(SM.seam)SM.seam.uses--;
    PH.Dogs.sawSeam(w.to,w.from,'exit');
    PH.FX.poof(P.x,P.y,8,'#7fd0e6');PH.S.camSnap=true;
  }
  if(w.t>=0.62){P.warp=null;P.grace=Math.max(P.grace,0.2);}
};
SM.seal=function(a,dur){
  a.sealUntil=PH.L.t+(dur||CFG.seam.sealDur);a.sealing=0;
  if(SM.seam&&(SM.seam.a===a||SM.seam.b===a)&&!PH.P.warp)SM.close('貓縫被膠帶封住了！換另一條路。');
};
SM.wipe=function(a){
  a.wipedUntil=PH.L.t+CFG.seam.wipeDur;a.marked=false;
  if(SM.seam&&(SM.seam.a===a||SM.seam.b===a)&&!PH.P.warp)SM.close('爪痕被拖把擦掉了！');
};
})();

;
/* ===== js/player.js ===== */
/* 咪嚕：移動、形態、奇妙值、互動、躲藏、喵叫與道具 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,CFG=PH.CFG,W=PH.World,F=PH.FORMS;
const PL=PH.Player={cur:null};
let P=null;
const say=function(t,d){PH.UI.say(t,d||2.6);},no=function(t){PH.UI.say(t,2.8);PH.AU.play('no');};

PL.spawn=function(x,y,boxId){
  const L=PH.L;
  P=PH.P={x:x,y:y,vx:0,vy:0,face:-1.57,form:'normal',r:F.normal.r,energy:CFG.energyMax,focus:CFG.seam.focusMax,
    hasCan:!!L.def.startCan,item:null,tickets:0,hidden:boxId?L.E[boxId]:null,warp:null,fly:null,pipe:null,slip:0,grace:1.2,
    lean:0,sneak:false,moving:false,stepT:0,meowCd:0,echoCd:0,holdT:0,holdId:null,lastSafe:{x:x,y:y},fallT:0,lift:0,
    purrT:0,aim:null,rest:false,vs:1,morph:0};
  return P;
};
PL.respawn=function(x,y,ps){
  P=PH.P;const q=W.nearest(x,y,'normal');
  P.x=q.x;P.y=q.y;P.vx=P.vy=0;P.form='normal';P.r=F.normal.r;P.energy=Math.max(P.energy,70);
  P.hasCan=ps.hasCan;P.item=ps.item;P.tickets=ps.tickets;
  P.hidden=null;P.warp=P.fly=P.pipe=null;P.slip=0;P.grace=2.6;P.lean=0;P.holdT=0;P.holdId=null;P.aim=null;P.fallT=0;
  P.lastSafe={x:P.x,y:P.y};PH.S.camSnap=true;
};

/* ---------- 形態 ---------- */
PL.transform=function(to,forced){
  const L=PH.L;P=PH.P;
  if(P.form===to)return true;
  if(!forced){
    if(P.hidden||P.warp||P.pipe||P.fly)return false;
    if(!PH.has(to)){no('還沒解鎖'+F[to].name+'。帶對應的罐罐回紙箱開罐才會解鎖。');return false;}
    if(to!=='normal'&&P.energy<8){no('奇妙值不夠。');return false;}
    if(to==='shadow'){
      if(!W.isShade(Math.floor(P.x),Math.floor(P.y))){no('影子貓要站在陰影帶裡才變得成。');return false;}
      if(W.lit(P.x,P.y)){no('這裡被光照著，影子站不住。');return false;}
    }
  }
  let pos={x:P.x,y:P.y};
  if(!W.fits(P.x,P.y,F[to].r,to)){
    const q=W.findFit(P.x,P.y,to,forced?1.6:0.8);
    if(q)pos=q;
    else if(forced)pos=W.nearest(P.x,P.y,to);            // 能量耗盡：回最近的合法落腳點，不卡牆
    else{no(to==='shadow'?'陰影太窄了。':'這裡太擠，變不了'+F[to].name+'。');return false;}   // 空間不足禁止變大
  }
  const big=F[to].r>F[P.form].r;
  P.x=pos.x;P.y=pos.y;P.form=to;P.r=F[to].r;P.morph=0.35;
  L.stats.forms[to]=1;
  if(PH.UI.formFx)PH.UI.formFx(to);
  PH.AU.play(to==='normal'?'back':to==='giant'?'grow':to==='mini'?'shrink':to==='liquid'?'splash2':'shade');
  PH.FX.poof(P.x,P.y,big?16:9,to==='shadow'?'#2b1b2e':to==='liquid'?'#7fd0e6':'#fff6e3');
  if(to==='giant'){PH.FX.shake(4);W.noise(P.x,P.y,5,'grow');}
  return true;
};
PL.cycle=function(){
  P=PH.P;const o=PH.FORM_ORDER;let i=o.indexOf(P.form);
  for(let k=1;k<=o.length;k++){const f=o[(i+k)%o.length];if(PH.has(f)){if(f==='shadow'&&(!W.isShade(Math.floor(P.x),Math.floor(P.y))||W.lit(P.x,P.y)))continue;PL.transform(f);return;}}
};

/* ---------- 躲藏 ---------- */
PL.hide=function(e){
  const L=PH.L;
  if(e.t==='box'&&e.finish&&P.hasCan){PH.Game.finish(e);return;}
  if(P.form!=='normal'&&P.form!=='mini')PL.transform('normal',true);
  P.hidden=e;P.x=e.x;P.y=e.y;P.vx=P.vy=0;P.lean=0;P.moving=false;L.stats.hides++;
  PH.AU.play('hop');PH.S.camSnap=true;
  PH.Dogs.sawHide(e);
  if(e.t==='box')PH.UI.once('boxhint','紙箱裡只能從縫往外看。按住 W 掀蓋看更多（也更容易被發現）；點一下出來。',7);
};
PL.unhide=function(){
  const e=P.hidden;if(!e)return;
  const S=PH.S,ox=e.x+Math.cos(S.yaw)*0.75,oy=e.y+Math.sin(S.yaw)*0.75;
  const q=W.findFit(ox,oy,P.form,1.2)||W.nearest(e.x,e.y,P.form);
  P.hidden=null;P.x=q.x;P.y=q.y;P.lift=0;PH.AU.play('hop');PH.S.camSnap=true;
};

/* ---------- 喵、投射、呼嚕、道具、放下罐罐 ---------- */
PL.meow=function(){
  const L=PH.L;P=PH.P;
  if(P.meowCd>0||P.warp||P.pipe||PH.S.mode!=='play')return;
  P.meowCd=CFG.meow.cd;
  if(P.form==='giant'&&!P.hidden){
    PH.AU.play('roar');PH.FX.shake(6);W.noise(P.x,P.y,9,'roar');
    PH.Dogs.scareAll(P.x,P.y,3.5);
  }else{PH.AU.play('meow');W.noise(P.x,P.y,CFG.meow.rad,'meow');}
  PH.FX.text(P.x,P.y,P.form==='giant'?'喵嗚！！':'喵～','#fff');
};
PL.aimPoint=function(){
  const S=PH.S,sm=PH.Seams.seam;
  if(sm&&sm.state==='open'){
    const da=U.dist(P.x,P.y,sm.a.x,sm.a.y),db=U.dist(P.x,P.y,sm.b.x,sm.b.y);
    if(Math.min(da,db)<3){const o=da<db?sm.b:sm.a;return {x:o.x,y:o.y,seam:true};}
  }
  const d=U.clamp(6.5+S.pitch*14,2.5,CFG.echo.range),fx=Math.cos(S.yaw),fy=Math.sin(S.yaw);
  let x=P.x,y=P.y;
  for(let s=0.25;s<=d;s+=0.25){const nx=P.x+fx*s,ny=P.y+fy*s;if(W.hgt(Math.floor(nx),Math.floor(ny))>=2)break;x=nx;y=ny;}
  return {x:x,y:y,seam:false};
};
PL.echo=function(){
  P=PH.P;
  if(!PH.has('echo')||!P.aim||PH.S.mode!=='play')return;
  const a=P.aim;P.aim=null;
  if(P.echoCd>0){no('喵聲投射還在冷卻。');return;}
  if(P.energy<CFG.echo.cost){no('奇妙值不足。');return;}
  P.energy-=CFG.echo.cost;P.echoCd=CFG.echo.cd;
  PH.AU.play('echo');PH.FX.text(a.x,a.y,'喵～','#ffd23f');
  W.noise(a.x,a.y,CFG.echo.rad,'echo');
  if(a.seam)PH.UI.once('echoseam','聲音從貓縫的另一端先傳出去了。',4);
};
PL.useItem=function(){
  const L=PH.L;P=PH.P;
  if(!P.item||P.hidden||PH.S.mode!=='play'){if(!P.item)no('身上沒有道具。');return;}
  if(P.item==='furball'){
    P.face=PH.S.yaw;const fx=Math.cos(P.face),fy=Math.sin(P.face);   // 朝鏡頭方向丟
    L.decoy={x:P.x+fx*0.5,y:P.y+fy*0.5,vx:fx*3.4,vy:fy*3.4,t:0,run:1.6,life:7};
    P.item=null;PH.AU.play('hop');say('毛球替身跑出去了！看到的狗會先去查它，嗅一嗅就會識破。',4);
  }else if(P.item==='fish'){
    L.lure={x:P.x,y:P.y,t:12,pulse:0};P.item=null;PH.AU.play('click');say('放下小魚乾。靠鼻子的狗會先來聞這裡。',4);
  }else if(P.item==='sticker'){
    const d=PL.behindDog();
    if(!d){no('魚影貼紙要從狗的正後方近身才貼得上。');return;}
    if(d.K.heavy){no('重裝犬穿著護具，貼紙黏不上去。');return;}
    if(PH.Dogs.stun(d,'dizzy',5.5)){P.item=null;PH.AU.play('squeak');PH.FX.text(d.x,d.y,'尾巴上有魚！','#7fd0e6');}
    else no('牠剛轉完圈，暫時不會再上當。');
  }
};
PL.behindDog=function(){
  const L=PH.L;let best=null,bd=1.5;
  for(const d of L.dogs){
    if(!d.active||d.state==='chase'||d.state==='pounce')continue;
    const dd=U.dist(P.x,P.y,d.x,d.y);if(dd>bd)continue;
    if(Math.abs(U.angd(d.ang,Math.atan2(P.y-d.y,P.x-d.x)))>2.0){bd=dd;best=d;}
  }
  return best;
};
PL.dropCan=function(){
  const L=PH.L;P=PH.P;
  if(PH.S.mode!=='play'||P.hidden||P.warp||P.pipe||P.fly)return;
  if(!P.hasCan){if(L.can&&U.dist(P.x,P.y,L.can.x,L.can.y)<1.1)PL.pickCan();return;}
  if(!W.ground(P.x,P.y,0.3)){no('這裡放不穩。');return;}
  P.hasCan=false;L.can={x:P.x,y:P.y,hx:P.x,hy:P.y,vx:0,vy:0};PH.AU.play('click');
  say('把罐罐放在地上了。它還是會出聲、飄香——可以當成聲東擊西的誘餌，記得回來拿。',5);
};
PL.pickCan=function(){const L=PH.L;L.can=null;P.hasCan=true;PH.AU.play('take');};

/* ---------- 互動 ---------- */
function useSw(e){
  const L=PH.L;
  PH.AU.play(e.snd||'click');PH.FX.poof(e.x,e.y,6,'#ffd23f');
  if(!e.repeat)e.done=true;
  if(e.fn&&L.def[e.fn])L.def[e.fn](L,e);
  if(e.flag)W.set(e.flag);
}
function enterPipe(e,fromA){
  const pts=[fromA?e.a:e.b].concat(fromA?(e.via||[]):(e.via||[]).slice().reverse(),[fromA?e.b:e.a]);
  let len=0;const seg=[];
  for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);len+=l;}
  P.pipe={pts:pts,seg:seg,len:len,u:0};P.vx=P.vy=0;PH.AU.play('pipe');
}
// 目前最適合的一個互動；dis 表示看得到但現在做不了（附原因）
PL.action=function(){
  const L=PH.L,SM=PH.Seams;P=PH.P;
  let best=null;
  const add=function(d,pri,label,fn,hold,id,dis,ex){
    const s=d-pri+(dis?4:0);
    if(!best||s<best.s){best={s:s,label:label,fn:fn,hold:hold||0,id:id||label,dis:dis||null};if(ex)for(const k in ex)best[k]=ex[k];}
  };
  if(P.warp||P.pipe||P.fly)return null;
  if(P.hidden){const h=P.hidden;add(0,9,h.t==='mover'?'下車':h.t==='plant'?'離開盆栽':'離開紙箱',PL.unhide);return best;}
  const soft=P.form==='shadow',R=P.r;
  const se=SM.nearEnd();if(se)add(se.d,2.5,'鑽進貓縫',function(){SM.enter(se.a);},0,'seam');
  // 站在縫點旁邊：點一下開始畫貓縫（起點自動選好，再點終點就完成）
  if(!se&&!SM.draw)for(const an of L.by.anchor){
    if(!SM.startable(an))continue;
    const d=U.dist(P.x,P.y,an.x,an.y);if(d>1.6+R)continue;
    add(d,1.0,'畫貓縫',function(){SM.begin();},0,'draw',soft||P.form==='liquid'?'這個形態抓不開縫，先變回來。':null);
  }
  if(L.can){const d=U.dist(P.x,P.y,L.can.x,L.can.y);if(d<1.1+R)add(d,2,'抱起罐罐',PL.pickCan,0,'can',soft?'影子抱不了罐罐。':null);}
  if(P.item==='sticker'&&PL.behindDog())add(0,2,'貼上魚影貼紙',PL.useItem,0,'stick');
  for(const e of L.ents){
    let d;
    switch(e.t){
    case 'box':
      d=U.dist(P.x,P.y,e.x,e.y);if(d>1.1+R)break;
      add(d,e.finish&&P.hasCan?3:0.5,e.finish&&P.hasCan?'帶罐罐鑽進紙箱開罐':'躲進紙箱',function(){PL.hide(e);},0,'box'+e.id,
        P.form==='giant'?'太大了，鑽不進去。先變回來。':soft||P.form==='liquid'?'先變回普通貓。':null);
      break;
    case 'plant':
      d=U.dist(P.x,P.y,e.x,e.y);if(d>1.0+R)break;
      add(d,0.4,'躲進盆栽偽裝',function(){PL.hide(e);},0,'pl'+e.id,P.form==='giant'?'太大了，藏不住。':soft||P.form==='liquid'?'先變回普通貓。':null);
      break;
    case 'mover':
      if(!e.hide||!e.present)break;
      d=U.dist(P.x,P.y,e.x,e.y);if(d>e.r+1.0+R)break;
      add(d,0.6,'躲進'+(e.name||'車子'),function(){PL.hide(e);},0,'mv'+e.id,P.form==='giant'?'太大了，擠不進去。':soft||P.form==='liquid'?'先變回普通貓。':null);
      break;
    case 'ped':{
      if(e.taken)break;
      d=U.dist(P.x,P.y,e.fx||e.x,e.fy||e.y);if(d>1.25+R)break;
      let dis=null;
      if(e.need&&!L.f[e.need])dis=e.msg||'還拿不到。';
      else if(e.tickets&&P.tickets<e.tickets)dis='還差 '+(e.tickets-P.tickets)+' 張魚骨票。';
      else if(soft||P.form==='liquid')dis='這個形態抱不了罐罐。';
      add(d,1.5,e.label||'抱走'+(L.def.canName||'罐罐'),function(){W.theft(e);},e.hold||0.8,'ped',dis);
      break;}
    case 'sw':{
      if(e.done&&!e.repeat)break;
      if(e.show&&!L.f[e.show])break;
      d=U.dist(P.x,P.y,e.x,e.y);if(d>(e.r||1.25)+R)break;
      let dis=null;
      if(e.need&&!L.f[e.need])dis=e.needMsg||'現在還不能用。';
      else if(e.form&&P.form!==e.form)dis='需要'+F[e.form].name+'。';
      else if(soft)dis='影子摸不到實體機關。';
      else if(P.form==='liquid'&&!e.any&&e.form!=='liquid')dis='液體貓按不動，先變回來。';
      add(d,1.2,e.label,function(){useSw(e);},e.hold||0,'sw'+e.id,dis);
      break;}
    case 'push':{
      if(e.anim>0)break;
      const n=e.slots.length;if(n>2&&e.slot>=n-1)break;
      d=U.dist(P.x,P.y,e.px,e.py);if(d>1.85+R*0.5)break;
      const need=e.form==='giant'?'giant':null;
      add(d,1.0,e.label||'推',function(){if(!W.push(e))no('推不動，前面被擋住了。');},0.5,'push'+e.id,
        need&&P.form!==need?'太重了，需要巨大貓才推得動。':(!need&&(P.form==='mini'||soft||P.form==='liquid'))?'這個形態推不動。':null);
      break;}
    case 'pipe':{
      if(e.show&&!L.f[e.show])break;
      const da=U.dist(P.x,P.y,e.a[0],e.a[1]),db=U.dist(P.x,P.y,e.b[0],e.b[1]);d=Math.min(da,db);
      if(d>1.0+R)break;
      add(d,0.9,'流進管線',function(){enterPipe(e,da<db);},0,'pipe'+e.id,
        e.need&&!L.f[e.need]?(e.needMsg||'管線被堵住了。'):P.form!=='liquid'?'需要液體貓才流得進去。':null);
      break;}
    case 'towel':
      if(e.used||e.fall>0)break;
      d=U.dist(P.x,P.y,e.x,e.y);if(d>1.45+R)break;
      add(d,0.8,'把毛巾撥下去',function(){e.fall=0.45;PH.AU.play('push');},0,'tw'+e.id,soft?'影子摸不到。':null);
      break;
    case 'knock':
      if(e.used)break;
      d=U.dist(P.x,P.y,e.fx,e.fy);if(d>1.3+R)break;
      add(d,0.3,'把'+e.name+'撥下去',function(){e.used=true;e.fall=0.45;PH.AU.play('kick');},0,'kn'+e.id,soft?'影子摸不到。':null);
      break;
    case 'toy':
      d=U.dist(P.x,P.y,e.x,e.y);if(d>0.95+R||e.rolling)break;
      add(d,0.3,'踢玩具',function(){W.kick(e,Math.cos(P.face),Math.sin(P.face));},0,'toy'+e.id,soft?'影子踢不到。':null);
      break;
    case 'item':
      if(e.taken||!PH.ITEMS[e.kind]||e.kind==='handle')break;
      d=U.dist(P.x,P.y,e.x,e.y);if(d>0.95+R||!P.item||P.item===e.kind)break;
      add(d,0.2,'換成'+PH.ITEMS[e.kind],function(){const old=P.item;P.item=e.kind;e.kind=old;PH.AU.play('click');},0,'it'+e.id);
      break;
    case 'chute':
      d=U.dist(P.x,P.y,e.x,e.y);if(d>1.0+R)break;
      add(d,0.5,e.label||'滑下去',function(){P.fly={x0:P.x,y0:P.y,x1:e.to[0],y1:e.to[1],t:0,dur:0.9,h:0.6};PH.AU.play('whoosh');},0,'ch'+e.id);
      break;
    case 'exit':
      if(!PH.S.practice)break;
      d=U.dist(P.x,P.y,e.x,e.y);if(d>1.25+R)break;
      add(d,1,e.label||'前往下一關',function(){PH.Game.next();},0,'exit',e.need&&!L.f[e.need]?e.needMsg:null);
      break;
    }
  }
  // 情境動作（優先度最低，旁邊沒別的事可做時才出現）
  if(!soft){
    const dg=PH.Dogs.canPurr(P.x,P.y);   // 呼嚕：按住 E 讓附近沒起疑的狗睏
    if(dg)add(1.2+U.dist(P.x,P.y,dg.x,dg.y)*0.2,0,'呼嚕，讓狗睏',function(){},9,'purr',null,{purr:true,dog:dg});
  }
  if(P.hasCan&&!P.moving&&!P.holdId||P.hasCan&&P.holdId==='drop')   // 放下罐罐：停下來才出現，要按住，避免誤放
    add(3.5,0,'放下罐罐（當誘餌）',PL.dropCan,0.6,'drop',soft?'影子放不下罐罐。':null);
  return best;
};
PL.pressE=function(){
  P=PH.P;if(PH.S.mode!=='play')return;
  const a=PL.cur=PL.action();if(!a){return;}
  if(a.dis){no(a.dis);return;}
  if(!a.hold){a.fn();PL.cur=null;}else{P.holdId=a.id;P.holdT=0;}
};
function interactTick(dt){
  const a=PL.cur=PL.action(),I=PH.IN;
  if(a&&a.hold&&P.holdId===a.id&&I.eHeld&&!a.dis){
    P.holdT+=dt;
    if(a.purr){   // 呼嚕共鳴：按住期間持續施放
      P.purrT-=dt;if(P.purrT<=0){P.purrT=0.5;PH.AU.play('purr');}
      PH.Dogs.purr(P.x,P.y,dt);P.holdT=0;return;
    }
    if(P.holdT>=a.hold){P.holdT=0;P.holdId=null;a.fn();PL.cur=null;}
  }else{P.holdT=0;if(!I.eHeld)P.holdId=null;}
}
function pickups(){
  const L=PH.L;
  if(P.form==='shadow'||P.hidden)return;
  for(const e of L.by.item){
    if(e.taken||U.dist(P.x,P.y,e.x,e.y)>0.7+P.r)continue;
    const SV=PH.SAVE;let got=true;
    switch(e.kind){
      case 'smallcan':P.energy=Math.min(CFG.energyMax,P.energy+50);PH.FX.text(e.x,e.y,'奇妙值 +50','#7fd0e6');break;
      case 'ticket':P.tickets++;PH.FX.text(e.x,e.y,'魚骨票 '+P.tickets+'/3','#ffd23f');break;
      case 'collect':SV.collect[e.id]=1;PH.saveGame();say('找到隱藏收藏：'+e.name+'！',4.5);break;
      case 'bowl':{SV.bowls[e.id]=1;PH.saveGame();const n=Object.keys(SV.bowls).length;say('空餐碗線索（'+n+'/5）……這裡的狗，好像也沒吃飽。',5);break;}
      case 'flavor':SV.flavor[e.id]=1;PH.saveGame();say('找到'+e.name+'！（收藏用，開罐動畫會多一點彩色亮粉）',5);break;
      case 'key':W.set(e.flag);say('拿到'+e.name+'！',4);break;
      default:if(P.item){got=false;}else{P.item=e.kind;say('撿到'+PH.ITEMS[e.kind]+'（'+(PH.UI.fine?'按滑鼠右鍵':'按「道具」')+'使用）。',4);PH.UI.once('item_'+e.kind,
        e.kind==='furball'?'毛球替身：丟出去會短距離跑動，吸引看到它的狗去調查。':e.kind==='sticker'?'魚影貼紙：從狗的正後方近身貼上，牠會追著尾巴轉到頭暈。':'小魚乾：放在地上當假氣味，靠鼻子的狗會先去聞。',7);}
    }
    if(!got)continue;
    e.taken=true;PH.AU.play('pick');PH.FX.poof(e.x,e.y,8,'#ffd23f');
    if(e.cp)W.checkpoint(e.cp[0],e.cp[1],e.cp[2]);
    if(L.def.onItem)L.def.onItem(L,e);
  }
}
PL.fall=function(){
  const L=PH.L;
  L.stats.falls++;PH.AU.play('splash');PH.FX.poof(P.x,P.y,16,L.def.pal.liquid||'#7fd0e6');
  W.noise(P.x,P.y,5,'splash');
  P.x=P.lastSafe.x;P.y=P.lastSafe.y;P.vx=P.vy=0;P.fallT=0;P.energy=Math.max(0,P.energy-10);P.grace=Math.max(P.grace,1.2);
  if(!W.fits(P.x,P.y,P.r,P.form))PL.transform('normal',true);
  PH.S.camSnap=true;say(L.def.fallMsg||'噗通！爬回最近的落腳點。',3);
};

// 門口對齊輔助：幾乎正面撞上牆角、但旁邊一點點就有開口時，把貓往開口側推，不用精準對準 1 公尺寬的門
// ax 0＝沿 x 走被擋、1＝沿 y 走被擋；step 是這一幀想走的距離，side 是另一軸的速度
function assist(ax,step,side,dt){
  if(Math.abs(step)<1e-4||Math.abs(side)>Math.abs(step/dt)*0.7)return false;   // 斜著撞牆就照一般滑牆
  const r=P.r,f=P.form,mv=Math.abs(step)*1.1;
  const at=function(o){return ax===0?{x:P.x,y:P.y+o}:{x:P.x+o,y:P.y};};
  for(let o=0.05;o<=0.45+1e-6;o+=0.05){
    for(const s of [1,-1]){
      const q=at(s*o),ahead=ax===0?W.fits(q.x+step,q.y,r,f):W.fits(q.x,q.y+step,r,f);
      if(!ahead||!W.fits(q.x,q.y,r,f))continue;
      const m=Math.min(o,mv),p=at(s*m);
      if(!W.fits(p.x,p.y,r,f))continue;
      P.x=p.x;P.y=p.y;return true;
    }
  }
  return false;
}
// 前面有遮蔽物、而且只有一側空著時，回傳要探出去的方向（1 右、-1 左），否則 0
function peekSide(){
  const S=PH.S,fx=Math.cos(S.yaw),fy=Math.sin(S.yaw),rx=-fy,ry=fx;
  const blk=function(x,y){return W.hgt(Math.floor(x),Math.floor(y))>=0.5;};
  if(!blk(P.x+fx*0.9,P.y+fy*0.9))return 0;
  let side=0;
  for(const s of [1,-1]){
    const sx=P.x+rx*0.75*s,sy=P.y+ry*0.75*s;
    if(blk(sx,sy)||blk(sx+fx*0.9,sy+fy*0.9)||blk(sx+fx*1.8,sy+fy*1.8))continue;
    if(side)return 0;   // 兩側都空：不是牆角
    side=s;
  }
  return side;
}

/* ---------- 每幀 ---------- */
PL.update=function(dt,rdt){
  const L=PH.L,S=PH.S,I=PH.IN,SM=PH.Seams;P=PH.P;
  P.grace=Math.max(0,P.grace-dt);P.meowCd=Math.max(0,P.meowCd-dt);P.echoCd=Math.max(0,P.echoCd-dt);P.morph=Math.max(0,P.morph-dt);
  if(!SM.draw)P.focus=Math.min(CFG.seam.focusMax,P.focus+rdt*CFG.seam.focusRegen);
  // 誘餌：毛球替身、小魚乾
  if(L.decoy){
    const k=L.decoy;k.t+=dt;
    if(k.t<k.run){const nx=k.x+k.vx*dt,ny=k.y+k.vy*dt;if(W.ground(nx,ny,0.25)){k.x=nx;k.y=ny;}else k.run=0;}
    if(k.t>k.life)L.decoy=null;
  }
  if(L.lure){const k=L.lure;k.t-=dt;k.pulse-=dt;if(k.pulse<=0){k.pulse=3;PH.Dogs.smellAll(k.x,k.y,true);PH.FX.ring(k.x,k.y,3,'scent');}if(k.t<=0)L.lure=null;}

  if(P.warp){SM.warpTick(dt);return;}
  if(P.fly){
    const f=P.fly;f.t+=dt;const k=Math.min(1,f.t/f.dur);
    P.x=U.lerp(f.x0,f.x1,k);P.y=U.lerp(f.y0,f.y1,k);P.fz=Math.sin(k*Math.PI)*f.h;P.moving=false;
    if(k>=1){P.fly=null;P.fz=0;P.lastSafe.x=P.x;P.lastSafe.y=P.y;PH.AU.play('hop');if(!W.fits(P.x,P.y,P.r,P.form)){const q=W.nearest(P.x,P.y,P.form);P.x=q.x;P.y=q.y;}}
    return;
  }
  if(P.pipe){
    const pp=P.pipe;pp.u+=dt*5.5;let u=pp.u,i=0;
    while(i<pp.seg.length-1&&u>pp.seg[i]){u-=pp.seg[i];i++;}
    const t=pp.seg[i]?Math.min(1,u/pp.seg[i]):1,a=pp.pts[i],b=pp.pts[i+1];
    P.x=a[0]+(b[0]-a[0])*t;P.y=a[1]+(b[1]-a[1])*t;P.moving=false;
    if(pp.u>=pp.len){P.pipe=null;const q=W.findFit(P.x,P.y,P.form,1)||W.nearest(P.x,P.y,P.form);P.x=q.x;P.y=q.y;P.lastSafe.x=P.x;P.lastSafe.y=P.y;PH.AU.play('splash2');PH.S.camSnap=true;P.grace=Math.max(P.grace,0.5);}
    return;
  }
  // 奇妙值
  if(P.form==='normal')P.energy=Math.min(CFG.energyMax,P.energy+CFG.regen*(P.rest?3:1)*dt);
  else{
    P.energy-=F[P.form].drain*dt;
    if(P.energy<=0){P.energy=0;PL.transform('normal',true);say('奇妙值用完了，變回普通貓。',3);}
  }
  if(P.hidden){
    const h=P.hidden;P.vx=P.vy=0;P.moving=false;
    if(h.t==='mover'){P.x=h.x;P.y=h.y;if(!h.present)PL.unhide();}
    else if(h.t==='plant'&&Math.abs(I.mx)+Math.abs(I.my)>0.5){P.moving=true;PL.unhide();}
    P.lift=U.clamp(P.lift+((h.t==='box'&&I.my>0.3)?dt*3:-dt*4),0,1);
    interactTick(dt);
    return;
  }
  // 影子遇光
  if(P.form==='shadow'&&(W.lit(P.x,P.y)||!W.isShade(Math.floor(P.x),Math.floor(P.y)))){
    PL.transform('normal',true);P.slip=0.25;P.vx=P.vy=0;PH.AU.play('yelp');say('強光把影子逼了出來！',3);
  }
  // 滑倒／被吹開：短暫失去控制
  let mx=I.mx,my=I.my;
  if(P.slip>0){P.slip-=dt;mx=my=0;}
  if(SM.draw||P.aim){mx*=0.0;my*=0.0;}
  // 自動探頭：輕腳停在遮蔽物後面時，往空著的那一側探出去
  const want=(I.sneak&&Math.abs(mx)+Math.abs(my)<0.05&&P.slip<=0&&!P.holdId)?peekSide():0;
  P.lean+=(want-P.lean)*Math.min(1,dt*(want?6:9));
  if(Math.abs(P.lean)<0.01)P.lean=0;
  const fx=Math.cos(S.yaw),fy=Math.sin(S.yaw);
  let dx=fx*my-fy*mx,dy=fy*my+fx*mx;const il=Math.hypot(dx,dy);
  if(il>1){dx/=il;dy/=il;}
  P.sneak=!!I.sneak;
  const sp=F[P.form].speed*(P.sneak?0.5:1)*(P.holdId?0:1);
  if(P.slip<=0){
    const acc=(il>0.05?32:46)*dt,tx=dx*sp,ty=dy*sp;
    P.vx+=U.clamp(tx-P.vx,-acc,acc);P.vy+=U.clamp(ty-P.vy,-acc,acc);
  }else{const f=Math.pow(0.08,dt);P.vx*=f;P.vy*=f;}
  const nx=P.x+P.vx*dt;if(W.fits(nx,P.y,P.r,P.form))P.x=nx;else if(!assist(0,P.vx*dt,P.vy,dt))P.vx=0;
  const ny=P.y+P.vy*dt;if(W.fits(P.x,ny,P.r,P.form))P.y=ny;else if(!assist(1,P.vy*dt,P.vx,dt))P.vy=0;
  const v=Math.hypot(P.vx,P.vy);P.moving=v>0.35;
  if(P.moving&&P.slip<=0)P.face=U.turn(P.face,Math.atan2(P.vy,P.vx),dt*14);
  if(PH.Boss&&PH.Boss.active)PH.Boss.pushOut(P);
  // 浮台：站在上面會被載著走
  const m=W.moverAt(P.x,P.y);
  if(m){P.x+=m.dx;P.y+=m.dy;}
  const tk=W.kind(Math.floor(P.x),Math.floor(P.y));
  if(tk==='hazard'&&!m&&P.form!=='shadow'){P.fallT+=dt;if(P.fallT>0.2){PL.fall();return;}}
  else{P.fallT=0;if(!m&&W.ground(P.x,P.y,0.32)){P.lastSafe.x=P.x;P.lastSafe.y=P.y;}}
  // 腳步聲：輕腳無聲；迷你、液體、影子本來就安靜；踩水會有水聲
  if(P.moving&&!P.sneak){
    P.stepT-=dt*(v/3.2);
    if(P.stepT<=0){
      P.stepT=0.34;let n=F[P.form].noise;if(tk==='water')n=Math.max(n,3.5);
      if(n>0){W.noise(P.x,P.y,n,'step');PH.AU.play(tk==='water'?'wstep':P.form==='giant'?'thud':'step');if(P.form==='giant')PH.FX.shake(1.5);}
    }
  }
  // 喵聲投射瞄準（按住空白鍵）
  if(I.aim&&PH.has('echo')&&!SM.draw)P.aim=PL.aimPoint();
  else if(P.aim&&!I.aim)P.aim=null;
  SM.discover();
  pickups();
  interactTick(dt);
};
})();

;
/* ===== js/dogs.js ===== */
/* 汪汪秩序局：巡邏 → 懷疑 → 調查 → 追逐 → 最後目擊位置搜尋 → 返回巡邏
   狗只靠視線、聲音、氣味、合法通報更新目標；不會憑空知道貓在哪，也不會憑空知道貓縫另一端。 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,CFG=PH.CFG,W=PH.World,F=PH.FORMS;
const D=PH.Dogs={};
// sp：[巡邏, 調查, 追逐] 速度（公尺/秒）
const KINDS=PH.DOGKINDS={
  shiba:{name:'哨兵柴柴',vis:7,cone:0.68,hear:1,sp:[1.75,2.6,3.85]},
  nose:{name:'鼻鼻警官',vis:5,cone:0.6,hear:1,smell:true,sp:[1.6,2.5,3.6]},
  ear:{name:'大耳警官',vis:5.5,cone:0.6,hear:2,sp:[1.7,2.7,3.8]},
  poodle:{name:'燈泡貴賓',vis:8.5,cone:0.45,hear:0.8,lamp:true,sp:[1.5,2.3,3.6]},
  captain:{name:'呼呼隊長',vis:6,cone:0.7,hear:1,sleeper:true,sp:[1.6,2.3,3.5]},
  corgi:{name:'警報柯基',vis:6.5,cone:0.7,hear:1.2,alarm:true,sp:[1.8,2.6,3.5]},
  bulldog:{name:'重裝鬥牛犬',vis:6,cone:0.6,hear:0.8,heavy:true,turn:1.3,sp:[1.2,1.9,3.0]},
  sleepwalk:{name:'夢遊犬',vis:0,cone:0,hear:1.5,walker:true,sp:[1.1,1.3,1.3]},
  mop:{name:'拖把犬',vis:3.5,cone:0.6,hear:0.6,mop:true,sp:[1.6,2.0,3.2]}
};
const CALM=['patrol','scan','post','return','look','walk'];
function mk(def){
  const K=KINDS[def.kind];
  return {def:def,id:def.id,kind:def.kind,K:K,x:def.x,y:def.y,ang:def.face||0,tang:def.face||0,state:'patrol',timer:0,meter:0,
    sees:false,lostT:9,last:{x:def.x,y:def.y},path:[],repath:0,tgx:0,tgy:0,wp:0,dir:1,route:def.route||[[def.x,def.y]],active:!def.at,
    stunT:0,stunKind:'',immune:{},sleepy:0,why:'',witness:null,tgtA:null,slide:null,barked:false,exit:false,busy:false,
    spawnT:0,moving:false,crumbT:0,prev:'patrol',susT:0,cueT:0,base:0,ph:0,pd:{x:0,y:0}};
}
function home(d){d.state=d.K.sleeper?'sleep':d.def.post?'post':d.K.walker?'walk':d.def.lurk&&!PH.L.T.dogIn?'lurk':'patrol';}
D.init=function(){
  const L=PH.L;L.dogs=(L.def.dogs||[]).map(mk);
  for(const d of L.dogs)home(d);
};
D.routes=function(){
  const L=PH.L;
  for(const d of L.dogs){
    const two=L.theft&&d.def.route2&&(L.f.lockdown||(L.def.maxAlert!=null&&L.def.maxAlert<2));
    d.route=d.exit&&L.def.exitRoute?L.def.exitRoute:two?d.def.route2:(d.def.route||[[d.def.x,d.def.y]]);
    if(d.wp>=d.route.length)d.wp=0;
  }
};
// 重來時：狗回到離貓最遠的巡邏點，重生點不會落在立即可抓的範圍
D.reset=function(act){
  const L=PH.L,P=PH.P;
  L.decoy=null;L.lure=null;
  L.dogs.forEach(function(d,i){
    d.active=act?!!act[i]:!d.def.at;d.exit=false;
    d.stunT=0;d.stunKind='';d.immune={};d.meter=0;d.sees=false;d.lostT=9;d.path=[];d.witness=null;d.tgtA=null;d.slide=null;d.busy=false;d.sleepy=0;d.spawnT=0;d.barked=false;
    home(d);
  });
  D.routes();
  for(const d of L.dogs){
    if(d.K.sleeper||d.def.post||d.state==='lurk'){d.x=d.def.x;d.y=d.def.y;d.ang=d.tang=d.def.face||0;continue;}
    let bi=0,bd=-1;
    d.route.forEach(function(w,i){const q=U.dist(w[0],w[1],P.x,P.y);if(q>bd){bd=q;bi=i;}});
    d.x=d.route[bi][0];d.y=d.route[bi][1];d.wp=bi;
  }
  L.T.captAwake=0;
};
D.any=function(list){for(const d of PH.L.dogs)if(d.active&&list.indexOf(d.state)>=0)return true;return false;};
D.release=function(id){for(const d of PH.L.dogs)if(d.id===id&&d.state==='lurk'){d.state='patrol';d.wp=0;}};

/* ---------- 感知 ---------- */
function rawSee(d,x,y,range){
  const dx=x-d.x,dy=y-d.y,dd=Math.hypot(dx,dy);
  if(dd>range)return false;
  if(dd>1.3&&Math.abs(U.angd(d.ang,Math.atan2(dy,dx)))>d.K.cone+0.15&&d.state!=='chase')return false;
  return W.los(d.x,d.y,x,y,0.5);
}
// 看見貓的程度（0 = 看不到，越接近 1 越近）。牆與大型物件擋視線。
function sight(d){
  const P=PH.P,L=PH.L,K=d.K,S=PH.S;
  if(!K.vis||(d.stunT>0)||P.grace>0||P.pipe||P.fly||P.form==='shadow')return 0;
  let range=K.vis*F[P.form].vis;
  if(P.hidden){
    if(P.hidden.t==='box'&&P.lift>0.55)range=Math.min(range,4.2);
    else if(P.hidden.t==='plant'&&P.moving)range=Math.min(range,5);
    else return 0;
  }
  if(L.def.trouble==='glow'&&P.hasCan&&!P.hidden)range*=1.35;     // 月光罐：照路也暴露
  if(d.busy)range=Math.min(range,2.2);                           // 低頭施工、擦地時看不遠
  const minH=P.form==='giant'?1.5:0.5;
  const test=function(x,y,mul){
    const dx=x-d.x,dy=y-d.y,dd=Math.hypot(dx,dy);
    if(dd>range)return 0;
    if(dd>1.3&&Math.abs(U.angd(d.ang,Math.atan2(dy,dx)))>K.cone)return 0;
    if(!W.los(d.x,d.y,x,y,minH))return 0;
    return Math.max(0.02,(1-dd/range))*mul;
  };
  let v=test(P.x,P.y,1);
  if(!v&&Math.abs(P.lean)>0.3){const m=P.lean*0.55;v=test(P.x-Math.sin(S.yaw)*m,P.y+Math.cos(S.yaw)*m,0.6);}   // 探頭：露出的部分會被看到
  return v;
}
function catchable(){
  const P=PH.P;
  return P.grace<=0&&!P.hidden&&!P.fly&&!P.pipe&&!(P.warp&&P.warp.done)&&PH.S.mode==='play';
}
function note(d,txt,col){
  if(d.cueT>0)return;d.cueT=1.2;
  PH.FX.text(d.x,d.y,txt,col||'#fff');PH.UI.cue(d.K.name+'：'+txt,d.x,d.y);
}
function investigate(d,x,y,why){
  d.prev=d.def.post?'post':'patrol';d.state='inv';d.last.x=x;d.last.y=y;d.why=why;d.path=[];d.repath=0;d.busy=false;
}
D.hearAll=function(x,y,rad,kind){
  const L=PH.L;
  for(const d of L.dogs){
    if(!d.active||d.stunT>0||d.spawnT>0||d.state==='lurk')continue;
    const dd=U.dist(d.x,d.y,x,y);
    if(dd>rad*d.K.hear)continue;
    if(d.state==='sleep'){
      if(kind==='step'&&rad<4)continue;           // 輕微腳步吵不醒；巨大貓的腳步會
      d.state='wake';d.timer=0.9;d.last.x=x;d.last.y=y;PH.AU.play('yelp');note(d,'嗯？！','#ffd23f');continue;
    }
    if(d.K.walker){if(kind!=='step'){d.state='drift';d.last.x=x;d.last.y=y;d.path=[];d.repath=0;}continue;}
    if(CALM.indexOf(d.state)>=0||d.state==='sus'||d.state==='inv'||d.state==='guard'||d.state==='search'){
      if(d.state==='inv'&&d.why==='pedestal'&&kind==='step')continue;
      investigate(d,x,y,kind);
      if(kind!=='step'||dd<2)note(d,'？','#ffd23f');
    }else if(d.state==='chase'&&!d.sees&&(kind==='echo'||kind==='meow'||kind==='toy'||kind==='burp')){d.last.x=x;d.last.y=y;d.path=[];d.repath=0;}
  }
};
// 氣味：靠鼻子的狗會去查「飄香的舊位置」
D.smellAll=function(x,y,lure){
  const L=PH.L;
  for(const d of L.dogs){
    if(!d.active||d.stunT>0||d.spawnT>0||d.K.walker||d.state==='sleep'||d.state==='lurk')continue;
    if(d.state==='chase'||d.state==='pounce'||d.state==='bark')continue;
    const dd=U.dist(d.x,d.y,x,y);
    if(d.K.smell||(!lure&&dd<5)){investigate(d,x,y,'scent');note(d,'嗅嗅…','#ff8fa3');}
  }
};
D.onTheft=function(ped){
  const L=PH.L;let best=null,bd=1e9;
  for(const d of L.dogs){
    if(!d.active||d.K.sleeper||d.def.post||d.K.walker||d.stunT>0)continue;
    const q=U.dist(d.x,d.y,ped.x,ped.y);if(q<bd){bd=q;best=d;}
  }
  D.routes();
  if(best&&(best.state!=='chase'&&best.state!=='pounce'))investigate(best,ped.fx||ped.x,ped.fy||ped.y,'pedestal');
};
D.spawnAt=function(tag){
  const L=PH.L;
  for(const d of L.dogs){
    if(d.active||d.def.at!==tag)continue;
    d.active=true;d.x=d.def.x;d.y=d.def.y;d.spawnT=1.3;home(d);d.wp=0;
    const door=L.E[d.def.door];if(door)door.openT=3;
    PH.UI.cue(d.K.name+'從側門進場！',d.x,d.y);PH.AU.play('door');
  }
  D.routes();
};
D.exitSearch=function(){
  const L=PH.L;let best=null,bd=1e9;const fb=W.finishBox();
  for(const d of L.dogs){
    if(!d.active||d.K.sleeper||d.def.post||d.K.walker||d.K.mop)continue;
    const q=U.dist(d.x,d.y,fb.x,fb.y)-(d.def.exitGuard?50:0);if(q<bd){bd=q;best=d;}
  }
  if(best){best.exit=true;D.routes();best.wp=0;if(CALM.indexOf(best.state)>=0)best.state='patrol';}
};

/* ---------- 干擾：毛巾、滑倒、轉圈、想睡、威嚇、假尾巴 ---------- */
D.stun=function(d,kind,dur){
  if(d.immune[kind]||d.spawnT>0||d.state==='lurk')return false;     // 恢復後有短暫同類免疫
  if(d.stunT>0&&d.stunKind===kind)return false;
  if(kind==='dizzy'&&d.K.heavy)return false;
  if(d.state==='sleep'&&kind!=='towel')return false;
  d.stunT=dur;d.stunKind=kind;d.meter=0;d.busy=false;d.path=[];d.sees=false;
  if(d.tgtA){d.tgtA.sealing=0;d.tgtA.busyDog=null;}
  PH.L.stats.stuns++;
  PH.AU.play(kind==='sleepy'?'purr':'yelp');
  return true;
};
D.scareAll=function(x,y,r){
  const L=PH.L;
  for(const d of L.dogs){
    if(!d.active||d.stunT>0||d.K.walker||d.state==='sleep'||d.state==='lurk'||U.dist(d.x,d.y,x,y)>r)continue;
    if(d.K.heavy&&Math.abs(U.angd(d.ang,Math.atan2(y-d.y,x-d.x)))<1.1){PH.FX.text(d.x,d.y,'哼！','#fff');PH.UI.once('heavy','重裝鬥牛犬不怕正面威嚇。牠轉身很慢，走窄路繞過去。',6);continue;}
    if(D.stun(d,'scared',2.6)){PH.FX.text(d.x,d.y,'嗚？！','#ffd23f');if(d.K.alarm&&!d.barked)d.pendBark=true;}
  }
};
// 附近有沒有呼嚕得睡的狗（給 E 的情境提示用）
D.canPurr=function(x,y){
  const L=PH.L;let best=null,bd=3.3;
  for(const d of L.dogs){
    if(!d.active||d.stunT>0||d.immune.sleepy||d.K.walker)continue;
    if(CALM.indexOf(d.state)<0||d.meter>0.3)continue;
    const dd=U.dist(d.x,d.y,x,y);if(dd<=bd){bd=dd;best=d;}
  }
  return best;
};
D.purr=function(x,y,dt){
  const L=PH.L;
  for(const d of L.dogs){
    if(!d.active||d.stunT>0||d.immune.sleepy||U.dist(d.x,d.y,x,y)>3.3)continue;
    if(CALM.indexOf(d.state)<0||d.meter>0.3||d.K.walker)continue;        // 追逐中無效，需持續施放
    d.sleepy+=dt*1.5;
    if(d.sleepy>=2.5){d.sleepy=0;D.stun(d,'sleepy',8);PH.FX.text(d.x,d.y,'呼嚕…好睏','#8fc3b4');PH.UI.once('purr','呼嚕共鳴成功！低警戒的狗會睏一陣子。',5);}
  }
};
// 親眼看到貓躲進去：會過去檢查
D.sawHide=function(e){
  const L=PH.L,P=PH.P;
  for(const d of L.dogs){
    if(!d.active||d.stunT>0||!d.K.vis||d.state==='sleep'||d.state==='lurk'||P.grace>0)continue;
    if(rawSee(d,e.x,e.y,d.K.vis)){d.witness=e;d.state='inspect';d.path=[];d.repath=0;d.why='box';note(d,'在那裡！','#ef5d50');}
  }
};
// 目擊貓使用貓縫：知道那一端；兩端都看過才知道關聯
D.sawSeam=function(a,b,type){
  const L=PH.L;if(L.def.tutorial)return;
  for(const d of L.dogs){
    if(!d.active||d.stunT>0||!d.K.vis||d.state==='sleep'||d.state==='lurk'||d.K.walker)continue;
    if(!rawSee(d,a.x,a.y,d.K.vis*1.15))continue;
    a.known=true;
    if(b.known){a.link=true;b.link=true;}
    if(type==='enter'){
      if(d.def.guardExit&&a.link){d.state='guard';d.tgtA=b;d.path=[];d.repath=0;d.timer=9;note(d,'繞去另一頭！','#ef5d50');}
      else if(!a.sealUntil&&!a.busyDog){d.state='seal';d.tgtA=a;a.busyDog=d;d.path=[];d.repath=0;note(d,'有縫！拿膠帶！','#ef5d50');}
    }
  }
};

/* ---------- 移動 ---------- */
function go(d,tx,ty,speed,dt){
  const L=PH.L;
  d.repath-=dt;
  if(d.repath<=0||Math.abs(d.tgx-tx)+Math.abs(d.tgy-ty)>0.7){d.path=W.path(d.x,d.y,tx,ty);d.repath=0.45;d.tgx=tx;d.tgy=ty;}
  if(L.def.dogBoat&&W.kind(Math.floor(d.x),Math.floor(d.y))==='hazard')speed*=0.6;      // 划鍋蓋船比較慢
  let px=tx,py=ty;if(d.path.length){px=d.path[0].x;py=d.path[0].y;}
  const dx=px-d.x,dy=py-d.y,dd=Math.hypot(dx,dy);
  if(dd<0.14){if(d.path.length){d.path.shift();return false;}return true;}
  const st=Math.min(dd,speed*dt),nx=d.x+dx/dd*st,ny=d.y+dy/dd*st;
  if(!d.path.length&&!W.dogPass(Math.floor(nx),Math.floor(ny)))return true;
  d.x=nx;d.y=ny;d.tang=Math.atan2(dy,dx);d.moving=true;
  return false;
}
function confirm(d,why){
  const L=PH.L,P=PH.P;
  d.why=why||'seen';d.meter=1;d.last.x=P.x;d.last.y=P.y;d.path=[];d.repath=0;d.busy=false;
  if(d.tgtA){d.tgtA.sealing=0;d.tgtA.busyDog=null;d.tgtA=null;}
  L.stats.detected++;L.T.calm=0;
  if(P.hasCan)L.T.confirm=1;
  if(d.K.alarm&&!d.barked&&L.theft&&L.alert<3&&(L.def.maxAlert==null||L.def.maxAlert>=3)){
    d.state='bark';d.timer=1.5;PH.AU.play('inhale');note(d,'吸——（要叫增援了）','#ef5d50');
    PH.UI.once('corgi','警報柯基吸氣時，躲到牠看不到的地方或用毛巾蓋住牠，就能打斷警報。',7);
  }else{d.state='chase';PH.AU.play('bark');d.cueT=0;note(d,'汪！','#ef5d50');}
  PH.AU.mood('chase');
}
function nextWp(d){
  const n=d.route.length;if(n<2)return;
  d.wp=(d.wp+1)%n;
}
function upd(d,dt){
  const L=PH.L,P=PH.P,K=d.K,SM=PH.Seams;
  d.moving=false;d.cueT=Math.max(0,d.cueT-dt);d.sleepy=Math.max(0,d.sleepy-dt*0.4);
  for(const k in d.immune){d.immune[k]-=dt;if(d.immune[k]<=0)delete d.immune[k];}
  if(d.spawnT>0){d.spawnT-=dt;return;}
  if(d.state==='lurk')return;
  if(d.stunT>0){
    d.stunT-=dt;
    if(d.stunKind==='dizzy')d.ang+=dt*9;
    else if(d.stunKind==='towel')d.ang+=Math.sin(L.t*9)*dt*4;
    else if(d.stunKind==='slip'&&d.slide){const q=d.slide,dd=U.dist(d.x,d.y,q.x,q.y);if(dd>0.15){d.x+=(q.x-d.x)/dd*Math.min(dd,7*dt);d.y+=(q.y-d.y)/dd*Math.min(dd,7*dt);d.ang+=dt*12;}}
    else if(d.stunKind==='scared'){
      const a=Math.atan2(d.y-P.y,d.x-P.x),nx=d.x+Math.cos(a)*2.6*dt,ny=d.y+Math.sin(a)*2.6*dt;
      if(W.dogPass(Math.floor(nx),Math.floor(ny))){d.x=nx;d.y=ny;}d.tang=a+Math.PI;d.ang=U.turn(d.ang,d.tang,dt*8);
    }
    if(d.stunT<=0){
      d.immune[d.stunKind]=CFG.dog.immune;d.slide=null;
      if(d.pendBark){d.pendBark=false;d.state='bark';d.timer=1.2;PH.AU.play('inhale');note(d,'吸——！','#ef5d50');}
      else if(K.walker)d.state='walk';
      else{d.state='search';d.timer=3;}      // 清醒後依最後線索搜尋，不是瞬間鎖定玩家
      d.stunKind='';
    }
    return;
  }
  // 視線與懷疑值
  const s=sight(d);d.sees=s>0;
  if(d.sees)d.lostT=0;else d.lostT+=dt;
  if(d.state!=='chase'&&d.state!=='pounce'&&d.state!=='recover'&&d.state!=='bark'&&d.state!=='sleep'&&d.state!=='wake'){
    if(s>0)d.meter=Math.min(1,d.meter+dt/U.lerp(CFG.dog.seeFar,CFG.dog.seeNear,s));
    else d.meter=Math.max(0,d.meter-dt*0.55);
    // 鼻鼻警官：近距離聞得到罐香（躲在紙箱裡也一樣）
    if(K.smell&&P.hasCan&&P.grace<=0&&U.dist(d.x,d.y,P.x,P.y)<2.3&&!P.pipe&&!P.fly){
      d.meter=Math.min(1,d.meter+dt*0.9);
      if(d.meter>=1&&P.hidden&&d.state!=='inspect'){d.witness=P.hidden;d.state='inspect';d.why='sniff';d.path=[];note(d,'罐香！','#ff8fa3');}
    }
    if(d.meter>=1&&s>0)confirm(d,'seen');
  }
  // 毛球替身：看到會先去查，嗅一嗅才識破
  const k=L.decoy;
  if(k&&K.vis&&(CALM.indexOf(d.state)>=0||d.state==='sus'||(d.state==='chase'&&!d.sees))&&rawSee(d,k.x,k.y,K.vis)){
    if(d.state==='chase'){d.last.x=k.x;d.last.y=k.y;}else{investigate(d,k.x,k.y,'decoy');note(d,'那是…貓？','#ffd23f');}
  }
  switch(d.state){
  case 'sleep':
    L.T.captSleep=1;
    if(P.form==='giant'&&!P.hidden&&U.dist(d.x,d.y,P.x,P.y)<3){d.state='wake';d.timer=0.9;d.last.x=P.x;d.last.y=P.y;note(d,'誰？！','#ffd23f');}
    break;
  case 'wake':
    d.timer-=dt;if(d.timer<=0){investigate(d,d.last.x,d.last.y,'woke');d.prev='sleep';}
    break;
  case 'post':
    d.tang=d.def.face||0;
    if(U.dist(d.x,d.y,d.def.x,d.def.y)>0.3){d.state='return';}
    else if(d.meter>0.35){d.prev='post';d.state='sus';d.susT=0;PH.AU.play('sus');}
    break;
  case 'walk':{        // 夢遊犬：閉著眼走固定路線
    const w=d.route[d.wp];
    if(go(d,w[0],w[1],K.sp[0],dt))nextWp(d);
    break;}
  case 'drift':        // 夢遊犬被聲音帶偏
    if(go(d,d.last.x,d.last.y,K.sp[1],dt)){d.timer=(d.timer||0)+dt;if(d.timer>1.5){d.timer=0;d.state='walk';}}
    break;
  case 'patrol':{
    const w=d.route[d.wp];
    if(d.meter>0.35){d.prev='patrol';d.state='sus';d.susT=0;PH.AU.play('sus');break;}
    // 封縫組：主動去封已經確認過的縫點
    if(d.def.sealer&&L.f.lockdown){
      for(const a of L.by.anchor)if(a.known&&!a.sealUntil&&!a.busyDog&&W.anchorOn(a)){d.state='seal';d.tgtA=a;a.busyDog=d;d.path=[];d.repath=0;break;}
      if(d.state==='seal')break;
    }
    // 拖把犬：去擦已經用過、現在閒置的爪痕
    if(K.mop){
      d.timer-=dt;
      if(d.timer<=0){
        d.timer=3;let best=null,bd=14;
        for(const a of L.by.anchor){
          if(!a.marked||a.wipedUntil||a.busyDog||(SM.seam&&(SM.seam.a===a||SM.seam.b===a)))continue;
          const pth=W.path(d.x,d.y,a.x,a.y);if(!pth.reach&&U.dist(d.x,d.y,a.x,a.y)>1.2)continue;
          const q=U.dist(d.x,d.y,a.x,a.y);if(q<bd){bd=q;best=a;}
        }
        if(best){d.state='wipe';d.tgtA=best;best.busyDog=d;d.path=[];d.repath=0;break;}
      }
    }
    if(go(d,w[0],w[1],K.sp[0],dt)){
      if(w[2]){d.state='scan';d.timer=CFG.dog.scan;d.base=d.ang;}
      else nextWp(d);
    }
    break;}
  case 'scan':
    d.timer-=dt;d.tang=d.base+Math.sin((CFG.dog.scan-d.timer)*3.2)*1.0;
    if(d.meter>0.35){d.prev='patrol';d.state='sus';d.susT=0;PH.AU.play('sus');}
    else if(d.timer<=0){nextWp(d);d.state='patrol';}
    break;
  case 'sus':
    d.susT+=dt;
    if(s>0){d.tang=Math.atan2(P.y-d.y,P.x-d.x);d.last.x=P.x;d.last.y=P.y;}
    if(d.meter<=0.02)d.state=d.prev==='post'?'post':'return';
    else if(d.susT>1.3&&s<=0){const pv=d.prev;investigate(d,d.last.x,d.last.y,'glimpse');d.prev=pv;}
    break;
  case 'inv':
    if(go(d,d.last.x,d.last.y,K.sp[1],dt)){d.state='look';d.timer=2.6;d.base=d.ang;if(d.why==='scent'||d.why==='trail')note(d,'嗅嗅…','#ff8fa3');}
    if(d.why==='decoy'&&L.decoy){d.last.x=L.decoy.x;d.last.y=L.decoy.y;if(U.dist(d.x,d.y,L.decoy.x,L.decoy.y)<1.1){L.decoy=null;note(d,'嗅…假的！','#fff');d.state='look';d.timer=2;d.base=d.ang;}}
    break;
  case 'look':
    d.timer-=dt;d.tang=d.base+Math.sin((2.6-d.timer)*3)*1.2;
    if(d.timer<=0){
      // 沿著地上的罐香一路聞過去；過水的地方線索會斷
      if(K.smell&&L.crumbs.length){
        let nx=null;
        for(const c of L.crumbs)if(c.t>d.crumbT&&U.dist(d.x,d.y,c.x,c.y)<2.8&&(!nx||c.t>nx.t))nx=c;
        if(nx){d.crumbT=nx.t;const pv=d.prev;investigate(d,nx.x,nx.y,'trail');d.prev=pv;break;}
      }
      d.state='return';
    }
    break;
  case 'bark':
    d.timer-=dt;d.tang=Math.atan2(P.y-d.y,P.x-d.x);
    if(d.lostT>0.6){d.state='chase';note(d,'嗚？（警報被打斷）','#fff');break;}       // 打斷視線就叫不出來
    if(d.timer<=0){d.barked=true;PH.AU.play('howl');PH.FX.text(d.x,d.y,'汪汪汪汪！','#ef5d50');W.reinforce();d.state='chase';}
    break;
  case 'chase':{
    if(d.sees){d.last.x=P.x;d.last.y=P.y;}
    const dd=U.dist(d.x,d.y,P.x,P.y);
    if(d.sees&&dd<CFG.dog.pounceRange){d.state='pounce';d.ph=0;d.timer=CFG.dog.pounceWind;PH.AU.play('growl');break;}
    const arrived=go(d,d.last.x,d.last.y,K.sp[2],dt);
    if(!d.sees&&(arrived||d.lostT>4)){d.state='search';d.timer=4;d.base=d.ang;note(d,'跑去哪了…','#ffd23f');}
    break;}
  case 'pounce':
    // 撲抓：先壓低預備，再沿固定方向衝出去；只在衝刺階段判定命中
    d.timer-=dt;
    if(d.ph===0){
      if(d.timer>0.14){d.tang=Math.atan2(P.y-d.y,P.x-d.x);d.pd.x=Math.cos(d.tang);d.pd.y=Math.sin(d.tang);}
      if(d.timer<=0){d.ph=1;d.timer=CFG.dog.pounceDash;PH.AU.play('whoosh');}
    }else{
      const nx=d.x+d.pd.x*CFG.dog.pounceSpeed*dt,ny=d.y+d.pd.y*CFG.dog.pounceSpeed*dt;
      if(W.dogPass(Math.floor(nx),Math.floor(ny))){d.x=nx;d.y=ny;}else d.timer=0;
      if(catchable()&&U.dist(d.x,d.y,P.x,P.y)<0.5+P.r*0.7){PH.Game.caught(d.why==='box'?'box':'pounce',d);return;}
      if(d.timer<=0){d.state='recover';d.timer=CFG.dog.recover;}
    }
    break;
  case 'recover':
    d.timer-=dt;if(d.timer<=0)d.state='chase';
    break;
  case 'search':
    d.timer-=dt;d.tang=(d.base||d.ang)+Math.sin((4-d.timer)*2.4)*1.4;
    if(d.timer<=0){d.state='return';PH.AU.mood('calm');}
    break;
  case 'inspect':{
    const e=d.witness;
    if(!e){d.state='search';d.timer=3;break;}
    if(go(d,e.x,e.y,K.sp[2],dt)||U.dist(d.x,d.y,e.x,e.y)<1.0){
      d.timer=(d.timer>0&&d.timer<1)?d.timer-dt:0.9;
      if(d.timer<=0.1){
        d.timer=0;d.witness=null;
        if(P.hidden===e&&P.grace<=0){PH.Game.caught(d.why==='sniff'?'sniff':e.t==='plant'?'plant':'box',d);return;}
        d.state='search';d.timer=3;d.base=d.ang;note(d,'空的…','#fff');
      }
    }
    break;}
  case 'seal':{
    const a=d.tgtA;
    if(!a||a.sealUntil||!W.anchorOn(a)){if(a)a.busyDog=null;d.tgtA=null;d.busy=false;d.state='return';break;}
    if(U.dist(d.x,d.y,a.x,a.y)<1.15||go(d,a.x,a.y,K.sp[1],dt)){
      // 封縫施工：有動畫與膠帶聲預告，約 3 秒完成
      if(!d.busy){d.busy=true;PH.AU.play('tape');PH.UI.cue('嘶——（膠帶聲）',a.x,a.y);PH.UI.once('seal','狗看到你用貓縫，正在拿膠帶封那個縫點（約 3 秒）。趁牠施工繞過去，或換另一組縫點。',8);}
      d.tang=Math.atan2(a.y-d.y,a.x-d.x);
      a.sealing+=dt/CFG.seam.sealTime;
      if(a.sealing>=1){SM.seal(a);a.busyDog=null;d.tgtA=null;d.busy=false;d.state='return';PH.FX.text(a.x,a.y,'封！','#ffd23f');}
    }
    break;}
  case 'wipe':{
    const a=d.tgtA;
    if(!a||a.wipedUntil){if(a)a.busyDog=null;d.tgtA=null;d.busy=false;d.state='return';break;}
    if(U.dist(d.x,d.y,a.x,a.y)<1.15||go(d,a.x,a.y,K.sp[0],dt)){
      if(!d.busy){d.busy=true;d.timer=CFG.seam.wipeTime;PH.UI.cue('唰、唰……（拖把聲）',a.x,a.y);PH.UI.once('mop','拖把犬會擦掉你用過、閒置的爪痕。牠低頭擦地時看不遠。',7);}
      d.timer-=dt;d.tang=Math.atan2(a.y-d.y,a.x-d.x)+Math.sin(L.t*8)*0.4;
      if(d.timer<=0){SM.wipe(a);a.busyDog=null;d.tgtA=null;d.busy=false;d.state='return';d.timer=4;}
    }
    break;}
  case 'guard':{       // 守口：繞到已知的另一端等
    const a=d.tgtA;
    if(!a){d.state='return';break;}
    if(U.dist(d.x,d.y,a.x,a.y)<1.3||go(d,a.x,a.y,K.sp[2],dt)){
      d.timer-=dt;d.tang=Math.atan2(a.y-d.y,a.x-d.x)+Math.sin(L.t*2)*0.8;
      if(d.meter>0.35&&s>0){d.prev='patrol';d.state='sus';d.susT=0;}
      if(d.timer<=0){d.tgtA=null;d.state='return';}
    }
    break;}
  case 'return':{
    if(K.sleeper){
      if(go(d,d.def.x,d.def.y,K.sp[0],dt)){d.state='sleep';L.T.captAwake=0;PH.UI.cue('呼……嚕……',d.x,d.y);}
    }else if(d.def.post){
      if(go(d,d.def.x,d.def.y,K.sp[0],dt))d.state='post';
    }else{
      const w=d.route[d.wp];
      if(go(d,w[0],w[1],K.sp[0],dt))d.state='patrol';
    }
    if(d.meter>0.35){d.prev=d.def.post?'post':'patrol';d.state='sus';d.susT=0;PH.AU.play('sus');}
    break;}
  }
  if(K.sleeper&&d.state!=='sleep')L.T.captAwake=1;
  d.ang=U.turn(d.ang,d.tang,(K.turn||7)*dt);
  // 貼身接觸：正在追的狗、夢遊犬
  if(catchable()&&P.form!=='shadow'){
    const dd=U.dist(d.x,d.y,P.x,P.y);
    if(K.walker&&dd<0.55+P.r*0.5){PH.Game.caught('walker',d);return;}
    if((d.state==='chase'||d.state==='guard')&&d.sees&&dd<0.45+P.r*0.5){PH.Game.caught('pounce',d);return;}
    if(d.state==='post'&&d.sees&&dd<1.0+P.r){confirm(d,'seen');}
  }
}
D.update=function(dt){
  const L=PH.L;
  L.T.captSleep=0;
  for(const d of L.dogs){
    if(!d.active)continue;
    upd(d,dt);
    if(PH.S.mode!=='play')return;
  }
  for(const e of L.by.door)if(e.openT>0)e.openT-=dt;
};
// 圖示：給畫面與字幕用
D.icon=function(d){
  if(d.spawnT>0)return 'spawn';
  if(d.stunT>0)return d.stunKind==='sleepy'?'sleep':'stun';
  switch(d.state){
    case 'chase':case 'pounce':case 'recover':case 'bark':return 'chase';
    case 'inspect':return 'inspect';
    case 'sus':return 'sus';
    case 'inv':return 'sus';
    case 'search':case 'look':case 'guard':return 'search';
    case 'seal':return 'seal';
    case 'wipe':return 'wipe';
    case 'sleep':return 'sleep';
    case 'walk':case 'drift':return 'sleep';
  }
  for(const k in d.immune)return 'shield';
  return '';
};
})();

;
/* ===== js/boss.js ===== */
/* 最終 BOSS：月亮總督・旺德爾
   不用爪子扣血，而是引導牠自己解除三道月蓋鎖。每招都有預告、破解方式與恢復窗口。 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,CFG=PH.CFG,W=PH.World;
const B=PH.Boss={active:false,gfx:[],locks:[false,false,false],phase:0};
let C=null;
const say=function(t,d){PH.UI.say(t,d||5);};
function am(){return PH.opt.assist?CFG.boss.assistMul:1;}

function clear(){
  Object.assign(B,{state:'intro',timer:2.4,move:'',moveCd:3.5,moveN:0,faults:0,known:null,sound:null,seenT:9,contact:0,
    tgt:null,dash:null,band:-1,bandT:0,bandOrd:[0,1,2,3],frostT:0,frostAt:0,coldT:0,coldCd:0,projCd:0,ringA:0,lap:0,onRing:false,
    pedals:[0,0,0],restT:0,blind:false,plateA:0,tapeCd:8,shockN:0,shockOff:0,hist:[],histT:0,yield:false,tailA:0,sweepA:0});
  B.gfx.length=0;
}
B.snap=function(){return {on:B.active,phase:B.phase,locks:B.locks.slice()};};
B.restore=function(s){
  B.active=!!s.on;B.phase=s.phase||0;B.locks=(s.locks||[false,false,false]).slice();
  if(!B.active){B.gfx.length=0;return;}
  C=PH.L.def.boss;clear();B.x=C.start[0];B.y=C.start[1];B.ang=Math.PI/2;
  PH.AU.mood('boss');
};
B.reset=function(){B.active=false;B.phase=0;B.locks=[false,false,false];B.gfx.length=0;};

/* ---------- 開戰與階段 ---------- */
B.start=function(){
  const L=PH.L;if(B.active)return;
  C=L.def.boss;B.active=true;B.locks=[false,false,false];
  for(const d of L.dogs)d.active=false;           // 外圈的狗留在外面；場內小兵最多一隻
  PH.Seams.reset();
  W.set('bossOn');
  PH.AU.mood('boss');PH.FX.shake(8);
  say('月亮總督・旺德爾降下了禁罐罩！牠不會受傷——要引導牠自己解開三道月蓋鎖。',8);
  startPhase(1);
};
function startPhase(n){
  const L=PH.L;
  B.phase=n;clear();B.x=C.start[0];B.y=C.start[1];B.ang=Math.PI/2;
  ['fish','ringrun','lever1ready','lever2ready','p1','p2','p3'].forEach(function(k){W.set(k,false);});   // 上一階段的機關收起來，不會在第三階段還按得到魚影投射器
  W.set('p'+n);
  for(const d of L.dogs)if(d.id==='minion')d.active=false;
  if(n===3)PH.Dogs.spawnAt('p3');
  W.checkpoint('boss'+n,C.safe[0],C.safe[1]);
  PH.AU.play('roar');
  if(n===1)PH.UI.once('b1','第一階段：站在西側反光板前的誘導線上讓總督看到你。牠壓低身體時，地上的箭頭就是衝刺路線——最後一刻往旁邊閃或鑽貓縫。',12);
  if(n===2)say('第二階段：北側尾巴機關開放。新招：探照掃射（禁止影子穿越被照亮的區塊）與尾巴橫掃（退到弧外或躲矮掩體）。',9);
  if(n===3)say('第三階段：總督護盾亮起。用迷你、液體、巨大三種形態接通場內冷卻，再讓結霜的牠撞上中央卡榫。',9);
}
B.onLock=function(n){
  const L=PH.L;
  B.locks[n-1]=true;PH.AU.play('unlock');PH.AU.note(n+1);PH.FX.shake(7);PH.FX.flash('#fff2c4');
  if(n<3){say('第 '+n+' 道月蓋鎖解開了！',4);startPhase(n+1);}
  else{
    W.set('locks3');B.yield=true;B.state='yield';B.gfx.length=0;B.coldT=0;
    for(const d of L.dogs)d.active=false;
    PH.AU.mood('calm');
    say('三道月蓋鎖全部解開！到北側的主罐台抱起宇宙第一罐。',8);
  }
};

/* ---------- 給其他模組的介面 ---------- */
function quad(x,y){const a=Math.atan2(y-C.c[1],x-C.c[0]);return Math.floor(((a+Math.PI*2)%(Math.PI*2))/(Math.PI/2))%4;}
B.lit=function(x,y){
  if(!B.active||B.band<0)return false;
  return U.dist(x,y,C.c[0],C.c[1])<C.R+0.5&&quad(x,y)===B.band;
};
B.hear=function(x,y,rad,kind){
  if(!B.active)return;
  if(kind==='step'&&U.dist(B.x,B.y,x,y)>rad*1.6)return;
  B.sound={x:x,y:y,t:PH.L.t,kind:kind};
  if(B.state==='walk'&&(kind==='echo'||kind==='meow'||kind==='roar'))B.tgt={x:x,y:y};
};
B.extreme=function(){return B.active&&(B.state==='dash'||(B.state==='tele'&&B.move==='pounce'&&B.timer<0.45))&&U.dist(B.x,B.y,PH.P.x,PH.P.y)<5;};
B.pushOut=function(P){
  if(B.state==='ring')return;
  const dx=P.x-B.x,dy=P.y-B.y,dd=Math.hypot(dx,dy);
  if(dd<1.15&&dd>0.01){const nx=B.x+dx/dd*1.15,ny=B.y+dy/dd*1.15;if(W.fits(nx,ny,P.r,P.form)){P.x=nx;P.y=ny;}}
};
function catchable(){const P=PH.P;return P.grace<=0&&!P.hidden&&!P.fly&&!P.pipe&&!(P.warp&&P.warp.done)&&PH.S.mode==='play';}
// 被抓一次送回場內安全位並短暫保護；三次失誤回該階段開頭
B.fault=function(why){
  const L=PH.L,P=PH.P;
  if(!catchable()||B.yield)return;
  B.faults++;L.stats.faults++;L.stats.caught++;
  PH.AU.play('caught');PH.FX.flash('#ef5d50');PH.FX.shake(8);
  if(B.faults>=CFG.boss.faults){PH.Game.bossRetry(why);return;}
  PH.Player.transform('normal',true);
  const s1=C.safe,s2=[C.c[0]*2-s1[0],C.c[1]*2-s1[1]+13.2-12.5*0];   // 兩個安全位，挑離總督遠的那個
  const far=U.dist(B.x,B.y,s1[0],s1[1])>U.dist(B.x,B.y,C.c[0],C.c[1]-6.2)?s1:[C.c[0]+1,C.c[1]-5.6];
  const q=W.nearest(far[0],far[1],'normal');
  P.x=q.x;P.y=q.y;P.vx=P.vy=0;P.warp=null;P.grace=2.8;P.lastSafe={x:P.x,y:P.y};PH.S.camSnap=true;
  B.contact=0;if(B.state==='dash'||B.state==='tele')toIdle(2.5);
  const why2={pounce:'被月面撲抓撞到',tail:'被尾巴掃到',shock:'站在震波扇區裡',swat:'離總督太近，被一掌按住',ring:'擋在總督追尾巴的路上',minion:'被場內小兵逮到'}[why]||'被抓到';
  say(why2+'！（失誤 '+B.faults+'/'+CFG.boss.faults+'）已送回場內安全位。',5);
};
B.useProjector=function(){
  const L=PH.L;
  if(L.f.fish){say('魚影已經貼在尾巴上了。',3);return;}
  if(B.projCd>0){say('魚影投射器重新充能中……',3);PH.AU.play('no');return;}
  const a=Math.atan2(C.proj[1]-B.y,C.proj[0]-B.x),ok=U.dist(B.x,B.y,C.proj[0],C.proj[1])<9&&Math.abs(U.angd(B.ang,a))<1.35&&(B.state==='idle'||B.state==='walk'||B.state==='tele');
  if(!ok){say('總督沒有看向投射器。先用喵聲投射（按住空白鍵瞄準、放開）在投射器附近叫一聲，把牠的頭引過來。',6);PH.AU.play('no');return;}
  W.set('fish');B.state='spin';B.timer=13*am();B.gfx.length=0;B.band=-1;
  PH.AU.play('squeak');PH.FX.text(B.x,B.y,'尾巴上有魚！','#7fd0e6');
  say('魚影貼上尾巴了！總督開始追自己的尾巴。離開投射器，去按西南的環形路徑開關。',7);
};
B.usePath=function(){
  const L=PH.L;
  if(B.state!=='spin'){say('要等總督追著尾巴轉的時候才有用。',3);return;}
  W.set('ringrun');B.state='ring';B.onRing=false;B.lap=0;B.pedals=[0,0,0];
  B.ringA=Math.atan2(B.y-C.c[1],B.x-C.c[0]);
  say('路徑打開！總督沿固定環形路線依序踩過三個踏板。別擋在環上——走外圈的安全路段去東北的拉桿。',8);
};
B.usePump=function(){
  if(B.coldT>0){say('冷卻泵已經在運轉，低溫區在場地東側。',3);return;}
  if(B.coldCd>0){say('冷卻泵重新準備中……',3);PH.AU.play('no');return;}
  B.coldT=20*am();PH.AU.play('whoosh');
  say('冷卻泵接通！東側出現低溫區（藍色圓圈）。在圓圈旁邊叫一聲（空白鍵），或把喵聲投射進圓圈，總督會直接走過去。',8);
};
B.objective=function(){
  const L=PH.L,E=L.E;
  if(L.f.locks3)return {t:'抱起宇宙第一罐',x:15.5,y:5.5};
  const lk='月蓋鎖 '+B.locks.filter(Boolean).length+'/3　';
  if(B.phase===1){
    if(L.f.lever1ready)return {t:lk+'趁總督暈住，快拉西北的魚骨拉桿！',x:E.lever1.x,y:E.lever1.y};
    return {t:lk+'站上反光板前的誘導線，等牠撲過來再閃開',x:C.plate[0]+1.9,y:C.plate[1]};
  }
  if(B.phase===2){
    if(L.f.lever2ready)return {t:lk+'踏板充滿月光，快拉東北的拉桿！',x:E.lever2.x,y:E.lever2.y};
    if(L.f.ringrun)return {t:lk+'走外圈安全路段到東北的拉桿',x:E.lever2.x,y:E.lever2.y};
    if(L.f.fish)return {t:lk+'按下西南的環形路徑開關',x:E.pathsw.x,y:E.pathsw.y};
    return {t:lk+'喵聲投射引牠看向投射器，再走影子帶繞到後方貼魚影',x:C.proj[0],y:C.proj[1]};
  }
  if(L.f.lever3ready)return {t:lk+'拉下南側最後的拉桿！',x:E.lever3.x,y:E.lever3.y};
  if(!L.f.p3door)return {t:lk+'迷你貓鑽南東側道，打開冷卻室門鎖',x:E.p3door.x,y:E.p3door.y};
  if(!L.f.p3press)return {t:lk+'巨大貓壓住南側的開罐器壓台',x:E.p3press.x,y:E.p3press.y};
  if(L.f.shell)return {t:lk+'拉下南側最後的拉桿！',x:E.lever3.x,y:E.lever3.y};
  if(B.frostT>0&&(B.state==='frost'||B.blind))return {t:lk+'總督結霜看不見！站到中央卡榫另一側（西邊）叫一聲',x:C.peg[0]-4,y:C.peg[1]};
  if(B.coldT>0)return {t:lk+'在低溫區旁叫一聲（或投射喵聲），引總督走進去',x:C.cold[0],y:C.cold[1]};
  return {t:lk+'液體貓流進管線，接通冷卻泵',x:PH.P.x>21.5?E.pump.x:E.p3pipe.a[0],y:PH.P.x>21.5?E.pump.y:E.p3pipe.a[1]};
};

/* ---------- 行為 ---------- */
function free(x,y){
  const f=Math.floor;
  return W.dogPass(f(x),f(y))&&W.dogPass(f(x+0.55),f(y))&&W.dogPass(f(x-0.55),f(y))&&W.dogPass(f(x),f(y+0.55))&&W.dogPass(f(x),f(y-0.55));
}
function walk(tx,ty,sp,dt){
  const dx=tx-B.x,dy=ty-B.y,dd=Math.hypot(dx,dy);
  if(dd<0.35)return true;
  const a=Math.atan2(dy,dx),offs=[0,0.7,-0.7,1.3,-1.3];
  for(let i=0;i<offs.length;i++){
    const nx=B.x+Math.cos(a+offs[i])*sp*dt,ny=B.y+Math.sin(a+offs[i])*sp*dt;
    if(free(nx,ny)){B.x=nx;B.y=ny;B.ang=U.turn(B.ang,a,dt*3.2);return false;}
  }
  return true;
}
function sees(){
  const P=PH.P;
  if(!catchable()||P.form==='shadow'||B.frostT>0)return false;
  const dd=U.dist(B.x,B.y,P.x,P.y);
  if(dd>15)return false;
  if(dd>3&&Math.abs(U.angd(B.ang,Math.atan2(P.y-B.y,P.x-B.x)))>1.8)return false;
  return W.los(B.x,B.y,P.x,P.y,P.form==='giant'?1.5:0.5);
}
function toIdle(cd){
  B.state='idle';B.move='';B.band=-1;B.blind=false;B.dash=null;
  const g=CFG.boss.gap;B.moveCd=cd!=null?cd:U.rand(g[0],g[1])*(PH.opt.assist?1.25:1);
}
function begin(move,t){B.state='tele';B.move=move;B.timer=t*am();B.teleT=B.timer;B.moveN++;B.lastMove=move;PH.AU.play(move==='pounce'?'growl':'sus');}
function pickMove(){
  const L=PH.L,P=PH.P,SM=PH.Seams,seen=B.seenT<1.6&&B.known,dd=U.dist(B.x,B.y,P.x,P.y);
  const opts=[];
  if(seen)opts.push('pounce','pounce');
  if(B.phase>=2){
    if(B.lastMove!=='sweep')opts.push('sweep');
    if(seen&&dd<5.6&&B.lastMove!=='tail')opts.push('tail','tail');
  }
  if(B.phase>=3){
    if(!seen&&B.lastMove!=='sniff')opts.push('sniff','sniff');
    if(B.lastMove!=='shock'&&B.moveN%3===2)opts.push('shock','shock');
  }
  if(B.tapeCd<=0){
    // 封縫膠帶：只封已使用或已發現的錨點，而且不會同時封住兩組
    let a=null;
    if(SM.seam)a=SM.seam.a;
    else for(const id of C.anchors){const q=L.E[id];if(q.marked&&!q.sealUntil)a=q;}
    if(a){
      let otherSealed=false;
      for(const id of C.anchors){const q=L.E[id];if(q.sealUntil&&q.id!==a.id&&q.id!==a.pair)otherSealed=true;}
      if(!otherSealed&&!a.sealUntil){B.tapeA=a;opts.push('tape','tape');}
    }
  }
  if(!opts.length){
    if(B.phase===1||B.phase===2){B.state='walk';B.tgt=B.known||B.sound||{x:C.c[0],y:C.c[1]+3};B.walkSp=1.9;B.timer=6;return;}
    opts.push('sniff');
  }
  const m=U.pick(opts);
  if(m==='pounce'){B.tgt={x:B.known.x,y:B.known.y};begin('pounce',CFG.boss.pounceTele);}
  else if(m==='tape'){B.tapeCd=20;begin('tape',1.5);PH.UI.cue('總督抬起膠帶槍，錨點在閃！',B.tapeA.x,B.tapeA.y);}
  else if(m==='sweep'){const s=Math.floor(Math.random()*4);B.bandOrd=[s,(s+1)%4,(s+2)%4,(s+3)%4];begin('sweep',1.3);PH.UI.once('bsweep','探照掃射：地上先出現掃描帶，接著逐段照亮。被照亮的區塊走不了影子；被照到會暴露位置。',8);}
  else if(m==='tail'){B.tailA=Math.atan2(P.y-B.y,P.x-B.x);begin('tail',1.25);PH.UI.once('btail','尾巴橫掃：退到地上的弧形範圍外，或躲到矮掩體後面。',7);}
  else if(m==='shock'){B.shockN=0;B.shockOff=Math.random()*1.047;begin('shock',1.7);PH.UI.once('bshock','秩序震波：紅色扇區會依序受影響，走到綠色的安全扇區。',7);}
  else{
    const h=B.hist.length?B.hist[0]:null;
    B.tgt=B.sound&&L.t-B.sound.t<8?{x:B.sound.x,y:B.sound.y}:h?{x:h.x,y:h.y}:{x:C.c[0],y:C.c[1]};
    begin('sniff',1.2);PH.UI.once('bsniff','吸鼻尋貓：牠只會去查「舊的」氣味或聲音位置。換個地方，或投射喵聲製造新的調查點。',8);
  }
}
function plateHit(){
  B.state='stun';B.timer=CFG.boss.window*am();B.plateA=1;B.dash=null;
  W.set('lever1ready');PH.AU.play('clunk');PH.FX.shake(9);PH.FX.poof(C.plate[0],C.plate[1],18,'#fff2c4');
  say('總督撞上反光板！月光照開了封印——趁牠暈住，快去拉西北的魚骨拉桿！',6);
}
function pegHit(){
  const L=PH.L;
  B.state='stun';B.timer=6.5*am();B.frostT=0;B.dash=null;B.blind=false;
  W.set('shell');PH.AU.play('clunk');PH.FX.shake(10);PH.FX.poof(C.peg[0],C.peg[1],20,'#bfefff');
  say(L.f.p3press?'總督撞上中央卡榫，最後一道鎖的外殼破了！快去拉南側的拉桿！':'鎖的外殼破了！還需要巨大貓壓住南側的開罐器壓台，拉桿才會升起。',7);
}
function dashStep(dt){
  const P=PH.P,L=PH.L,d=B.dash;
  let rem=13*dt;
  while(rem>0&&B.dash){
    const st=Math.min(0.25,rem);rem-=st;
    const nx=B.x+d.dx*st,ny=B.y+d.dy*st;
    if(B.phase===1&&!L.f.lever1ready&&U.dist(nx,ny,C.plate[0],C.plate[1])<1.55){plateHit();return;}
    if(B.phase===3&&B.blind&&U.dist(nx,ny,C.peg[0],C.peg[1])<1.65){pegHit();return;}
    if(!free(nx,ny)){
      PH.AU.play('thud');PH.FX.shake(6);
      if(B.blind&&B.frostT>0){blindMiss();return;}
      B.state='stun';B.timer=1.7;B.dash=null;B.blind=false;return;}     // 撞到掩體或邊緣，短暫停頓
    B.x=nx;B.y=ny;d.left-=st;
    if(catchable()&&U.dist(B.x,B.y,P.x,P.y)<1.3+P.r*0.5){B.fault('pounce');return;}
    if(d.left<=0){if(B.blind&&B.frostT>0){blindMiss();return;}B.state='recover';B.timer=0.9;B.dash=null;B.blind=false;return;}
  }
}
// 結霜盲撲沒撞到卡榫：霜還沒化就回到結霜狀態，等下一聲
function blindMiss(){
  B.state='frost';B.dash=null;B.blind=false;B.frostAt=PH.L.t;
  say('撲空了！總督還結著霜——站到中央卡榫的另一側，再叫一聲。',5);
}
function shockSectors(n){return n===0?[0,2,4]:[1,3,5];}
function inSector(x,y,list){
  const a=((Math.atan2(y-C.c[1],x-C.c[0])-B.shockOff)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),i=Math.floor(a/1.0472)%6;
  return list.indexOf(i)>=0;
}
B.update=function(dt){
  const L=PH.L,P=PH.P;
  if(!B.active)return;
  C=L.def.boss;B.gfx.length=0;
  if(B.yield){B.ang=U.turn(B.ang,Math.atan2(P.y-B.y,P.x-B.x),dt*2);P.rest=false;return;}
  const g=B.gfx;
  B.tapeCd-=dt;B.projCd=Math.max(0,B.projCd-dt);
  B.histT-=dt;if(B.histT<=0){B.histT=0.5;B.hist.push({x:P.x,y:P.y});if(B.hist.length>5)B.hist.shift();}
  if(B.frostT>0&&B.state!=='frost'){B.frostT=Math.max(0,B.frostT-dt);if(B.frostT<=0&&!B.blind&&B.state!=='stun')say('霜化了。冷卻泵會重新準備，再接通一次。',4);}
  const see=sees();
  if(see){B.known={x:P.x,y:P.y,t:L.t};B.seenT=0;}else B.seenT+=dt;
  if(L.f.shell&&L.f.p3press&&!L.f.lever3ready)W.set('lever3ready');
  // 場邊能量凹槽：回復比較快，但待太久會被趕出來
  const inRest=U.dist(P.x,P.y,C.rest[0],C.rest[1])<C.rest[2]&&!P.hidden;
  P.rest=inRest;
  if(inRest){B.restT+=dt;PH.UI.once('rest','能量凹槽：站在裡面奇妙值回得比較快。待太久總督會跺腳把你趕出來。',6);}else B.restT=Math.max(0,B.restT-dt*2);
  // 低溫區
  if(B.coldT>0){
    B.coldT-=dt;g.push({t:'disc',x:C.cold[0],y:C.cold[1],r:C.cold[2],col:'#7fd0e6',a:0.4+Math.sin(L.t*5)*0.1});
    if(B.frostT<=0&&B.state!=='stun'&&B.state!=='dash'&&U.dist(B.x,B.y,C.cold[0],C.cold[1])<C.cold[2]){
      B.frostT=7.5*am();B.frostAt=L.t;B.state='frost';B.move='';B.band=-1;B.coldT=0;B.coldCd=5;
      PH.AU.play('shade');PH.FX.poof(B.x,B.y,20,'#dff6ff');
      say('總督的頭盔結霜了，暫時看不見！站到中央卡榫的另一側，叫一聲（空白鍵）引牠撲過來。',8);
    }else if(B.coldT<=0){B.coldCd=5;say('低溫區消失了。冷卻泵會自動重新準備，再去接通一次。',4);}
  }else if(B.coldCd>0)B.coldCd-=dt;

  switch(B.state){
  case 'intro':
    B.timer-=dt;B.ang=U.turn(B.ang,Math.atan2(P.y-B.y,P.x-B.x),dt*2);
    if(B.timer<=0)toIdle(2.5);
    break;
  case 'idle':{
    // 慢慢逼近最後確認的位置，保持一段距離
    const t=B.seenT<4&&B.known?B.known:(B.sound&&L.t-B.sound.t<5?B.sound:null);
    if(t){
      const dd=U.dist(B.x,B.y,t.x,t.y),lure=B.coldT>0&&B.frostT<=0&&U.dist(t.x,t.y,C.cold[0],C.cold[1])<C.cold[2]+3.2;
      if(dd>(lure?0.4:5.5))walk(t.x,t.y,lure?2.4:1.7,dt);else B.ang=U.turn(B.ang,Math.atan2(t.y-B.y,t.x-B.x),dt*2.6);
    }else if(U.dist(B.x,B.y,C.c[0],C.c[1]+3)>2)walk(C.c[0],C.c[1]+3,1.3,dt);
    B.moveCd-=dt;
    if(B.restT>6){B.restT=0;begin('stomp',1.5);PH.UI.cue('總督盯上能量凹槽了！',C.rest[0],C.rest[1]);break;}
    if(B.moveCd<=0)pickMove();
    break;}
  case 'walk':
    B.timer-=dt;
    if(walk(B.tgt.x,B.tgt.y,B.walkSp||2.8,dt)||B.timer<=0||(see&&B.phase<3))toIdle(1.6);
    if(B.move==='sniff')g.push({t:'mark',x:B.tgt.x,y:B.tgt.y,col:'#ff8fa3'});
    break;
  case 'tele':{
    B.timer-=dt;const k=1-B.timer/B.teleT;
    if(B.move==='pounce'){
      if(!B.blind&&see&&B.timer>0.35){B.tgt.x=P.x;B.tgt.y=P.y;}      // 起跳前才鎖定「最後確認位置」，之後不追蹤轉彎
      const a=Math.atan2(B.tgt.y-B.y,B.tgt.x-B.x),len=U.dist(B.x,B.y,B.tgt.x,B.tgt.y)+2.5;
      B.ang=U.turn(B.ang,a,dt*6);
      g.push({t:'arrow',x:B.x,y:B.y,a:a,len:len,col:'#ef5d50',k:k});
      if(B.timer<=0){B.state='dash';B.dash={dx:Math.cos(a),dy:Math.sin(a),left:len};PH.AU.play('whoosh');}
    }else if(B.move==='tape'){
      const a=B.tapeA;B.ang=U.turn(B.ang,Math.atan2(a.y-B.y,a.x-B.x),dt*4);
      g.push({t:'mark',x:a.x,y:a.y,col:'#ffd23f',k:k});
      if(B.timer<=0){PH.Seams.seal(a,14);PH.AU.play('tape');PH.FX.text(a.x,a.y,'封！','#ffd23f');toIdle();}
    }else if(B.move==='sweep'){
      for(let i=0;i<4;i++)g.push({t:'quad',q:B.bandOrd[i],col:'#fff2c4',a:0.12+0.05*(3-i)});
      if(B.timer<=0){B.state='sweep';B.bandI=0;B.band=B.bandOrd[0];B.bandT=1.5*am();}
    }else if(B.move==='tail'){
      B.ang=U.turn(B.ang,B.tailA+Math.PI,dt*5);
      g.push({t:'arc',x:B.x,y:B.y,r:5.4,a:B.tailA,half:1.2,col:'#ef5d50',k:k});
      if(B.timer<=0){
        PH.AU.play('whoosh');PH.FX.shake(5);
        const dd=U.dist(B.x,B.y,P.x,P.y),da=Math.abs(U.angd(B.tailA,Math.atan2(P.y-B.y,P.x-B.x)));
        if(catchable()&&dd<5.4&&da<1.2&&W.los(B.x,B.y,P.x,P.y,P.form==='giant'?1.5:0.5))B.fault('tail');
        if(B.state==='tele'){B.state='recover';B.timer=1.2;}
      }
    }else if(B.move==='shock'){
      const bad=shockSectors(B.shockN);
      for(let i=0;i<6;i++)g.push({t:'sector',i:i,off:B.shockOff,col:bad.indexOf(i)>=0?'#ef5d50':'#8fc3b4',a:bad.indexOf(i)>=0?0.25+0.3*k:0.16});
      if(B.timer<=0){
        PH.AU.play('thud');PH.FX.shake(7);
        if(catchable()&&U.dist(P.x,P.y,C.c[0],C.c[1])<C.R+0.5&&inSector(P.x,P.y,bad))B.fault('shock');
        if(B.state==='tele'){
          if(B.shockN===0){B.shockN=1;B.timer=B.teleT=1.9*am();}
          else{B.state='recover';B.timer=1.3;}
        }
      }
    }else if(B.move==='sniff'){
      g.push({t:'mark',x:B.tgt.x,y:B.tgt.y,col:'#ff8fa3',k:k});
      if(B.timer<=0){B.state='walk';B.walkSp=2.8;B.timer=7;}
    }else if(B.move==='stomp'){
      g.push({t:'disc',x:C.rest[0],y:C.rest[1],r:C.rest[2]+0.3,col:'#ef5d50',a:0.25+0.4*k});
      if(B.timer<=0){
        PH.AU.play('thud');PH.FX.shake(7);
        if(U.dist(P.x,P.y,C.rest[0],C.rest[1])<C.rest[2]+0.3){const a=Math.atan2(C.c[1]-P.y,C.c[0]-P.x);P.slip=0.6;P.vx=Math.cos(a)*7;P.vy=Math.sin(a)*7;say('被跺腳震出凹槽了！',3);}
        toIdle(2.5);
      }
    }
    break;}
  case 'dash':dashStep(dt);break;
  case 'sweep':
    // 探照掃射：逐段照亮，被照亮的區塊禁止影子穿越
    B.bandT-=dt;
    g.push({t:'quad',q:B.band,col:'#fff2c4',a:0.5});
    if(B.bandI<3)g.push({t:'quad',q:B.bandOrd[B.bandI+1],col:'#fff2c4',a:0.14});
    B.ang=U.turn(B.ang,(B.band+0.5)*Math.PI/2+Math.atan2(C.c[1]-B.y,C.c[0]-B.x)*0,dt*3);
    if(catchable()&&P.form!=='shadow'&&B.lit(P.x,P.y)&&W.los(B.x,B.y,P.x,P.y,P.form==='giant'?1.5:0.5)){B.known={x:P.x,y:P.y,t:L.t};B.seenT=0;if(!B.revealT||L.t-B.revealT>3){B.revealT=L.t;PH.UI.cue('被探照燈照到，位置暴露了！',P.x,P.y);}}
    if(B.bandT<=0){B.bandI++;if(B.bandI>=4){B.band=-1;B.state='recover';B.timer=1.0;}else{B.band=B.bandOrd[B.bandI];B.bandT=1.5*am();PH.AU.play('blip');}}
    break;
  case 'recover':
    B.timer-=dt;if(B.timer<=0)toIdle();
    break;
  case 'stun':
    B.timer-=dt;
    if(B.timer<=0){
      if(B.phase===1&&L.f.lever1ready&&!B.locks[0]){W.set('lever1ready',false);B.plateA=0;say('封印又合上了。反光板轉回原位——再引牠撞一次，不會消耗任何東西。',5);}
      toIdle(2);
    }
    break;
  case 'frost':
    // 結霜：看不見，只會朝聽到的聲音盲撲
    B.frostT-=dt;B.ang+=Math.sin(L.t*12)*dt*1.5;
    if(B.sound&&B.sound.t>B.frostAt+0.3&&B.sound.kind!=='step'){
      let tx=B.sound.x,ty=B.sound.y;
      const ap=Math.atan2(C.peg[1]-B.y,C.peg[0]-B.x),at=Math.atan2(ty-B.y,tx-B.x),dp=U.dist(B.x,B.y,C.peg[0],C.peg[1]);
      if(Math.abs(U.angd(ap,at))<0.8&&U.dist(B.x,B.y,tx,ty)>dp-0.5){tx=C.peg[0];ty=C.peg[1];}
      B.tgt={x:tx,y:ty};B.blind=true;begin('pounce',1.0);B.frostAt=L.t+99;
    }else if(B.frostT<=0){toIdle(2);say('霜化了。冷卻泵會重新準備，再接通一次。',4);}
    break;
  case 'spin':
    B.timer-=dt;B.ang+=dt*7;
    if(B.timer<=0){W.set('fish',false);B.projCd=6;toIdle(2.5);say('魚影消失了。投射器重新充能後可以再貼一次。',4);}
    break;
  case 'ring':{
    // 追尾巴：沿固定環形路線跑一圈，依序踩過三個踏板
    const rx=C.c[0]+Math.cos(B.ringA)*C.ringR,ry=C.c[1]+Math.sin(B.ringA)*C.ringR;
    g.push({t:'ring',x:C.c[0],y:C.c[1],r:C.ringR,col:'#ffd23f',a:0.35});
    if(!B.onRing){
      const dd=U.dist(B.x,B.y,rx,ry);
      if(dd<0.4)B.onRing=true;else{B.x+=(rx-B.x)/dd*Math.min(dd,6*dt);B.y+=(ry-B.y)/dd*Math.min(dd,6*dt);}
    }else{
      const da=5.6/C.ringR*dt;B.ringA+=da;B.lap+=da;B.x=rx;B.y=ry;B.ang=B.ringA+Math.PI/2;
      for(let i=0;i<3;i++){
        const pa=B.ringStart+ (i+1)*2.094;
        if(!B.pedals[i]&&B.lap>=(i+1)*2.094-0.05&&(i===0||B.pedals[i-1])){B.pedals[i]=1;PH.AU.note(i);PH.FX.poof(B.x,B.y,10,'#fff2c4');}
      }
      if(B.lap>=6.4){
        B.state='dizzy';B.timer=7.5*am();W.set('lever2ready');PH.AU.play('unlock');
        say('三個踏板充滿月光！總督轉到頭暈——快去拉東北的魚骨拉桿。',6);
      }
    }
    if(catchable()&&U.dist(B.x,B.y,P.x,P.y)<1.6+P.r*0.5)B.fault('ring');
    break;}
  case 'dizzy':
    B.timer-=dt;B.ang+=dt*2.5;
    g.push({t:'ring',x:C.c[0],y:C.c[1],r:C.ringR,col:'#fff2c4',a:0.25});
    if(B.timer<=0){
      W.set('lever2ready',false);W.set('fish',false);W.set('ringrun',false);B.projCd=5;B.pedals=[0,0,0];
      toIdle(2.5);say('總督回神了。等投射器充能，再貼一次魚影。',5);
    }
    break;
  }
  // 太靠近會被一掌按住（有預警）
  if((B.state==='idle'||B.state==='walk'||B.state==='recover')&&catchable()&&P.form!=='shadow'&&U.dist(B.x,B.y,P.x,P.y)<1.75){
    B.contact+=dt;g.push({t:'disc',x:B.x,y:B.y,r:1.75,col:'#ef5d50',a:0.2+B.contact*0.5});
    if(B.contact>0.85){B.contact=0;B.fault('swat');}
  }else B.contact=Math.max(0,B.contact-dt*2);
  // 反光板前的誘導線
  if(B.phase===1&&!B.locks[0]&&!L.f.lever1ready)g.push({t:'line',x0:C.plate[0]+1.1,y0:C.plate[1],x1:C.plate[0]+3.6,y1:C.plate[1],col:'#fff2c4'});
  if(B.phase===2&&L.f.ringrun){
    for(let i=0;i<3;i++){const a=B.ringStart+(i+1)*2.094;g.push({t:'disc',x:C.c[0]+Math.cos(a)*C.ringR,y:C.c[1]+Math.sin(a)*C.ringR,r:0.6,col:B.pedals[i]?'#fff2c4':'#7a6f4a',a:B.pedals[i]?0.9:0.5});}
  }
};
// 記錄環形路線的起點角度，三個踏板從這裡每 120 度一個
const _usePath=B.usePath;
B.usePath=function(){_usePath();if(B.state==='ring')B.ringStart=B.ringA;};
})();

;
/* ===== js/levels0.js ===== */
/* 關卡資料（體驗關）：喵喵訓練營
   一條直線走到底的教學關，每一站教一件事：移動與紙箱 → 迷你貓 → 貓縫 → 巨大貓 → 液體貓 → 影子貓 → 狗與輕腳、道具 → 喵聲投射 → 偷罐回箱。
   所有形態與喵聲投射在這一關都「借你用」（allForms），不會寫進存檔；畫縫不扣奇妙值（free）。 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,W=PH.World;

PH.defLevel({
  id:'training',title:'體驗關',name:'喵喵訓練營',size:[55,10],next:null,
  trial:true,allForms:true,free:true,tutorial:true,maxAlert:1,coreR:99,
  canName:'訓練罐',cpTheft:[46.5,7.5],
  // 美術：寵物店感的粉嫩配色，白天、亮、沒有壓迫感
  pal:{sky:'#ffd9e8',sky2:'#bfe6ff',fog:'#ffe9f1',fogNear:22,fogFar:70,wall:'#f7c6d6',trim:'#7ec8e3',cap:'#fff0dc',
    floor:['#eccfa4','#e3c193','#c4e2d4','#b6d9ca'],block:'#ff9fbd',top:'#fff0dc',wallTex:'plaster',floorTex:'plank'},   // 實測：太接近白色會被輝光整片洗掉
  mood:{hemi:['#ffffff','#ffc8dc',0.78],sun:['#fff4e0',0.42,[18,16,-4]],amb:'#ffe0ec',ambI:0.3},
  ops:[
    ['.',1,3,5,7],                 // A 出生房：紙箱、移動、喵
    ['c',6,5,6,5],                 // 只有迷你貓鑽得過的小洞
    ['.',7,2,11,8],                // B 貓縫
    ['C',12,2,12,8],               // 擋路的矮櫃（看得到對面，過不去）
    ['.',13,2,18,8],               // C 巨大貓
    ['.',19,5,19,5],['.',19,3,19,3],   // 被大木箱堵住的門、木箱推進去的凹槽
    ['.',20,4,25,8],               // D 液體貓
    ['.',27,2,33,8],               // E 影子貓
    ['%',34,2,34,8],               // 光柵欄：只有影子過得去
    ['.',35,2,44,8],               // F 狗、輕腳、紙箱、玩具、道具
    ['.',45,5,45,5],               // 通往 G 的門
    ['.',46,2,53,8],               // G 喵聲投射、偷罐、回箱
    ['C',49,2,49,4]                // G 罐台旁的矮櫃：擋住鬥牛犬看罐台的視線
  ],
  shade:[[31,2,37,8]],
  start:{x:2.5,y:5.5,box:'home',yaw:0},
  ents:[
    {t:'box',id:'home',x:2.5,y:5.5,safe:1},
    // B：貓縫
    {t:'anchor',id:'T1a',x:11.4,y:5.5,pair:'T1b',name:'訓練縫 A'},
    {t:'anchor',id:'T1b',x:13.6,y:5.5,pair:'T1a',name:'訓練縫 B'},
    // C：巨大貓推木箱
    {t:'push',id:'crate',slots:[[19,5],[19,3]],form:'giant',h:1.3,model:'crate',label:'推開大木箱'},
    {t:'item',id:'sc_t1',x:17.5,y:7.5,kind:'smallcan',name:'普通小罐'},
    // D → E：液體貓流過水管
    {t:'pipe',id:'tpipe',a:[24.5,6.5],b:[27.5,6.5]},
    // E：影子貓穿光柵欄，探照燈會把影子逼出來
    {t:'light',id:'tspot',mx:32.5,my:2.2,pts:[[32.5,2.8],[32.5,7.6]],r:1.0,period:7,detect:false},
    // F：狗區
    {t:'box',id:'fbox',x:38.5,y:2.5,safe:1},
    {t:'toy',id:'ball',x:39.5,y:6.5},
    {t:'item',id:'i_furball_t',x:36.5,y:7.5,kind:'furball'},
    // G：喵聲投射、罐台、終點紙箱
    {t:'ped',id:'ped',x:47.5,y:2.5,fx:47.5,fy:3.45,hold:0.6,label:'抱走訓練罐'},
    {t:'box',id:'goal',x:47.5,y:7.5,safe:1,finish:1},
    {t:'item',id:'sc_t2',x:44.5,y:2.5,kind:'smallcan',name:'普通小罐'},
    // 每一站的檢查點與說明
    {t:'zone',id:'zB',rect:[7,2,11,8],cp:['B',8,5.5],say:'第 2 站：貓縫。走到發光的魚骨縫線旁點一下（或按 F），再點矮櫃對面的縫點，就會拉開一道貓縫。走到縫口點一下鑽過去。'},
    {t:'zone',id:'zC',rect:[13,2,18,8],cp:['C',14.5,5.5],say:'第 3 站：巨大貓（3）。變大後推得動重物、壓得下踏板，但腳步很吵、也很顯眼。把東邊的大木箱推開。'},
    {t:'zone',id:'zD',rect:[20,4,25,8],cp:['D',21,6],say:'第 4 站：液體貓（4）。可以流進水管與窄口。走到水管口點一下流進去。'},
    {t:'zone',id:'zE',rect:[27,2,33,8],cp:['E',28.5,6.5],say:'第 5 站：影子貓（5）。只能在地上的深色陰影裡變身、移動，穿得過光柵欄。燈光照到會被逼回原形——等燈掃過去再走。'},
    {t:'zone',id:'zF',rect:[38,2,44,8],cp:['F',36.5,5.5],say:'第 6 站：狗。狗只會看前方的扇形，聽得到腳步聲。按住 Shift（或「輕腳」）走路沒有聲音；被看到就躲進紙箱。踢玩具、喵一聲都能把牠引開。'},
    {t:'zone',id:'zG',rect:[43,2,44.99,8],cp:['G',43.5,5.5],say:'第 7 站：喵聲投射。門後的鬥牛犬盯著門口。站在門外，按住空白鍵瞄準房間深處（東邊），放開——聲音會從那裡冒出來，牠會過去查看。'}
  ],
  dogs:[
    {id:'pup',kind:'shiba',x:41.5,y:3,route:[[41.5,3,1],[41.5,7.5,1]]},
    {id:'bull',kind:'bulldog',x:48.5,y:5.5,post:1,face:Math.PI,route:[[48.5,5.5]]}
  ],
  openCut:['咪嚕抱著訓練罐，鑽回紙箱。','罐子裡是一張貼紙：「訓練完成！今晚整座宇宙的罐罐都在等你。」','體驗關裡的形態都是借你的——正式冒險要一關一關把罐罐帶回紙箱，才會真正解鎖。'],
  update:function(L){
    const P=PH.P;
    if(!L.T.h0){L.T.h0=1;PH.UI.say('歡迎來到喵喵訓練營！這一關把所有能力都借給你。先點一下（或按 E）離開紙箱。',8);}
    if(!L.T.h1&&!P.hidden&&P.x<6){L.T.h1=1;PH.UI.say('第 1 站：WASD 移動，滑鼠轉視角（先點一下畫面）。空白鍵喵一聲。東牆角有個小洞——按 2 變成迷你貓鑽過去。',9);}
    if(!L.T.h2&&L.E.crate.slot===1){L.T.h2=1;PH.UI.say('木箱推開了！巨大貓很耗奇妙值，按 1 變回普通貓會慢慢回復。',6);}
    if(!L.T.h3&&P.form==='shadow'){L.T.h3=1;PH.UI.say('變成影子了！影子貓摸不到機關，也抱不了罐罐。穿過光柵欄後走出陰影會自動變回來。',7);}
    if(!L.T.h4&&L.theft){L.T.h4=1;PH.UI.say('拿到了！罐罐不見，狗會過來查看罐台。快抱著罐罐鑽進南邊的終點紙箱。',7);}
  },
  objective:function(L){
    const P=PH.P;
    if(L.theft)return {t:'抱著訓練罐鑽進終點紙箱',x:47.5,y:7.5};
    if(P.x<6.5){
      if(P.hidden)return {t:'點一下（或按 E）離開紙箱',x:2.5,y:5.5};
      return {t:P.form==='mini'?'鑽過東邊的小洞':'按 2 變迷你貓，鑽過東邊牆角的小洞',x:6.5,y:5.5};
    }
    if(P.x<12)return {t:Seamy(L)?'走到縫口點一下，鑽過去':'在縫點旁點一下，再點矮櫃對面的縫點',x:11.4,y:5.5};
    if(P.x<20)return L.E.crate.slot===0?{t:P.form==='giant'?'推開東邊的大木箱':'按 3 變巨大貓，推開大木箱',x:19.5,y:5.5}:{t:'穿過木箱原本擋住的門',x:20.5,y:5.5};
    if(P.x<26.5)return {t:P.form==='liquid'?'走到水管口，流進去':'按 4 變液體貓，流進東邊的水管',x:24.5,y:6.5};
    if(P.x<34.5)return {t:P.form==='shadow'?'等燈掃過，穿過東邊的光柵欄':'走進地上的深色陰影，按 5 變影子貓',x:P.form==='shadow'?34.5:31.5,y:5.5};
    if(P.x<43)return {t:P.form==='shadow'?'走出陰影，或按 1 變回普通貓':'輕腳（Shift）繞過柴柴，到東邊的門',x:43.5,y:5.5};
    if(P.x<46)return {t:'按住空白鍵瞄準房間深處，放開投射喵聲',x:52,y:6.5};
    return {t:'趁鬥牛犬去查看，抱走罐台上的訓練罐',x:47.5,y:3};
  },
  build:function(B,L){
    const PINK='#ff8fb1',CREAM='#fff6e8',SKY='#7ec8e3',INK='#5a3a5c';
    B.sign('① 移動・紙箱',3,2.3,3.06,0,2.2,.45,PINK,CREAM);
    B.sign('② 貓縫',9,2.4,2.06,0,1.6,.45,SKY,CREAM);
    B.sign('③ 巨大貓',15.5,2.4,2.06,0,1.8,.45,'#f6b35a',CREAM);
    B.sign('④ 液體貓',22.5,2.2,4.06,0,1.8,.45,'#5fb3c9',CREAM);
    B.sign('⑤ 影子貓',30,2.4,2.06,0,1.8,.45,INK,'#ffd23f');
    B.sign('⑥ 狗與輕腳',40,2.4,2.06,0,2.2,.45,'#8fc3b4',CREAM);
    B.sign('⑦ 喵聲投射',50.5,2.4,2.06,0,2.2,.45,'#c79bf0',CREAM);
    // 小洞口的提示箭頭、貓掌地貼
    [[4,5.5],[5,5.5],[9.8,5.5],[16.5,5.5],[22.8,6.5],[29.5,5.5]].forEach(function(q){B.rug(q[0],q[1],.22,'#ffffff','#ffb3c8');});
    B.lantern(3,1.9,4,'#ffcf7a');B.lantern(15.5,2.2,4.5,'#ffcf7a');B.lantern(40,2.2,4,'#ffcf7a');B.lantern(49.5,2.2,6,'#ffcf7a');
    B.bunting(1,3.05,5.9,3.05,2.6);B.bunting(7,2.05,18.9,2.05,2.9);B.bunting(35,2.05,53.9,2.05,2.9);
    B.herb(1.4,0,7.4,1);B.herb(7.4,0,8.4,1);B.herb(25.4,0,4.4,1);B.herb(53.4,0,8.4,1);
    B.motes(27,5,54,8,3,40,'#ffd2e4','petal');
  },
  checks:[
    {name:'普通貓出不了出生房',form:'normal',from:[2.5,5.5],to:[8.5,5.5],expect:false},
    {name:'迷你貓鑽得過小洞',form:'mini',from:[2.5,5.5],to:[8.5,5.5],expect:true},
    {name:'矮櫃擋住 B→C',form:'mini',from:[8.5,5.5],to:[14.5,5.5],expect:false},
    {name:'木箱擋住 C→D',form:'normal',from:[14.5,5.5],to:[21.5,5.5],expect:false},
    {name:'推開木箱後 C→D 可通行',slots:{crate:1},form:'normal',from:[14.5,5.5],to:[21.5,5.5],expect:true},
    {name:'D 走不到 E',slots:{crate:1},form:'mini',from:[21.5,5.5],to:[28.5,5.5],expect:false},
    {name:'普通貓過不了光柵欄',form:'mini',from:[28.5,5.5],to:[40.5,5.5],expect:false},
    {name:'影子貓穿過光柵欄',form:'shadow',from:[32.5,5.5],to:[36.5,5.5],expect:true},
    {name:'F 走得到罐台與終點紙箱',form:'normal',from:[36.5,5.5],to:[47.5,7.5],expect:true}
  ]
});
function Seamy(L){return !!(PH.Seams&&PH.Seams.seam);}
})();

;
/* ===== js/levels1.js ===== */
/* 關卡資料（上）：序章、第一關廚房、第二關洗衣機
   ops：[字元, 左, 上, 右, 下]（含邊界，單位：格）。ents：機關與物件。hooks：各關獨有的規則。 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,W=PH.World;
function inAny(c,r,rects){for(const q of rects)if(c>=q[0]&&c<=q[2]&&r>=q[1]&&r<=q[3])return true;return false;}

/* ===================== 序章：凌晨三點的犯罪現場 ===================== */
PH.defLevel({
  id:'prologue',title:'序章',name:'凌晨三點的犯罪現場',size:[14,10],next:'kitchen',
  free:true,maxAlert:1,tutorial:true,
  pal:{sky:'#1b2242',sky2:'#3b4a7a',fog:'#232a4c',fogNear:14,fogFar:46,wall:'#e9cfa0',trim:'#d98a5c',floor:['#d9b88a','#e6c99c','#c9a678','#d4b386'],block:'#c98b5a',top:'#f3dfbd'},
  mood:{hemi:['#8fa6ff','#ffc890',0.55],sun:['#ffd9a0',0.5,[3,8,6]],amb:'#3a3f66'},
  ops:[['.',1,1,10,8],['.',11,7,12,7],['.',12,5,12,8],['H',5,1,5,2],['S',1,3,5,3],['L',5,4,5,4],['c',1,5,4,5],['C',5,5,5,8],['T',8,4,9,4]],
  legend:{S:{k:'solid',h:0.95,m:'sofa'},H:{k:'solid',h:2.2,m:'block',col:'#8a5a3c',top:'#a8714a'}},
  start:{x:1.5,y:7.5,box:'home',yaw:0},   // 實測：原本朝北只看得到櫃子；改朝東，從紙箱縫第一眼就看到要吃的罐罐
  ents:[
    {t:'box',id:'home',x:1.5,y:7.5,safe:1},
    {t:'box',id:'window',x:1.5,y:1.5,finish:1,safe:1},
    {t:'sw',id:'oldcan',x:3.4,y:7.5,label:'吃掉剩一口的迷你沙丁魚罐',hold:0.8,flag:'ate',model:'oldcan',any:1},
    {t:'anchor',id:'P1a',x:4.4,y:4.5,pair:'P1b',name:'沙發腿'},
    {t:'anchor',id:'P1b',x:6.4,y:5.5,pair:'P1a',name:'櫃側'},
    {t:'anchor',id:'P2a',x:8.5,y:3.6,pair:'P2b',name:'茶几背面'},
    {t:'anchor',id:'P2b',x:3.5,y:1.5,pair:'P2a',name:'窗邊箱旁'},
    {t:'ped',id:'ped',x:9.5,y:1.45,hold:0.5,label:'拿走練習地圖罐'},
    {t:'toy',id:'ball',x:7.5,y:6.5},
    {t:'item',id:'c_prologue',x:7.5,y:1.35,kind:'collect',name:'照片後的月牙貼紙'}
  ],
  dogs:[{id:'shiba',kind:'shiba',x:12.5,y:5.5,lurk:1,route:[[10,6.5],[9.5,2.8,1],[7,2.8,1],[9.5,2.8],[10,5,1]],route2:[[6.6,1.6,1],[6.6,6.5,1],[9.5,6.5]]}],
  openCut:['咪嚕撬開練習地圖罐——裡面是一張會自己指路的地圖。','地圖罐只負責導航，不會再多解鎖一種能力。','地圖上畫著一間廚房，還有一個會發光的罐罐。'],
  init:function(L){if(PH.SAVE.unl.mini){L.f.ate=true;L.E.oldcan.done=true;}},
  onRestore:function(L){if(PH.SAVE.unl.mini){L.f.ate=true;L.E.oldcan.done=true;}},
  onFlag:function(L,k){
    if(k==='ate'&&!PH.SAVE.unl.mini){PH.SAVE.unl.mini=true;PH.saveGame();PH.AU.play('unlock');PH.UI.say('解鎖：迷你貓！按 2（或 Q）縮小，從櫃子底下鑽過去。',8);}
  },
  update:function(L){
    const P=PH.P;
    if(!L.T.dogIn&&P.y<5&&P.x<5&&!P.hidden){
      L.T.dogIn=1;PH.Dogs.release('shiba');
      PH.UI.cue('啪搭、啪搭……',11,7);
      PH.UI.say('有狗來了！沙發擋住牠的視線。走到發光的魚骨縫線旁邊點一下，再點另一端的縫點，畫出貓縫。',10);
    }
    if(!L.T.t1&&PH.Seams.seam){L.T.t1=1;PH.UI.say('貓縫打開了！走到縫口點一下鑽過去。教學中畫縫不扣奇妙值。',7);}
    if(!L.T.t2&&P.x>6&&!L.theft){L.T.t2=1;PH.UI.say('柴柴守在地圖罐附近。靠近玩具球點一下把它踢出去，牠會去查聲音。',8);}
  },
  objective:function(L){
    const P=PH.P;
    if(!L.f.ate)return {t:'吃掉紙箱旁剩一口的迷你沙丁魚罐',x:3.4,y:7.5};
    if(P.x<5&&P.y>5.9)return {t:'縮小（2），從櫃子底下鑽出去',x:2.5,y:5.5};
    if(P.x<5&&P.y>3.9&&P.y<=5.9)return {t:'在沙發腿縫點旁點一下，再點櫃側',x:4.4,y:4.5};
    if(!L.theft)return {t:'踢玩具球引開柴柴，拿走地圖罐',x:9.5,y:1.5};
    if(P.x<5&&P.y<3)return {t:'帶地圖罐鑽進窗邊紙箱',x:1.5,y:1.5};
    return {t:'從茶几背面畫貓縫，回到窗邊紙箱',x:8.5,y:3.6};
  },
  build:function(B){
    B.box(1.6,1.0,.08,'#bcd6ff',3,2.0,1.04).castShadow=false;B.box(1.7,.08,.12,'#f3dfbd',3,1.46,1.07);
    B.shaft(3,2.2,1.5,2.6,'#9fc0ff');
    B.lantern(9.5,1.25,5.2,'#ffcf7a');B.cyl(.05,1.2,'#7a4a2b',9.5,.6,5.2);
    [[1.03,7,0],[10.97,3,Math.PI],[10.97,5,Math.PI],[7.5,1.03,-Math.PI/2]].forEach(function(q){B.photo(q[0],1.7,q[1],q[2]);});
    B.clock(10.97,2.3,1.5,Math.PI);B.clock(1.03,2.3,6.5,0);
    B.rug(8.5,5.6,1.6,'#d9694f','#ffd23f');
    B.ball(.3,.22,.16,'#ff8f5a',2.2,1.1,3.3);B.ball(.3,.22,.16,'#ffd23f',4.2,1.1,3.3);
  },
  checks:[
    {name:'普通貓出不了出生小間',form:'normal',from:[1.5,7.5],to:[2.5,4.5],expect:false},
    {name:'迷你貓能鑽櫃底',form:'mini',from:[1.5,7.5],to:[2.5,4.5],expect:true},
    {name:'沙發後只能靠貓縫離開',form:'mini',from:[2.5,4.5],to:[6.5,5.5],expect:false},
    {name:'主房間走得到地圖罐',form:'normal',from:[6.4,5.5],to:[9.5,1.5],expect:true},
    {name:'窗邊只能靠貓縫',form:'mini',from:[6.4,5.5],to:[1.5,1.5],expect:false}
  ]
});

/* ===================== 第一關：會打噴嚏的廚房 ===================== */
const K_ISL=[[1,2,4,2],[6,3,11,7],[10,2,13,2],[9,11,12,12],[7,10,7,12]],K_SAFE=[[1,10,6,12],[1,13,16,17]];
PH.defLevel({
  id:'kitchen',bgm:'kitchen',title:'第一關',name:'會打噴嚏的廚房',size:[18,19],next:'laundry',
  reward:'giant',canName:'膨膨鮪魚罐',trouble:'burp',dogBoat:true,coreR:3.2,cpTheft:[6.6,3.5],
  lockMsg:'秩序局廣播：罐罐失竊！三秒後用鍋蓋封住走廊。',
  // 美術：手繪童話感。青綠環境陰影＋局部暖金燈光；冰箱一帶冷青、主罐暖金（色票見 docs/art-direction.md）
  pal:{sky:'#142B2B',sky2:'#315C53',fog:'#1f3b38',fogNear:15,fogFar:46,wall:'#E6D3AE',trim:'#805238',cap:'#F1DFC0',
    floor:['#b07a50','#ba8459','#8f7a62','#998468'],block:'#805238',top:'#F1DFC0',liquid:'#E39A55',liquidY:-1.4,liquidRise:'theft'},
  mood:{hemi:['#d9efe3','#315C53',0.8],sun:['#cfeee2',0.45,[24,15,-2]],amb:'#2c4f49',ambI:0.55,alarm:'#E77863'},
  ops:[['.',1,1,16,12],['H',1,1,1,1],['P',2,1,2,1],['H',3,1,3,1],['C',4,1,16,1],['K',11,1,12,1],
    ['C',1,3,3,3],['C',1,6,3,6],['C',3,5,3,5],['j',3,4,3,4],['T',7,4,10,6],['R',14,4,14,4],['L',6,8,6,8],['L',13,7,13,7],
    ['#',1,9,5,9],['C',14,10,16,10],['C',14,12,14,12],
    [',',2,13,2,13],[',',1,14,12,17],['C',4,14,4,14],['C',4,16,4,17],['~',7,14,8,17],[',',7,16,8,16]],
  // 圖例只換模型（m），k／h／lo／see 都跟原本一樣：碰撞、狗的視線、鏡頭碰撞不變。冰箱、水槽、餐桌在 build 裡整件做。
  legend:{H:{k:'solid',h:2.2,m:'none'},P:{k:'solid',h:0.3,m:'none'},
    K:{k:'solid',h:1.0,m:'none'},j:{k:'gap',h:1.0,lo:0.62,m:'gapblock',col:'#8a5a3e',top:'#F1DFC0'},
    R:{k:'solid',h:1.5,m:'rack',see:1},T:{k:'gap',h:0.62,lo:0.5,m:'none'},
    C:{k:'solid',h:1.0,m:'counter'},L:{k:'solid',h:0.55,m:'basket'}},
  start:{x:2.5,y:11.5,box:'home',yaw:0},
  ents:[
    {t:'box',id:'home',x:2.5,y:11.5,safe:1,finish:1},
    {t:'anchor',id:'K1a',x:8.5,y:7.4,pair:'K1b',name:'桌腳'},
    {t:'anchor',id:'K1b',x:4.5,y:4.5,pair:'K1a',name:'櫥櫃側'},
    {t:'anchor',id:'K2a',x:4.4,y:2.5,pair:'K2b',name:'冰箱側'},
    {t:'anchor',id:'K2b',x:11.5,y:2.5,pair:'K2a',name:'水槽下'},
    {t:'anchor',id:'K3a',x:10.5,y:11.5,pair:'K3b',name:'湯區平台'},
    {t:'anchor',id:'K3b',x:3.5,y:10.5,pair:'K3a',name:'出口走廊'},
    {t:'item',id:'handle',x:1.5,y:4.5,kind:'key',flag:'hasHandle',name:'魚骨把手',cp:['handle',4.5,4.5]},
    {t:'sw',id:'crank',x:3.5,y:2.4,label:'裝上魚骨把手並轉動',hold:2.2,need:'hasHandle',needMsg:'需要魚骨把手。它在餅乾罐隧道後面，只有迷你貓鑽得進去。',flag:'crank',model:'crank',snd:'crank'},
    {t:'ped',id:'ped',x:2.5,y:1.5,fx:2.5,fy:2.45,need:'crank',msg:'冰箱還在打噴嚏，罐台鎖著。先轉動魚骨把手。',hold:0.8},
    {t:'towel',id:'towel',x:14.5,y:4.5,dx:14.5,dy:5.7},
    {t:'knock',id:'spice',x:8.5,y:1.5,fx:8.5,fy:2.6,name:'香料罐'},
    {t:'knock',id:'ladle',x:15.5,y:1.5,fx:15.5,fy:2.6,name:'湯杓'},
    {t:'toy',id:'ball',x:9.5,y:9.5},
    {t:'item',id:'sc_k',x:16.5,y:2.5,kind:'smallcan',name:'普通小罐'},
    {t:'item',id:'bowl_kitchen',x:12.5,y:12.5,kind:'bowl',name:'空餐碗'},
    {t:'item',id:'c_kitchen',x:15.5,y:12.5,kind:'collect',name:'櫃背星星貼紙'},
    {t:'push',id:'bread',slots:[[14,11],[16,11]],form:'giant',h:0.7,model:'bread',label:'推開麵包'},
    {t:'mover',id:'plate1',pts:[[5.5,2.5],[5.5,4.5]],speed:1.3,wait:2.4,r:0.62,on:'theft',model:'plate'},
    {t:'mover',id:'plate2',pts:[[10.5,8.5],[10.5,10.4]],speed:1.3,wait:2.4,r:0.62,on:'theft',model:'toast'},
    {t:'mover',id:'plate3',pts:[[7.5,8.5],[7.5,9.45]],speed:1.0,wait:2.6,r:0.62,on:'theft',model:'saucer'},
    {t:'gate',id:'lid',tiles:[[6,10],[6,12]],close:'lockdown',h:1.9,model:'lid'},
    {t:'gate',id:'mug',tiles:[[6,11]],close:'lockdown',k:'gap',h:1.0,lo:0.4,model:'mug'},
    {t:'door',id:'edoor',x:16.95,y:7.5,ry:Math.PI},
    {t:'gate',id:'pgate',tiles:[[2,13]],open:'practice',h:2.4,model:'door'},
    {t:'push',id:'bread2',slots:[[4,15],[6,15]],form:'giant',h:0.7,model:'bread',label:'推開麵包'},
    {t:'plate',id:'spoon',x:6,y:16.9,r:1.0,form:'giant',flag:'spoon',say:'湯匙橋翹起來了！洗衣機的門在對面。'},
    {t:'gate',id:'sbridge',tiles:[[7,16],[8,16]],open:'spoon',k:'hazard',model:'spoon'},
    {t:'exit',id:'washer',x:11.5,y:15.5,label:'鑽進洗衣機（前往下一關）'}
  ],
  dogs:[
    {id:'shiba',kind:'shiba',x:12,y:2.5,route:[[5,2.5],[12,2.5,1],[15.5,3],[15.5,8,1],[12.5,8.8],[8,8.8,1],[5,7.5]],route2:[[5,5],[8.5,8.6,1],[13.5,8.5],[13.5,3.5,1],[8,2.4]]},
    {id:'corgi',kind:'corgi',at:'reinforce',door:'edoor',x:16.4,y:7.5,route:[[15.5,7.5],[13.5,9,1],[13.5,3.5,1]]}
  ],
  openCut:['咪嚕撬開膨膨鮪魚罐。鬍鬚先變大。','接著是整隻貓——紙箱被撐成一頂帽子。','「現在，問題不一定比你大。」','解鎖：巨大貓（3）。推得動重物、壓得下開關，但又吵又顯眼。'],
  dyn:function(L,set){
    if(!L.f.theft)return;
    for(let r=1;r<=12;r++)for(let c=1;c<=16;c++){
      if(L.leg[L.base[r*L.w+c]].k!=='floor'||inAny(c,r,K_ISL)||inAny(c,r,K_SAFE))continue;
      set(c,r,'hazard',0);
    }
  },
  init:function(L){L.T.sneeze=4;},
  update:function(L,dt){
    const P=PH.P;
    if(!L.f.crank){
      L.T.sneeze-=dt;
      if(L.T.sneeze<1&&!L.T.sneezeW){L.T.sneezeW=1;PH.UI.cue('哈……哈……',2.5,1.5);}
      if(L.T.sneeze<=0){
        L.T.sneeze=5.2;L.T.sneezeW=0;L.T.sneezeFx=0.5;PH.AU.play('sneeze');PH.FX.poof(2.5,2.3,14,'#dff3ff');
        if(!P.hidden&&U.inRect(P.x,P.y,[1,2,5.2,3])){P.slip=0.55;P.vx=6.5;P.vy=0.4;P.holdT=0;P.holdId=null;PH.UI.once('sneeze','冰箱打噴嚏會把貓吹開。抓準兩次噴嚏之間轉把手。',6);}
      }
    }
    if(L.T.sneezeFx>0)L.T.sneezeFx-=dt;
    if(L.f.theft&&!L.T.h1){L.T.h1=1;PH.UI.say('地板變成湯了！盤子會固定來回漂。K3 貓縫通往出口走廊；門口的杯子把手只有迷你貓鑽得過。',9);}
  },
  objective:function(L){
    const P=PH.P;
    if(PH.S.practice)return L.f.spoon?{t:'過湯匙橋，鑽進洗衣機',x:11.5,y:15.5}:(L.E.bread2.slot?{t:'在麵包後面變巨大，壓下湯匙',x:6,y:16.9}:{t:'練習：變巨大（3），推開麵包',x:3.3,y:15.5});
    if(!L.f.hasHandle)return {t:'找到魚骨把手（迷你貓鑽餅乾罐隧道）',x:3.6,y:4.5};
    if(!L.f.crank)return {t:'引開柴柴，到冰箱轉動魚骨把手',x:3.5,y:2.4};
    if(!L.theft)return {t:'抱走膨膨鮪魚罐',x:2.5,y:2.2};
    if(L.can)return {t:'罐罐被放在地上，記得抱回來',x:L.can.x,y:L.can.y};
    return {t:'帶罐罐回安全紙箱（盤子→K3，或杯柄窄道）',x:2.5,y:11.5};
  },
  // 場景分區：A 出生紙箱（左下，暖光）B 中央餐桌（主要遮擋）C 櫥櫃與餅乾罐隧道 D 冰箱與主罐 E 水槽與毛巾 F 偷罐後的濃湯
  // 所有裝飾都放在牆面、檯面、天花板或實心格子上，不佔走道、不加碰撞
  build:function(B,L){
    const H=PH.GFX.h,T3=H.T3,MT=H.MT,M=H.M,MB=H.MB,WOOD='#805238',CREAM='#F1DFC0',TEAL='#315C53';
    /* ---- D 冰箱與主罐：奶油色圓角老冰箱，略鼓，中間凹槽放罐罐（格子 1..3 × 第 1 列） ---- */
    const fz=MT(CREAM,'plaster');
    B.rbox(3.0,.92,1.0,.2,fz,2.5,1.76,1.5).scale.set(1.02,1,1.04);
    B.rbox(1.0,1.32,1.0,.16,fz,1.5,.66,1.5).scale.set(1,1,1.04);B.rbox(1.0,1.32,1.0,.16,fz,3.5,.66,1.5).scale.set(1,1,1.04);
    B.box(1.0,1.0,.06,M('#3a6d66',{emissive:'#86E0C2',emissiveIntensity:.16}),2.5,.8,1.06).castShadow=false;   // 凹槽內壁：冷青
    B.rbox(1.0,.3,1.0,.04,'#cfd9d6',2.5,.15,1.5);
    for(let i=0;i<4;i++)B.cone(.04,.12+i%2*.06,'#e8f6f4',2.15+i*.24,1.22,1.85,Math.PI);   // 凹槽頂的小冰柱
    [[1.85,.85],[3.15,.85]].forEach(function(q){const f=H.fishMesh(null,M('#F3BC68'),.5);f.position.set(q[0],q[1],2.06);f.rotation.z=Math.PI/2;});
    const fh=H.fishMesh(null,M('#F3BC68'),.6);fh.position.set(2.5,1.42,2.06);
    [2.2,2.8].forEach(function(x){const n=new T3.Mesh(H.GEO.circ,MB('#2b1b2e',.85));n.scale.set(.07,.05,1);n.position.set(x,1.98,2.07);PH.GFX.cur.add(n);});   // 會打噴嚏的「鼻孔」通風口
    B.box(.16,.1,.02,'#E77863',3.4,1.9,2.07);B.box(.12,.12,.02,'#86E0C2',1.6,1.75,2.07);   // 冰箱貼
    [[1.2,1.15],[3.8,1.15],[1.2,1.9],[3.8,1.9]].forEach(function(q){B.cyl(.06,.06,'#5a3d24',q[0],.03,q[1]);});
    B.light('#9fe8d6',.9,4.5,2.5,1.05,2.4);   // 冷青局部光
    B.light('#F6CD79',.8,2.6,2.5,.75,2.05);   // 主罐暖金光
    /* ---- E 水槽與毛巾：木櫃、陶瓷水槽、苔蘚、垂落植物（格子 11..12 × 第 1 列） ---- */
    B.rbox(2.0,.86,.98,.05,MT(WOOD,'wood'),12,.45,1.5);B.rbox(2.04,.12,1.04,.04,MT(CREAM,'wood'),12,.94,1.5);
    [11.5,12.5].forEach(function(x){B.rbox(.8,.56,.05,.025,MT('#9a6648','wood'),x,.44,2.0).rotation.z=(x>12?.02:-.015);const f=H.fishMesh(null,M('#F3BC68'),.32);f.position.set(x+.22,.6,2.035);});
    B.rbox(1.3,.2,.74,.09,'#eef0ea',12,1.06,1.5);
    const wtr=new T3.Mesh(H.GEO.plane,M('#3d6b61',{roughness:.4}));wtr.rotation.x=-Math.PI/2;wtr.scale.set(1.05,.52,1);wtr.position.set(12,1.13,1.5);PH.GFX.cur.add(wtr);
    B.cyl(.035,.42,'#c9a24a',12,1.3,1.12);B.cyl(.03,.3,'#c9a24a',12,1.5,1.25,Math.PI/2);B.ball(.05,.05,.05,'#E77863',11.8,1.2,1.12);
    [[11.3,1.15],[12.7,1.18],[11.4,1.85],[12.65,1.82]].forEach(function(q,i){B.ball(.09+i%2*.03,.035,.07,i%2?'#6E8D55':'#5d7d48',q[0],1.15,q[1]);});   // 苔蘚
    B.hanger(12,2.25,1.55,.95);
    /* ---- B 中央餐桌：主要的視線遮擋；桌腳略彎，桌巾垂到一半，桌下留給迷你貓（格子 7..10 × 4..6） ---- */
    B.rbox(4.0,.12,3.0,.05,MT(WOOD,'wood'),9,.56,5.5);
    const clothM=MT('#ffffff','cloth',{side:T3.DoubleSide});
    const top=new T3.Mesh(H.GEO.plane,clothM);top.rotation.x=-Math.PI/2;top.scale.set(3.9,2.9,1);top.position.set(9,.625,5.5);top.receiveShadow=true;PH.GFX.cur.add(top);
    [4.05,6.95].forEach(function(z){B.box(3.9,.25,.02,clothM,9,.5,z).castShadow=true;B.box(3.9,.03,.025,'#E77863',9,.39,z);});
    [7.05,10.95].forEach(function(x){B.box(.02,.16,2.9,clothM,x,.545,5.5);});
    [[7.3,4.3],[10.7,4.3],[7.3,6.7],[10.7,6.7]].forEach(function(q){
      const sx=q[0]<9?-1:1,sz=q[1]<5.5?-1:1;
      B.cyl(.06,.28,MT(WOOD,'wood'),q[0],.37,q[1],sz*.12,0,-sx*.12);B.cyl(.055,.26,MT(WOOD,'wood'),q[0]+sx*.03,.13,q[1]+sz*.03,-sz*.15,0,sx*.15);B.ball(.07,.04,.07,'#5a3d24',q[0]+sx*.05,.02,q[1]+sz*.05);
    });
    B.cyl(.3,.03,'#F1DFC0',8.2,.645,4.6);B.cyl(.3,.03,'#F1DFC0',9.6,.645,5.6);B.ball(.13,.13,.13,'#D99556',8.2,.76,4.6);B.cyl(.12,.14,'#3d6b61',9,.7,5);
    B.rug(9,5.5,2.1,'#2f5550','#3d6b61');
    B.cyl(.012,1.0,'#3b2a22',9,2.7,5.5);B.lantern(9,2.1,5.5,'#F3BC68');
    /* ---- C 櫥櫃上的餅乾罐、牆邊的小盆栽 ---- */
    const jar=new T3.Mesh(H.GEO.cyl,PH.GFX.std({color:'#dff3ee',transparent:true,opacity:.35,roughness:.3,depthWrite:false}));jar.scale.set(.24,.4,.24);jar.position.set(1.6,1.2,3.5);PH.GFX.cur.add(jar);
    for(let i=0;i<4;i++)B.cyl(.12,.03,'#c98a4f',1.6+(i%2-.5)*.06,1.05+i*.07,3.5,.3*(i%2?1:-1));
    B.herb(2.6,1.0,6.5,1);B.herb(5.3,1.0,1.45,1.1);B.herb(10.2,1.0,1.4,.9,'#3d6b61');B.herb(14.6,1.0,10.5,1);
    /* ---- 牆上：夜窗（光片只落到檯面）、掛鍋、照片、時鐘、旗串 ---- */
    [7,14].forEach(function(x){
      B.rbox(1.7,1.1,.08,.03,MT(WOOD,'wood'),x,2.2,1.04);B.box(1.5,.92,.05,'#1c3f3c',x,2.2,1.07).castShadow=false;
      B.box(.05,.92,.06,MT(WOOD,'wood'),x,2.2,1.08);B.box(1.5,.05,.06,MT(WOOD,'wood'),x,2.2,1.08);
      B.glowBall(x+.45,2.45,1.1,.07,'#F1DFC0');
      B.shaftAt(x,1.0,1.75,.75,1.6,'#bfe8dc',.05);
    });
    B.cyl(.02,2.6,'#c9a24a',5.6,1.95,1.1,0,0,Math.PI/2);
    [[4.6,'#c4704f'],[5.3,'#a85a3c'],[6.1,'#c4704f']].forEach(function(q,i){B.cyl(.012,.18,'#3b2a22',q[0],1.86,1.1);B.cyl(.16-i*.02,.16,q[1],q[0],1.68,1.12);});
    B.photo(1.03,1.7,8,0);B.photo(16.97,1.7,4,Math.PI);B.clock(16.97,2.4,10.5,Math.PI);
    B.bunting(4.5,1.15,16.5,1.15,2.85);
    /* ---- 天花板木樑＋沿牆頂的藤蔓 ---- */
    [3.5,7.5,11.5].forEach(function(z){B.beam(.6,z,17.4,z,3.15);});
    B.vine(4,1.1,17,1.1,3.05,3);B.vine(1.1,3,1.1,12.5,3.05,5);B.vine(1,9.5,6,9.5,3.25,9);B.vine(16.9,2,16.9,12,3.05,13);
    /* ---- A 出生紙箱區：小布毯、魚骨塗鴉、暖色壁燈 ---- */
    B.cloth(2.5,11.5,1.6,1.3,'fishrug','#ffffff',.08);
    B.box(.06,.06,.32,'#3b2a22',2.0,1.95,10.16);B.lantern(2.0,1.72,10.32,'#F3BC68');
    [[3.6,1.25],[4.4,1.45]].forEach(function(q){const f=H.fishMesh(null,MB('#F1DFC0',.75),.9);f.position.set(q[0],q[1],10.012);});
    /* ---- 東門上方的警示燈：偷罐後才亮、閃動 ---- */
    const al=B.glowBall(16.78,2.15,7.5,.12,'#E77863');
    PH.GFX.anim.push(function(t){const on=!!PH.L&&PH.L.theft;al.visible=on;if(on)al.scale.setScalar(1+(PH.opt.flash?0:Math.abs(Math.sin(t*4))*.4));});
    /* ---- 練習區：洗衣機門口 ---- */
    B.rbox(.9,1.1,.9,.12,MT(CREAM,'plaster'),11.5,.55,16.5);B.torus(.3,.06,'#9fb7b2',11.02,.55,15.5,0,Math.PI/2);
    B.sign('洗衣機',11.5,1.5,14.06,0,1.2,.36,TEAL,CREAM);
    B.stars(9,9,60);
    B.motes(9,5.5,4.5,3.5,2,24,'#F3BC68','dust',.7);   // 吊燈下飄的灰塵
  },
  checks:[
    {name:'普通貓走得到冰箱前',form:'normal',from:[2.5,11.5],to:[2.5,2.45],expect:true},
    {name:'普通貓拿不到把手',form:'normal',from:[2.5,11.5],to:[1.5,4.5],expect:false},
    {name:'迷你貓拿得到把手',form:'mini',from:[2.5,11.5],to:[1.5,4.5],expect:true},
    {name:'偷罐後冰箱島走不到餐桌島（要搭盤子或 K2）',flags:['theft'],form:'normal',from:[2.5,2.45],to:[6.5,3.5],expect:false},
    {name:'偷罐後水槽島接餐桌島',flags:['theft'],form:'normal',from:[11.5,2.5],to:[6.5,3.5],expect:true},
    {name:'封鎖後門口只剩迷你通道',flags:['theft','lockdown'],form:'normal',from:[7.5,11.5],to:[2.5,11.5],expect:false},
    {name:'封鎖後迷你貓鑽得過杯柄',flags:['theft','lockdown'],form:'mini',from:[7.5,11.5],to:[2.5,11.5],expect:true},
    {name:'K3 出口接安全紙箱',flags:['theft','lockdown'],form:'normal',from:[3.5,10.5],to:[2.5,11.5],expect:true},
    {name:'練習區關著',form:'mini',from:[2.5,11.5],to:[2.5,15.5],expect:false},
    {name:'練習區：麵包擋路',flags:['practice'],form:'normal',from:[2.5,11.5],to:[5.5,15.5],expect:false},
    {name:'練習區：湯匙橋接洗衣機',flags:['practice','spoon'],slots:{bread2:1},form:'normal',from:[2.5,11.5],to:[11.5,15.5],expect:true}
  ]
});

/* ===================== 第二關：洗衣機裡的海底宇宙 ===================== */
PH.defLevel({
  id:'laundry',bgm:'laundry',title:'第二關',name:'洗衣機裡的海底宇宙',size:[22,21],next:'museum',
  reward:'liquid',canName:'流心鮭魚罐',trouble:'scent',coreR:3.4,cpTheft:[6.6,5.5],ambient:{period:11,on:6},
  lockMsg:'秩序局廣播：金庫失竊！脫水程序啟動，拖把犬出動。',fallMsg:'噗通！被水流沖回最近的浮台。',
  // 美術：靛藍水色、奶白泡泡、柔紫襪子礁、暖色安全燈
  pal:{sky:'#0d1636',sky2:'#2c4c86',fog:'#182a52',fogNear:15,fogFar:48,wall:'#3d5a96',trim:'#F1DFC0',cap:'#F1DFC0',floor:['#e9dcc0','#ddd0b4','#b4c9de','#a6bdd6','#5a86c4'],block:'#b49ad6',top:'#F1DFC0',blockTex:'plaster',liquid:'#2c5aa0',liquidY:-0.32},
  mood:{hemi:['#c9d8ff','#2a3c74',0.62],sun:['#dfe8ff',0.36,[6,16,4]],amb:'#1d2c58',ambI:0.45},
  ops:[['~',1,1,20,15],['H',5,1,10,4],['.',6,2,9,3],['f',7,4,7,4],['.',6,5,9,6],['.',4,6,5,6],['.',1,6,3,11],
    ['H',15,1,20,4],[',',16,2,19,3],[',',17,4,17,4],['.',15,5,19,6],
    ['.',10,8,13,10],['Q',12,8,13,8],['.',10,11,10,11],['.',5,12,11,14],['w',12,12,13,14],['.',14,12,19,14],['.',18,8,19,11],['w',18,11,19,11],
    [',',6,15,6,15],[',',5,16,15,19],['H',10,16,10,19]],
  legend:{H:{k:'solid',h:2.4,m:'block',col:'#d9dfec',top:'#b4bfd6',tex:'tin'},f:{k:'gap',h:2.4,lo:0.3,m:'gapblock',col:'#8f9fc2'},
    Q:{k:'solid',h:1.1,m:'block',col:'#c99a62',top:'#F1DFC0',tex:'wood'}},
  start:{x:6.5,y:13.5,box:'home'},
  ents:[
    {t:'box',id:'home',x:6.5,y:13.5,safe:1,finish:1},
    {t:'anchor',id:'W1a',x:10.4,y:9.5,pair:'W1b',name:'籃筐背'},
    {t:'anchor',id:'W1b',x:3.4,y:9.5,pair:'W1a',name:'襪子礁'},
    {t:'anchor',id:'W2a',x:19.5,y:10.5,pair:'W2b',name:'洗衣精瓶',follow:['bottle',1,0.5],on:'bottle',offMsg:'瓶子還沒推到卡位，離控制室太遠。'},
    {t:'anchor',id:'W2b',x:15.5,y:6.5,pair:'W2a',name:'控制室外'},
    {t:'anchor',id:'W3a',x:9.4,y:5.5,pair:'W3b',name:'金庫側'},
    {t:'anchor',id:'W3b',x:8.5,y:12.5,pair:'W3a',name:'出口碼頭'},
    {t:'push',id:'bottle',slots:[[15,13],[18,13],[18,10]],form:'giant',h:1.3,model:'bottle',label:'沿滑軌推洗衣精瓶',flags:{2:'bottle'}},
    {t:'sw',id:'dry',x:17.5,y:2.4,label:'操作乾燥開關',hold:1.5,flag:'bridge',model:'lever',snd:'crank'},
    {t:'gate',id:'sockbridge',tiles:[[4,6],[5,6]],open:'bridge',close:'stage2',k:'hazard',model:'socks'},
    {t:'gate',id:'plank',tiles:[[10,11]],close:'stage3',k:'hazard',model:'plank'},
    {t:'chute',id:'chute',x:19.5,y:6.5,to:[19.5,8.6],label:'滑下洗衣槽'},
    {t:'ped',id:'ped',x:8.5,y:2.5,hold:0.8},
    {t:'mover',id:'sockboat',pts:[[9.4,9.5],[4.6,9.5]],speed:1.5,wait:2.4,r:0.62,model:'sock'},
    {t:'mover',id:'lidboat',pts:[[7.5,7.5],[8.5,8.5],[9.4,8.5]],speed:1.3,wait:2.2,r:0.62,on:'stage2',model:'lidboat'},
    {t:'mover',id:'plankboat',pts:[[10.5,11.5],[8.5,11.5]],speed:1.1,wait:2.6,r:0.62,on:'stage3',model:'toast'},
    {t:'wind',id:'bubble',from:[13.5,9.5],to:[18.5,8.6],period:7,dur:3},
    {t:'soap',id:'soap',x:11.5,y:10.5,bx:11.5,by:9.2},
    {t:'toy',id:'duck',x:16.5,y:13.6},
    {t:'item',id:'i_sticker',x:2.5,y:6.5,kind:'sticker'},
    {t:'item',id:'i_fish',x:15.5,y:5.5,kind:'fish'},
    {t:'item',id:'sc_l',x:19.5,y:2.5,kind:'smallcan',name:'普通小罐'},
    {t:'item',id:'bowl_laundry',x:1.5,y:7.5,kind:'bowl',name:'空餐碗'},
    {t:'item',id:'c_laundry',x:1.5,y:11.5,kind:'collect',name:'襪子國王徽章'},
    {t:'door',id:'d1',x:19.95,y:13.5,ry:Math.PI},
    {t:'gate',id:'pgate',tiles:[[6,15]],open:'practice',k:'hazard',model:'plank'},
    {t:'pipe',id:'teapot',a:[9.5,17.5],b:[11.5,17.5],model:'teapot'},
    {t:'exit',id:'next',x:14.5,y:17.5,label:'順著水管流走（前往下一關）'}
  ],
  dogs:[
    {id:'nosey',kind:'nose',x:18.5,y:9,route:[[18.5,9,1],[18.5,13.4],[15,12.6,1],[18.5,13.4]],route2:[[10.5,13],[10.5,9.5,1],[7.5,13,1],[15.5,13.4]]},
    {id:'captain',kind:'captain',x:2.5,y:10.5,route:[[2.5,10.5]]},
    {id:'mop',kind:'mop',at:'lockdown',door:'d1',x:19.4,y:13.5,route:[[15.5,13.5],[8.5,13.5,1],[10.5,9.5,1]]}
  ],
  openCut:['咪嚕打開流心鮭魚罐。','腳還留在原地，身體先滑進了碗裡，尾巴掛在碗邊。','解鎖：液體貓（4）。可以流進指定的管線與窄口；海綿會把牠吸住。'],
  onFlag:function(L,k,v){
    if(!v)return;
    if(k==='bottle'){PH.UI.say('瓶子卡進卡位了！瓶身上的縫點現在連得到控制室外。',6);W.checkpoint('bottle',19.5,12.5);}
    if(k==='bridge'){PH.UI.say('乾燥開關啟動——襪子橋搭到金庫前了。金庫濾網只有迷你貓鑽得過。',7);PH.AU.play('unlock');}
    if(k==='stage2')PH.UI.say('脫水第二段：襪子橋被甩走了！鍋蓋浮台開始在金庫外和洗衣籃之間來回。',7);
    if(k==='stage3')PH.UI.say('脫水第三段：木板漂走了，改成來回漂的浮台。水流方向也變了。',7);
  },
  onTheft:function(L){L.T.stage=30;},
  update:function(L,dt){
    if(!L.theft)return;
    if(!L.f.stage3){
      L.T.stage-=dt;
      if(L.T.stage<4&&!L.T.stageW){L.T.stageW=1;PH.UI.cue('轟隆隆……脫水要換段了',10,8);PH.AU.play('rumble');}
      if(L.T.stage<=0){L.T.stage=30;L.T.stageW=0;W.set(L.f.stage2?'stage3':'stage2');PH.FX.shake(6);}
    }
  },
  objective:function(L){
    const b=L.E.bottle;
    if(PH.S.practice)return {t:'練習：變成液體貓（4），流進茶壺、從壺嘴出來',x:PH.P.x<10?9.5:14.5,y:17.5};
    if(!L.f.bottle)return {t:'變巨大（3），把洗衣精瓶沿滑軌推到卡位',x:b.px,y:b.py};
    if(!L.f.bridge)return PH.P.y>7?{t:'從瓶子的縫點畫貓縫到控制室外',x:L.E.W2a.x,y:L.E.W2a.y}:{t:'進控制室操作乾燥開關',x:17.5,y:2.4};
    if(!L.theft)return PH.P.x<6&&PH.P.y>5?{t:'走襪子橋，縮小鑽過濾網拿罐罐',x:7.5,y:4.5}:{t:'到襪子礁（籃筐背的貓縫或襪子船）',x:3.4,y:9.5};
    if(L.can)return {t:'罐罐被放在地上，記得抱回來',x:L.can.x,y:L.can.y};
    return {t:'脫水中！帶流心鮭魚罐回安全紙箱',x:6.5,y:13.5};
  },
  build:function(B,L){
    B.cyl(1.9,.4,'#b9c9d4',8,2.6,2.5,0,0,Math.PI/2);B.torus(1.5,.18,'#8fa3b0',8,1.4,4.06);
    B.sign('滾筒金庫',8,2.9,4.08,0,1.8,.4,'#16425b','#dff6ff');B.sign('脫水控制室',17.5,2.9,4.08,0,2,.4,'#16425b','#ffd23f');
    [[2,7,'#c9a8e6'],[3,8.5,'#E77863'],[1.6,9.6,'#a58fd0'],[4.4,11,'#d8b8f0']].forEach(function(q){B.ball(.5,.22,.32,q[2],q[0],.2,q[1]);});
    B.box(1.9,.5,.9,'#f1cf8e',13,1.35,8.5).castShadow=false;
    for(let i=0;i<16;i++){const x=1.5+(i*7.3)%19,z=1.5+(i*4.9)%13;B.bubble(x,1.2+i%4*.7,z,.18+i%3*.1);}
    B.lantern(6.5,1.6,12.2,'#F3BC68');B.lantern(15.2,1.6,12.2,'#F3BC68');
    B.bunting(5,12.05,19,12.05,2.1);
    B.shaft(11,9,2.4,5,'#bcd2ff');B.shaft(4,13,2,5,'#bcd2ff');
    B.motes(11,10,20,18,3.2,60,'#eef2ff','rise');   // 奶白泡泡往上飄
    B.motes(11,10,18,16,2.4,30,'#c9a8e6','dust');
    B.cyl(.7,.9,'#fff6e3',10.5,.45,17.5);B.cone(.25,.7,'#fff6e3',11.3,.6,17.5,0,0,-1.2);B.torus(.3,.07,'#fff6e3',9.6,.5,17.5,Math.PI/2,0);
    B.rock(1.2,13.6,1.2,'#8f7ab8');B.rock(20.3,7,1.5,'#8f7ab8');B.rock(12,1.6,1.3,'#7a68a8');   // 柔紫襪子礁
  },
  checks:[
    {name:'安全碼頭走得到滑軌',form:'normal',from:[6.5,13.5],to:[16.5,12.5],expect:true},
    {name:'安全碼頭走得到洗衣籃',form:'normal',from:[6.5,13.5],to:[10.5,9.5],expect:true},
    {name:'走不到控制室外',form:'mini',from:[6.5,13.5],to:[15.5,6.5],expect:false},
    {name:'控制室外進得了控制室',form:'normal',from:[15.5,6.5],to:[17.5,2.5],expect:true},
    {name:'沒開橋到不了金庫前',form:'mini',from:[2.5,8.5],to:[7.5,5.5],expect:false},
    {name:'開橋後礁島接金庫前',flags:['bridge'],form:'normal',from:[2.5,8.5],to:[7.5,5.5],expect:true},
    {name:'濾網只有迷你貓能過',flags:['bridge'],form:'normal',from:[7.5,5.5],to:[8.5,2.9],expect:false},
    {name:'迷你貓進得了金庫',flags:['bridge'],form:'mini',from:[7.5,5.5],to:[8.5,2.9],expect:true},
    {name:'第三段木板漂走',flags:['stage3'],form:'normal',from:[10.5,9.5],to:[6.5,13.5],expect:false},
    {name:'瓶子卡位後東岸仍可通行',slots:{bottle:2},form:'normal',from:[16.5,13.5],to:[19.5,9.5],expect:true}
  ]
});
})();

;
/* ===== js/levels2.js ===== */
/* 關卡資料（下）：第三關博物館、第四關天空市場、最終關罐頭月亮、月亮消氣逃亡 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,W=PH.World;

/* ===================== 第三關：禁止做夢的博物館 ===================== */
PH.defLevel({
  id:'museum',bgm:'museum',title:'第三關',name:'禁止做夢的博物館',size:[22,21],next:'market',
  reward:'shadow',canName:'午夜墨魚罐',trouble:'glow',coreR:99,cpTheft:[11.5,2.6],
  lockMsg:'秩序局廣播：展櫃失竊！所有夢境甦醒，探照燈改掃主通道。',
  // 美術：深藍綠牆面、舊木與黃銅、琥珀展櫃、局部紫色夢境光
  pal:{sky:'#0c171c',sky2:'#1f3d44',fog:'#122428',fogNear:12,fogFar:40,wall:'#24474d',trim:'#6b4430',cap:'#c9a24a',floor:['#6a4a34','#74523a','#4f4258','#594a62'],block:'#6b4430',top:'#c9a24a'},
  mood:{hemi:['#a6cccc','#1a2e32',0.6],sun:['#c9b8ff',0.3,[10,14,3]],amb:'#1b3236',ambI:0.55,dark:true},
  ops:[['.',8,1,18,3],['P',11,1,11,1],['.',8,4,8,4],['.',18,4,18,4],['.',1,5,20,8],['L',16,5,16,7],
    [',',1,10,4,12],[',',6,10,9,12],['.',8,9,8,9],[',',12,10,20,12],['.',18,9,18,9],[',',20,13,20,13],[',',1,14,20,15],[',',2,13,2,13],
    [',',5,16,5,16],[',',1,17,12,19],['%',7,17,7,19]],
  legend:{L:{k:'solid',h:0.55,m:'block',col:'#7a3a3a',top:'#c9a24a'},P:{k:'solid',h:0.8,m:'block',col:'#2e3a3c',top:'#c9a24a',tex:'stone'}},
  shade:[[4,17,10,19]],
  start:{x:2.5,y:11.5,box:'home',yaw:0},
  ents:[
    {t:'box',id:'home',x:2.5,y:11.5,safe:1,finish:1},
    {t:'anchor',id:'M1a',x:4.4,y:10.5,pair:'M1b',name:'寄物櫃'},
    {t:'anchor',id:'M1b',x:6.6,y:10.5,pair:'M1a',name:'維修間'},
    {t:'anchor',id:'M2a',x:6.5,y:5.5,pair:'M2b',name:'公車站牌'},
    {t:'anchor',id:'M2b',x:13.4,y:5.5,pair:'M2a',name:'考卷架'},
    {t:'anchor',id:'M3a',x:15.4,y:5.5,pair:'M3b',name:'展櫃外'},
    {t:'anchor',id:'M3b',x:17.6,y:7.5,pair:'M3a',name:'害羞門前'},
    {t:'pipe',id:'pipeA',a:[4.5,11.5],b:[6.5,11.5]},
    {t:'pipe',id:'pipeC',a:[13.5,8.5],b:[13.5,10.5]},
    {t:'sw',id:'sponge',x:7.5,y:12.4,label:'關掉海綿阻擋裝置',hold:1.2,flag:'sponge',model:'lever',snd:'crank'},
    {t:'gate',id:'gSponge',tiles:[[8,9]],open:'sponge',close:'lockdown',h:2.2,model:'sponge'},
    {t:'gate',id:'gW',tiles:[[8,4]],open:'theft',h:2.4,model:'shutter'},
    {t:'gate',id:'gE',tiles:[[18,4]],close:'lockdown',h:2.4,model:'shutter'},
    {t:'gate',id:'turn',tiles:[[16,8]],close:'lockdown',h:0.55,dp:1,model:'rail'},
    {t:'gate',id:'pA',tiles:[[14,5],[14,7]],base:1,cycle:{on:'lockdown',period:5,from:0,to:2.5},h:1.8,model:'panel'},
    {t:'gate',id:'pB',tiles:[[14,6]],base:1,cycle:{on:'lockdown',period:5,from:2.5,to:5},h:1.8,model:'panel'},
    {t:'gate',id:'pC',tiles:[[14,8]],cycle:{on:'lockdown',period:5,from:2.5,to:5},h:1.8,model:'panel'},
    {t:'shy',id:'shy',flag:'shy',zone:[17,7,19.99,8.99],dir:[0,1],tiles:[[18,9]]},
    {t:'gate',id:'gShy',tiles:[[18,9]],open:'shy',h:2.2,model:'shydoor'},
    {t:'gate',id:'gBack',tiles:[[2,13]],open:'backdoor',h:2.2,model:'door'},
    {t:'zone',id:'zBack',rect:[1,14,3.99,15.99],flag:'backdoor',say:'從走廊這一側推開了寄物處的後門。'},
    {t:'light',id:'spot1',mx:18.6,my:2.5,pts:[[9.5,2.5],[17.3,2.5]],r:1.25,period:8,off:'lockdown'},
    {t:'light',id:'spot2',mx:10.3,my:5.2,pts:[[10.0,7],[10.6,7]],r:2.0,period:4,on:'lockdown'},
    {t:'push',id:'board',slots:[[14,3],[14,2]],form:'any',h:1.9,model:'board',label:'推動遮光板'},
    {t:'ped',id:'ped',x:11.5,y:1.5,fx:11.5,fy:2.45,hold:0.8},
    {t:'mover',id:'bus',pts:[[3.5,7.5],[13.2,7.5]],speed:1.7,wait:3,r:0.75,on:'lockdown',park:1,hide:1,model:'bus',name:'夢境公車'},
    {t:'plant',id:'pl1',x:5.5,y:5.5},{t:'plant',id:'pl2',x:10.5,y:8.5},{t:'plant',id:'pl3',x:19.5,y:8.5},{t:'plant',id:'pl4',x:15.5,y:8.5},
    {t:'item',id:'i_furball',x:3.5,y:5.5,kind:'furball'},
    {t:'item',id:'i_sticker2',x:12.5,y:11.5,kind:'sticker'},
    {t:'item',id:'sc_m',x:17.5,y:1.5,kind:'smallcan',name:'普通小罐'},
    {t:'item',id:'c_museum',x:1.5,y:8.5,kind:'collect',name:'忘記寫名字的學生證'},
    {t:'item',id:'bowl_museum',x:19.5,y:11.5,kind:'bowl',name:'空餐碗'},
    {t:'door',id:'wdoor',x:1.05,y:6.5,ry:0},
    {t:'gate',id:'pgate',tiles:[[5,16]],open:'practice',h:2.2,model:'door'},
    {t:'exit',id:'next',x:11.5,y:18.5,label:'鑽進通風口（前往下一關）'}
  ],
  dogs:[
    {id:'poodle',kind:'poodle',x:19,y:6.5,route:[[19,6.5,1],[17.5,8.5],[15,8.3],[9.5,6.5,1],[4.5,6.5,1],[9.5,6.5],[15,8.3],[17.5,8.5]],route2:[[19,6,1],[17.5,6.2],[19.5,7.6,1]]},
    {id:'guard',kind:'shiba',at:'lockdown',door:'wdoor',x:1.5,y:6.5,guardExit:1,route:[[3.5,6.5,1],[9,5.6],[12.5,8.3,1],[7.5,5.5]]}
  ],
  openCut:['咪嚕打開午夜墨魚罐。','牠的影子伸了個懶腰，自己走掉了。','咪嚕一把拉住它——結果被影子拉進了地面。','解鎖：影子貓（5）。只能走連在一起的陰影，強光會把牠逼出來，也摸不到實體機關。'],
  onTheft:function(L){W.lockdown();PH.UI.say('夢境甦醒了！西側捲門打開。搭夢境公車穿過探照燈，趁考卷翻頁通過。',8);},
  objective:function(L){
    const P=PH.P;
    if(PH.S.practice)return {t:'練習：站進陰影變成影子貓（5），穿過光柵欄',x:P.x<7?7.5:11.5,y:18.5};
    if(!L.f.sponge){
      if(P.x<5&&P.y>9&&P.y<13)return {t:'變成液體貓（4）流進維修管，或用寄物櫃的貓縫',x:4.5,y:11.5};
      return {t:'關掉海綿阻擋裝置',x:7.5,y:12.4};
    }
    if(!L.theft){
      if(P.y>8.99&&P.x<10)return {t:'從維修間的門進展廳',x:8.5,y:9.5};
      if(!L.E.board.slot)return P.y<4?{t:'趁光束掃到另一邊，推動遮光板',x:14.5,y:3.5}:{t:'用盆栽躲過燈泡貴賓，從東側入口進展間',x:18.5,y:4.5};
      return {t:'在遮光板的暗處拿走午夜墨魚罐',x:11.5,y:2.3};
    }
    if(P.y<4.99&&P.x<19)return {t:'從西側捲門離開展間',x:8.5,y:4.5};
    if(P.y<9&&P.x<14)return {t:'搭夢境公車穿過探照燈（或走液體維修管）',x:L.E.bus.x,y:L.E.bus.y};
    if(P.y<9&&P.x<16)return {t:'用展櫃外的貓縫到害羞門前',x:15.4,y:5.5};
    if(P.y<9)return {t:'背對害羞門站兩秒，等它偷偷打開',x:18.5,y:8.5};
    if(P.y<13&&P.x>11)return {t:'沿走廊繞回寄物處',x:20.5,y:13.5};
    return {t:'帶午夜墨魚罐回寄物處紙箱',x:2.5,y:11.5};
  },
  build:function(B,L){
    B.sign('禁止做夢',10.5,2.6,4.06,0,2.4,.5,'#2a2140','#ffd23f');
    B.sign('考卷展區',12,2.5,4.98,Math.PI,2,.4,'#2a2140','#e8e0ff');
    B.sign('寄物處',2.5,2.3,9.06,0,1.4,.4,'#2a2140','#e8e0ff');
    B.cyl(.07,1.6,'#c9a24a',6.9,.8,5.15);B.sign('站牌',6.9,1.5,5.2,0,.6,.3,'#ffd23f','#2a2140');
    [[3,5.03],[6,5.03],[15.5,8.97],[19,5.03]].forEach(function(q,i){B.box(1.2,.9,.06,['#ff8fa3','#7fd0e6','#ffd23f','#8fc3b4'][i],q[0],1.7,q[1]);B.box(1.34,1.04,.04,'#c9a24a',q[0],1.7,q[1]+(q[1]<6?-.02:.02));});
    B.lantern(4,2.2,6.5,'#F3BC68');B.lantern(12,2.2,6.5,'#F3BC68');B.lantern(19,2.2,6.5,'#F3BC68');B.lantern(2.5,1.8,10.6,'#F3BC68');B.lantern(16,1.8,11,'#F3BC68');
    B.shaft(11.5,2.2,1.3,3,'#b39ae0');
    // 琥珀展櫃的光（自發光，不加點光源）＋局部紫色夢境亮點
    [[3,5.03],[6,5.03],[19,5.03]].forEach(function(q){B.glowBall(q[0],2.35,q[1]+.12,.06,'#F3BC68');});
    B.motes(11,8,18,10,2.6,40,'#b39ae0','spark');B.motes(11.5,3,4,3,2,14,'#F3BC68','dust');
    B.vine(1.1,5,1.1,13,3.0,21);B.vine(20.9,5,20.9,13,3.0,22);
    [[1.6,10.4],[1.6,12.5],[3.4,12.5]].forEach(function(q){B.rbox(.7,1.5,.5,.06,B.mat('#4a6a6e','tin'),q[0],.75,q[1]);});
    B.rug(11.5,2.6,1.2,'#7a3a3a','#c9a24a');
    for(let i=0;i<4;i++)B.box(.5,.04,.36,'#f3ead2',9.4+i*1.1,.03,5.5+(i%2)*.5,0,i*.5,0);
    B.bunting(1,14.05,20,14.05,2.3);
  },
  checks:[
    {name:'寄物處被封死',form:'normal',from:[2.5,11.5],to:[8.5,8.5],expect:false},
    {name:'關掉海綿後進得了展間',flags:['sponge'],form:'normal',from:[7.5,11.5],to:[18.5,2.5],expect:true},
    {name:'遮光板推開後走得到罐台前',flags:['sponge'],slots:{board:1},form:'normal',from:[18.5,2.5],to:[11.5,2.45],expect:true},
    {name:'偷罐後西側捲門可走',flags:['sponge','theft','lockdown'],form:'normal',from:[11.5,2.45],to:[8.5,5.5],expect:true},
    {name:'封鎖後閘門擋住',flags:['sponge','theft','lockdown'],form:'normal',from:[15.5,5.5],to:[17.6,7.5],expect:false},
    {name:'害羞門開了才到側廊',flags:['theft','lockdown','shy'],form:'normal',from:[17.6,7.5],to:[18.5,10.5],expect:true},
    {name:'側廊繞回紙箱',flags:['theft','lockdown','backdoor'],form:'normal',from:[18.5,10.5],to:[2.5,11.5],expect:true},
    {name:'練習區光柵欄只有影子能過',flags:['practice','backdoor'],form:'normal',from:[2.5,18.5],to:[11.5,18.5],expect:false},
    {name:'影子貓穿過光柵欄',flags:['practice'],form:'shadow',from:[5.5,18.5],to:[9.5,18.5],expect:true}
  ]
});

/* ===================== 第四關：倒著下雨的天空市場 ===================== */
PH.defLevel({
  id:'market',bgm:'market',title:'第四關',name:'倒著下雨的天空市場',size:[24,21],next:'moon',
  reward:'echo',canName:'回音飛魚罐',trouble:'walk',coreR:99,cpTheft:[12,3],exitRoute:[[18.5,14.6,1],[17.6,17,1]],exitR:6,
  lockMsg:'收攤鐘響了！市場開始打烊折疊，三秒後拉起封鎖線。',
  // 美術：青綠與奶油色攤位、暖色布旗、倒落雨線、漂浮雲塊；童話木造，不做寫實城市
  pal:{sky:'#f0b07a',sky2:'#4f8a84',fog:'#e2b08c',fogNear:22,fogFar:64,wall:'#F1DFC0',trim:'#3d6b61',cap:'#F3BC68',floor:['#e0c48e','#d6b57c','#a9cfc0','#98c2b3'],block:'#3d8a7a',top:'#F1DFC0'},
  mood:{hemi:['#ffe2c0','#3d6b61',0.56],sun:['#ffe0a8',0.42,[4,12,14]],amb:'#2c4f49',ambI:0.22},   // 實測：原本整片過曝
  ops:[['.',8,7,15,12],['.',11,5,12,6],['c',10,5,10,6],['.',8,1,15,4],['P',11,1,12,1],
    ['.',1,6,6,11],['.',7,8,7,9],[',',1,3,3,4],[',',2,5,2,5],
    ['.',17,6,22,12],['.',16,9,16,10],['%',20,6,20,12],
    ['.',1,13,6,19],['.',7,14,8,14],['.',8,13,8,13],['c',2,15,5,18],[',',3,16,4,17],[',',8,17,8,17],[',',7,17,7,17],
    [',',10,14,13,17],['.',11,13,12,13],['.',15,13,15,14],['.',16,14,16,14],['.',17,14,22,18],[',',19,16,22,18]],
  legend:{'#':{k:'solid',h:1.5,m:'cloudwall'},c:{k:'gap',h:0.9,lo:0.32,m:'gapblock',col:'#805238'},P:{k:'solid',h:0.9,m:'block',col:'#3d6b61',top:'#F3BC68'}},
  shade:[[18,6,22,12]],
  start:{x:11.5,y:16.5,box:'home'},
  ents:[
    {t:'box',id:'home',x:11.5,y:16.5,safe:1},
    {t:'box',id:'ferry',x:21.5,y:17.5,safe:1,finish:1},
    {t:'anchor',id:'S1a',x:5.5,y:14.5,pair:'S1b',name:'抽屜側'},
    {t:'anchor',id:'S1b',x:8.5,y:9.5,pair:'S1a',name:'中央廣場'},
    {t:'anchor',id:'S2a',x:5.5,y:6.5,pair:'S2b',name:'天平卡位',on:'scale',offMsg:'天平還沒壓下去，這個縫點被攤位擋住。'},
    {t:'anchor',id:'S2b',x:8.5,y:3.5,pair:'S2a',name:'交換所外'},
    {t:'anchor',id:'S3a',x:21.5,y:11.5,pair:'S3b',name:'影魚終站'},
    {t:'anchor',id:'S3b',x:18.5,y:15.5,pair:'S3a',name:'碼頭'},
    {t:'item',id:'t1',x:2.5,y:3.5,kind:'ticket',name:'魚骨票（天平攤）'},
    {t:'item',id:'t2',x:21.5,y:7.5,kind:'ticket',name:'魚骨票（影魚步道）'},
    {t:'item',id:'t3',x:3.5,y:16.5,kind:'ticket',name:'魚骨票（收銀抽屜）'},
    {t:'plate',id:'scale',x:4,y:9,r:1.0,form:'giant',flag:'scale',say:'天平壓下去了！攤位升起，露出魚骨票的小間和新的縫點。'},
    {t:'gate',id:'gAlcove',tiles:[[2,5]],open:'scale',h:1.6,model:'stall'},
    {t:'ped',id:'ped',x:12,y:1.5,fx:12,fy:2.45,tickets:3,hold:1.0,label:'交出三張魚骨票，換回音飛魚罐'},
    {t:'bell',id:'b1',x:3.5,y:15.5},{t:'bell',id:'b2',x:2.5,y:17.5},{t:'bell',id:'b3',x:5.5,y:16.5},{t:'bell',id:'b4',x:4.5,y:18.5},
    {t:'light',id:'lampA',mx:19.5,my:6.2,x:19.4,y:7.6,r:1.9,blink:{on:3,off:3,phase:0}},
    {t:'light',id:'lampB',mx:19.5,my:12.6,x:19.4,y:10.6,r:1.9,blink:{on:3,off:3,phase:3}},
    {t:'gate',id:'st1',tiles:[[9,8],[10,8]],open:'fold1',h:1.1,model:'stall'},
    {t:'gate',id:'st2',tiles:[[13,8],[14,8]],open:'fold2',h:1.1,model:'stall'},
    {t:'gate',id:'st3',tiles:[[9,11],[10,11]],open:'fold3',h:1.1,model:'stall'},
    {t:'gate',id:'st4',tiles:[[13,11],[14,11]],open:'fold4',h:1.1,model:'stall'},
    {t:'gate',id:'barA',tiles:[[8,10],[9,10],[10,10]],cycle:{on:'lockdown',period:15,from:0,to:5},h:0.6,model:'tape'},
    {t:'gate',id:'barB',tiles:[[11,10],[12,10]],cycle:{on:'lockdown',period:15,from:5,to:10},h:0.6,model:'tape'},
    {t:'gate',id:'barC',tiles:[[13,10],[14,10],[15,10]],cycle:{on:'lockdown',period:15,from:10,to:15},h:0.6,model:'tape'},
    {t:'gate',id:'gDock',tiles:[[16,14]],open:'theft',h:0.9,model:'rail'},
    {t:'plate',id:'dogplate',x:1.5,y:19.4,r:0.8,by:'dog',flag:'stash',say:'夢遊犬踩到踏板——角落的暗格打開了。'},
    {t:'gate',id:'gStash',tiles:[[7,17]],open:'stash',h:1.2,model:'stall'},
    {t:'item',id:'c_market',x:8.5,y:17.5,kind:'collect',name:'翹班的招牌字母'},
    {t:'item',id:'i_furball2',x:8.5,y:7.5,kind:'furball'},
    {t:'item',id:'i_sticker3',x:1.5,y:10.5,kind:'sticker'},
    {t:'item',id:'i_fish2',x:17.5,y:12.5,kind:'fish'},
    {t:'item',id:'sc_s',x:8.5,y:1.5,kind:'smallcan',name:'普通小罐'},
    {t:'item',id:'fl_market',x:15.5,y:1.5,kind:'flavor',name:'隱藏口味：彩虹飛魚罐'},
    {t:'item',id:'bowl_market',x:22.5,y:12.5,kind:'bowl',name:'空餐碗'},
    {t:'door',id:'sdoor',x:8.02,y:11.5,ry:0},
    {t:'exit',id:'next',x:22.5,y:15.5,need:'teapot',needMsg:'先試試新能力：對著碼頭的茶壺投射一聲喵。',label:'走上跳板（前往罐頭月亮）'}
  ],
  dogs:[
    {id:'corgi',kind:'corgi',x:9,y:9.3,route:[[9,9.3,1],[14.5,9.3,1],[14.5,7.5],[9,7.5]],route2:[[15.3,12.4,1],[13,12.3,1]],exitGuard:1},
    {id:'bull',kind:'bulldog',x:12,y:5.7,post:1,face:1.5708,route:[[12,5.7]]},
    {id:'poodle',kind:'poodle',x:18.5,y:7,route:[[18.5,7,1],[18.5,11.5,1]]},
    {id:'walker',kind:'sleepwalk',x:1.5,y:13.6,route:[[1.5,13.6],[6,13.6]]},
    {id:'sealer',kind:'shiba',at:'lockdown',door:'sdoor',x:8.5,y:11.5,sealer:1,route:[[9,11.6,1],[12,9],[14.5,11.6,1],[12,7.5]]}
  ],
  openCut:['咪嚕打開回音飛魚罐，張開嘴——沒有聲音。','遠處的茶壺突然「喵」了一聲，連壺蓋都嚇了一跳。','解鎖：喵聲投射（按住空白鍵瞄準、放開投出；點一下還是普通的喵）。站在貓縫旁邊時，聲音會從另一端先傳出去。'],
  onItem:function(L,e){
    if(e.kind==='ticket'&&PH.P.tickets===3){PH.UI.say('三張魚骨票到手！到北邊的交換所換罐罐。重裝鬥牛犬守著大路。',7);W.checkpoint('tickets',11.5,12.5);}
  },
  onTheft:function(L){W.lockdown();L.T.fold=0;PH.UI.say('拿到回音飛魚罐和已蓋章的通行憑證！碼頭只驗憑證。經影魚終站的貓縫或貨物側道去渡船。',9);},
  update:function(L,dt){
    if(L.f.lockdown&&!L.f.fold4){
      L.T.fold=(L.T.fold||0)+dt;
      for(let i=1;i<=4;i++)if(L.T.fold>i*5&&!L.f['fold'+i]){W.set('fold'+i);PH.AU.play('clunk');PH.UI.cue('攤位收起來了',12,9.5);}
    }
    if(PH.S.practice&&!L.f.teapot&&L.lastNoise&&L.lastNoise.kind==='echo'&&L.t-L.lastNoise.t<0.3&&U.dist(L.lastNoise.x,L.lastNoise.y,17.5,17.5)<2.2){
      W.set('teapot');PH.AU.play('unlock');PH.FX.text(17.5,17.5,'喵？！','#ffd23f');PH.UI.say('茶壺替你叫了一聲。跳板放下來了。',5);
    }
  },
  objective:function(L){
    const P=PH.P;
    if(PH.S.practice)return L.f.teapot?{t:'走上跳板，前往罐頭月亮',x:22.5,y:15.5}:{t:'練習：按住空白鍵瞄準碼頭的茶壺，放開投射喵聲',x:17.5,y:17.5};
    if(!L.theft){
      if(P.tickets<3){
        const need=[];
        if(!L.E.t1.taken)need.push({t:'巨大支線：壓下天平，拿攤位裡的魚骨票',x:L.f.scale?2.5:4,y:L.f.scale?3.5:9});
        if(!L.E.t2.taken)need.push({t:'影子支線：沿影魚步道避開路燈，穿過光柵欄',x:21.5,y:7.5});
        if(!L.E.t3.taken)need.push({t:'迷你支線：鑽收銀抽屜，別碰響硬幣鈴鐺',x:3.5,y:16.5});
        let b=need[0];for(const n of need)if(U.dist(P.x,P.y,n.x,n.y)<U.dist(P.x,P.y,b.x,b.y))b=n;
        return {t:'魚骨票 '+P.tickets+'/3　'+b.t,x:b.x,y:b.y};
      }
      return {t:'到交換所交出三張魚骨票',x:12,y:2.3};
    }
    if(L.can)return {t:'罐罐放在地上會夢遊，記得抱回來',x:L.can.x,y:L.can.y};
    return {t:'帶回音飛魚罐上沙丁魚渡船的紙箱',x:21.5,y:17.5};
  },
  build:function(B,L){
    B.cyl(.9,4.2,B.mat('#F1DFC0','plaster'),17,2.1,2);B.cone(1.2,1.3,'#3d8a7a',17,4.85,2);B.clock(17,3.2,2.92,-Math.PI/2);B.sign('收攤鐘塔',17,1.4,2.93,0,1.4,.34,'#7a5aa8','#fff');
    B.sign('交換所',12,2.6,1.06,0,2.2,.5,'#7a5aa8','#ffd23f');
    B.bunting(8,7.1,15,7.1,2.5);B.bunting(8,12.9,15,12.9,2.5);B.bunting(1,6.1,6,11.9,2.4);B.bunting(17,14.1,22,14.1,2.4);
    B.lantern(8.3,2,7.3,'#F3BC68');B.lantern(15.7,2,7.3,'#F3BC68');B.lantern(8.3,2,12.7,'#F3BC68');B.lantern(15.7,2,12.7,'#F3BC68');B.lantern(11.5,1.8,14.3,'#F3BC68');B.lantern(17.3,2,18.6,'#F3BC68');
    B.motes(12,10,22,18,3.5,30,'#ffd2a8','petal');B.motes(12,10,16,12,2.5,24,'#fff2d0','dust');
    B.box(2.2,.12,1.2,'#b98250',4,.5,9);B.cyl(.08,2.2,'#7a4a2b',4,1.1,7.6);B.box(3,.08,.12,'#7a4a2b',4,2.2,7.6);B.cyl(.5,.06,'#ffd23f',2.7,1.5,7.6);B.cyl(.5,.06,'#ffd23f',5.3,1.9,7.6);
    B.sign('巨大天平攤',4,2.7,6.06,0,2,.4,'#d9694f','#fff');B.sign('收銀抽屜',3.5,1.5,14.95,0,1.6,.36,'#b98250','#fff');B.sign('影魚步道',19,2.6,6.06,0,1.8,.4,'#16425b','#bfe0d4');
    B.box(3.6,.7,2.6,'#5fb3c9',20.5,-.05,17).castShadow=false;B.box(3.9,.5,.2,'#3fa9e0',20.5,.4,18.4);B.cyl(.06,2.6,'#7a4a2b',22.3,1.3,18.3);B.box(.9,.6,.04,'#fff',21.8,2.2,18.3);
    B.cyl(.45,.6,'#fff6e3',17.5,.3,17.5);B.cone(.16,.5,'#fff6e3',18.05,.4,17.5,0,0,-1.2);B.ball(.1,.1,.1,'#e98fb0',17.5,.68,17.5);
    for(let i=0;i<12;i++){const a=i/12*6.283;B.cloud(12+Math.cos(a)*(24+i%3*4),-1.5+i%4,10+Math.sin(a)*(22+i%2*5),3+i%3);}
    for(let i=0;i<7;i++)B.cloud(3+i*3.2,-2.2,-1+i%2*23,2.5);
    B.rain(12,10.5,22,19);
    B.shaft(12,9.5,2.6,6,'#ffe0a8');
  },
  checks:[
    {name:'休息站接廣場',form:'normal',from:[11.5,16.5],to:[12,9.5],expect:true},
    {name:'大路通交換所',form:'normal',from:[12,9.5],to:[12,2.45],expect:true},
    {name:'天平小間關著',form:'mini',from:[4,9],to:[2.5,3.5],expect:false},
    {name:'天平壓下後開啟',flags:['scale'],form:'normal',from:[4,9],to:[2.5,3.5],expect:true},
    {name:'影魚終站普通貓過不去',form:'mini',from:[18.5,9.5],to:[21.5,7.5],expect:false},
    {name:'影子貓穿過光柵欄',form:'shadow',from:[18.5,9.5],to:[21.5,7.5],expect:true},
    {name:'抽屜小間普通貓進不去',form:'normal',from:[5.5,14.5],to:[3.5,16.5],expect:false},
    {name:'迷你貓鑽進抽屜',form:'mini',from:[5.5,14.5],to:[3.5,16.5],expect:true},
    {name:'沒憑證進不了碼頭',form:'mini',from:[12,9.5],to:[21.5,17.5],expect:false},
    {name:'有憑證走貨物側道上船',flags:['theft'],form:'normal',from:[12,9.5],to:[21.5,17.5],expect:true},
    {name:'封鎖線留一段可通行',flags:['theft','lockdown'],form:'normal',from:[12,3],to:[21.5,17.5],expect:true},
    {name:'暗格關著',form:'mini',from:[6.5,17.5],to:[8.5,17.5],expect:false}
  ]
});

/* ===================== 最終關：罐頭月亮（外圈潛入＋BOSS 戰） ===================== */
PH.defLevel({
  id:'moon',title:'最終關',name:'罐頭月亮',size:[31,27],next:'escape',
  canName:'宇宙第一罐',maxAlert:0,
  // 美術：霧面錫銀、奶油月色、靛藍背景、柔金封印；大型物件仍有手工、彎曲、不對稱
  pal:{sky:'#0a0f2c',sky2:'#2a2f6b',fog:'#141a3c',fogNear:22,fogFar:70,wall:'#a7adb8',trim:'#E8C77A',cap:'#E8C77A',wallTex:'tin',floor:['#ddd6c2','#d2cab5','#e8d9a8','#dccb94'],floorTex:'stone',block:'#9aa1ad',top:'#F1DFC0',blockTex:'tin'},
  mood:{hemi:['#c4c8ff','#2a2f6b',0.6],sun:['#fff2c4',0.46,[22,18,6]],amb:'#1a2050',dark:true},
  ops:[['.',1,1,29,25],['M','o',15.5,12.5,9.4],[',','o',15.5,12.5,8.3],['H',13,1,18,2],
    ['H',1,1,6,6],['.',2,2,5,5],['c',3,6,3,6],['H',25,1,29,6],['.',26,2,28,5],
    ['C',1,15,6,15],['.',3,15,3,15],['c',5,15,5,15],['%',24,15,29,15],['c',29,15,29,15],['.',15,21,16,21],
    ['P',15,4,15,4],['J',13,4,14,4],['J',14,5,14,5],['%',13,6,13,6],['%',12,5,12,5],
    ['L',11,9,12,9],['L',19,9,20,9],['L',11,16,12,16],['c',19,16,20,16],['o',15,12,15,12],
    ['J',21,11,23,13],[',',22,12,22,12]],
  legend:{M:{k:'solid',h:2.6,m:'rim'},J:{k:'solid',h:1.3,m:'block',col:'#6f7890',top:'#86E0C2'},L:{k:'solid',h:0.55,m:'block',col:'#e8d9a8',top:'#E8C77A',tex:'stone'},
    H:{k:'solid',h:2.4,m:'block',col:'#8a91a0',top:'#c4c9d4'},P:{k:'solid',h:0.9,m:'block',col:'#2a2f6b',top:'#E8C77A'},c:{k:'gap',h:1.0,lo:0.34,m:'gapblock',col:'#8a91a0'}},
  shade:[[10,5,13,8],[24,13,29,17]],
  start:{x:11.5,y:24.5,box:'home'},
  boss:{c:[15.5,12.5],R:8.3,plate:[8.6,12.5],proj:[13.5,5.5],peg:[15.5,12.5],cold:[19.5,12.5,2.1],ringR:5,rest:[10,14,1.1],start:[15.5,9.5],safe:[14.5,19.2],anchors:['BA','BB','BC','BD']},
  ents:[
    {t:'box',id:'home',x:11.5,y:24.5,safe:1},
    {t:'anchor',id:'L1a',x:7.5,y:19.5,pair:'L1b',name:'入口',off:'bossOn'},
    {t:'anchor',id:'L1b',x:4.5,y:14.3,pair:'L1a',name:'標籤背',off:'bossOn'},
    {t:'anchor',id:'L2a',x:12.4,y:1.5,pair:'L2b',name:'齒輪室外',off:'bossOn'},
    {t:'anchor',id:'L2b',x:19.6,y:1.5,pair:'L2a',name:'冷卻室外',off:'bossOn'},
    {t:'anchor',id:'L3a',x:23.5,y:22.5,pair:'L3b',name:'開罐器旁',off:'bossOn'},
    {t:'anchor',id:'L3b',x:17.6,y:22.6,pair:'L3a',name:'廣場外圈',off:'bossOn'},
    {t:'anchor',id:'BA',x:9.5,y:16.5,pair:'BB',name:'外圈 A',on:'bossOn',found0:1},
    {t:'anchor',id:'BB',x:9.5,y:8.5,pair:'BA',name:'外圈 B',on:'bossOn',found0:1},
    {t:'anchor',id:'BC',x:21.5,y:16.5,pair:'BD',name:'外圈 C',on:'bossOn',found0:1},
    {t:'anchor',id:'BD',x:21.5,y:8.5,pair:'BC',name:'外圈 D',on:'bossOn',found0:1},
    {t:'push',id:'label',slots:[[3,15],[3,13]],form:'giant',h:1.6,model:'label',label:'推開標籤布'},
    {t:'sw',id:'gear',x:3.5,y:3.5,form:'mini',hold:1.5,flag:'gear',label:'把卡住的齒輪推回去',model:'gear',snd:'crank'},
    {t:'pipe',id:'cpipe',a:[25.5,7.5],b:[26.5,4.5]},
    {t:'sw',id:'cool',x:27.5,y:3.5,hold:1.2,flag:'cool',label:'接通外環輸送管',model:'valve',any:1,snd:'crank'},
    {t:'plate',id:'press',x:25.5,y:21.5,r:1.0,form:'giant',flag:'press'},
    {t:'gate',id:'agate',tiles:[[15,21],[16,21]],open:'devices',close:'bossOn',h:2.6,model:'gate'},
    {t:'light',id:'elamp',mx:27,my:12.4,pts:[[26.5,13.9],[26.5,16.4]],r:1.7,period:7,off:'bossOn'},
    {t:'zone',id:'zBoss',rect:[13,18.6,18,20.9],need:'devices',not:'bossOn',fn:'startBoss',once:false},
    {t:'ped',id:'ped',x:15.5,y:4.5,fx:15.5,fy:5.5,need:'locks3',msg:'三道月蓋鎖還沒全部解開。',hold:1.0,label:'抱起宇宙第一罐'},
    {t:'sw',id:'lever1',x:11.5,y:6.6,show:'p1',need:'lever1ready',needMsg:'封印還在。把總督引去撞西側的反光板。',hold:0.8,flag:'lock1',label:'拉下魚骨拉桿',model:'lever'},
    {t:'sw',id:'proj',x:13.5,y:5.5,r:0.9,show:'p2',hold:1.0,fn:'bossProj',repeat:1,label:'把魚影貼到總督尾巴上',model:'proj'},
    {t:'sw',id:'pathsw',x:11.5,y:18.5,show:'p2',need:'fish',needMsg:'要先讓總督開始追自己的尾巴。',hold:0.6,fn:'bossPath',repeat:1,label:'啟動環形路徑開關',model:'button'},
    {t:'sw',id:'lever2',x:19.5,y:6.6,show:'p2',need:'lever2ready',needMsg:'三個踏板還沒充滿月光。',hold:0.8,flag:'lock2',label:'拉下魚骨拉桿',model:'lever'},
    {t:'sw',id:'p3door',x:20,y:16.5,r:1.0,show:'p3',form:'mini',hold:0.8,flag:'p3door',label:'打開冷卻室門鎖',model:'button'},
    {t:'pipe',id:'p3pipe',a:[20.5,14.5],b:[22.5,12.5],show:'p3',need:'p3door',needMsg:'冷卻室的門鎖還沒打開（迷你貓鑽南東的側道）。'},
    {t:'sw',id:'pump',x:22.5,y:12.5,r:0.9,show:'p3',hold:0.8,fn:'bossPump',repeat:1,any:1,label:'接通冷卻泵',model:'valve'},
    {t:'plate',id:'p3press',x:18,y:18,r:1.0,form:'giant',flag:'p3press',need:'p3',say:'開罐器壓台卡住了，最後一道鎖的拉桿升起來。不用一直維持巨大。'},
    {t:'sw',id:'lever3',x:15.5,y:19.6,show:'p3press',need:'lever3ready',needMsg:'鎖的外殼還沒破。讓結霜的總督撞上中央卡榫。',hold:0.8,flag:'lock3',label:'拉下最後的拉桿',model:'lever'},
    {t:'item',id:'sc_o1',x:27.5,y:24.5,kind:'smallcan',name:'普通小罐'},
    {t:'item',id:'sc_o2',x:1.5,y:8.5,kind:'smallcan',name:'普通小罐'},
    {t:'item',id:'bowl_moon',x:1.5,y:24.5,kind:'bowl',name:'空餐碗'},
    {t:'item',id:'fl_moon',x:28.5,y:8.5,kind:'flavor',name:'隱藏口味：月光起司罐'},
    {t:'item',id:'i_furball3',x:9.5,y:24.5,kind:'furball'},
    {t:'item',id:'i_sticker4',x:20.5,y:24.5,kind:'sticker'}
  ],
  dogs:[
    {id:'gatedog',kind:'bulldog',x:15.5,y:23.1,post:1,face:1.5708,route:[[15.5,23.1]]},
    {id:'shiba',kind:'shiba',x:3.5,y:17.5,route:[[3.5,17.5,1],[3.5,22.5],[8.5,23.5,1],[3.5,22.5]]},
    {id:'bigear',kind:'ear',x:3,y:9,route:[[3,9,1],[3,13],[8.5,4.5,1],[10.5,1.6,1],[8.5,4.5]]},
    {id:'poodle',kind:'poodle',x:26.5,y:8.5,route:[[26.5,8.5,1],[26.5,13.2,1]]},
    {id:'minion',kind:'shiba',at:'p3',x:15.5,y:8.5,route:[[11.5,11.5,1],[13.5,8,1],[18,8,1]]}
  ],
  init:function(L){L.T.said=0;},
  onFlag:function(L,k,v){
    if(!v)return;
    if(k==='gear')PH.UI.say('齒輪室供電完成。',4);
    if(k==='cool')PH.UI.say('外環輸送管接通了。',4);
    if(k==='press')PH.UI.say('外部升降台壓到位了。',4);
    if((k==='gear'||k==='cool'||k==='press')&&L.f.gear&&L.f.cool&&L.f.press){
      W.set('devices');PH.AU.play('unlock');PH.UI.say('三座外部設備全部啟動！BOSS 廣場的南門開了。守門的鬥牛犬可以用聲音引開。',8);
      W.checkpoint('devices',11.5,23.6);
    }
    if(k==='lock1'||k==='lock2'||k==='lock3')PH.Boss.onLock(+k.charAt(4));
  },
  startBoss:function(L){PH.Boss.start();},
  bossProj:function(L){PH.Boss.useProjector();},
  bossPath:function(L){PH.Boss.usePath();},
  bossPump:function(L){PH.Boss.usePump();},
  onTheft:function(L){PH.Game.moonEscape();},
  objective:function(L){
    const P=PH.P;
    if(L.f.bossOn)return PH.Boss.objective();
    if(L.f.devices)return {t:'引開守門犬，從南門進入 BOSS 廣場',x:16,y:21.5};
    const need=[];
    if(!L.f.gear)need.push({t:'西北齒輪室：迷你貓鑽進去解開卡住的齒輪',x:3.5,y:P.y>15?14.5:6.5});
    if(!L.f.cool)need.push({t:'東北冷卻管室：液體貓流進輸送管接通',x:25.5,y:P.y>15.5&&P.x>20?15.5:7.5});
    if(!L.f.press)need.push({t:'東南開罐器：巨大貓壓住外部升降台',x:25.5,y:21.5});
    let b=need[0];for(const n of need)if(U.dist(P.x,P.y,n.x,n.y)<U.dist(P.x,P.y,b.x,b.y))b=n;
    return {t:'外部設備 '+(3-need.length)+'/3　'+b.t,x:b.x,y:b.y};
  },
  build:function(B,L){
    B.stars(15.5,12.5,60);
    B.ball(7,7,7,'#3b6ea8',-26,10,-18).castShadow=false;B.ball(2.2,2.2,2.2,'#e98fb0',44,16,2).castShadow=false;
    B.cyl(3.4,.5,'#d5dde4',15.5,3.1,3.2);B.cyl(2.6,.3,'#ffd23f',15.5,3.5,3.2);B.torus(1.2,.14,'#aab4c8',15.5,3.75,3.2,Math.PI/2,0);
    B.sign('汪汪秩序局　月面保管庫',15.5,3.0,2.98,0,5,.5,'#3b2f6b','#ffd23f');
    for(let i=0;i<28;i++){const a=i/28*6.283;B.ball(.16,.1,.16,'#aab4c8',15.5+Math.cos(a)*9.0,2.66,12.5+Math.sin(a)*9.0);}
    B.sign('齒輪室',3.5,1.7,6.98,Math.PI,1.6,.36,'#3b2f6b','#fff');B.sign('冷卻管室',27,1.7,6.98,Math.PI,1.8,.36,'#3b2f6b','#7fd0e6');B.sign('開罐器壓台',25.5,1.3,25.95,Math.PI,2.2,.36,'#3b2f6b','#fff');
    B.torus(.9,.2,'#ffd23f',3.5,2.7,4.5,Math.PI/2,0);B.torus(.5,.14,'#aab4c8',4.6,2.7,3.2,Math.PI/2,0);
    B.cyl(.22,5,'#7fd0e6',27,2.6,9.5,Math.PI/2,0,0);B.cyl(.22,3.5,'#7fd0e6',24.6,2.6,7.7,0,0,Math.PI/2);
    B.box(.3,2.6,.3,'#aab4c8',26.8,1.3,23.4);B.box(2.4,.3,.3,'#aab4c8',25.7,2.6,23.4);B.cone(.4,.9,'#ffd23f',24.6,2.1,23.4,Math.PI,0,0);
    B.lantern(11.5,1.5,25.6,'#F3BC68');B.lantern(15.5,3.0,21.9,'#F3BC68');B.lantern(2,1.8,7.4,'#F3BC68');B.lantern(24.4,1.8,7.3,'#86E0C2');
    B.bunting(1,25.9,29,25.9,2.3);
    B.motes(15.5,12.5,26,22,4,50,'#fff2c4','star');   // 星塵（不在場地中央加光柱，以免蓋住總督的招式預告）
    [[8,22.5],[21,24.2],[7.2,3.4],[22.5,2.2],[28.4,19]].forEach(function(q,i){B.rock(q[0],q[1],.5+i%3*.2,'#9aa3b8');});
  },
  checks:[
    {name:'入口走得到東南壓台',form:'normal',from:[11.5,24.5],to:[25.5,21.5],expect:true},
    {name:'標籤牆擋住西側',form:'normal',from:[11.5,24.5],to:[3.5,7.5],expect:false},
    {name:'迷你貓鑽罐接縫',form:'mini',from:[11.5,24.5],to:[3.5,7.5],expect:true},
    {name:'巨大推開標籤後可通行',slots:{label:1},form:'normal',from:[11.5,24.5],to:[3.5,7.5],expect:true},
    {name:'齒輪室只有迷你貓進得去',form:'normal',from:[3.5,7.5],to:[3.5,3.5],expect:false},
    {name:'迷你貓進齒輪室',form:'mini',from:[3.5,7.5],to:[3.5,3.5],expect:true},
    {name:'光柵欄擋住東側',form:'normal',from:[26.5,21.5],to:[26.5,9.5],expect:false},
    {name:'影子貓穿過光柵欄',form:'shadow',from:[26.5,16.5],to:[26.5,13.5],expect:true},
    {name:'北側被主罐台擋住',form:'normal',from:[19.6,1.5],to:[12.4,1.5],expect:false},
    {name:'廣場南門關著',form:'mini',from:[15.5,23.5],to:[15.5,19.5],expect:false},
    {name:'三設備後南門開啟',flags:['devices'],form:'normal',from:[15.5,23.5],to:[15.5,5.5],expect:true},
    {name:'投射器後方只有影子進得去',flags:['devices'],form:'normal',from:[15.5,19.5],to:[13.5,5.5],expect:false},
    {name:'影子帶接投射器後方',flags:['devices'],form:'shadow',from:[11.5,7.5],to:[13.5,5.5],expect:true},
    {name:'冷卻泵小間封閉',flags:['devices'],form:'mini',from:[15.5,19.5],to:[22.5,12.5],expect:false}
  ]
});

/* ===================== 第四段：抱罐逃月亮（四段回顧路線） ===================== */
PH.defLevel({
  id:'escape',title:'最終關',name:'月亮消氣逃亡',size:[44,9],next:null,final:true,startCan:true,maxAlert:0,
  canName:'宇宙第一罐',fallMsg:'噗通！爬回最近的落腳點。月亮還在消氣，動作快。',
  pal:{sky:'#0a0f2c',sky2:'#5a3a6b',fog:'#221a3c',fogNear:20,fogFar:60,wall:'#a7adb8',trim:'#E8C77A',cap:'#E8C77A',wallTex:'tin',floor:['#ddd6c2','#d2cab5','#e0c48e','#d6b57c'],floorTex:'stone',block:'#9aa1ad',top:'#F1DFC0',blockTex:'tin',liquid:'#E39A55',liquidY:-0.32},
  mood:{hemi:['#c4c8ff','#5a3a6b',0.62],sun:['#ffe0a8',0.46,[10,14,8]],amb:'#1a2050',dark:true,alarm:'#E77863'},
  ops:[['.',1,2,3,6],['~',4,2,10,6],['.',7,3,7,5],['.',11,2,13,6],['~',14,2,21,6],['.',22,2,24,6],
    [',',25,2,34,6],['L',28,3,28,4],['L',31,4,31,5],[',',35,2,42,6],['H',38,2,38,6],['c',38,2,38,2]],
  start:{x:2.5,y:4.5,yaw:0},
  ents:[
    {t:'mover',id:'toast1',pts:[[4.6,4.5],[6.4,4.5]],speed:1.3,wait:1.6,r:0.62,model:'toast'},
    {t:'mover',id:'toast2',pts:[[8.6,4.5],[10.4,4.5]],speed:1.3,wait:1.6,r:0.62,model:'plate'},
    {t:'mover',id:'sockboat',pts:[[14.6,4.5],[21.4,4.5]],speed:2.3,wait:1.8,r:0.7,model:'sock'},
    {t:'mover',id:'bus',pts:[[25.8,5.6],[33.6,5.6]],speed:1.9,wait:2.2,r:0.75,park:1,hide:1,model:'bus',name:'夢境公車'},
    {t:'anchor',id:'E1a',x:36.5,y:4.5,pair:'E1b',name:'月面裂縫'},
    {t:'anchor',id:'E1b',x:40.4,y:4.5,pair:'E1a',name:'紙箱旁'},
    {t:'box',id:'final',x:41.5,y:4.5,safe:1,finish:1},
    {t:'zone',id:'z2',rect:[11,2,13.99,6.99],cp:['seg2',12,4.5],say:'第二段：襪子船。等它靠岸再踩上去。'},
    {t:'zone',id:'z3',rect:[22,2,24.99,6.99],cp:['seg3',23,4.5],say:'第三段：最後一隻秩序犬在巡邏。躲進夢境公車，或趁牠轉身通過。'},
    {t:'zone',id:'z4',rect:[35,2,37.99,6.99],cp:['seg4',36,4.5],say:'最後一段：畫一道貓縫穿過罐蓋，回到原本的紙箱！'},
    {t:'item',id:'sc_e',x:23.5,y:2.6,kind:'smallcan',name:'普通小罐'}
  ],
  dogs:[{id:'last',kind:'shiba',x:33,y:2.6,route:[[33,2.6,1],[27,2.6,1],[27,4.6],[33,4.4]]}],
  init:function(L){L.T.front=-7;},
  onRestore:function(L){L.T.front=L.cp.x-8;},
  update:function(L,dt){
    const P=PH.P;
    L.T.front+=dt*0.42;
    if(L.T.front>P.x-0.2&&P.grace<=0&&!P.warp){PH.Game.caught('collapse');}
    if(!L.T.h1){L.T.h1=1;PH.UI.say('月亮開始消氣！總督在後面撐住倒下的罐蓋。一路往東：吐司浮台→襪子船→夢境公車→原本的紙箱。',9);}
  },
  objective:function(L){
    const P=PH.P;
    if(P.x<11)return {t:'第一段：踩吐司浮台過湯',x:12,y:4.5};
    if(P.x<22)return {t:'第二段：搭襪子船',x:23,y:4.5};
    if(P.x<35)return {t:'第三段：躲進夢境公車，避開最後的巡邏',x:36,y:4.5};
    if(P.x<38)return {t:'畫貓縫穿過罐蓋',x:36.5,y:4.5};
    return {t:'回到原本的紙箱！',x:41.5,y:4.5};
  },
  build:function(B,L){
    B.stars(22,4.5,70);
    L.gx={front:B.box(.6,7,9,'#3b2f6b',0,3.5,4.5)};L.gx.front.castShadow=false;
    L.gx.gov=B.governor(-3,4.5);
    B.sign('吐司浮台',7,2.4,1.98,Math.PI,1.6,.34,'#d9694f','#fff');B.sign('襪子船',17.5,2.4,1.98,Math.PI,1.4,.34,'#16425b','#fff');
    B.sign('夢境公車',29.5,2.4,1.98,Math.PI,1.6,.34,'#7a5aa8','#fff');B.sign('原本的紙箱',40.5,2.4,1.98,Math.PI,2,.34,'#3b2f6b','#ffd23f');
    B.lantern(12,1.8,2.3,'#F3BC68');B.lantern(23,1.8,2.3,'#F3BC68');B.lantern(36,1.8,2.3,'#F3BC68');B.lantern(41.5,1.9,2.4,'#F3BC68');
    B.bunting(1,1.98,42,1.98,2.9);
    B.motes(22,4.5,44,8,4,60,'#fff2c4','star');
    B.shaft(41.5,4.5,1.2,5,'#fff2c4');
  },
  draw:function(L,t){
    if(!L.gx)return;
    L.gx.front.position.x=L.T.front-0.3;
    L.gx.gov.position.x=L.T.front-2.2;L.gx.gov.position.y=Math.sin(t*5)*.05;
  },
  checks:[
    {name:'起點被湯隔開',form:'mini',from:[2.5,4.5],to:[12,4.5],expect:false},
    {name:'第三段接第四段',form:'normal',from:[23,4.5],to:[36.5,4.5],expect:true},
    {name:'罐蓋擋住紙箱',form:'normal',from:[36.5,4.5],to:[41.5,4.5],expect:false},
    {name:'迷你貓也能鑽過去',form:'mini',from:[36.5,4.5],to:[41.5,4.5],expect:true}
  ]
});
})();

;
/* ===== js/audio.js ===== */
/* 聲音：程序音效（Web Audio）＋兩首配樂（一般關卡 BGM、BOSS 戰）
   音訊一定由「開始／開啟聲音」按鈕啟動；失敗會顯示重試，靜音也能通關。 */
(function(){
'use strict';
const PH=window.PH,AU=PH.AU;
let AC=null,out=null,nbuf=null,voices=0;
// 每關各自的配樂（關卡資料的 bgm 欄位指定，沒指定就用一般 BGM）；用到才載入，不會一開始就下載全部
// 放到別的網站（例如 Base44）時，可以在載入遊戲前設定 window.PH_ASSETS={'檔名':'網址'} 換成上傳後的網址
function asset(n){const m=window.PH_ASSETS;return (m&&m[n])||'assets/'+n;}
const TR={
  bgm:{src:asset('bgm_four_silent_feet.mp4'),el:null,k:0},
  kitchen:{src:asset('bgm_l1_kitchen.mp4'),el:null,k:0},
  laundry:{src:asset('bgm_l2_laundry.mp4'),el:null,k:0},
  museum:{src:asset('bgm_l3_museum.mp4'),el:null,k:0},
  market:{src:asset('bgm_l4_market.mp4'),el:null,k:0},
  boss:{src:asset('boss_forbidden_can_of_stars.mp4'),el:null,k:0}
};
function levelTrack(){const b=PH.L&&PH.L.def&&PH.L.def.bgm;return b&&TR[b]?b:'bgm';}
AU.levelTrack=levelTrack;
let want=null,level=0.8,hiddenPause=false;
AU.ready=false;AU.musicFail=false;AU.sfxFail=false;

function mkTrack(t){
  const a=new Audio();a.src=t.src;a.loop=true;a.preload='auto';a.volume=0;
  a.addEventListener('error',function(){t.failed=true;AU.musicFail=true;if(PH.UI.audioState)PH.UI.audioState();});
  t.el=a;
}
// 由使用者點擊觸發：建立或恢復音訊
AU.init=function(){
  if(!AC){
    try{AC=new (window.AudioContext||window.webkitAudioContext)();out=AC.createGain();out.connect(AC.destination);AU.sfxFail=false;}
    catch(e){AC=null;AU.sfxFail=true;}
  }
  if(AC&&AC.state==='suspended')AC.resume();
  for(const k in TR)if(TR[k].failed){TR[k].failed=false;mkTrack(TR[k]);}
  AU.musicFail=false;AU.ready=true;AU.setVol();
  if(want)playTrack(TR[want]);
  if(PH.UI.audioState)PH.UI.audioState();
};
AU.setVol=function(){if(out)out.gain.value=PH.opt.mute?0:PH.opt.sfx*0.75;};
function playTrack(t){
  if(!t||t.failed||hiddenPause)return;
  if(!t.el)mkTrack(t);
  const p=t.el.play();
  if(p&&p.catch)p.catch(function(){AU.musicFail=true;if(PH.UI.audioState)PH.UI.audioState();});
}
AU.music=function(name){
  if(want===name)return;
  want=name;
  if(AU.ready&&name)playTrack(TR[name]);       // 換曲時交叉淡入淡出，不會兩首疊播
};
// 動態音樂：依情境調整強度；BOSS 戰換成 BOSS 曲
AU.mood=function(m){
  if(m==='boss'){AU.music('boss');level=1;return;}
  if(m==='off'){AU.music(null);return;}
  const bossOn=PH.Boss&&PH.Boss.active&&!PH.Boss.yield;
  if(!(want==='boss'&&(bossOn||(PH.L&&PH.L.id==='escape'))))AU.music(levelTrack());
  level=m==='chase'?1:m==='escape'?0.9:0.72;
};
AU.tick=function(dt){
  if(!AU.ready)return;
  const o=PH.opt,paused=PH.S.mode==='pause';
  for(const k in TR){
    const t=TR[k];if(!t.el||t.failed)continue;
    const tg=(k===want&&!hiddenPause)?1:0;
    t.k+=Math.max(-dt*1.2,Math.min(dt*0.8,tg-t.k));
    const v=o.mute?0:Math.max(0,Math.min(1,t.k*o.music*level*(paused?0.45:1)));
    if(Math.abs(t.el.volume-v)>0.005)t.el.volume=v;
    if(t.k<=0.001&&!t.el.paused&&tg===0)t.el.pause();
    else if(tg===1&&t.el.paused&&!AU.musicFail)playTrack(t);
  }
};
// 切到背景時暫停，回來再恢復，不會疊播
document.addEventListener('visibilitychange',function(){
  hiddenPause=document.hidden;
  if(document.hidden){for(const k in TR)if(TR[k].el)TR[k].el.pause();if(AC&&AC.state==='running')AC.suspend();}
  else if(AU.ready){if(AC)AC.resume();if(want)playTrack(TR[want]);}
});

/* ---------- 程序音效 ---------- */
function tone(f,dur,type,vol,f2,delay){
  if(!AC||voices>18)return;
  const t0=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();
  o.type=type||'triangle';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
  g.gain.setValueAtTime(vol||0.1,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g);g.connect(out);o.start(t0);o.stop(t0+dur+0.03);
  voices++;o.onended=function(){voices--;};
}
function hiss(dur,vol,freq,delay,type){
  if(!AC||voices>18)return;
  if(!nbuf){nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  const t0=AC.currentTime+(delay||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=nbuf;f.type=type||'lowpass';f.frequency.value=freq||1200;
  g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  s.connect(f);f.connect(g);g.connect(out);s.start(t0);s.stop(t0+dur+0.03);
  voices++;s.onended=function(){voices--;};
}
const SFX={
  shrink:function(){tone(900,0.28,'sine',0.14,220);hiss(0.25,0.05,3000);},
  grow:function(){tone(90,0.3,'sine',0.25,160);tone(700,0.07,'square',0.08,1200,0.26);},
  back:function(){tone(400,0.15,'triangle',0.12,600);},
  shade:function(){tone(300,0.4,'sine',0.12,80);hiss(0.4,0.05,900);},
  splash2:function(){tone(500,0.25,'sine',0.12,180);hiss(0.3,0.08,1800);},
  meow:function(){tone(620,0.16,'sawtooth',0.07,880);tone(880,0.26,'sawtooth',0.06,520,0.14);},
  echo:function(){tone(620,0.16,'sine',0.08,880);tone(880,0.26,'sine',0.07,520,0.14);tone(880,0.2,'sine',0.03,520,0.5);tone(880,0.2,'sine',0.015,520,0.85);},
  roar:function(){tone(160,0.5,'sawtooth',0.18,90);hiss(0.5,0.12,500);},
  purr:function(){for(let i=0;i<6;i++)tone(48+i%2*6,0.07,'sawtooth',0.07,null,i*0.075);},
  no:function(){tone(180,0.12,'square',0.06,140);},
  thud:function(){tone(70,0.14,'sine',0.25,45);hiss(0.08,0.12,300);},
  step:function(){hiss(0.04,0.03,700);},
  wstep:function(){hiss(0.1,0.06,1800);tone(300,0.08,'sine',0.04,160);},
  push:function(){hiss(0.7,0.2,500);tone(110,0.6,'sawtooth',0.06,70);},
  crank:function(){for(let i=0;i<5;i++)tone(500+i*90,0.06,'square',0.06,null,i*0.08);},
  click:function(){tone(700,0.05,'square',0.07,500);},
  clunk:function(){tone(120,0.2,'square',0.14,60);hiss(0.15,0.12,600);},
  kick:function(){tone(300,0.1,'triangle',0.12,700);},
  squeak:function(){tone(1200,0.12,'sine',0.1,1700);tone(1500,0.1,'sine',0.08,1100,0.12);},
  sus:function(){tone(520,0.1,'triangle',0.1);tone(660,0.14,'triangle',0.1,null,0.11);},
  bark:function(){tone(260,0.09,'square',0.12,180);tone(300,0.12,'square',0.12,170,0.13);},
  howl:function(){for(let i=0;i<4;i++){tone(280,0.09,'square',0.13,190,i*0.16);}tone(500,0.5,'sawtooth',0.07,340,0.66);},
  growl:function(){tone(110,0.35,'sawtooth',0.1,80);},
  inhale:function(){hiss(1.2,0.08,2400,0,'bandpass');tone(300,1.2,'sine',0.03,700);},
  yelp:function(){tone(900,0.25,'sawtooth',0.08,400);},
  caught:function(){tone(500,0.5,'sine',0.14,120);hiss(0.3,0.08,2500);},
  hop:function(){tone(420,0.1,'triangle',0.1,640);},
  sneeze:function(){hiss(0.22,0.14,2600);tone(240,0.12,'sawtooth',0.04,120);},
  scent:function(){tone(1300,0.3,'sine',0.04,1700);},
  burp:function(){tone(150,0.22,'sawtooth',0.14,70);tone(90,0.18,'square',0.08,60,0.1);},
  alarm:function(){tone(660,0.14,'square',0.09);tone(520,0.14,'square',0.09,null,0.16);tone(660,0.14,'square',0.09,null,0.32);},
  splash:function(){tone(200,0.6,'sine',0.12,60);hiss(0.6,0.15,900);},
  whoosh:function(){hiss(0.35,0.12,1600,0,'bandpass');},
  slip:function(){tone(800,0.3,'sine',0.08,200);},
  bell:function(){tone(1760,0.5,'sine',0.1);tone(2640,0.4,'sine',0.05);},
  door:function(){tone(180,0.25,'square',0.07,120);hiss(0.25,0.06,700);},
  tape:function(){hiss(0.9,0.1,3200,0,'bandpass');hiss(0.5,0.1,3600,1.0,'bandpass');},
  scratch:function(){hiss(0.12,0.09,2800,0,'highpass');},
  blip:function(){tone(1046,0.08,'sine',0.07,1318);},
  seam:function(){hiss(0.5,0.08,2600,0,'bandpass');tone(392,0.5,'sine',0.07,784);},
  seamopen:function(){tone(784,0.2,'triangle',0.09,1046);},
  seamclose:function(){tone(700,0.2,'triangle',0.07,300);},
  warp:function(){tone(300,0.3,'sine',0.12,1200);hiss(0.3,0.06,3000);},
  pipe:function(){tone(200,0.5,'sine',0.1,500);hiss(0.5,0.08,1200);},
  take:function(){[784,988,1175].forEach(function(f,i){tone(f,0.16,'triangle',0.09,null,i*0.07);});},
  pick:function(){tone(988,0.08,'triangle',0.08);tone(1319,0.12,'triangle',0.08,null,0.07);},
  unlock:function(){[523,659,784,1046].forEach(function(f,i){tone(f,0.3,'triangle',0.09,null,i*0.09);});},
  rumble:function(){tone(55,1.6,'sawtooth',0.1,40);hiss(1.6,0.1,300);},
  choir:function(){[523,659,784,1046].forEach(function(f,i){tone(f,0.9,'sawtooth',0.035,f*1.02,i*0.09);tone(f*0.99,0.9,'sine',0.05,f,i*0.09);});},
  canopen:function(){tone(900,0.06,'square',0.1,400);hiss(0.25,0.1,4000,0.05,'highpass');tone(523,0.5,'triangle',0.08,null,0.3);}
};
AU.play=function(name){if(!AU.ready||PH.opt.mute)return;const f=SFX[name];if(f)f();};
// 短音階：貓縫建立、成功穿越、極限逃脫串成一小段旋律（不要求跟拍）
const SCALE=[523,587,659,784,880,1047,1175];
AU.note=function(i){if(!AU.ready||PH.opt.mute)return;const f=SCALE[i%SCALE.length];tone(f,0.3,'triangle',0.1);tone(f*2,0.2,'sine',0.04,null,0.05);};
AU.test=function(){AU.init();SFX.meow();AU.note(0);AU.note(2);};
})();

;
/* ===== js/gfx.js ===== */
/* 3D 繪圖核心（Three.js r128）：低多邊形切面造型、暖冷對比光、霧氣景深、燈籠與旗串
   遊戲邏輯在 2D 平面，這裡只把狀態「擺」成場景：x = 欄、z = 列、y 向上。 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,W=PH.World,T3=window.THREE;
const G=PH.GFX={ok:false,anim:[],shake:0,t:0,parts:[],rings:[],txt:[],flashT:0,flashC:'#fff',cur:null,lanterns:0};
let R3,scene,camera,root,sky,hemi,sun,amb,V3,cw=1,ch=1,cv,ov,ox,dpr=1;
const MATS={},GEO={};
const FONT="'Chiron GoRound TC','Noto Sans TC','Microsoft JhengHei','PingFang TC',sans-serif";

/* 畫風：寵物卡通感（粉嫩、明亮、三階卡通明暗）。
   所有實體材質都經過 STD：用 MeshToonMaterial＋三階漸層，暗面不會死黑，看起來像卡通賽璐珞上色。
   舊程式傳進來的 roughness／metalness 這類寫實參數直接略過。 */
let GRAD=null;
function gradTex(){
  if(GRAD)return GRAD;
  // 背光面（法線背對太陽）完全不吃直射光，只靠環境光：不然自身陰影會在背光牆上變成一塊塊黑斑（實測罐頭月亮）
  const d=new Uint8Array([0,0,0,255, 0,0,0,255, 178,178,178,255, 255,255,255,255]);
  GRAD=new T3.DataTexture(d,4,1,T3.RGBAFormat);GRAD.minFilter=GRAD.magFilter=T3.NearestFilter;GRAD.generateMipmaps=false;GRAD.needsUpdate=true;
  return GRAD;
}
function STD(o){
  const m=new T3.MeshToonMaterial({gradientMap:gradTex()});
  for(const k in o){if(m[k]===undefined)continue;if(k==='color'||k==='emissive')m[k].set(o[k]);else m[k]=o[k];}
  return m;
}
G.std=function(o){return STD(o);};
// 角色身上用柔和版漸層：同樣的明暗，但線性過渡，燈籠點光不會在毛上切出一條條色帶
let SOFT=null;
G.softGrad=function(){if(!SOFT){SOFT=gradTex().clone();SOFT.minFilter=SOFT.magFilter=T3.LinearFilter;SOFT.needsUpdate=true;}return SOFT;};
// 卡通明暗的暗面不會掉到 0，整體會比寫實材質亮很多；所有燈光乘上這個係數，避免畫面洗白、輝光吃掉整隻貓（實測調出來的）
const LK=0.72;
function M(c,o){
  if(typeof c!=='string')return c;
  const key=c+(o?JSON.stringify(o):'');
  return MATS[key]||(MATS[key]=STD(Object.assign({color:c},o||{})));
}
/* ---------- 程序手繪貼圖：灰階為主，顏色由材質決定；同一種貼圖全遊戲共用 ---------- */
const TEX={};
function rng(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return function(){s=s*16807%2147483647;return (s-1)/2147483646;};}
function blot(c,r,x,y,rad,col,a){c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.ellipse(x,y,rad,rad*(.5+r()*.6),r()*3,0,6.283);c.fill();c.globalAlpha=1;}
// 筆刷：一筆是一段有寬度、兩端收尖的短筆觸，疊很多筆做出手繪的色差
function dabs(c,r,w,h,n,cols,len,wid,ang,angVar,a){
  c.lineCap='round';
  for(let i=0;i<n;i++){
    const x=r()*w,y=r()*h,an=ang+(r()-.5)*angVar,l=len*(.5+r()),dx=Math.cos(an)*l/2,dy=Math.sin(an)*l/2;
    c.globalAlpha=a*(.5+r()*.5);c.strokeStyle=cols[(r()*cols.length)|0];c.lineWidth=wid*(.5+r()*.8);
    c.beginPath();c.moveTo(x-dx,y-dy);c.quadraticCurveTo(x+(r()-.5)*wid,y+(r()-.5)*wid,x+dx,y+dy);c.stroke();
  }
  c.globalAlpha=1;
}
function vignette(c,w,h,k){const g=c.createRadialGradient(w/2,h/2,w*.2,w/2,h/2,w*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+k+')');c.fillStyle=g;c.fillRect(0,0,w,h);}
const PAINT={
  plaster:function(c,w,h){const r=rng(11);c.fillStyle='#ececec';c.fillRect(0,0,w,h);
    for(let i=0;i<60;i++)blot(c,r,r()*w,r()*h,10+r()*40,r()<.5?'#ffffff':'#d2d2d2',.16);
    dabs(c,r,w,h,260,['#ffffff','#dcdcdc','#cfcfcf'],26,7,0,6.3,.22);
    dabs(c,r,w,h,10,['#b4b4b4'],60,1.5,.2,.6,.3);},
  wood:function(c,w,h){const r=rng(23);c.fillStyle='#e4e4e4';c.fillRect(0,0,w,h);
    for(let i=0;i<6;i++){c.globalAlpha=.14;c.fillStyle=r()<.5?'#b8b8b8':'#ffffff';c.fillRect(0,r()*h,w,10+r()*40);}
    dabs(c,r,w,h,220,['#ffffff','#c8c8c8','#b0b0b0'],70,4,0,.18,.25);
    c.strokeStyle='#9a9a9a';for(let i=0;i<4;i++){c.globalAlpha=.35;c.lineWidth=2;const x=r()*w,y=r()*h;c.beginPath();c.ellipse(x,y,14+r()*10,4+r()*3,0,0,6.3);c.stroke();}   // 木節
    c.globalAlpha=1;},
  plank:function(c,w,h){const r=rng(37);c.fillStyle='#e8e8e8';c.fillRect(0,0,w,h);
    for(let k=0;k<3;k++){c.globalAlpha=.16;c.fillStyle=r()<.5?'#bdbdbd':'#ffffff';c.fillRect(0,k*h/3,w,h/3);}
    dabs(c,r,w,h,200,['#ffffff','#c4c4c4','#ababab'],60,4,0,.12,.22);
    c.globalAlpha=.55;c.fillStyle='#7c7c7c';for(let k=1;k<3;k++)c.fillRect(0,k*h/3-1.5,w,3);
    c.fillRect(((r()*w)|0),0,3,h/3);c.fillRect(((r()*w)|0),h/3,3,h/3);c.fillRect(((r()*w)|0),2*h/3,3,h/3);
    c.globalAlpha=1;vignette(c,w,h,.25);},
  // 石板：博物館、月面
  stone:function(c,w,h){const r=rng(71);c.fillStyle='#e2e2e2';c.fillRect(0,0,w,h);
    for(let i=0;i<40;i++)blot(c,r,r()*w,r()*h,14+r()*36,r()<.5?'#f6f6f6':'#c6c6c6',.2);
    dabs(c,r,w,h,160,['#ffffff','#cccccc'],22,8,0,6.3,.18);
    c.strokeStyle='#9c9c9c';c.globalAlpha=.4;c.lineWidth=2;c.beginPath();c.moveTo(r()*w,0);c.lineTo(r()*w,h*.4);c.lineTo(r()*w,h*.7);c.stroke();c.globalAlpha=1;vignette(c,w,h,.2);},
  // 霧面錫：罐頭月亮
  tin:function(c,w,h){const r=rng(83);c.fillStyle='#e6e6e6';c.fillRect(0,0,w,h);
    dabs(c,r,w,h,240,['#ffffff','#d0d0d0','#c0c0c0'],90,3,0,.05,.22);
    for(let i=0;i<14;i++){c.globalAlpha=.3;c.fillStyle='#b8b8b8';c.beginPath();c.arc(r()*w,r()*h,2+r()*2,0,6.3);c.fill();}   // 鉚釘、小凹痕
    c.globalAlpha=1;},
  swirl:function(c,w,h){const r=rng(53);c.fillStyle='#e6e6e6';c.fillRect(0,0,w,h);
    c.strokeStyle='#ffffff';c.lineCap='round';for(let i=0;i<16;i++){c.globalAlpha=.35;c.lineWidth=2+r()*4;const x=r()*w,y=r()*h,rad=8+r()*20;c.beginPath();c.arc(x,y,rad,r()*6,r()*6+2.4);c.stroke();}
    c.globalAlpha=1;},
  weave:function(c,w,h){c.fillStyle='#dcdcdc';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';
    for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=16){c.globalAlpha=.5;if(((x+y)/16)%2)c.fillRect(x+2,y+5,12,6);else c.fillRect(x+5,y+2,6,12);}c.globalAlpha=1;},
  cloth:function(c,w,h){c.fillStyle='#F1DFC0';c.fillRect(0,0,w,h);
    c.globalAlpha=.32;c.fillStyle='#E77863';for(let i=0;i<w;i+=32){c.fillRect(i,0,12,h);c.fillRect(0,i,w,12);}
    c.globalAlpha=.18;c.fillStyle='#315C53';for(let i=16;i<w;i+=32){c.fillRect(i,0,4,h);c.fillRect(0,i,w,4);}c.globalAlpha=1;},
  fishrug:function(c,w,h){c.fillStyle='#3d6b61';c.fillRect(0,0,w,h);c.strokeStyle='#F1DFC0';c.lineWidth=3;c.lineCap='round';
    for(let y=20;y<h;y+=42)for(let x=18+(y%84?20:0);x<w;x+=52){c.beginPath();c.moveTo(x-12,y);c.lineTo(x+12,y);for(let k=-1;k<=1;k++){c.moveTo(x+k*6,y-6);c.lineTo(x+k*6,y+6);}c.moveTo(x+12,y);c.lineTo(x+18,y-5);c.moveTo(x+12,y);c.lineTo(x+18,y+5);c.stroke();}
    c.strokeStyle='#F3BC68';c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);}
};
function paint(kind){
  if(TEX[kind])return TEX[kind];
  const t=tex(256,256,PAINT[kind]);t.wrapS=t.wrapT=T3.RepeatWrapping;
  return TEX[kind]=t;
}
// 柔邊圓點（粒子、光斑共用）
function soft(){
  if(TEX.soft)return TEX.soft;
  return TEX.soft=tex(64,64,function(c,w,h){const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
}
// 光柱的透明度貼圖：上亮下淡，幾道直向光束紋
function shaftTex(){
  if(TEX.shaft)return TEX.shaft;
  return TEX.shaft=tex(128,128,function(c,w,h){
    const r=rng(97),g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffffff');g.addColorStop(.7,'#6a6a6a');g.addColorStop(1,'#000000');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<14;i++){c.globalAlpha=.25+r()*.3;c.fillStyle=r()<.5?'#000000':'#ffffff';c.fillRect(r()*w,0,3+r()*10,h);}c.globalAlpha=1;
  });
}
function shaftMat(c,op){return new T3.MeshBasicMaterial({color:c,alphaMap:shaftTex(),transparent:true,opacity:op,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending,fog:false});}
function softMat(c,op){return new T3.MeshBasicMaterial({color:c,map:soft(),transparent:true,opacity:op,depthWrite:false,blending:T3.AdditiveBlending});}
// 帶手繪貼圖的霧面材質
function MT(c,kind,o){
  const key='t'+kind+c+(o?JSON.stringify(o):'');
  return MATS[key]||(MATS[key]=STD(Object.assign({color:c,map:paint(kind)},o||{})));
}
/* ---------- 圓角方塊：家具、櫃子、狗的方正輪廓都用它（幾何依尺寸快取） ---------- */
const RBG={};
function rbGeo(w,h,d,r){
  const key=w.toFixed(2)+'|'+h.toFixed(2)+'|'+d.toFixed(2)+'|'+r.toFixed(3);
  if(RBG[key])return RBG[key];
  const b=Math.max(.004,Math.min(r,w*.45,h*.45,d*.45)),iw=w-2*b,ih=h-2*b,cr=Math.min(b,iw*.45,ih*.45);
  const s=new T3.Shape(),x0=-iw/2,y0=-ih/2;
  s.moveTo(x0+cr,y0);s.lineTo(x0+iw-cr,y0);s.quadraticCurveTo(x0+iw,y0,x0+iw,y0+cr);
  s.lineTo(x0+iw,y0+ih-cr);s.quadraticCurveTo(x0+iw,y0+ih,x0+iw-cr,y0+ih);
  s.lineTo(x0+cr,y0+ih);s.quadraticCurveTo(x0,y0+ih,x0,y0+ih-cr);
  s.lineTo(x0,y0+cr);s.quadraticCurveTo(x0,y0,x0+cr,y0);
  const g=new T3.ExtrudeGeometry(s,{depth:Math.max(.002,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:3});
  g.center();
  return RBG[key]=g;
}
function rb(w,h,d,r,c,x,y,z,p){return add(rbGeo(w,h,d,r),c,1,1,1,x,y,z,p);}
// 魚骨圖樣（把手、縫線符號共用）：橫躺在 XY 平面，s 是大小
function fishMesh(p,mat,s){
  const g=gp(0,0,0,p);
  add(GEO.box,mat,.5*s,.05*s,.05*s,0,0,0,g);
  [-.14,0,.14].forEach(function(dx){add(GEO.box,mat,.05*s,.24*s,.05*s,dx*s,0,0,g);});
  add(GEO.ico,mat,.07*s,.07*s,.05*s,-.3*s,0,0,g);
  add(GEO.box,mat,.16*s,.045*s,.05*s,.3*s,.05*s,0,g).rotation.z=.7;add(GEO.box,mat,.16*s,.045*s,.05*s,.3*s,-.05*s,0,g).rotation.z=-.7;
  g.children.forEach(function(m){m.castShadow=false;m.receiveShadow=false;});
  return g;
}
function MB(c,op,addv){
  const key='b'+c+op+(addv?'a':'');
  return MATS[key]||(MATS[key]=new T3.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,depthWrite:op>=1,side:T3.DoubleSide,blending:addv?T3.AdditiveBlending:T3.NormalBlending,fog:!addv}));
}
function add(geo,mat,sx,sy,sz,x,y,z,p){
  const m=new T3.Mesh(geo,M(mat));
  m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;(p||G.cur).add(m);return m;
}
function bx(w,h,d,c,x,y,z,p){return add(GEO.box,c,w,h,d,x,y,z,p);}
function bl(rx,ry,rz,c,x,y,z,p){return add(GEO.ico,c,rx,ry,rz,x,y,z,p);}
function cy(r,h,c,x,y,z,p){return add(GEO.cyl,c,r,h,r,x,y,z,p);}
function cn(r,h,c,x,y,z,p){return add(GEO.cone,c,r,h,r,x,y,z,p);}
function gp(x,y,z,p){const g=new T3.Group();g.position.set(x||0,y||0,z||0);(p||G.cur).add(g);return g;}
function flat(geo,mat,x,y,z,p){const m=new T3.Mesh(geo,mat);m.rotation.x=Math.PI/2;m.position.set(x,y,z);(p||G.cur).add(m);return m;}
function rot(m,rx,ry,rz){if(rx)m.rotation.x=rx;if(ry)m.rotation.y=ry;if(rz)m.rotation.z=rz;return m;}
function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);return t;}
G.h={M:M,MB:MB,MT:MT,fishMesh:fishMesh,add:add,bx:bx,bl:bl,cy:cy,cn:cn,gp:gp,flat:flat,rb:rb,rbGeo:rbGeo,paint:paint,GEO:GEO,T3:T3,tex:tex,FONT:FONT};
// 動態點光源：全場最多 6 盞（燈籠也算），減少特效模式完全不建
const LIGHT_CAP=6;
function pointLight(c,int,dist,x,y,z,p){
  if(PH.opt.lowfx||G.lanterns>=LIGHT_CAP)return null;
  G.lanterns++;const l=new T3.PointLight(c,int*LK,dist,1.6);l.position.set(x,y,z);(p||G.cur).add(l);return l;
}

/* ---------- 給關卡裝飾用的工具組 ---------- */
const B=G.kit={
  box:function(w,h,d,c,x,y,z,rx,ry,rz){return rot(bx(w,h,d,c,x,y,z),rx,ry,rz);},
  ball:function(rx,ry,rz,c,x,y,z){return bl(rx,ry,rz,c,x,y,z);},
  cyl:function(r,h,c,x,y,z,rx,ry,rz){return rot(cy(r,h,c,x,y,z),rx,ry,rz);},
  cone:function(r,h,c,x,y,z,rx,ry,rz){return rot(cn(r,h,c,x,y,z),rx,ry,rz);},
  torus:function(R,r,c,x,y,z,rx,ry){const m=add(new T3.TorusGeometry(R,r,6,14),c,1,1,1,x,y,z);return rot(m,rx,ry,0);},
  grp:function(x,y,z){return gp(x,y,z);},
  // 燈籠：暖色自發光＋有限數量的點光源（暖光對上冷色陰影）
  lantern:function(x,y,z,c){
    const g=gp(x,y,z);
    add(GEO.box,M(c,{emissive:c,emissiveIntensity:0.9}),.22,.28,.22,0,0,0,g).castShadow=false;
    bx(.3,.05,.3,'#3a2a2a',0,.17,0,g);bx(.26,.04,.26,'#3a2a2a',0,-.16,0,g);bx(.03,.3,.03,'#3a2a2a',0,.34,0,g);
    const halo=new T3.Mesh(GEO.ico,MB(c,0.16,true));halo.scale.set(.55,.55,.55);g.add(halo);
    pointLight(c,0.75,7.5,0,-.1,0,g);
    G.anim.push(function(t){halo.scale.setScalar(.5+Math.sin(t*2.3+x)*.05);});
    return g;
  },
  // 旗串：兩點之間下垂的一排小三角旗
  bunting:function(x0,z0,x1,z1,y){
    const cols=['#E77863','#F3BC68','#86E0C2','#F1DFC0','#6E8D55','#D99556'],len=Math.hypot(x1-x0,z1-z0),n=Math.max(4,Math.round(len/0.55)),a=Math.atan2(z1-z0,x1-x0);
    for(let i=0;i<=n;i++){
      const k=i/n,sag=Math.sin(k*Math.PI)*Math.min(0.5,len*0.04);
      const m=add(GEO.tri,M(cols[i%6],{side:T3.DoubleSide}),.2,.26,.2,x0+(x1-x0)*k,y-sag,z0+(z1-z0)*k);
      m.rotation.y=-a;m.castShadow=false;
    }
  },
  // 光柱：半透明的光束，營造霧氣裡的光
  // 假體積光：上亮下淡、帶幾道光束紋的半透明光柱，地上一圈柔邊光斑，光裡飄著灰塵（減少特效時只剩光柱）
  shaft:function(x,z,r,h,c){
    const m=new T3.Mesh(new T3.CylinderGeometry(r*0.3,r,h,16,1,true),shaftMat(c,.2));
    m.position.set(x,h/2,z);G.cur.add(m);
    const d=new T3.Mesh(GEO.circ,softMat(c,.22));d.rotation.x=-Math.PI/2;d.position.set(x,.02,z);d.scale.set(r*1.1,r*1.1,1);G.cur.add(d);
    B.motes(x,z,r*1.2,r*1.2,h*.9,16,c,'dust');
    return m;
  },
  // 環境粒子：dust 灰塵慢飄、rise 泡泡上升、spark 夢境亮點閃爍、petal 花瓣斜飄、star 星塵
  motes:function(cx,cz,w,d,h,n,c,mode,y0){
    if(PH.opt.lowfx)n=Math.floor(n/3);if(n<=0)return null;
    y0=y0||.2;
    const r=rng((cx*31+cz*17+n)|0),pos=new Float32Array(n*3),sp=[];
    for(let i=0;i<n;i++){pos[i*3]=cx+(r()-.5)*w;pos[i*3+1]=y0+r()*h;pos[i*3+2]=cz+(r()-.5)*d;sp.push(r()*6.3);}
    const g=new T3.BufferGeometry(),at=new T3.BufferAttribute(pos,3);g.setAttribute('position',at);
    const mat=new T3.PointsMaterial({color:c,map:soft(),size:mode==='rise'?.14:mode==='petal'?.12:.07,transparent:true,opacity:.85,depthWrite:false,blending:T3.AdditiveBlending,sizeAttenuation:true});
    const p=new T3.Points(g,mat);G.cur.add(p);
    G.anim.push(function(t,dt){
      for(let i=0;i<n;i++){
        const k=i*3,s=sp[i];
        if(mode==='rise'){pos[k+1]+=dt*(.25+(i%5)*.06);pos[k]+=Math.sin(t*1.3+s)*dt*.08;if(pos[k+1]>y0+h)pos[k+1]=y0;}
        else if(mode==='petal'){pos[k+1]-=dt*.18;pos[k]+=dt*.25;pos[k+2]+=Math.sin(t+s)*dt*.12;if(pos[k+1]<y0){pos[k+1]=y0+h;pos[k]-=w*.6;}}
        else{pos[k]+=Math.sin(t*.4+s)*dt*.06;pos[k+1]+=Math.sin(t*.3+s*2)*dt*.05;pos[k+2]+=Math.cos(t*.35+s)*dt*.06;}
      }
      at.needsUpdate=true;
      if(mode==='spark'||mode==='star')mat.opacity=.55+Math.sin(t*2.2)*.3;
    });
    return p;
  },
  photo:function(x,y,z,ry){
    const g=gp(x,y,z);g.rotation.y=ry||0;
    bx(.05,.6,.8,'#ffffff',0,0,0,g);bx(.06,.46,.66,'#ffcf9e',.012,0,0,g);bx(.07,.14,.36,'#f6a23c',.02,-.1,0,g);bl(.04,.07,.09,'#f6a23c',.03,-.02,.17,g);
    return g;
  },
  // 時鐘：全部停在三點
  clock:function(x,y,z,ry){
    const g=gp(x,y,z);g.rotation.y=ry||0;
    rot(cy(.3,.06,'#ffffff',0,0,0,g),0,0,Math.PI/2);bx(.02,.045,.2,'#2b1b2e',.04,0,.1,g);bx(.02,.22,.045,'#2b1b2e',.04,.1,0,g);
    return g;
  },
  rug:function(x,z,r,c1,c2){
    const a=flat(GEO.circ,M(c1,{side:T3.DoubleSide}),x,.012,z);a.scale.set(r,r,1);a.receiveShadow=true;
    const b=flat(GEO.circ,M(c2,{side:T3.DoubleSide}),x,.016,z);b.scale.set(r*.68,r*.68,1);b.receiveShadow=true;
  },
  sign:function(text,x,y,z,ry,w,h,bg,fg){
    const t=tex(256,Math.max(32,Math.round(256*h/w)),function(c,W_,H_){
      c.fillStyle=bg;c.fillRect(0,0,W_,H_);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(4,4,W_-8,H_-8);
      c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';
      let fs=H_*0.56;c.font='800 '+fs+'px '+FONT;while(c.measureText(text).width>W_-22&&fs>8){fs-=2;c.font='800 '+fs+'px '+FONT;}
      c.fillText(text,W_/2,H_/2+1);
    });
    const m=new T3.Mesh(GEO.plane,new T3.MeshBasicMaterial({map:t,side:T3.DoubleSide}));
    m.scale.set(w,h,1);m.position.set(x,y,z);m.rotation.y=ry||0;G.cur.add(m);return m;
  },
  cloud:function(x,y,z,s){
    const g=gp(x,y,z),c=PH.L&&PH.L.def.mood.dark?'#4a4a78':'#ffffff';
    [[0,0,0,1],[.8,-.1,.2,.7],[-.8,-.15,-.1,.75],[.2,.3,-.3,.6]].forEach(function(q){const m=bl(s*q[3],s*q[3]*.55,s*q[3]*.8,c,q[0]*s,q[1]*s,q[2]*s,g);m.castShadow=false;m.receiveShadow=false;});
    G.anim.push(function(t){g.position.x=x+Math.sin(t*.08+z)*1.5;});
    return g;
  },
  bubble:function(x,y,z,r){
    const m=new T3.Mesh(GEO.ico2,STD({color:'#dff6ff',transparent:true,opacity:.3,roughness:.1,depthWrite:false}));
    m.scale.set(r,r,r);m.position.set(x,y,z);G.cur.add(m);
    G.anim.push(function(t){m.position.y=y+Math.sin(t*.9+x*2)*.25;m.position.x=x+Math.sin(t*.4+z)*.2;});
    return m;
  },
  rock:function(x,z,s,c){const m=add(GEO.rock,c,s,s*.7,s*.9,x,s*.3,z);m.rotation.y=x*1.7;return m;},
  tree:function(x,z,s,c){
    const g=gp(x,0,z);cy(.12*s,.8*s,'#7a4a2b',0,.4*s,0,g);
    for(let i=0;i<3;i++)cn((.75-i*.18)*s,(.9-i*.1)*s,c||'#3f9f5a',0,(.95+i*.5)*s,0,g);
    return g;
  },
  stars:function(cx,cz,n){
    const pos=new Float32Array(n*6*3);
    for(let i=0;i<n*6;i++){const a=Math.random()*6.283,e=0.08+Math.random()*1.2,r=110;pos[i*3]=cx+Math.cos(a)*Math.cos(e)*r;pos[i*3+1]=Math.sin(e)*r;pos[i*3+2]=cz+Math.sin(a)*Math.cos(e)*r;}
    const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(pos,3));
    const p=new T3.Points(g,new T3.PointsMaterial({color:'#fff6d8',size:1.1,sizeAttenuation:true,fog:false,transparent:true,opacity:.9}));
    G.cur.add(p);return p;
  },
  // 倒著下的雨：往上飄的短線粒子，不影響物理
  rain:function(cx,cz,w,d){
    if(PH.opt.lowfx)return;
    const n=220,pos=new Float32Array(n*3),sp=new Float32Array(n);
    for(let i=0;i<n;i++){pos[i*3]=cx+(Math.random()-.5)*w;pos[i*3+1]=Math.random()*9;pos[i*3+2]=cz+(Math.random()-.5)*d;sp[i]=1.5+Math.random()*2;}
    const g=new T3.BufferGeometry(),at=new T3.BufferAttribute(pos,3);g.setAttribute('position',at);
    const p=new T3.Points(g,new T3.PointsMaterial({color:'#dff6ff',size:.09,transparent:true,opacity:.7}));G.cur.add(p);
    G.anim.push(function(t,dt){for(let i=0;i<n;i++){pos[i*3+1]+=sp[i]*dt;if(pos[i*3+1]>9)pos[i*3+1]=0;}at.needsUpdate=true;});
  },
  governor:function(x,z){const o=G.makeBoss();o.g.position.set(x,0,z);o.g.rotation.y=0;return o.g;},
  // 以下是美術整合新增的工具
  rbox:function(w,h,d,r,c,x,y,z,ry){const m=rb(w,h,d,r,c,x,y,z);if(ry)m.rotation.y=ry;return m;},
  mat:MT,
  light:function(c,int,dist,x,y,z){return pointLight(c,int,dist,x,y,z);},
  // 只發光、不照亮別人的小燈（低成本，減少特效模式也保留）
  glowBall:function(x,y,z,r,c){const g=gp(x,y,z),m=add(GEO.ico,M(c,{emissive:c,emissiveIntensity:.95}),r,r,r,0,0,0,g);m.castShadow=false;
    const h=new T3.Mesh(GEO.ico,MB(c,.14,true));h.scale.setScalar(r*2.4);g.add(h);return g;},
  // 平鋪在地上的布、地毯（只是裝飾，不影響碰撞）
  cloth:function(x,z,w,d,kind,c,ry){const m=new T3.Mesh(GEO.plane,MT(c||'#ffffff',kind,{side:T3.DoubleSide}));m.rotation.x=-Math.PI/2;m.rotation.z=ry||0;m.scale.set(w,d,1);m.position.set(x,.014,z);m.receiveShadow=true;G.cur.add(m);return m;},
  // 藤蔓：沿著牆頂下垂的一串葉子，偶爾垂下一條；只放在牆面、天花板高度
  vine:function(x0,z0,x1,z1,y,seed){
    const r=rng(seed||7),len=Math.hypot(x1-x0,z1-z0),n=Math.max(4,Math.round(len*4)),cols=['#6E8D55','#5d7d48','#7f9c5f','#4f6e44'];
    for(let i=0;i<=n;i++){
      const k=i/n,sag=Math.sin(k*Math.PI)*Math.min(.45,len*.06),x=x0+(x1-x0)*k,z=z0+(z1-z0)*k;
      const m=bl(.09+r()*.05,.05,.07+r()*.04,cols[i%4],x,y-sag,z);m.rotation.y=r()*3;m.castShadow=false;
      if(r()<.18){const dl=.4+r()*.7;for(let j=1;j<5;j++){const q=bl(.06,.04,.05,cols[(i+j)%4],x+(r()-.5)*.08,y-sag-j*dl/4,z);q.castShadow=false;}}
    }
  },
  // 有葉子的小盆栽（放在檯面上）
  herb:function(x,y,z,s,pot){
    s=s||1;const g=gp(x,y,z);cy(.13*s,.18*s,pot||'#c4704f',0,.09*s,0,g);
    for(let i=0;i<5;i++){const a=i*1.26,m=bl(.07*s,.13*s,.05*s,i%2?'#6E8D55':'#86a865',Math.cos(a)*.06*s,.26*s,Math.sin(a)*.06*s,g);m.rotation.z=Math.cos(a)*.5;m.rotation.x=Math.sin(a)*.5;m.castShadow=false;}
    return g;
  },
  // 從上方垂下的盆栽
  hanger:function(x,y,z,len){
    cy(.012,len,'#5a3d24',x,y+len/2,z).castShadow=false;
    const g=gp(x,y,z);cy(.16,.16,'#c4704f',0,0,0,g);
    for(let i=0;i<7;i++){const a=i*.9,dl=.2+(i%3)*.18;for(let j=0;j<3;j++){const m=bl(.05,.04,.04,j%2?'#6E8D55':'#86a865',Math.cos(a)*.15,-.06-j*dl/3,Math.sin(a)*.15,g);m.castShadow=false;}}
    return g;
  },
  // 簡化光片：從窗戶斜落到檯面的半透明光（不落到走道，不遮狗的路線）；減少特效時不建
  shaftAt:function(x,y0,z,r,h,c,op){
    if(PH.opt.lowfx)return null;
    const m=new T3.Mesh(new T3.CylinderGeometry(r*.35,r,h,14,1,true),shaftMat(c,(op||.06)*2.4));m.position.set(x,y0+h/2,z);G.cur.add(m);
    B.motes(x,z,r*1.2,r*1.2,h,10,c,'dust',y0);
    return m;
  },
  // 天花板木樑：框住天空，讓室內有「屋頂」的感覺（高於所有鏡頭高度）
  beam:function(x0,z0,x1,z1,y){const len=Math.hypot(x1-x0,z1-z0),m=rb(len,.22,.26,.05,MT('#6b4430','wood'),(x0+x1)/2,y,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);m.castShadow=false;return m;}
};

/* ---------- 特效介面（世界邏輯透過 PH.FX 呼叫） ---------- */
Object.assign(PH.FX,{
  poof:function(x,y,n,col){
    if(PH.opt.lowfx)n=Math.ceil(n/3);
    for(let i=0;i<n&&G.parts.length<90;i++){const a=Math.random()*6.283,v=0.8+Math.random()*2.2;G.parts.push({x:x,y:.25+Math.random()*.3,z:y,vx:Math.cos(a)*v,vy:1+Math.random()*2.2,vz:Math.sin(a)*v,a:0.5+Math.random()*.4,c:col||'#fff'});}
  },
  ring:function(x,y,rad,kind){
    if(G.rings.length>10)G.rings.shift();
    G.rings.push({x:x,y:y,max:rad,t:0,c:kind==='scent'?'#ff8fa3':(kind==='echo'||kind==='meow'||kind==='roar')?'#ffd23f':'#ffffff'});
  },
  text:function(x,y,s,c){if(G.txt.length>14)G.txt.shift();G.txt.push({x:x,y:y,s:s,c:c||'#fff',t:0});},
  shake:function(v){G.shake=Math.max(G.shake,PH.opt.calm?v*0.12:v);},
  flash:function(c){if(PH.opt.flash)return;G.flashT=0.35;G.flashC=c||'#fff';}
});

/* ---------- 初始化 ---------- */
G.init=function(canvas,overlay){
  cv=canvas;ov=overlay;ox=ov.getContext('2d');
  if(!T3){PH.UI.fatal('3D 函式庫沒有載入成功，請確認 lib/three.min.js 存在後重新整理。');return false;}
  // 手機：關掉抗鋸齒（改用 1.5 倍解析度補）、陰影貼圖減半、用較省電的柔邊陰影
  try{R3=new T3.WebGLRenderer({canvas:cv,antialias:!PH.mobile,powerPreference:PH.mobile?'default':'high-performance'});}catch(e){PH.UI.fatal('這個瀏覽器無法啟動 3D 繪圖（WebGL）。');return false;}
  R3.shadowMap.enabled=!PH.opt.lowfx;R3.shadowMap.type=PH.mobile?T3.PCFShadowMap:T3.PCFSoftShadowMap;
  V3=new T3.Vector3();
  scene=new T3.Scene();
  camera=new T3.PerspectiveCamera(56,1,0.05,400);
  GEO.box=new T3.BoxGeometry(1,1,1);GEO.ico=new T3.IcosahedronGeometry(1,1);GEO.ico2=new T3.IcosahedronGeometry(1,2);GEO.rock=new T3.IcosahedronGeometry(1,0);
  GEO.cyl=new T3.CylinderGeometry(1,1,1,10);GEO.cone=new T3.ConeGeometry(1,1,6);GEO.tri=new T3.ConeGeometry(1,1,3,1);GEO.tri.rotateX(Math.PI);GEO.tri.scale(1,1,0.12);
  GEO.circ=new T3.CircleGeometry(1,40);GEO.ring=new T3.RingGeometry(0.93,1,48);GEO.plane=new T3.PlaneGeometry(1,1);
  GEO.sec60=new T3.CircleGeometry(1,14,0,1.0472);GEO.quad=new T3.CircleGeometry(1,20,0,Math.PI/2);GEO.arc=new T3.CircleGeometry(1,24,-1.2,2.4);
  hemi=new T3.HemisphereLight('#fff','#888',0.7);scene.add(hemi);
  amb=new T3.AmbientLight('#000',1);scene.add(amb);
  sun=new T3.DirectionalLight('#fff',0.6);scene.add(sun);scene.add(sun.target);
  sun.castShadow=!PH.opt.lowfx;const sm=PH.mobile?1024:2048;sun.shadow.mapSize.set(sm,sm);sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.045;   // 卡通明暗下陰影痤瘡（條紋）比較明顯，偏移加大
  // 漸層天空球
  const sg=new T3.SphereGeometry(180,24,12);sg.setAttribute('color',new T3.BufferAttribute(new Float32Array(sg.attributes.position.count*3),3));
  sky=new T3.Mesh(sg,new T3.MeshBasicMaterial({vertexColors:true,side:T3.BackSide,fog:false,depthWrite:false}));scene.add(sky);
  G.ok=true;G.scene=scene;G.camera=camera;
  // 輝光（Bloom）：門檻高，只有自發光的主罐、貓縫、燈籠會暈開；減少特效或手機上不開。後製腳本沒載到就直接略過
  try{
    if(T3.EffectComposer&&T3.RenderPass&&T3.UnrealBloomPass){
      G.comp=new T3.EffectComposer(R3);G.comp.addPass(new T3.RenderPass(scene,camera));
      G.bloom=new T3.UnrealBloomPass(new T3.Vector2(256,256),.28,.3,.96);G.comp.addPass(G.bloom);   // 實測：門檻 .88 會把亮色場景整片洗白，調到只有自發光才暈開
    }
  }catch(e){G.comp=null;}
  window.addEventListener('resize',G.resize);G.resize();
  return true;
};
function setSky(top,bot){
  const a=new T3.Color(top),b=new T3.Color(bot),p=sky.geometry.attributes.position,c=sky.geometry.attributes.color,q=new T3.Color();
  for(let i=0;i<p.count;i++){let k=U.clamp(p.getY(i)/180*1.6+0.12,0,1);k=k*k*(3-2*k);q.copy(b).lerp(a,k);c.setXYZ(i,q.r,q.g,q.b);}
  c.needsUpdate=true;
}
G.resize=function(){
  if(!G.ok)return;
  const st=cv.parentElement;cw=st.clientWidth||1;ch=st.clientHeight||1;
  dpr=Math.min(window.devicePixelRatio||1,PH.opt.lowfx?1:PH.mobile?1.5:2);
  R3.setPixelRatio(dpr);R3.setSize(cw,ch,false);
  ov.width=Math.round(cw*dpr);ov.height=Math.round(ch*dpr);
  camera.aspect=cw/ch;camera.updateProjectionMatrix();
  G.cw=cw;G.ch=ch;
  if(G.comp){G.comp.setPixelRatio(dpr);G.comp.setSize(cw,ch);}
};

/* ---------- 建立關卡場景 ---------- */
function run(L,lg,c0,c1,r,g){
  const len=c1-c0+1,x=c0+len/2,z=r+.5,pal=L.def.pal,h=lg.h,m=lg.m;
  const col=lg.col||pal.block,top=lg.top||pal.top;
  switch(m){
  case 'wall':{
    // 灰泥牆＋木護牆板，頂端一條木壓條；全部是霧面手繪貼圖
    const a=add(GEO.box,MT(pal.wall,pal.wallTex||'plaster'),len,h,1,x,h/2,z,g);a.castShadow=false;
    add(GEO.box,MT(pal.trim,'wood'),len+.03,.9,1.03,x,.45,z,g).castShadow=false;
    add(GEO.box,MT(pal.cap||'#F1DFC0','wood'),len+.05,.07,1.05,x,.93,z,g).castShadow=false;
    add(GEO.box,MT('#6b4430','wood'),len+.04,.1,1.04,x,h-.05,z,g).castShadow=false;
    break;}
  case 'counter':{
    // 木櫃：櫃門只畫在面向走道的那一側，門板略歪，魚骨形把手
    const wood=lg.col||pal.block,top=lg.top||pal.top;
    rb(len-.02,h-.14,.98,.05,MT(wood,'wood'),x,(h-.14)/2+.02,z,g);
    rb(len+.04,.12,1.04,.04,MT(top,'wood'),x,h-.06,z,g);
    bx(len-.1,.05,.9,'#3b2a22',x,.025,z,g).castShadow=false;
    const open=function(cc,rr){if(cc<0||rr<0||cc>=L.w||rr>=L.h)return false;const t=L.leg[L.base[rr*L.w+cc]];return !!t&&t.k!=='solid';};
    for(let i=0;i<len;i++){
      const cx=c0+i+.5;
      [-1,1].forEach(function(s){
        if(!open(c0+i,r+s))return;
        const tilt=(((c0+i)*7+r*3+s)%5-2)*.012,d=rb(.8,h*.58,.05,.025,MT(lg.door||'#9a6648','wood'),cx,h*.45,z+s*.5,g);d.rotation.z=tilt;d.castShadow=false;
        const f=fishMesh(g,M('#F3BC68'),.32);f.position.set(cx+.22,h*.62,z+s*.535);
      });
    }
    break;}
  case 'basket':{
    // 一籃蔬菜：裝飾比可互動物件低調
    for(let i=0;i<len;i++){
      const cx=c0+i+.5;cy(.42,h-.08,MT('#b98a5a','weave'),cx,(h-.08)/2,z,g);
      bl(.16,.14,.16,'#6E8D55',cx-.12,h,z+.05,g);bl(.14,.12,.14,'#d9874a',cx+.12,h-.02,z-.08,g);bl(.12,.1,.12,'#c9b26a',cx+.02,h+.04,z+.14,g);
    }
    break;}
  case 'cloudwall':{
    bx(len,h*.7,1,'#efe2d2',x,h*.35,z,g).castShadow=false;
    for(let i=0;i<len;i++){const m2=bl(.62,.5,.62,'#f4eadf',c0+i+.5,h*.72+((c0+i+r)%2)*.12,z,g);m2.castShadow=false;}
    break;}
  case 'rim':{
    add(GEO.box,MT('#b4b9c2','tin'),len,h,1,x,h/2,z,g).castShadow=false;bx(len+.04,.14,1.04,'#E8C77A',x,h-.2,z,g).castShadow=false;add(GEO.box,MT('#8f95a2','tin'),len+.02,.5,1.02,x,.25,z,g).castShadow=false;
    break;}
  case 'block':
    // 手工感：圓角＋手繪貼圖（只是外觀，碰撞照格子）
    rb(len,h,1,Math.min(.08,h*.2),MT(col,lg.tex||pal.blockTex||'wood'),x,h/2,z,g);rb(len+.04,.08,1.04,.03,MT(top,lg.tex||pal.blockTex||'wood'),x,h+.02,z,g);
    if(h>1.6)for(let i=0;i<len;i++)bx(.5,.06,.02,top,c0+i+.5,h*.62,z+.51,g).castShadow=false;
    break;
  case 'gapblock':{
    const lo=lg.lo||.34;
    rb(len,h-lo,1,.05,MT(col,'wood'),x,(h+lo)/2,z,g);rb(len+.04,.08,1.04,.03,MT(top,'wood'),x,h+.02,z,g);
    [c0+.08,c1+.92].forEach(function(px){cy(.06,lo,'#5a3d24',px,lo/2,z-.4,g);cy(.06,lo,'#5a3d24',px,lo/2,z+.4,g);});
    const s=flat(GEO.plane,MB('#1a1022',0.35),x,.011,z,g);s.scale.set(len*.96,.96,1);
    // 小洞入口：從地面視角看得出來的深色拱門，門口有磨損、爪痕和一撮貓毛
    const pass=function(cc,rr){if(cc<0||rr<0||cc>=L.w||rr>=L.h)return false;const t=L.leg[L.base[rr*L.w+cc]];return !!t&&t.k!=='solid';};
    const mouth=function(px,pz,ry,ox,oz){
      const a=new T3.Mesh(GEO.circ,MB('#140c1c',.92));a.scale.set(.3,Math.min(.42,lo*.95),1);a.position.set(px,0,pz);a.rotation.y=ry;g.add(a);
      const rim=new T3.Mesh(GEO.ring,MB('#F1DFC0',.55));rim.scale.set(.33,Math.min(.45,lo*1.02),1);rim.position.set(px,0,pz);rim.rotation.y=ry;g.add(rim);
      for(let k=-1;k<=1;k++){const sc=flat(GEO.plane,MB('#F1DFC0',.45),px+ox*.3+(oz?k*.07:0),.016,pz+oz*.3+(ox?k*.07:0),g);sc.scale.set(ox?.22:.025,ox?.025:.22,1);}
      [[.18,.1],[-.2,.16]].forEach(function(q){const t=bl(.016,.006,.03,'#e9d6b8',px+ox*.42+(oz?q[0]:q[1]*.3),.008,pz+oz*.42+(ox?q[0]:q[1]*.3),g);t.castShadow=false;t.rotation.y=q[0]*5;});   // 一小撮貓毛，壓扁貼地，不像可撿的東西
    };
    for(let i=0;i<len;i++){
      const cc=c0+i,cx=cc+.5;
      if(pass(cc,r-1))mouth(cx,r-.005,0,0,-1);
      if(pass(cc,r+1))mouth(cx,r+1.005,0,0,1);
      if(i===0&&pass(cc-1,r))mouth(cc-.005,z,Math.PI/2,-1,0);
      if(i===len-1&&pass(cc+1,r))mouth(cc+1.005,z,Math.PI/2,1,0);
    }
    break;}
  case 'table':
    bx(len,.1,1,col,x,h-.02,z,g);
    [c0+.12,c1+.88].forEach(function(px){cy(.07,h-.06,'#e58f4e',px,(h-.06)/2,z,g);});
    break;
  case 'sofa':
    rb(len,.3,1,.08,MT('#4f7f74','weave'),x,.38,z,g);rb(len,.62,.34,.1,MT('#3d6b61','weave'),x,.64,z-.33,g);
    rb(.3,.5,1,.1,MT('#3d6b61','weave'),c0+.15,.5,z,g);rb(.3,.5,1,.1,MT('#3d6b61','weave'),c1+.85,.5,z,g);
    for(let i=0;i<len;i++)rb(.8,.12,.6,.05,MT('#F1DFC0','weave'),c0+i+.5,.56,z+.1,g);
    break;
  case 'rack':
    cy(.05,1.5,MT('#805238','wood'),x-.35,.75,z,g);cy(.05,1.5,MT('#805238','wood'),x+.35,.75,z,g);rb(.86,.07,.07,.02,MT('#805238','wood'),x,1.45,z,g);
    bl(.06,.06,.06,'#F3BC68',x-.35,1.52,z,g);bl(.06,.06,.06,'#F3BC68',x+.35,1.52,z,g);
    break;
  case 'fence':
    // 光柵欄：只有影子穿得過
    for(let i=0;i<len*3;i++){const m2=new T3.Mesh(GEO.box,MB('#fff2c4',0.55,true));m2.scale.set(.05,h,.05);m2.position.set(c0+(i+.5)/3,h/2,z);g.add(m2);}
    bx(len,.08,.14,'#c9a24a',x,h+.02,z,g);bx(len,.06,.2,'#c9a24a',x,.03,z,g);
    break;
  case 'grate':
    bx(len,.06,1,'#3a3a4a',x,.03,z,g);
    break;
  case 'pillar':
    for(let i=0;i<len;i++){cy(.44,h,col,c0+i+.5,h/2,z,g);cy(.5,.12,top,c0+i+.5,.06,z,g);cy(.5,.12,top,c0+i+.5,h-.06,z,g);}
    break;
  }
}
G.load=function(L){
  if(!G.ok)return;
  if(root)scene.remove(root);
  root=new T3.Group();scene.add(root);G.cur=root;G.anim.length=0;G.lanterns=0;G.parts.length=0;G.rings.length=0;G.txt.length=0;G.shake=0;
  const def=L.def,pal=def.pal,mood=def.mood,w=L.w,h=L.h;
  scene.fog=new T3.Fog(pal.fog,pal.fogNear,pal.fogFar);
  setSky(pal.sky,pal.sky2||pal.fog);
  hemi.color.set(mood.hemi[0]);hemi.groundColor.set(mood.hemi[1]);const lk=mood.dark?0.9:LK;   // 夜景關本來就暗，係數少打一點
  hemi.intensity=mood.hemi[2]*lk;
  amb.color.set(mood.amb||'#000000');amb.intensity=mood.amb?(mood.ambI||0.6)*lk:0;
  // 偷罐後的警戒色：環境光慢慢偏向珊瑚紅並微微脈動（只有設定了 mood.alarm 的關卡）
  G.moodK=0;G.moodBase=new T3.Color(mood.hemi[0]);G.moodAlarm=mood.alarm?new T3.Color(mood.alarm):null;
  sun.color.set(mood.sun[0]);sun.intensity=mood.sun[1]*lk;
  const sp=mood.sun[2];sun.position.set(sp[0],sp[1],sp[2]);sun.target.position.set(w/2,0,h/2);
  const sc=sun.shadow.camera,hs=Math.max(w,h)*0.62+4;sc.left=-hs;sc.right=hs;sc.top=hs;sc.bottom=-hs;sc.near=1;sc.far=120;sc.updateProjectionMatrix();
  sun.position.set(w/2+(sp[0]-w/2)*1.2,sp[1]*1.6,h/2+(sp[2]-h/2)*1.2);
  // 地板（每格一塊小磚；變成湯的格子會沉下去）
  const tiles=[];
  for(let r=0;r<h;r++)for(let c=0;c<w;c++){
    const lg=L.leg[L.base[r*w+c]];let fl=null;
    if(lg.fl!=null)fl=lg.fl;else if(lg.k==='gap'||lg.k==='pipe'||lg.k==='shade')fl=0;
    if(fl!=null)tiles.push({c:c,r:r,fl:fl,y:-.15,ty:-.15});
  }
  G.tiles=tiles;
  const fm=new T3.InstancedMesh(new T3.BoxGeometry(.985,.3,.985),STD({color:'#ffffff',map:paint(pal.floorTex||'plank'),roughness:.95}),Math.max(1,tiles.length));
  fm.receiveShadow=true;fm.frustumCulled=false;
  const col=new T3.Color();G.mtx=new T3.Matrix4();
  tiles.forEach(function(q,i){
    const odd=(q.c+q.r)%2;
    col.set(q.fl===2?(pal.floor[4]||'#7fd0e6'):pal.floor[(q.fl?2:0)+odd]||pal.floor[odd]);
    fm.setColorAt(i,col);G.mtx.makeTranslation(q.c+.5,q.y,q.r+.5);fm.setMatrixAt(i,G.mtx);
  });
  if(fm.instanceColor)fm.instanceColor.needsUpdate=true;
  root.add(fm);G.floor=fm;G.floorRev=-1;G.floorAnim=false;
  // 牆、櫃子、家具：同一列連續的相同格子合併成一個長方塊
  const tg=gp(0,0,0);
  for(let r=0;r<h;r++){
    let c=0;
    while(c<w){
      const chh=L.base[r*w+c],lg=L.leg[chh];
      if(!lg.m||lg.m==='none'){c++;continue;}
      let c2=c;while(c2+1<w&&L.base[r*w+c2+1]===chh)c2++;
      run(L,lg,c,c2,r,tg);c=c2+1;
    }
  }
  // 影子帶：預設的陰影表面
  for(let r=0;r<h;r++){
    let c=0;
    while(c<w){
      if(!L.shade[r*w+c]||L.leg[L.base[r*w+c]].k==='shade'){c++;continue;}
      let c2=c;while(c2+1<w&&L.shade[r*w+c2+1]&&L.leg[L.base[r*w+c2+1]].k!=='shade')c2++;
      const s=flat(GEO.plane,MB('#140a26',0.42),(c+c2+1)/2,.013,r+.5);s.scale.set(c2-c+1,1,1);c=c2+1;
    }
  }
  // 湯／海
  G.liquid=null;
  if(pal.liquid){
    // 湯／水面：簡化平面＋緩慢流動的手繪漩渦，不做流體模擬
    const lt=paint('swirl').clone();lt.needsUpdate=true;lt.wrapS=lt.wrapT=T3.RepeatWrapping;lt.repeat.set((w+30)/3,(h+30)/3);
    G.liquid=add(GEO.box,STD({color:pal.liquid,map:lt,roughness:.55,transparent:true,opacity:.94}),w+30,.3,h+30,w/2,pal.liquidY,h/2);
    G.liquid.castShadow=false;G.ly=pal.liquidY;G.liqTex=lt;
  }
  // 地基：關卡外圍的底色
  const base=bx(w+60,.4,h+60,pal.fog,w/2,pal.liquid?-1.9:-.52,h/2);base.castShadow=false;
  G.buildWorld(L);
  if(def.build)def.build(B,L);
  G.cd=2.3;G.chh=.95;G.cl=.5;G.look=new T3.Vector3(L.def.start.x,.5,L.def.start.y);G.want=new T3.Vector3();G.lookp=new T3.Vector3();
  PH.S.camSnap=true;
};
function updFloor(L,dt){
  if(G.floorRev!==L.rev){
    G.floorRev=L.rev;
    for(const q of G.tiles){const k=W.kind(q.c,q.r);q.ty=k==='hazard'?-.8:-.15;if(q.ty!==q.y)G.floorAnim=true;}
  }
  if(G.floorAnim){
    let any=false;
    G.tiles.forEach(function(q,i){
      if(q.y===q.ty)return;
      const d=q.ty-q.y,st=dt*(d<0?0.9:1.6)*(1+((q.c*7+q.r*13)%5)*0.25);
      q.y=Math.abs(d)<=st?q.ty:q.y+Math.sign(d)*st;any=true;
      G.mtx.makeTranslation(q.c+.5,q.y,q.r+.5);G.floor.setMatrixAt(i,G.mtx);
    });
    G.floor.instanceMatrix.needsUpdate=true;G.floorAnim=any;
  }
  if(G.liquid){
    const pal=L.def.pal,tg=pal.liquidRise&&L.f[pal.liquidRise]?-.3:pal.liquidY;
    G.ly+=(tg-G.ly)*Math.min(1,dt*1.4);G.liquid.position.y=G.ly+Math.sin(G.t*1.3)*.015;
    if(G.liqTex){G.liqTex.offset.x=(G.liqTex.offset.x+dt*.018)%1;G.liqTex.offset.y=Math.sin(G.t*.4)*.04;}
  }
}

/* ---------- 鏡頭：貼在貓背後、略高；會被牆與家具擋住，不穿牆、不拉成俯瞰 ---------- */
function camBlock(x,y,z){
  if(y<0.07)return true;
  const b=W.camBox(Math.floor(x),Math.floor(z));
  return !!b&&y>b[0]-.05&&y<b[1]+.08;
}
function camRay(ax,ay,az,bx_,by,bz){
  const Lr=Math.hypot(bx_-ax,by-ay,bz-az),n=Math.max(1,Math.ceil(Lr/.07));
  for(let i=1;i<=n;i++){const t=i/n;if(camBlock(ax+(bx_-ax)*t,ay+(by-ay)*t,az+(bz-az)*t))return Math.max(.1,(i-2)/n);}
  return 1;
}
G.camSees=function(x,y,z){
  const cp=camera.position,dx=x-cp.x,dy=y-cp.y,dz=z-cp.z,Lr=Math.hypot(dx,dy,dz);
  camera.getWorldDirection(V3);
  if((dx*V3.x+dy*V3.y+dz*V3.z)/Math.max(.001,Lr)<.55)return false;
  return camRay(cp.x,cp.y,cp.z,x,y,z)>=1;
};
G.toScreen=function(x,y,z){
  V3.set(x,y,z).applyMatrix4(camera.matrixWorldInverse);const front=V3.z<-.05;V3.applyMatrix4(camera.projectionMatrix);
  return {x:(V3.x*.5+.5)*cw,y:(-V3.y*.5+.5)*ch,front:front};
};
// 原本的每幀係數是以 60fps 調的；換算成跟幀率無關，120／144Hz 螢幕上手感才一致
function ease(k60,dt){return 1-Math.pow(1-k60,Math.min(0.1,dt)*60);}
function updCamera(dt){
  const L=PH.L,P=PH.P,S=PH.S,F=PH.FORMS[P.form].cam;
  const snap=S.camSnap;S.camSnap=false;
  if(S.mode==='title'||S.mode==='ending'){
    const a=G.t*.12,cx=L.w/2-1,cz=L.h/2;
    camera.position.set(cx+Math.cos(a)*3.2,2.5,cz+Math.sin(a)*2.6);camera.lookAt(cx-Math.cos(a)*1.5,.6,cz-Math.sin(a)*1.5);
    sky.position.copy(camera.position);return;
  }
  if(S.mode==='cut'&&G.cut){
    const a=G.t*.5,q=G.cut;
    G.want.set(q.x+Math.cos(a)*2.7,1.5,q.y+Math.sin(a)*2.7);camera.position.lerp(G.want,snap?1:.08);
    G.look.lerp(G.lookp.set(q.x,.55,q.y),.15);camera.lookAt(G.look);sky.position.copy(camera.position);return;
  }
  const fx=Math.cos(S.yaw),fz=Math.sin(S.yaw),px=P.x,pz=P.y;
  const far=(PH.Boss&&PH.Boss.active)?1.45:1;
  const e8=ease(.08,dt);G.cd+=(F.d*far-G.cd)*e8;G.chh+=(F.h*far-G.chh)*e8;G.cl+=(F.l-G.cl)*e8;
  if(P.hidden&&P.hidden.t==='box'){
    // 紙箱裡：只能從縫往外看，掀蓋看得多也更暴露
    const ey=.34+P.lift*.16;
    G.want.set(px-fx*.1,ey,pz-fz*.1);G.lookp.set(px+fx*2,ey+S.pitch*1.4,pz+fz*2);
    camera.position.lerp(G.want,snap?1:ease(.35,dt));G.look.lerp(G.lookp,snap?1:ease(.45,dt));
  }else{
    const m=P.lean*.55,tx=px-fz*m,tz=pz+fx*m,ty=G.cl+.05+(P.fz||0);
    const d=G.cd*(1-Math.abs(P.lean)*.3),cyy=Math.max(.14,G.chh-S.pitch*d*.75+(P.fz||0));
    const k=camRay(tx,ty,tz,tx-fx*d,cyy,tz-fz*d);
    G.want.set(tx-fx*d*k,ty+(cyy-ty)*k,tz-fz*d*k);
    G.lookp.set(tx+fx*1.1,G.cl+S.pitch*1.9+(P.fz||0),tz+fz*1.1);
    camera.position.lerp(G.want,snap?1:ease(.28,dt));G.look.lerp(G.lookp,snap?1:ease(.32,dt));
  }
  if(G.shake>0.05){camera.position.x+=(Math.random()-.5)*G.shake*.012;camera.position.y+=(Math.random()-.5)*G.shake*.012;G.shake*=Math.pow(.02,dt);}
  camera.lookAt(G.look);
  sky.position.copy(camera.position);
}

/* ---------- 粒子、聲音圈 ---------- */
function updFx(dt){
  const pool=G.pool;
  for(let i=G.parts.length-1;i>=0;i--){const p=G.parts[i];p.a-=dt*1.1;p.vy-=6*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.03){p.y=.03;p.vy*=-.3;}if(p.a<=0)G.parts.splice(i,1);}
  for(let i=0;i<pool.parts.length;i++){
    const m=pool.parts[i],p=G.parts[i];
    if(!p){m.visible=false;continue;}
    m.visible=true;m.position.set(p.x,p.y,p.z);const s=.025+p.a*.035;m.scale.set(s,s,s);m.material.color.set(p.c);
  }
  for(let i=G.rings.length-1;i>=0;i--){const r=G.rings[i];r.t+=dt;if(r.t>.9)G.rings.splice(i,1);}
  for(let i=0;i<pool.rings.length;i++){
    const m=pool.rings[i],r=G.rings[i];
    if(!r){m.visible=false;continue;}
    const k=r.t/.9,s=Math.max(.2,r.max*k);
    m.visible=true;m.position.set(r.x,.06,r.y);m.scale.set(s,s,1);m.material.color.set(r.c);m.material.opacity=(1-k)*.7;
  }
}

/* ---------- 2D 疊層：浮字、狗的狀態圖示、目標指示、畫縫模式 ---------- */
function icon(x,y,type,ch_,s){
  const c=ox;s=s||13;
  c.beginPath();
  if(type==='tri'){c.moveTo(x,y-s);c.lineTo(x+s,y+s*.8);c.lineTo(x-s,y+s*.8);}
  else if(type==='dia'){c.moveTo(x,y-s);c.lineTo(x+s,y);c.lineTo(x,y+s);c.lineTo(x-s,y);}
  else c.arc(x,y,s,0,6.3);
  c.closePath();c.fill();c.lineWidth=2.5;c.strokeStyle='#2b1b2e';c.stroke();
  c.fillStyle='#2b1b2e';c.font='800 '+Math.round(s*1.15)+'px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(ch_,x,y+(type==='tri'?s*.25:1));
}
const ICONS={chase:['tri','#ef5d50','!'],inspect:['tri','#ef5d50','嗅'],sus:['dia','#ffd23f','?'],search:['dia','#ffd23f','…'],stun:['cir','#ffffff','@'],
  sleep:['cir','#bfe0ff','Z'],seal:['dia','#ffd23f','封'],wipe:['cir','#7fd0e6','擦'],shield:['cir','#7fd0e6','盾'],spawn:['tri','#ef5d50','↓']};
function fishbone(x,y,s,col){
  const c=ox;c.strokeStyle=col;c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(x-s,y);c.lineTo(x+s*.8,y);
  for(let i=-1;i<=1;i++){c.moveTo(x+i*s*.45,y-s*.5);c.lineTo(x+i*s*.45,y+s*.5);}
  c.moveTo(x+s*.8,y);c.lineTo(x+s*1.25,y-s*.4);c.moveTo(x+s*.8,y);c.lineTo(x+s*1.25,y+s*.4);c.stroke();
  c.beginPath();c.arc(x-s*1.15,y,s*.28,0,6.3);c.fillStyle=col;c.fill();
}
function edge(p,m){
  if(!p.front){p.x=cw-p.x;p.y=ch+99;}
  p.off=p.x<m||p.x>cw-m||p.y<60||p.y>ch-100||!p.front;
  p.x=U.clamp(p.x,m,cw-m);p.y=U.clamp(p.y,64,ch-104);return p;
}
function drawOverlay(dt){
  const L=PH.L,P=PH.P,S=PH.S,SM=PH.Seams,c=ox;
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,cw,ch);
  if(G.flashT>0){G.flashT-=dt;c.globalAlpha=Math.max(0,G.flashT)*1.2;c.fillStyle=G.flashC;c.fillRect(0,0,cw,ch);c.globalAlpha=1;}
  if(S.mode==='title'||S.mode==='ending')return;
  // 浮字
  for(let i=G.txt.length-1;i>=0;i--){
    const t=G.txt[i];t.t+=dt;if(t.t>1.5){G.txt.splice(i,1);continue;}
    const p=G.toScreen(t.x,1.1+t.t*.7,t.y);if(!p.front)continue;
    c.globalAlpha=Math.min(1,(1.5-t.t)*2);c.font='800 17px '+FONT;c.textAlign='center';c.textBaseline='middle';
    c.lineWidth=4;c.strokeStyle='#2b1b2e';c.strokeText(t.s,p.x,p.y);c.fillStyle=t.c;c.fillText(t.s,p.x,p.y);c.globalAlpha=1;
  }
  // 狗的狀態（只有鏡頭真的看得到牠時才畫，不透牆）
  for(const d of L.dogs){
    if(!d.active)continue;
    const hy=d.K.heavy?1.25:d.kind==='corgi'?.95:1.2;
    if(!G.camSees(d.x,hy-.3,d.y))continue;
    const p=G.toScreen(d.x,hy+.25,d.y),ic=ICONS[PH.Dogs.icon(d)];
    if(ic){c.fillStyle=ic[1];icon(p.x,p.y-10,ic[0],ic[2],12);}
    if(d.meter>.05&&d.state!=='chase'&&d.state!=='pounce'&&d.stunT<=0){
      c.fillStyle='rgba(43,27,46,.8)';c.fillRect(p.x-22,p.y+6,44,7);c.fillStyle=d.meter>.7?'#ef5d50':'#ffd23f';c.fillRect(p.x-21,p.y+7,42*d.meter,5);
    }
    if(d.sleepy>.1&&d.stunT<=0){c.fillStyle='#8fc3b4';c.fillRect(p.x-21,p.y+15,42*Math.min(1,d.sleepy/2.5),4);}
  }
  // 目標指示（地圖罐的導航）
  const ob=PH.Game.obj;
  if(ob&&ob.x!=null&&PH.opt.hints&&S.mode==='play'&&!SM.draw){
    const p=edge(G.toScreen(ob.x,1.5,ob.y),26),bob=Math.sin(G.t*4)*4;
    c.fillStyle='#ffd23f';c.strokeStyle='#2b1b2e';c.lineWidth=2.5;
    if(p.off){
      const a=Math.atan2(p.y-ch/2,p.x-cw/2);c.save();c.translate(p.x,p.y);c.rotate(a);
      c.beginPath();c.moveTo(14,0);c.lineTo(-8,-10);c.lineTo(-8,10);c.closePath();c.fill();c.stroke();c.restore();
    }else{c.beginPath();c.moveTo(p.x,p.y+10+bob);c.lineTo(p.x-9,p.y-6+bob);c.lineTo(p.x+9,p.y-6+bob);c.closePath();c.fill();c.stroke();}
  }
  // 縫點的螢幕位置（畫縫模式的點選依據）
  SM.screen.length=0;
  if(SM.draw){
    const D=SM.draw;
    c.fillStyle='rgba(20,12,36,.28)';c.fillRect(0,0,cw,ch);
    for(const a of L.by.anchor){
      if(!a.found||(a.off&&L.f[a.off]))continue;
      const p=edge(G.toScreen(a.x,.55,a.y),30),start=SM.startable(a),bad=a.sealUntil||a.wipedUntil||a.sealing>0||!W.anchorOn(a);
      SM.screen.push({a:a,x:p.x,y:p.y,start:start});
      const pul=1+Math.sin(G.t*6)*.12,rad=(start?21:16)*(start&&!D.from?pul:1);
      c.beginPath();c.arc(p.x,p.y,rad,0,6.3);
      c.fillStyle=bad?'rgba(120,120,130,.85)':a===D.from?'#ffd23f':a===D.hover?(D.res&&D.res.ok?'#8fe3b4':'#ef5d50'):start?'rgba(127,208,230,.95)':'rgba(251,238,214,.9)';
      c.fill();c.lineWidth=3;c.strokeStyle='#2b1b2e';c.stroke();
      fishbone(p.x+1,p.y,9,'#2b1b2e');
      if(bad){c.strokeStyle='#ef5d50';c.lineWidth=4;c.beginPath();c.moveTo(p.x-12,p.y-12);c.lineTo(p.x+12,p.y+12);c.moveTo(p.x+12,p.y-12);c.lineTo(p.x-12,p.y+12);c.stroke();}
      c.font='800 13px '+FONT;c.textAlign='center';c.textBaseline='top';c.lineWidth=3;c.strokeStyle='#2b1b2e';
      c.strokeText(a.name,p.x,p.y+rad+3);c.fillStyle='#fbeed6';c.fillText(a.name,p.x,p.y+rad+3);
    }
    if(D.fresh){        // 進入模式時，起點已選好：把指標放到建議的終點（沒有的話放在起點）
      D.fresh=false;let b=null;
      const cs=SM.cands(D.from);let tgt=null;
      for(const x of cs){const ok=SM.check(D.from,x).ok;if(!tgt||(ok&&!tgt.ok))tgt={a:x,ok:ok};}
      for(const s of SM.screen){if(tgt&&s.a===tgt.a)b=s;}
      if(!b)for(const s of SM.screen)if(s.a===D.from)b=s;
      if(tgt){D.hover=tgt.a;D.res=SM.check(D.from,tgt.a);}
      if(b&&D.cx<0){D.cx=b.x;D.cy=b.y;if(PH.UI.setCursor)PH.UI.setCursor(b.x,b.y);}
    }
    if(D.from){
      let fp=null,hp=null;
      for(const s of SM.screen){if(s.a===D.from)fp=s;if(s.a===D.hover)hp=s;}
      if(fp){
        const ex=hp?hp.x:D.cx,ey=hp?hp.y:D.cy,ok=D.res&&D.res.ok;
        c.strokeStyle=hp?(ok?'#8fe3b4':'#ef5d50'):'#7fd0e6';c.lineWidth=5;c.setLineDash([10,7]);c.lineDashOffset=-G.t*40;
        c.beginPath();c.moveTo(fp.x,fp.y);c.lineTo(ex,ey);c.stroke();c.setLineDash([]);
        if(D.res){
          const tx=(fp.x+ex)/2,ty=(fp.y+ey)/2-16,s=ok?D.res.dist.toFixed(1)+' 公尺　消耗 '+D.res.cost+'　點一下確認':D.res.why;
          c.font='800 15px '+FONT;c.textAlign='center';c.textBaseline='middle';
          const wd=c.measureText(s).width+18;c.fillStyle=ok?'#8fe3b4':'#ef5d50';c.fillRect(U.clamp(tx-wd/2,6,cw-wd-6),ty-14,wd,28);
          c.fillStyle='#2b1b2e';c.fillText(s,U.clamp(tx,wd/2+6,cw-wd/2-6),ty+1);
        }
      }
    }
    // 貓掌指標
    if(D.cx>=0){c.fillStyle='#fbeed6';c.strokeStyle='#2b1b2e';c.lineWidth=2.5;c.beginPath();c.arc(D.cx,D.cy,7,0,6.3);c.fill();c.stroke();
      for(let i=-1;i<=1;i++){c.beginPath();c.arc(D.cx+i*7,D.cy-10+Math.abs(i)*3,3.4,0,6.3);c.fill();c.stroke();}}
    // 專注值
    const fk=P.focus/PH.CFG.seam.focusMax;c.fillStyle='rgba(43,27,46,.8)';c.fillRect(cw/2-71,ch-196,142,12);c.fillStyle=fk>0?'#7fd0e6':'#777';c.fillRect(cw/2-70,ch-195,140*fk,10);   // 實測：放在 ch-150 會被底部提示框壓住
    c.font='800 12px '+FONT;c.textAlign='center';c.textBaseline='bottom';c.fillStyle='#fbeed6';c.fillText(fk>0?'畫縫專注（時間變慢）':'專注用完，時間恢復正常',cw/2,ch-199);
  }
}
G.draw=function(dt){
  if(!G.ok||!PH.L||!PH.P)return;
  const L=PH.L;G.t+=dt;
  updFloor(L,dt);
  G.sync(L,PH.P,G.t,dt);
  for(const f of G.anim)f(G.t,dt);
  if(L.def.draw)L.def.draw(L,G.t);
  updCamera(dt);
  updFx(dt);
  if(G.moodAlarm){
    G.moodK+=((L.theft?1:0)-G.moodK)*Math.min(1,dt*.8);
    const pulse=PH.opt.flash?0:Math.sin(G.t*2.4)*.08;
    hemi.color.copy(G.moodBase).lerp(G.moodAlarm,U.clamp(G.moodK*(.32+pulse),0,1));
  }
  if(G.comp&&!PH.opt.lowfx&&!PH.mobile){
    try{G.comp.render(dt);}catch(e){G.comp=null;R3.render(scene,camera);}   // 後製出錯就退回一般繪製，不讓畫面黑掉
  }else R3.render(scene,camera);
  drawOverlay(dt);
  watchFps(dt);
};
G.setLow=function(){if(R3){R3.shadowMap.enabled=!PH.opt.lowfx;sun.castShadow=!PH.opt.lowfx;G.resize();}};
// 掉幀偵測：遊玩中連續幾秒平均低於約 28fps，自動切到「減少特效」（每次開遊戲最多一次）
const fw={t:0,n:0,done:false};
function watchFps(dt){
  if(fw.done||PH.opt.lowfx||PH.S.mode!=='play'||dt<=0)return;
  fw.t+=dt;fw.n++;
  if(fw.t<4)return;
  const avg=fw.t/fw.n;fw.t=0;fw.n=0;
  if(avg>1/28){
    fw.done=true;PH.opt.lowfx=true;G.setLow();PH.saveGame();
    const b=document.getElementById('o_lowfx');if(b)b.checked=true;
    PH.UI.say('畫面有點卡，已自動切換成「減少特效」。可以在設定裡關掉。',5);
  }
}
})();

;
/* ===== js/models.js ===== */
/* 模型：貓（五種形態）、狗（九種）、月亮總督、機關與物件。全部用簡單幾何體拼成軟陶玩具風。 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,W=PH.World,G=PH.GFX,H=G.h,T3=H.T3;
const M=H.M,MB=H.MB,MT=H.MT,add=H.add,bx=H.bx,bl=H.bl,cy=H.cy,cn=H.cn,gp=H.gp,flat=H.flat,rb=H.rb,GEO=H.GEO;
const EB={},ES={};
const CANCOL={training:'#ff9ec4',prologue:'#8fc3b4',kitchen:'#F6CD79',laundry:'#ff8f6a',museum:'#5a4a9a',market:'#ffd23f',moon:'#fff2c4',escape:'#fff2c4'};
function basic(c,op,addv){return new T3.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?1:op,depthWrite:false,side:T3.DoubleSide,blending:addv?T3.AdditiveBlending:T3.NormalBlending});}
function tor(R,r,c,x,y,z,p){return add(new T3.TorusGeometry(R,r,6,12),c,1,1,1,x,y,z,p);}

function makeCan(p,col){
  const g=gp(0,0,0,p);
  cy(.13,.2,'#dfe6ec',0,.1,0,g);cy(.137,.1,col||'#3fa9e0',0,.1,0,g);bl(.05,.035,.03,'#ffffff',0,.1,.13,g);cy(.1,.02,'#f7fafc',0,.205,0,g);
  return g;
}
function fishboneMesh(p,mat,s){
  const g=gp(0,0,0,p);
  add(GEO.box,mat,.5*s,.05*s,.05*s,0,0,0,g);
  [-.14,0,.14].forEach(function(dx){add(GEO.box,mat,.05*s,.24*s,.05*s,dx*s,0,0,g);});
  add(GEO.ico,mat,.07*s,.07*s,.05*s,-.3*s,0,0,g);
  add(GEO.box,mat,.16*s,.045*s,.05*s,.3*s,.05*s,0,g).rotation.z=.7;add(GEO.box,mat,.16*s,.045*s,.05*s,.3*s,-.05*s,0,g).rotation.z=-.7;
  g.children.forEach(function(m){m.castShadow=false;m.receiveShadow=false;});
  return g;
}

/* ---------- 咪嚕 ---------- */
/* 咪嚕：奶油橘白小貓，像精緻的手作公仔。
   身體是一整條車床曲線（臀部→腰→胸→往上彎的脖子），頭是壓扁臉的球，毛色與斑紋畫在頂點色上；
   尾巴是每幀重算的連續彎管；外面一圈深色描邊（反向外殼），童話繪本感、也讓輪廓從背後一眼認得。 */
const CATC={OR:'#D99556',CR:'#F6E7CF',DK:'#b9733f',PK:'#e7a29a',EY:'#2b1b2e',LINE:'#2b1b2e'};
let CATG=null;
function sstep(a,b,v){const t=U.clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);}
function paintGeo(geo,fn){
  const p=geo.attributes.position,col=new Float32Array(p.count*3),c=new T3.Color();
  for(let i=0;i<p.count;i++){fn(p.getX(i),p.getY(i),p.getZ(i),c);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;}
  geo.setAttribute('color',new T3.BufferAttribute(col,3));return geo;
}
// 描邊用的外殼：每個頂點沿法線往外推 w
function hullGeo(geo,w){
  const g=geo.clone(),p=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*w,p.getY(i)+n.getY(i)*w,p.getZ(i)+n.getZ(i)*w);
  if(g.attributes.color)g.deleteAttribute('color');
  return g;
}
function catGeo(){
  if(CATG)return CATG;
  const OR=new T3.Color(CATC.OR),CR=new T3.Color(CATC.CR),DK=new T3.Color(CATC.DK),W=.012;
  // 身體：沿長度方向的半徑剖面（尾端→臀→腰→胸→脖子）
  const prof=[[.001,-.31],[.08,-.3],[.14,-.27],[.172,-.21],[.18,-.14],[.168,-.06],[.152,.01],[.158,.08],[.165,.14],[.15,.21],[.118,.27],[.092,.31],[.06,.345],[.001,.36]].map(function(q){return new T3.Vector2(q[0],q[1]);});
  const body=new T3.LatheGeometry(prof,22,Math.PI/2);   // 接縫轉到肚子下面
  body.rotateZ(-Math.PI/2);body.scale(1,1,.9);
  const bp=body.attributes.position,pre=new Float32Array(bp.count);
  for(let i=0;i<bp.count;i++){const x=bp.getX(i),y=bp.getY(i);pre[i]=y;bp.setY(i,y+.24+(x>.06?(x-.06)*(x-.06)*1.6:0));}   // 前段往上彎成脖子
  body.computeVertexNormals();
  let k=0;
  paintGeo(body,function(x,y,z,c){
    const yy=pre[k++];c.copy(OR);
    c.lerp(CR,Math.max(sstep(-.04,-.11,yy),sstep(.12,.22,x)*sstep(.06,-.04,yy)));            // 肚子、胸口奶油色
    if(yy>.07)[-.17,-.07,.03].forEach(function(cx){c.lerp(DK,(1-sstep(.012,.026,Math.abs(x-cx)))*.85);});   // 背上三道斑紋
  });
  // 頭：臉稍微壓平，吻部與下巴奶油色、額頭三道細紋
  const head=new T3.SphereGeometry(1,28,20);head.scale(.2,.18,.205);
  const hp=head.attributes.position;for(let i=0;i<hp.count;i++){const x=hp.getX(i);if(x>.1)hp.setX(i,.1+(x-.1)*.8);}
  head.computeVertexNormals();
  paintGeo(head,function(x,y,z,c){
    c.copy(OR);c.lerp(CR,Math.max(sstep(.08,.15,x)*sstep(.0,-.05,y),sstep(-.1,-.15,y)));
    if(y>.11&&x>-.06&&x<.1){const az=Math.abs(z);c.lerp(DK,(az<.016||(az>.045&&az<.064))?.85:0);}
  });
  // 腿：粗短，腳掌奶油色
  const leg=new T3.LatheGeometry([[.001,-.155],[.04,-.152],[.058,-.138],[.06,-.118],[.05,-.095],[.046,-.05],[.05,0],[.052,.03],[.001,.05]].map(function(q){return new T3.Vector2(q[0],q[1]);}),14);
  leg.computeVertexNormals();
  paintGeo(leg,function(x,y,z,c){c.copy(OR).lerp(CR,sstep(-.09,-.115,y));});
  const ear=new T3.ConeGeometry(1,1,12);ear.scale(.035,.15,.075);ear.translate(0,.075,0);
  const earIn=new T3.ConeGeometry(1,1,10);earIn.scale(.012,.1,.05);earIn.translate(.022,.06,0);
  const wh=new T3.CylinderGeometry(.004,.0015,1,4);wh.rotateX(Math.PI/2);wh.translate(0,0,.5);   // 鬍鬚：沿 +z 長出去
  CATG={body:body,bodyH:hullGeo(body,W),head:head,headH:hullGeo(head,W),leg:leg,legH:hullGeo(leg,W),ear:ear,earH:hullGeo(ear,W*.8),earIn:earIn,wh:wh,ball:new T3.SphereGeometry(1,16,12)};
  return CATG;
}
// 連續彎管（尾巴）：S 段、每圈 R 個頂點，形狀每幀用 setTube 更新
function tubeGeo(S,R,colored){
  const n=(S+1)*(R+1),g=new T3.BufferGeometry(),idx=[];
  g.setAttribute('position',new T3.BufferAttribute(new Float32Array(n*3),3));
  g.setAttribute('normal',new T3.BufferAttribute(new Float32Array(n*3),3));
  for(let i=0;i<S;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1,c=b+1,d=a+1;idx.push(a,d,b,b,d,c);}
  g.setIndex(idx);
  if(colored){
    const col=new Float32Array(n*3),OR=new T3.Color(CATC.OR),CR=new T3.Color(CATC.CR),c=new T3.Color();
    for(let i=0;i<=S;i++){c.copy(OR).lerp(CR,sstep(.72,.82,i/S));for(let j=0;j<=R;j++){const q=(i*(R+1)+j)*3;col[q]=c.r;col[q+1]=c.g;col[q+2]=c.b;}}
    g.setAttribute('color',new T3.BufferAttribute(col,3));
  }
  g.userData={S:S,R:R};return g;
}
const TV={t:new T3.Vector3(),n:new T3.Vector3(),b:new T3.Vector3(),z:new T3.Vector3(0,0,1)};
function setTube(g,pts,rad){
  const S=g.userData.S,R=g.userData.R,pa=g.attributes.position.array,na=g.attributes.normal.array,T=TV.t,N=TV.n,Bv=TV.b;
  for(let i=0;i<=S;i++){
    const p0=pts[Math.max(0,i-1)],p1=pts[Math.min(S,i+1)],p=pts[i];
    T.set(p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]).normalize();
    N.crossVectors(TV.z,T);if(N.lengthSq()<1e-6)N.set(0,1,0);N.normalize();Bv.crossVectors(T,N).normalize();
    for(let j=0;j<=R;j++){
      const th=j/R*6.2832,cs=Math.cos(th),sn=Math.sin(th),q=(i*(R+1)+j)*3;
      const dx=cs*N.x+sn*Bv.x,dy=cs*N.y+sn*Bv.y,dz=cs*N.z+sn*Bv.z;
      pa[q]=p[0]+dx*rad[i];pa[q+1]=p[1]+dy*rad[i];pa[q+2]=p[2]+dz*rad[i];na[q]=dx;na[q+1]=dy;na[q+2]=dz;
    }
  }
  g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;
}
function makeCat(L){
  const CG=catGeo(),o={},g=o.g=gp(),n=o.norm=gp(0,0,0,g),b=o.body=gp(0,0,0,n);
  const skin=G.std({vertexColors:true,gradientMap:G.softGrad()}),line=new T3.MeshBasicMaterial({color:CATC.LINE,side:T3.BackSide});
  const part=function(geo,hull,mat,p,x,y,z){const m=new T3.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=false;p.add(m);   // 貓不接收陰影：小曲面上的陰影會變成條紋
    if(hull){const h=new T3.Mesh(hull,line);m.add(h);}return m;};
  part(CG.body,CG.bodyH,skin,b);
  [-1,0,1].forEach(function(s){const m=cn(.03,.08,CATC.CR,.3,.27-.03*Math.abs(s),s*.045,b);m.rotation.z=-2.3;m.castShadow=false;});   // 胸前毛束
  // 寵物卡通比例：頭放大約 1.45 倍、往上後方挪，身體看起來短短的
  const h=o.head=gp(.27,.52,0,b);h.scale.setScalar(1.45);
  part(CG.head,CG.headH,skin,h);
  // 臉：大眼睛＋兩個高光、吻部兩團、下巴、粉紅鼻子、鬍鬚、腮紅
  const eyeM=G.std({color:CATC.EY}),irM=G.std({color:'#4f8f7a'}),hiM=new T3.MeshBasicMaterial({color:'#ffffff'}),crM=M(CATC.CR),pkM=M(CATC.PK);
  [-1,1].forEach(function(s){
    const e=new T3.Mesh(CG.ball,eyeM);e.scale.set(.03,.066,.054);e.position.set(.156,.03,s*.084);e.rotation.y=-s*.5;h.add(e);
    const ir=new T3.Mesh(CG.ball,irM);ir.scale.set(.012,.03,.032);ir.position.set(.176,.012,s*.082);ir.rotation.y=-s*.5;h.add(ir);   // 下半圈帶一點顏色的虹膜
    const h1=new T3.Mesh(CG.ball,hiM);h1.scale.setScalar(.016);h1.position.set(.182,.06,s*.072);h.add(h1);
    const h2=new T3.Mesh(CG.ball,hiM);h2.scale.setScalar(.007);h2.position.set(.182,.006,s*.1);h.add(h2);
    const mz=new T3.Mesh(CG.ball,crM);mz.scale.set(.045,.038,.042);mz.position.set(.162,-.058,s*.03);h.add(mz);
    const bl_=new T3.Mesh(CG.ball,MB(CATC.PK,.55));bl_.scale.set(.012,.022,.03);bl_.position.set(.13,-.045,s*.13);h.add(bl_);
    for(let k=-1;k<=1;k++){const w=new T3.Mesh(CG.wh,crM);w.scale.z=.15+(k===0?.02:0);w.position.set(.17,-.055+k*.012,s*.055);w.rotation.set(-s*k*.18,s>0?.3:Math.PI-.3,0);h.add(w);}
    const ep=gp(-.03,.13,s*.105,h);ep.rotation.x=s*.28;
    part(CG.ear,CG.earH,M(CATC.OR),ep);const ei=new T3.Mesh(CG.earIn,pkM);ep.add(ei);
    (o.ears=o.ears||[]).push(ep);
  });
  const ch=new T3.Mesh(CG.ball,crM);ch.scale.set(.034,.028,.038);ch.position.set(.14,-.095,0);h.add(ch);
  const ns=new T3.Mesh(CG.ball,pkM);ns.scale.set(.02,.015,.026);ns.position.set(.198,-.03,0);h.add(ns);
  // 腿：前腳掛在身體上（坐下時跟著撐直），後腳掛在根節點（坐下時往前折）
  o.legs=[];
  [[.15,.1,b],[.15,-.1,b],[-.16,.1,n],[-.16,-.1,n]].forEach(function(q,i){const l=gp(q[0],.15,q[1],q[2]);const m=part(CG.leg,CG.legH,skin,l);if(i>1)m.scale.set(1.18,1,1.18);o.legs.push(l);});
  // 尾巴：連續彎管＋同形狀但粗一圈的描邊管
  o.tail=gp(-.28,.27,0,b);
  o.tailG=tubeGeo(16,8,true);o.tailH=tubeGeo(16,8,false);
  const tm=new T3.Mesh(o.tailG,skin);tm.castShadow=true;tm.frustumCulled=false;o.tail.add(tm);
  const th=new T3.Mesh(o.tailH,line);th.frustumCulled=false;o.tail.add(th);
  o.tp=[];o.tr=[];o.trh=[];for(let i=0;i<=16;i++){o.tp.push([0,0,0]);o.tr.push(0);o.trh.push(0);}
  o.ta=.3;o.tc=.8;o.puff=1;o.still=0;o.sit=0;o.crouch=0;
  setCatTail(o,0,1);
  // 液體貓：一攤果凍，尾巴掛在邊上
  const q=o.liq=gp(0,0,0,g),lm=G.std({color:'#e8a868',transparent:true,opacity:.84,roughness:.35});
  o.puddle=add(GEO.ico2,lm,.4,.08,.34,0,.07,0,q);add(GEO.ico2,lm,.17,.11,.17,.16,.13,0,q);
  [-1,1].forEach(function(s){add(GEO.cone,lm,.05,.09,.05,.13,.25,s*.09,q);bl(.022,.026,.02,'#2b1b2e',.29,.15,s*.06,q);});
  add(GEO.cyl,lm,.03,.2,.03,-.36,.1,.1,q).rotation.z=.9;
  // 影子貓：貼在地上的剪影，只有眼睛亮著
  const sh=o.shd=gp(0,0,0,g),sm=basic('#0d0716',.88);
  let m=flat(GEO.circ,sm,0,.02,0,sh);m.scale.set(.36,.24,1);m=flat(GEO.circ,sm,.3,.021,0,sh);m.scale.set(.19,.17,1);
  [-1,1].forEach(function(s){const e=flat(GEO.circ,sm,.36,.022,s*.13,sh);e.scale.set(.09,.06,1);const y=flat(GEO.circ,basic('#ffd23f',1),.38,.024,s*.07,sh);y.scale.set(.03,.04,1);});
  m=flat(GEO.plane,sm,-.5,.02,.06,sh);m.scale.set(.4,.06,1);m.rotation.z=.4;
  o.can=makeCan(g,CANCOL[L.id]);
  return o;
}

// 依 o.ta（根部角度）、o.tc（捲曲）、o.puff（炸毛）、o.sit（坐下時繞到側邊）重算尾巴形狀
function setCatTail(o,t,sway){
  const S=16,seg=.42/S;let x=0,y=0;
  for(let i=0;i<=S;i++){
    const k=i/S;
    o.tp[i][0]=x;o.tp[i][1]=y;o.tp[i][2]=sway*Math.pow(k,1.5)*Math.sin(t*2.2-i*.3)*.08+o.sit*.2*k*k;
    const phi=o.ta+o.tc*k*k*2.2;x-=Math.cos(phi)*seg;y+=Math.sin(phi)*seg;
    const r=(.042-.014*k)*o.puff;o.tr[i]=i===S?.004:i===S-1?r*.7:r;o.trh[i]=o.tr[i]+.012;
  }
  setTube(o.tailG,o.tp,o.tr);setTube(o.tailH,o.tp,o.trh);
}

/* ---------- 狗 ---------- */
// 狗：方正的圓角方塊輪廓（對比貓的軟圓），表情認真但有點好笑
const DOGCOL={shiba:'#d98a4a',nose:'#a8703f',ear:'#8f98ab',poodle:'#f6eee2',captain:'#66708a',corgi:'#e0a35c',bulldog:'#858a94',sleepwalk:'#b9cdee',mop:'#d3c29a'};
function makeDog(kind){
  const cg=kind==='corgi',hv=kind==='bulldog'||kind==='captain',o={},g=o.g=gp(),b=o.body=gp(0,0,0,g),TN=DOGCOL[kind],CR='#F6E7CF',BK='#2b1b2e';
  const wd=hv?1.25:1;
  rb(cg?.84:.76,.46,.5*wd,.2,TN,0,.44,0,b);rb(.34,.36,.4*wd,.15,CR,.24,.38,0,b);
  const h=o.head=gp(.36,.86,0,b);h.scale.setScalar(1.32);   // 寵物卡通比例：大頭
  rb(.42,.38,.42*wd,.16,TN,0,0,0,h);rb(.24,.15,.24,.05,CR,.2,-.08,0,h);
  rb(kind==='nose'?.14:.08,kind==='nose'?.1:.06,kind==='nose'?.15:.09,.025,kind==='nose'?'#e2748a':BK,.32,-.04,0,h);
  [-1,1].forEach(function(s){
    if(kind==='sleepwalk')bx(.02,.012,.07,BK,.21,.05,s*.095,h);
    else{   // 大眼睛：白眼球＋大黑眼珠＋高光
      bl(.03,.062,.052,'#ffffff',.2,.05,s*.098,h).castShadow=false;bl(.024,.048,.038,BK,.218,.044,s*.098,h).castShadow=false;
      bl(.012,.014,.012,'#ffffff',.236,.066,s*.088,h).castShadow=false;
    }
    const brow=bx(.02,.025,.08,BK,.21,.13,s*.1,h);brow.rotation.x=s*.35;brow.castShadow=false;   // 認真的眉毛
    bl(.09,.08,.07,CR,.08,-.07,s*.15,h);
    if(kind==='ear')cn(.14,.46,TN,-.04,.34,s*.2,h);
    else if(kind==='poodle')bl(.12,.14,.1,'#ffffff',-.02,.1,s*.22,h);
    else if(kind==='bulldog')bl(.07,.05,.06,TN,-.02,.14,s*.19,h);
    else cn(cg?.1:.07,cg?.24:.15,TN,-.04,cg?.24:.19,s*.17,h);
  });
  if(cg){bl(.05,.12,.05,CR,.16,.08,0,h);tor(.17,.035,'#E77863',.3,.6,0,b).rotation.y=Math.PI/2;bl(.04,.04,.04,'#F3BC68',.42,.5,0,b);}
  else if(kind==='shiba'){
    // 毛線巡邏帽＋魚骨徽章（原創設計，不用任何既有制服配色）；手提燈只自發光，不加點光源
    cy(.15,.11,'#315C53',-.01,.24,0,h);cy(.155,.04,'#F1DFC0',-.01,.19,0,h);bl(.05,.05,.05,'#F1DFC0',-.01,.31,0,h);
    const f=H.fishMesh(h,M('#F3BC68'),.22);f.position.set(.165,.24,0);f.rotation.y=Math.PI/2;
    o.lamp=gp(.14,.34,.33*wd,b);cy(.012,.16,BK,0,.08,0,o.lamp);
    rb(.17,.04,.17,.015,'#5a3d24',0,.01,0,o.lamp);rb(.17,.04,.17,.015,'#5a3d24',0,-.14,0,o.lamp);
    add(GEO.box,M('#F3BC68',{emissive:'#F3BC68',emissiveIntensity:.9}),.12,.12,.12,0,-.065,0,o.lamp).castShadow=false;
  }
  else if(kind==='nose'){cn(.2,.16,'#7a4a2b',-.01,.24,0,h);bx(.2,.03,.3,'#5a3d24',.1,.17,0,h);}
  else if(kind==='poodle'){bl(.13,.12,.13,'#ffffff',-.02,.22,0,h);add(GEO.box,M('#ffd23f',{emissive:'#ffd23f',emissiveIntensity:1}),.1,.08,.14,.2,.2,0,h).castShadow=false;
    o.beam=new T3.Mesh(new T3.CylinderGeometry(.08,1.4,3.6,10,1,true),MB('#fff2c4',.13,true));o.beam.rotation.z=Math.PI/2+.25;o.beam.position.set(2.0/1.32,-.25/1.32,0);o.beam.scale.setScalar(1/1.32);h.add(o.beam);}   // 頭放大了，光束維持原本長度
  else if(kind==='captain'){cy(.2,.1,'#4a3a5c',-.01,.22,0,h);cy(.205,.035,'#F1DFC0',-.01,.18,0,h);bx(.2,.03,.36,'#4a3a5c',.14,.17,0,h);const f=H.fishMesh(h,M('#F3BC68'),.24);f.position.set(.2,.24,0);f.rotation.y=Math.PI/2;}
  else if(kind==='bulldog'){bx(.5,.12,.56,'#4a4f5a',0,.66,0,b);bx(.3,.1,.5,'#4a4f5a',-.2,.62,0,b);tor(.2,.045,'#2b1b2e',.3,.62,0,b).rotation.y=Math.PI/2;
    for(let i=0;i<5;i++)cn(.03,.08,'#dfe6ec',.3,.62+Math.cos(i*1.25)*.22,Math.sin(i*1.25)*.22,b);bl(.06,.03,.2,CR,.24,-.14,0,h);}
  else if(kind==='sleepwalk'){const c=cn(.15,.34,'#7fa0e6',-.03,.26,0,h);c.rotation.z=.5;bl(.05,.05,.05,'#ffffff',-.19,.38,0,h);}
  else if(kind==='mop'){for(let i=0;i<5;i++)bl(.09,.1,.09,TN,.1,.12,(i-2)*.08,h);o.mop=gp(.5,.3,.2,b);cy(.025,.9,'#7a4a2b',0,.2,0,o.mop).rotation.z=-.5;bl(.16,.06,.2,'#dff6ff',.25,-.26,0,o.mop);}
  o.legs=[];
  [[.22,.13*wd],[.22,-.13*wd],[-.22,.13*wd],[-.22,-.13*wd]].forEach(function(q){
    const l=gp(q[0],cg?.14:.26,q[1],g);if(cg)l.scale.y=.54;
    rb(.13,.26,.13,.04,TN,0,-.13,0,l);rb(.16,.06,.16,.025,CR,.015,-.24,0,l);o.legs.push(l);
  });
  o.tail=cg?bl(.07,.07,.07,CR,-.4,.5,0,b):kind==='poodle'?bl(.1,.1,.1,'#ffffff',-.42,.66,0,b):add(new T3.TorusGeometry(.1,.045,5,8,5),TN,1,1,1,-.36,.66,0,b);
  o.lid=gp(0,0,0,g);cy(.64,.07,'#b9c4cf',0,0,0,o.lid);cy(.5,.05,'#d5dde4',0,.05,0,o.lid);
  o.towel=bx(.5,.1,.5,'#ff5fa2',.38,1.0,0,b);
  // 封縫用的巨大膠帶捲（童話式誇張比例）
  o.tape=gp(.6,.7,0,b);tor(.2,.085,'#F3BC68',0,0,0,o.tape).rotation.y=Math.PI/2;tor(.11,.03,'#c9a24a',0,0,0,o.tape).rotation.y=Math.PI/2;
  bx(.04,.3,.2,'#F3BC68',.02,-.28,.06,o.tape).castShadow=false;
  if(hv||kind==='captain')g.scale.set(1.2,1.2,1.2);
  return o;
}
// 輔助模式：畫出狗的視線範圍（會被牆擋住）
function makeCone(){
  const n=20,pa=new T3.BufferAttribute(new Float32Array((n+2)*3),3),cg=new T3.BufferGeometry(),idx=[];
  cg.setAttribute('position',pa);for(let i=0;i<n;i++)idx.push(0,i+1,i+2);cg.setIndex(idx);
  const mesh=new T3.Mesh(cg,basic('#ffd23f',.28));mesh.frustumCulled=false;mesh.visible=false;G.cur.add(mesh);
  return {mesh:mesh,pa:pa,n:n};
}
function syncCone(c,d,P){
  const on=PH.opt.cone&&d.active&&d.K.vis>0&&d.stunT<=0&&d.state!=='sleep'&&d.state!=='lurk'&&d.spawnT<=0&&G.camSees(d.x,.8,d.y);
  c.mesh.visible=on;if(!on)return;
  const pa=c.pa,range=d.K.vis*PH.FORMS[P.form].vis*(d.busy?.3:1),half=d.K.cone;
  pa.setXYZ(0,d.x,.05,d.y);
  for(let i=0;i<=c.n;i++){
    const a=d.ang-half+2*half*i/c.n,cx=Math.cos(a),sy=Math.sin(a);let r=0;
    for(;r<range;r+=.25)if(W.hgt(Math.floor(d.x+cx*(r+.25)),Math.floor(d.y+sy*(r+.25)))>=.5)break;
    pa.setXYZ(i+1,d.x+cx*r,.05,d.y+sy*r);
  }
  pa.needsUpdate=true;
  c.mesh.material.color.set(d.state==='chase'?'#ef5d50':d.meter>.3?'#ff9646':'#ffd23f');
}

/* ---------- 月亮總督 ---------- */
G.makeBoss=function(){
  const o={},g=o.g=gp(),b=o.body=gp(0,0,0,g),TN='#c9b08a',CR='#fff1dc',BK='#2b1b2e',NV='#2a3170';
  bl(1.0,.75,.72,TN,0,1.25,0,b);bl(.55,.55,.6,CR,.55,1.0,0,b);bx(1.3,.5,1.3,NV,-.1,1.55,0,b);
  [-1,1].forEach(function(s){bx(.4,.12,.3,'#ffd23f',.2,1.86,s*.6,b);});
  const h=o.head=gp(1.05,2.15,0,b);
  bl(.6,.55,.6,TN,0,0,0,h);bl(.36,.25,.36,CR,.46,-.2,0,h);bl(.11,.09,.12,BK,.8,-.12,0,h);
  [-1,1].forEach(function(s){bl(.08,.1,.07,BK,.48,.14,s*.26,h);cn(.2,.42,TN,-.1,.52,s*.46,h);bl(.24,.22,.2,CR,.22,-.2,s*.42,h);});
  o.helm=gp(0,0,0,h);
  add(GEO.ico2,G.std({color:'#bfe0ff',transparent:true,opacity:.28,roughness:.1,depthWrite:false}),.82,.8,.82,.05,.05,0,o.helm).castShadow=false;
  tor(.72,.07,'#ffd23f',.05,-.38,0,o.helm).rotation.x=Math.PI/2;
  o.lamp=add(GEO.box,G.std({color:'#fff2c4',emissive:'#fff2c4',emissiveIntensity:.4}),.2,.14,.4,.68,.52,0,o.helm);
  o.frost=add(GEO.ico2,G.std({color:'#eefaff',transparent:true,opacity:.86,roughness:.6,flatShading:true}),.86,.84,.86,.05,.05,0,h);o.frost.castShadow=false;
  o.legs=[];
  [[.6,.42],[.6,-.42],[-.6,.42],[-.6,-.42]].forEach(function(q){const l=gp(q[0],.75,q[1],g);cy(.19,.75,TN,0,-.37,0,l);bl(.23,.12,.26,CR,.04,-.7,0,l);o.legs.push(l);});
  const t=o.tail=gp(-.95,1.5,0,b);o.seg=[];
  for(let i=0;i<6;i++){const s=bl(.2-i*.018,.2-i*.018,.2-i*.018,i===5?CR:TN,-i*.3,i*.12,0,t);o.seg.push(s);}
  o.fish=add(GEO.ico,G.std({color:'#7fd0e6',emissive:'#7fd0e6',emissiveIntensity:.9,flatShading:true}),.32,.2,.06,-1.75,.9,0,t);
  o.gun=gp(.9,1.0,.75,b);bx(.5,.2,.2,'#5a6a8a',0,0,0,o.gun);tor(.14,.06,'#ffd23f',-.1,.16,0,o.gun);
  o.fish.visible=false;o.frost.visible=false;
  return o;
};
function makeTele(){
  const T={arrow:[],arc:[],disc:[],quad:[],sector:[],ring:[],mark:[],line:[]};
  const mk=function(geo,n,list){for(let i=0;i<n;i++){const g=gp(),m=new T3.Mesh(geo,basic('#fff',.4));m.rotation.x=Math.PI/2;g.add(m);g.visible=false;g.userData.m=m;list.push(g);}};
  mk(GEO.plane,2,T.arrow);mk(GEO.arc,1,T.arc);mk(GEO.circ,8,T.disc);mk(GEO.quad,4,T.quad);mk(GEO.sec60,6,T.sector);mk(GEO.ring,3,T.ring);mk(GEO.ring,3,T.mark);mk(GEO.plane,2,T.line);
  return T;
}
function syncTele(T,L,t){
  for(const k in T)for(const g of T[k])g.visible=false;
  const B=PH.Boss;if(!B.active)return;
  const C=L.def.boss,used={};
  for(const s of B.gfx){
    const i=used[s.t]=(used[s.t]||0),list=T[s.t];if(!list||i>=list.length)continue;used[s.t]++;
    const g=list[i],m=g.userData.m;g.visible=true;m.material.color.set(s.col||'#fff');m.material.opacity=s.a==null?.45:s.a;
    g.rotation.y=0;g.position.set(0,.04+i*.002,0);m.position.set(0,0,0);
    switch(s.t){
      case 'arrow':g.position.set(s.x,.05,s.y);g.rotation.y=-s.a;m.scale.set(s.len,1.5,1);m.position.set(s.len/2,0,0);m.material.opacity=.25+.45*(s.k||0);break;
      case 'arc':g.position.set(s.x,.05,s.y);g.rotation.y=-s.a;m.scale.set(s.r,s.r,1);m.material.opacity=.2+.4*(s.k||0);break;
      case 'disc':g.position.set(s.x,.045+i*.003,s.y);m.scale.set(s.r,s.r,1);break;
      case 'quad':g.position.set(C.c[0],.04,C.c[1]);g.rotation.y=-s.q*Math.PI/2;m.scale.set(C.R,C.R,1);break;
      case 'sector':g.position.set(C.c[0],.04,C.c[1]);g.rotation.y=-(s.i*1.0472+s.off);m.scale.set(C.R,C.R,1);break;
      case 'ring':g.position.set(s.x,.04,s.y);m.scale.set(s.r+.7,s.r+.7,1);break;
      case 'mark':{const p=.7+Math.sin(t*8)*.15;g.position.set(s.x,.06,s.y);m.scale.set(p,p,1);m.material.opacity=.9;break;}
      case 'line':{const len=Math.hypot(s.x1-s.x0,s.y1-s.y0);g.position.set(s.x0,.05,s.y0);g.rotation.y=-Math.atan2(s.y1-s.y0,s.x1-s.x0);m.scale.set(len,.5,1);m.position.set(len/2,0,0);m.material.opacity=.35+Math.sin(t*5)*.15;break;}
    }
  }
}

/* ---------- 物件：建立 ---------- */
EB.box=function(e){
  // 皺皺的紙箱：紙纖維貼圖、幾道折痕、蓋子不完全對齊
  const g=e.g=gp(e.x,0,e.y),CB=MT('#d29a62','plaster'),CD=MT('#b98250','plaster');
  bx(.86,.5,.05,CB,0,.25,.405,g);bx(.86,.5,.05,CB,0,.25,-.405,g);bx(.05,.5,.8,CB,.405,.25,0,g);bx(.05,.5,.8,CB,-.405,.25,0,g);bx(.8,.04,.8,'#5a3d24',0,.03,0,g);
  [[.2,.43,.6],[-.25,.433,-.5],[.05,-.433,.4]].forEach(function(q){const c=bx(.02,.36,.01,'#9a6a40',q[0],.26,q[1],g);c.rotation.z=q[2];c.castShadow=false;});
  bx(.6,.06,.012,'#c9a07a',0,.42,.432,g).castShadow=false;   // 膠帶殘痕
  e.lids=[1,-1].map(function(s){const l=gp(0,.5,s*.4,g);const m=bx(.86,.03,.4,CD,0,0,-s*.2,l);m.rotation.y=s*.04;l.userData.s=s;return l;});
  if(e.safe){[.435,-.435].forEach(function(z){const f=fishboneMesh(g,M('#ffffff'),.6);f.position.set(0,.27,z);});}
  if(e.finish){e.ring=flat(GEO.ring,basic('#ffd23f',.7),0,.03,0,g);e.ring.scale.set(.85,.85,1);}
  // 每個紙箱用自己的材質，擋在鏡頭和貓之間時可以單獨變透明
  g.traverse(function(m){if(m.isMesh){m.material=m.material.clone();m.material.transparent=true;}});e.fade=1;
  const p=e.peek=gp(0,0,0,g);
  bl(.2,.12,.2,'#f6a23c',0,.47,0,p);
  [-1,1].forEach(function(s){cn(.065,.13,'#f6a23c',s*.1,.6,-.02,p);bl(.03,.035,.02,'#ffd23f',s*.075,.5,.185,p);});
};
/* 貓縫的視覺身份：像被貓爪抓開的柔軟布料裂口，不是科幻傳送門。
   五種狀態靠「造型」區分，不只靠顏色：
   可連接＝浮著的魚骨＋地上一圈縫線虛線；預覽＝兩點之間拉起一條針腳線；
   啟用＝直立的深色布料裂口＋十字縫線邊＋魚骨記號；施工封鎖＝膠帶慢慢貼上＋施工三角牌；已封鎖＝整個 X 膠帶＋禁止牌。 */
const SEAM={mint:'#86E0C2',cream:'#F1DFC0',fab:'#24183a',fab2:'#3d2c5c',tape:'#F3BC68',coral:'#E77863'};
let TRI=null;
EB.anchor=function(e){
  const g=e.g=gp(e.x,0,e.y);
  e.mat=new T3.MeshBasicMaterial({color:SEAM.cream});
  e.glyph=fishboneMesh(g,e.mat,.62);e.glyph.position.y=.5;
  // 地上的縫線圈（虛線）
  e.st=gp(0,.035,0,g);e.stM=basic(SEAM.mint,.6);
  for(let i=0;i<12;i++){const a=i/12*6.283,m=add(GEO.box,e.stM,.13,.012,.035,Math.cos(a)*.42,0,Math.sin(a)*.42,e.st);m.rotation.y=-a+Math.PI/2;m.castShadow=false;m.receiveShadow=false;}
  // 直立的布料裂口（面向鏡頭）
  e.tear=gp(0,.6,0,g);e.tear.visible=false;
  e.fab=new T3.Mesh(GEO.circ,basic(SEAM.fab,.95));e.tear.add(e.fab);
  e.fab2=new T3.Mesh(GEO.circ,basic(SEAM.fab2,.85));e.fab2.position.z=.006;e.tear.add(e.fab2);
  e.dots=[];for(let i=0;i<6;i++){const d=new T3.Mesh(GEO.circ,basic(i%2?SEAM.mint:'#F6CD79',.9));d.position.z=.012;e.tear.add(d);e.dots.push(d);}
  e.sti=[];for(let i=0;i<16;i++){const m=add(GEO.box,basic(SEAM.mint,1),.085,.022,.02,0,0,.016,e.tear);m.castShadow=false;e.sti.push(m);}
  e.fish=[];for(let i=0;i<3;i++){const f=fishboneMesh(e.tear,basic(SEAM.cream,1),.38);e.fish.push(f);}
  e.zip=add(GEO.box,M(SEAM.tape),.07,.1,.04,0,0,.02,e.tear);e.zip.castShadow=false;
  // 封縫：膠帶（施工中慢慢貼上）、施工三角牌、禁止牌
  e.tape=gp(0,.55,0,g);
  [.62,-.62].forEach(function(r){const s=gp(0,0,0,e.tape);s.rotation.z=r;add(GEO.box,M(SEAM.tape),1.0,.16,.04,0,0,0,s).castShadow=false;
    for(let k=-2;k<=2;k++)add(GEO.box,M(SEAM.coral),.07,.165,.045,k*.2,0,0,s).castShadow=false;});
  if(!TRI)TRI=new T3.CircleGeometry(1,3);
  e.warn=gp(0,1.15,0,g);const tri=new T3.Mesh(TRI,basic(SEAM.tape,1));tri.rotation.z=Math.PI/2;tri.scale.setScalar(.2);e.warn.add(tri);
  const ex=add(GEO.box,basic(SEAM.coral,1),.03,.1,.01,0,.01,.01,e.warn);ex.castShadow=false;add(GEO.box,basic(SEAM.coral,1),.03,.03,.01,0,-.07,.01,e.warn).castShadow=false;
  e.ban=gp(0,1.15,0,g);const bd=new T3.Mesh(GEO.circ,basic(SEAM.cream,1));bd.scale.setScalar(.2);e.ban.add(bd);
  const br=new T3.Mesh(GEO.ring,basic(SEAM.coral,1));br.scale.setScalar(.22);br.position.z=.005;e.ban.add(br);
  const sl=add(GEO.box,basic(SEAM.coral,1),.4,.05,.01,0,0,.01,e.ban);sl.rotation.z=.75;sl.castShadow=false;
  // 被拖把擦掉：濕答答的水滴
  e.wet=gp(0,0,0,g);for(let i=0;i<3;i++){const d=add(GEO.ico,basic('#9fd8f0',.8),.05,.07,.05,Math.cos(i*2.1)*.3,.08,Math.sin(i*2.1)*.3,e.wet);d.castShadow=false;}
  e.closeT=0;e.wasEnd=false;
};
EB.ped=function(e,L){
  const g=e.g=gp(e.x,0,e.y);let y0=W.hgt(Math.floor(e.x),Math.floor(e.y));
  if(y0<.1){cy(.3,.5,'#c9a24a',0,.25,0,g);cy(.36,.06,'#ffd23f',0,.52,0,g);y0=.55;}
  e.can=makeCan(g,CANCOL[L.id]);e.can.position.y=y0+.02;e.can.scale.setScalar(1.6);
  // 主罐是畫面焦點：暖金光暈＋一圈慢慢轉的亮點（只有主罐、有效貓縫和重要互動物會發光）
  e.halo=flat(GEO.circ,basic('#F6CD79',.32,true),0,y0+.03,0,g);e.halo.scale.set(.55,.55,1);
  e.spark=gp(0,y0+.45,0,g);for(let i=0;i<5;i++){const a=i*1.2566,m=add(GEO.ico,M('#F6CD79',{emissive:'#F6CD79',emissiveIntensity:1}),.025,.025,.025,Math.cos(a)*.32,Math.sin(i*2.1)*.06,Math.sin(a)*.32,e.spark);m.castShadow=false;}
  e.dome=add(GEO.ico2,G.std({color:'#bfe0ff',transparent:true,opacity:.35,roughness:.1,depthWrite:false}),.36,.42,.36,0,y0+.22,0,g);e.dome.castShadow=false;
};
EB.sw=function(e){
  const g=e.g=gp(e.x,0,e.y),m=e.model||'lever';
  if(m==='oldcan'){cy(.12,.1,'#c9d3dc',0,.05,0,g);cy(.125,.05,'#ff6f61',0,.05,0,g);cy(.11,.015,'#e8eef3',.1,.14,0,g).rotation.z=-.9;bl(.05,.02,.03,'#7fd0e6',0,.11,0,g);}
  else if(m==='lever'){bx(.34,.14,.34,'#5a3d24',0,.07,0,g);e.arm=gp(0,.14,0,g);cy(.035,.55,'#fbeed6',0,.27,0,e.arm);bx(.24,.04,.04,'#fbeed6',0,.36,0,e.arm);bx(.2,.04,.04,'#fbeed6',0,.26,0,e.arm);bl(.08,.08,.08,'#ef5d50',0,.58,0,e.arm);}
  else if(m==='crank'){cy(.07,.75,'#e58f4e',0,.375,0,g);e.arm=fishboneMesh(g,M('#ffffff'),1);e.arm.position.y=.8;}
  else if(m==='button'){bx(.4,.2,.4,'#5a6a8a',0,.1,0,g);e.arm=cy(.13,.08,'#ef5d50',0,.24,0,g);}
  else if(m==='gear'){e.arm=tor(.3,.09,'#ffd23f',0,.42,0,g);bx(.5,.08,.08,'#c9a24a',0,0,0,e.arm);bx(.08,.5,.08,'#c9a24a',0,0,0,e.arm);}
  else if(m==='valve'){cy(.06,.6,'#7fd0e6',0,.3,0,g);e.arm=tor(.2,.05,'#ef5d50',0,.62,0,g);e.arm.rotation.x=Math.PI/2;}
  else if(m==='proj'){bx(.5,.4,.4,'#3b2f6b',0,.55,0,g);const c=cn(.2,.3,'#7fd0e6',.32,.55,0,g);c.rotation.z=Math.PI/2;cy(.04,.36,'#2b1b2e',0,.18,0,g);}
  e.gl=flat(GEO.ring,basic('#ffd23f',.7),0,.03,0,g);e.gl.scale.set(.5,.5,1);
};
EB.push=function(e){
  const g=e.g=gp(e.px,0,e.py),m=e.model;
  if(m==='bread'){bx(.86,.42,.62,'#d98c45',0,.21,0,g);bl(.44,.2,.32,'#eaa95a',0,.44,0,g);}
  else if(m==='bottle'){cy(.4,.9,'#7fd0e6',0,.45,0,g);cy(.2,.25,'#3fa9e0',0,1.02,0,g);cy(.24,.1,'#ffffff',0,1.2,0,g);bx(.5,.36,.03,'#ffffff',0,.5,.4,g);const f=fishboneMesh(g,new T3.MeshBasicMaterial({color:'#7fd0e6'}),.6);f.position.set(.42,.5,.3);}
  else if(m==='board'){bx(.9,1.9,.14,'#2a2140',0,.95,0,g);bx(.96,.08,.2,'#c9a24a',0,1.92,0,g);bx(.96,.1,.5,'#c9a24a',0,.05,0,g);}
  else if(m==='label'){bx(.96,1.6,.2,'#e98fb0',0,.8,0,g);bx(.7,.5,.22,'#fff6e3',0,.9,0,g);bx(.98,.08,.3,'#ffd23f',0,1.6,0,g);}
  else bx(.9,e.h||1,.9,'#b98250',0,(e.h||1)/2,0,g);
};
EB.plate=function(e){
  const g=e.g=gp(e.x,0,e.y);e.disc=cy(e.r||.9,.08,e.by==='dog'?'#8a93a8':'#ffd23f',0,.04,0,g);cy((e.r||.9)*.7,.04,'#fff6e3',0,.09,0,g);
  e.rg=flat(GEO.ring,basic('#ffd23f',.6),0,.03,0,g);e.rg.scale.set((e.r||.9)+.15,(e.r||.9)+.15,1);
};
EB.pipe=function(e){
  e.g=gp();
  [e.a,e.b].forEach(function(q){const t=tor(.3,.07,'#7fd0e6',q[0],.08,q[1],e.g);t.rotation.x=Math.PI/2;const d=flat(GEO.circ,basic('#0d0716',.85),q[0],.03,q[1],e.g);d.scale.set(.28,.28,1);});
};
EB.towel=function(e){
  e.g=gp();e.tw=gp(e.x,1.2,e.y,e.g);bx(.7,.5,.06,'#ff5fa2',0,0,0,e.tw);bx(.72,.08,.07,'#ffffff',0,.12,0,e.tw);bx(.72,.08,.07,'#ffffff',0,-.12,0,e.tw);
  e.rg=flat(GEO.ring,basic('#ff5fa2',.75),e.dx,.05,e.dy,e.g);e.rg.scale.set(1.1,1.1,1);
};
EB.soap=function(e){
  e.g=gp();const s=bx(.34,.1,.22,'#e98fb0',e.x,.05,e.y,e.g);s.rotation.y=.4;bl(.06,.06,.06,'#ffffff',e.x+.1,.14,e.y,e.g);
  const b=gp(e.bx,0,e.by,e.g);bx(.9,.06,.9,'#b98250',0,.03,0,b);[[.45,0,.06,.9],[-.45,0,.06,.9],[0,.45,.9,.06],[0,-.45,.9,.06]].forEach(function(q){bx(q[2],.4,q[3],'#e0b070',q[0],.2,q[1],b);});
};
EB.toy=function(e){e.g=gp(e.x,0,e.y);bl(.15,.15,.15,'#ff5fa2',0,.15,0,e.g);bl(.05,.05,.05,'#ffffff',.08,.24,.05,e.g);};
EB.knock=function(e){e.g=gp(e.x,1.05,e.y);cy(.11,.24,'#ff6f61',0,.12,0,e.g);cy(.115,.05,'#fff6e3',0,.26,0,e.g);};
function itemModel(e){
  const g=gp(0,0,0,e.g),k=e.kind;
  if(k==='smallcan'){const c=makeCan(g,'#8fc3b4');c.scale.setScalar(.85);}
  else if(k==='ticket'){bx(.36,.22,.03,'#ffd23f',0,.2,0,g);const f=fishboneMesh(g,new T3.MeshBasicMaterial({color:'#2b1b2e'}),.5);f.position.set(0,.2,.02);}
  else if(k==='collect'){add(GEO.rock,M('#ffd23f',{emissive:'#ffb000',emissiveIntensity:.5}),.16,.16,.06,0,.25,0,g);}
  else if(k==='bowl'){cy(.2,.1,'#e98fb0',0,.05,0,g);cy(.15,.02,'#2b1b2e',0,.1,0,g);}
  else if(k==='flavor'){const c=makeCan(g,'#ef5d50');cy(.14,.03,'#ffd23f',0,.13,0,c);cy(.14,.03,'#7fd0e6',0,.07,0,c);}
  else if(k==='key'){const f=fishboneMesh(g,M('#ffffff'),.9);f.position.y=.25;}
  else if(k==='furball'){bl(.15,.14,.15,'#b9a08a',0,.16,0,g);bl(.04,.04,.04,'#8a7460',.1,.25,.04,g);}
  else if(k==='sticker'){add(GEO.ico,M('#7fd0e6',{emissive:'#7fd0e6',emissiveIntensity:.6}),.2,.12,.03,0,.25,0,g);}
  else if(k==='fish'){bl(.2,.05,.08,'#b9773c',0,.12,0,g);cn(.06,.1,'#b9773c',-.22,.12,0,g).rotation.z=-Math.PI/2;}
  e.gm=g;e.gk=k;
}
EB.item=function(e){e.g=gp(e.x,0,e.y);itemModel(e);e.sh=flat(GEO.circ,basic('#ffd23f',.25,true),0,.02,0,e.g);e.sh.scale.set(.3,.3,1);};
EB.light=function(e){
  e.g=gp();bx(.3,.2,.3,'#2b1b2e',e.mx,2.9,e.my,e.g).castShadow=false;
  e.head=add(GEO.box,M('#fff2c4',{emissive:'#fff2c4',emissiveIntensity:1}),.2,.12,.2,e.mx,2.76,e.my,e.g);e.head.castShadow=false;
  e.disc=flat(GEO.circ,basic('#fff2c4',.34,true),0,.04,0,e.g);e.disc.scale.set(e.r,e.r,1);
  e.col=new T3.Mesh(new T3.CylinderGeometry(e.r*.25,e.r,2.7,14,1,true),basic('#fff2c4',.07,true));e.g.add(e.col);
};
EB.mover=function(e){
  const g=e.g=gp(e.x,0,e.y),m=e.model;
  if(m==='plate'){cy(.62,.06,'#ffffff',0,.0,0,g);cy(.44,.02,'#dcebf3',0,.035,0,g);}
  else if(m==='saucer'){cy(.62,.06,'#bfe9f2',0,0,0,g);cy(.44,.02,'#ffffff',0,.035,0,g);}
  else if(m==='toast'){bx(1.1,.1,1.0,'#c98440',0,-.02,0,g);bx(.96,.1,.86,'#f6d595',0,.02,0,g);}
  else if(m==='sock'){bx(1.1,.14,.8,'#ff8fa3',0,0,0,g);bl(.36,.12,.4,'#ff8fa3',.55,0,0,g);bx(.2,.16,.82,'#ffffff',-.5,0,0,g);}
  else if(m==='lidboat'){cy(.66,.07,'#b9c4cf',0,0,0,g);cy(.5,.05,'#d5dde4',0,.05,0,g);bl(.07,.05,.07,'#2b1b2e',0,.1,0,g);}
  else if(m==='bus'){
    bx(1.5,.7,.9,'#ffd23f',0,.55,0,g);bx(1.4,.3,.84,'#fff6e3',0,1.0,0,g);bx(1.52,.08,.92,'#ef5d50',0,.34,0,g);
    [-.45,0,.45].forEach(function(dx){bx(.3,.22,.92,'#7fd0e6',dx,1.0,0,g);});
    [[.5,.4],[.5,-.4],[-.5,.4],[-.5,-.4]].forEach(function(q){cy(.16,.1,'#2b1b2e',q[0],.16,q[1],g).rotation.x=Math.PI/2;});
    add(GEO.box,M('#fff2c4',{emissive:'#fff2c4',emissiveIntensity:.8}),.05,.12,.2,.76,.5,.25,g);
  }
};
EB.wind=function(e){
  e.g=gp();e.pad=flat(GEO.ring,basic('#dff6ff',.7),e.from[0],.04,e.from[1],e.g);e.pad.scale.set(.6,.6,1);
  e.bub=[];for(let i=0;i<4;i++){const m=new T3.Mesh(GEO.ico2,G.std({color:'#dff6ff',transparent:true,opacity:.35,roughness:.1,depthWrite:false}));e.g.add(m);e.bub.push(m);}
};
EB.plant=function(e){
  const g=e.g=gp(e.x,0,e.y);cy(.3,.4,'#b9773c',0,.2,0,g);cy(.34,.07,'#d98c45',0,.42,0,g);
  e.lv=gp(0,.45,0,g);for(let i=0;i<6;i++){const c=cn(.16,.7,i%2?'#3f9f5a':'#5bc470',Math.cos(i*1.05)*.14,.3,Math.sin(i*1.05)*.14,e.lv);c.rotation.z=Math.cos(i*1.05)*-.4;c.rotation.x=Math.sin(i*1.05)*.4;}
  e.eyes=gp(0,.62,0,g);[-1,1].forEach(function(s){bl(.03,.035,.02,'#ffd23f',s*.07,0,.2,e.eyes);});
};
EB.gate=function(e,L){
  const g=e.g=gp(),m=e.model||'door',h=e.h==null?1.4:e.h;e.ak=e.closed?0:1;e.haz=e.k==='hazard';
  e.tiles.forEach(function(q,i){
    const c=q[0],r=q[1],s=gp(c+.5,0,r+.5,g),w=L.w;
    const horiz=L.leg[L.base[r*w+c-1]].k==='solid'&&L.leg[L.base[r*w+c+1]].k==='solid';
    const slab=function(col,th,hh){return horiz?bx(1,hh||h,th,col,0,(hh||h)/2,0,s):bx(th,hh||h,1,col,0,(hh||h)/2,0,s);};
    if(m==='lid'){const d=cy(.66,.1,'#b9c4cf',0,.68,0,s);d.rotation.z=Math.PI/2;const d2=cy(.5,.12,'#d5dde4',0,.68,0,s);d2.rotation.z=Math.PI/2;bx(.3,h,1,'#8a93a8',0,h/2,0,s);}
    else if(m==='mug'){cy(.45,.62,'#fff6e3',0,.75,0,s);cy(.455,.12,'#ff5fa2',0,.8,0,s);const t=tor(.26,.07,'#fff6e3',0,.24,0,s);t.rotation.y=Math.PI/2;}
    else if(m==='shutter'){slab('#8a93a8',.2);for(let k=0;k<4;k++)slab('#6f7a94',.24,.06).position.y=.4+k*.5;}
    else if(m==='sponge'){bx(.96,h,.96,'#ffd23f',0,h/2,0,s);for(let k=0;k<7;k++)bl(.09,.09,.09,'#d9a520',((k*37)%7-3)*.12,.3+((k*53)%9)*.2,.47*(k%2?1:-1),s);}
    else if(m==='rail'){cy(.05,h,'#c9a24a',horiz?-.45:0,h/2,horiz?0:-.45,s);cy(.05,h,'#c9a24a',horiz?.45:0,h/2,horiz?0:.45,s);slab('#8a2f3f',.07,.08).position.y=h-.06;}
    else if(m==='tape'){cy(.05,h,'#2b1b2e',-.45,h/2,0,s);cy(.05,h,'#2b1b2e',.45,h/2,0,s);bx(1,.12,.03,'#ffd23f',0,h-.1,0,s);for(let k=0;k<3;k++)bx(.12,.12,.035,'#2b1b2e',-.33+k*.33,h-.1,0,s);}
    else if(m==='panel'){slab('#f3ead2',.1);const p=horiz?bx(.6,.08,.12,'#ef5d50',0,h*.7,0,s):bx(.12,.08,.6,'#ef5d50',0,h*.7,0,s);p.castShadow=false;slab('#c9a24a',.16,.1);}
    else if(m==='shydoor'){slab('#e98fb0',.18);[-1,1].forEach(function(sg){const b=horiz?bl(.1,.07,.02,'#ef5d50',sg*.24,h*.5,.1,s):bl(.02,.07,.1,'#ef5d50',-.1,h*.5,sg*.24,s);b.castShadow=false;
      const ey=horiz?bx(.1,.025,.02,'#2b1b2e',sg*.2,h*.62,.1,s):bx(.02,.025,.1,'#2b1b2e',-.1,h*.62,sg*.2,s);ey.castShadow=false;});}
    else if(m==='stall'){bx(.96,.7,.9,'#b98250',0,.35,0,s);bx(1.02,.1,1.0,i%2?'#3d8a7a':'#F1DFC0',0,h+.5,0,s);bx(1.02,.1,1.0,i%2?'#F1DFC0':'#3d8a7a',0,h+.62,0,s).scale.x=.6;cy(.04,h+.5,'#7a4a2b',-.44,(h+.5)/2,-.4,s);cy(.04,h+.5,'#7a4a2b',.44,(h+.5)/2,-.4,s);bl(.14,.14,.14,'#ff8f5a',-.2,.8,0,s);bl(.14,.14,.14,'#8fc3b4',.2,.8,.1,s);}
    else if(m==='socks'){bx(1,.1,.8,['#ff8fa3','#ffd23f','#8fc3b4'][i%3],0,-.03,0,s);bx(.16,.11,.82,'#ffffff',-.3,-.03,0,s);}
    else if(m==='plank'||m==='bridge'){bx(.96,.08,.96,'#b98250',0,-.03,0,s);bx(.96,.09,.1,'#7a4a2b',0,-.03,.3,s);bx(.96,.09,.1,'#7a4a2b',0,-.03,-.3,s);}
    else if(m==='spoon'){bx(1,.08,.5,'#dfe6ec',0,-.02,0,s);if(i===e.tiles.length-1)bl(.5,.1,.42,'#eef3f7',.3,0,0,s);}
    else if(m==='gate'){slab('#6f7a94',.3);slab('#ffd23f',.34,.16).position.y=h*.5;}
    else slab('#7a4a2b',.16);
  });
};
EB.exit=function(e){
  const g=e.g=gp(e.x,0,e.y);
  e.ring=flat(GEO.ring,basic('#8fe3b4',.8),0,.04,0,g);e.ring.scale.set(.7,.7,1);
  e.beam=new T3.Mesh(new T3.CylinderGeometry(.5,.6,3,14,1,true),basic('#8fe3b4',.12,true));e.beam.position.y=1.5;g.add(e.beam);
};
EB.bell=function(e){const g=e.g=gp(e.x,0,e.y);cn(.09,.14,'#ffd23f',0,.1,0,g);bl(.035,.035,.035,'#c9a24a',0,.03,0,g);};
EB.door=function(e){
  const g=e.g=gp(e.x,0,e.y);g.rotation.y=e.ry||0;
  bx(.08,1.0,1.0,'#7a4a2b',0,.5,0,g).castShadow=false;bx(.1,.76,.8,'#b98250',.02,.42,0,g).castShadow=false;bx(.08,.3,.9,'#2f5fd0',.01,1.2,0,g).castShadow=false;
  e.bulbM=new T3.MeshBasicMaterial({color:'#5a3d24'});add(GEO.ico,e.bulbM,.1,.1,.1,.08,1.55,0,g).castShadow=false;
};
EB.chute=function(e){
  const g=e.g=gp(e.x,0,e.y);const a=Math.atan2(e.to[1]-e.y,e.to[0]-e.x);g.rotation.y=-a;
  bx(1.6,.06,.7,'#7fd0e6',.9,.05,0,g);bx(1.6,.14,.06,'#3fa9e0',.9,.1,.36,g);bx(1.6,.14,.06,'#3fa9e0',.9,.1,-.36,g);
};

/* ---------- 物件：每幀同步 ---------- */
ES.box=function(e,L,P,t,dt){
  // 實測：鏡頭在紙箱裡時只看得到紙箱內壁 → 躲在裡面時不畫紙箱本體（畫面上下的紙板縫由介面層負責）
  const inside=P.hidden===e&&PH.S.mode!=='cut';e.peek.visible=false;
  const lift=inside?P.lift:0;e.lids.forEach(function(l){l.rotation.x=l.userData.s*(-.2-lift*1.1)*(inside?1:.15);});
  if(e.ring){e.ring.visible=P.hasCan;e.ring.scale.setScalar(.85+Math.sin(G.t*4)*.06);}
  e.g.rotation.y=inside?-PH.S.yaw+Math.PI/2:0;
  // 實測：出紙箱後，紙箱剛好擋在鏡頭與貓之間、佔掉半個畫面 → 這時讓它變半透明
  let tgt=inside?0:1;
  if(!inside&&G.camera){
    const cp=G.camera.position,ax=cp.x,az=cp.z,bx_=P.x,bz=P.y,dx=bx_-ax,dz=bz-az,l2=dx*dx+dz*dz||1;
    const k=U.clamp(((e.x-ax)*dx+(e.y-az)*dz)/l2,0,1),qx=ax+dx*k,qz=az+dz*k;
    if(k<.98&&Math.hypot(e.x-qx,e.y-qz)<.75)tgt=.22;
  }
  e.fade=inside?0:e.fade+(tgt-e.fade)*Math.min(1,(dt||.016)*8);
  const op=e.fade,dw=op>.95;
  e.g.traverse(function(m){if(m.isMesh&&m.material.transparent&&m.parent!==e.peek&&m!==e.ring){m.material.opacity=op;m.material.depthWrite=dw;m.visible=op>.02;}});
};
ES.anchor=function(e,L,P,t,dt){
  const SM=PH.Seams,s=SM.seam,isEnd=!!s&&(s.a===e||s.b===e),D=SM.draw;
  e.g.position.set(e.x,0,e.y);
  e.g.visible=!!e.found&&!(e.off&&L.f[e.off]);if(!e.g.visible)return;
  const sealed=!!e.sealUntil,sealing=!sealed&&e.sealing>0,wiped=!!e.wipedUntil,off=!W.anchorOn(e);
  const preview=!!D&&(D.from===e||D.hover===e);
  if(e.wasEnd&&!isEnd)e.closeT=.45;e.wasEnd=isEnd;   // 合起來：像布料重新縫合
  e.closeT=Math.max(0,e.closeT-(dt||0));
  // 魚骨：狀態不同，高度、大小、轉速都不同
  const dim=sealed||wiped||off;
  e.mat.color.set(isEnd||preview?SEAM.mint:dim?'#7c7c8c':SEAM.cream);
  e.glyph.position.y=(sealed?.3:.5)+(dim?0:Math.sin(t*2+e.x)*.04)+(preview?.08:0);
  e.glyph.rotation.y=dim?0:t*(preview?2.4:.8);e.glyph.scale.setScalar(preview?1.3:dim?.8:1);
  // 地上縫線圈
  e.st.visible=!sealed&&!sealing&&!wiped;
  if(e.st.visible){e.st.rotation.y=t*(preview?2:.4);e.st.scale.setScalar(preview?1.15:1);e.stM.opacity=off?.2:preview?.95:.45+Math.sin(t*3)*.12;}
  // 布料裂口
  const show=isEnd||e.closeT>0;e.tear.visible=show;
  if(show){
    e.tear.rotation.y=-PH.S.yaw-Math.PI/2;
    let k=1,wob=0,zip=false;
    if(isEnd&&s.state==='build'){k=s.t/PH.CFG.seam.build;wob=(1-k)*.25;zip=true;}   // 建立時像拉開拉鍊，表面皺起
    else if(!isEnd)k=e.closeT/.45;
    const sx=.36*Math.sqrt(k)*(1+Math.sin(t*38)*wob),sy=.62*k,fade=isEnd?Math.min(1,s.life/2):k;
    e.fab.scale.set(sx,sy,1);e.fab2.scale.set(sx*.68,sy*.78,1);e.fab.material.opacity=.55+.4*fade;
    e.tear.rotation.z=Math.sin(t*30)*wob*.3;
    e.dots.forEach(function(d,i){const a=i*2.4+t*.4,r=.5+(i%3)*.12;d.position.set(Math.cos(a)*sx*r*.6,Math.sin(a)*sy*r*.6,.012);d.scale.setScalar(.018+(i%2)*.01);});
    const n=e.sti.length;
    e.sti.forEach(function(m,i){const a=i/n*6.283;m.position.set(Math.cos(a)*sx*1.02,Math.sin(a)*sy*1.02,.016);m.rotation.z=a+(i%2?.7:-.7)+(isEnd?0:(1-k)*1.2);});
    e.fish.forEach(function(f,i){const a=Math.PI/2+i*2.094;f.position.set(Math.cos(a)*(sx+.1),Math.sin(a)*(sy+.08),.02);f.rotation.z=a;f.visible=k>.6;});
    e.zip.visible=zip;if(zip)e.zip.position.set(sx*.9,sy-2*sy*k,.02);
  }
  // 封縫
  e.tape.visible=sealed||sealing;
  if(e.tape.visible){const k=sealed?1:Math.max(.08,e.sealing);e.tape.scale.set(k,1,1);e.tape.rotation.y=-PH.S.yaw-Math.PI/2;}
  e.warn.visible=sealing;e.ban.visible=sealed;
  if(sealing){e.warn.rotation.y=-PH.S.yaw-Math.PI/2;e.warn.position.y=1.15+Math.sin(t*6)*.03;}
  if(sealed){e.ban.rotation.y=-PH.S.yaw-Math.PI/2;}
  e.wet.visible=wiped&&!sealed;if(e.wet.visible)e.wet.children.forEach(function(d,i){d.position.y=.08+Math.abs(Math.sin(t*3+i))*.06;});
};
ES.ped=function(e,L,P,t){
  e.can.visible=!e.taken;e.halo.visible=!e.taken;e.can.rotation.y=t*.8;
  if(e.spark){e.spark.visible=!e.taken;e.spark.rotation.y=-t*.6;}
  e.dome.visible=!e.taken&&((!!e.need&&!L.f[e.need])||(!!e.tickets&&P.tickets<e.tickets));
};
ES.sw=function(e,L,P,t){
  const vis=!(e.show&&!L.f[e.show])&&!(e.done&&(e.model==='oldcan'));e.g.visible=vis;if(!vis)return;
  const ready=(!e.done||e.repeat)&&(!e.need||L.f[e.need]),holding=P.holdId==='sw'+e.id&&P.holdT>0;
  e.gl.visible=ready;if(ready)e.gl.scale.setScalar(.5+Math.sin(t*5)*.06);
  if(!e.arm)return;
  const m=e.model||'lever';
  if(m==='lever')e.arm.rotation.z=e.done?1.0:holding?-.5+P.holdT*1.6:-.5;
  else if(m==='crank'){if(holding||L.f[e.flag])e.arm.rotation.z=holding?t*8:.6;}
  else if(m==='gear')e.arm.rotation.z=e.done?t*1.5:holding?t*4:.3;
  else if(m==='valve')e.arm.rotation.z=holding?t*6:0;
  else if(m==='button')e.arm.position.y=holding||e.done?.2:.24;
};
ES.push=function(e){e.g.position.set(e.px,0,e.py);if(e.anim>0)e.g.rotation.z=Math.sin(G.t*30)*.02;else e.g.rotation.z=0;};
ES.plate=function(e,L){const vis=!e.need||!!L.f[e.need];e.g.visible=vis;e.disc.position.y=e.done?.0:.04;e.rg.visible=!e.done;if(!e.done)e.rg.material.opacity=.4+Math.sin(G.t*4)*.2;};
ES.pipe=function(e,L){e.g.visible=!(e.show&&!L.f[e.show]);};
ES.towel=function(e){
  e.rg.visible=!e.used;
  if(e.used){e.tw.visible=false;return;}
  if(e.fall>0){const k=1-e.fall/.45;e.tw.position.set(U.lerp(e.x,e.dx,k),U.lerp(1.2,.6,k),U.lerp(e.y,e.dy,k));e.tw.rotation.x=k*1.5;}
  else{e.tw.position.set(e.x,1.2,e.y);e.tw.rotation.x=0;}
};
ES.toy=function(e){e.g.position.set(e.x,0,e.y);if(e.rolling)e.g.rotation.z-=.3;};
ES.knock=function(e){
  if(!e.used){e.g.position.set(e.x,1.05,e.y);e.g.rotation.z=0;return;}
  const k=e.fall>0?1-e.fall/.45:1;e.g.position.set(U.lerp(e.x,e.fx,k),U.lerp(1.05,.02,k*k),U.lerp(e.y,e.fy,k));e.g.rotation.z=k*1.5;
};
ES.item=function(e,L,P,t){
  e.g.visible=!e.taken;if(e.taken)return;
  if(e.gk!==e.kind){e.g.remove(e.gm);const cur=G.cur;G.cur=e.g;itemModel(e);G.cur=cur;}
  e.gm.position.y=.12+Math.sin(t*2.4+e.x)*.06;e.gm.rotation.y=t*1.2;
};
ES.light=function(e){
  e.disc.visible=e.col.visible=e.active;e.head.visible=e.active||e.warn&&Math.sin(G.t*20)>0;
  if(e.active){e.disc.position.set(e.sx,.04,e.sy);e.col.position.set(e.sx,1.35,e.sy);}
};
ES.mover=function(e){e.g.visible=!!e.present;e.g.position.set(e.x,e.model==='bus'?0:-.03+Math.sin(G.t*2+e.x)*.012,e.y);if(e.model==='bus'&&e.dx)e.g.rotation.y=e.dx>0?0:Math.PI;};
ES.wind=function(e,L,P,t){
  e.pad.material.opacity=e.blow?.9:e.warn?(.4+Math.sin(t*14)*.3):.25;
  e.bub.forEach(function(m,i){
    m.visible=e.blow;if(!e.blow)return;
    const k=((t*.5+i*.25)%1);m.position.set(U.lerp(e.from[0],e.to[0],k),.5+Math.sin(k*Math.PI)*1.2,U.lerp(e.from[1],e.to[1],k));const s=.22+i*.04;m.scale.set(s,s,s);
  });
};
ES.plant=function(e,L,P,t){const ins=P.hidden===e;e.eyes.visible=ins;e.lv.rotation.z=ins?Math.sin(t*3)*.05:0;};
ES.gate=function(e,L,P,t,dt){
  const tg=e.closed?0:1,h=e.h==null?1.4:e.h;
  e.ak+=U.clamp(tg-e.ak,-dt*2.2,dt*2.2);
  if(e.haz){e.g.position.y=-(1-e.ak)*.7;e.g.visible=e.ak>.02;}          // 橋：開啟時浮上來
  else{e.g.position.y=-e.ak*(h+1.4);e.g.visible=e.ak<.98&&!(e.warn&&Math.sin(t*22)>0.3);}   // 門：開啟時沉下去；快關上前會閃
};
ES.exit=function(e,L,P,t){
  const on=PH.S.practice&&(!e.need||!!L.f[e.need]);e.g.visible=PH.S.practice;
  e.ring.material.color.set(on?'#8fe3b4':'#888');e.beam.visible=on;e.ring.scale.setScalar(.7+Math.sin(t*4)*.05);
};
ES.door=function(e){e.bulbM.color.set(e.openT>0&&Math.sin(G.t*18)>0?'#ef5d50':'#5a3d24');};

/* ---------- 建立整個世界 ---------- */
G.buildWorld=function(L){
  for(const e of L.ents){const f=EB[e.t];if(f)f(e,L);}
  G.cat=makeCat(L);G.catS=1;
  G.dogm=L.dogs.map(function(d){const m=makeDog(d.kind);m.cone=makeCone();return m;});
  G.dropcan=makeCan(null,CANCOL[L.id]);
  G.decoy=gp();bl(.2,.16,.16,'#b9a08a',0,.18,0,G.decoy);bl(.12,.11,.12,'#b9a08a',.2,.3,0,G.decoy);[-1,1].forEach(function(s){cn(.05,.1,'#b9a08a',.2,.42,s*.07,G.decoy);});
  G.lure=gp();bl(.2,.05,.08,'#b9773c',0,.06,0,G.lure);
  G.aim=flat(GEO.ring,basic('#ffd23f',.9),0,.06,0);G.aimDot=flat(GEO.circ,basic('#ffd23f',.5),0,.055,0);G.aimDot.scale.set(.25,.25,1);
  // 畫縫預覽：兩個縫點之間拉起的針腳線（合法＝薄荷青直針腳；不合法＝珊瑚紅叉叉）
  G.thread=[];G.threadM=basic(SEAM.mint,.95);
  for(let i=0;i<16;i++){const m=add(GEO.box,G.threadM,.16,.03,.03,0,0,0);m.castShadow=false;m.visible=false;G.thread.push(m);}
  // 特效池
  G.pool={parts:[],rings:[]};
  for(let i=0;i<70;i++){const m=new T3.Mesh(GEO.ico,new T3.MeshBasicMaterial({color:'#ffffff'}));m.visible=false;G.cur.add(m);G.pool.parts.push(m);}
  for(let i=0;i<10;i++){const m=flat(GEO.ring,basic('#ffffff',.6),0,.06,0);m.visible=false;G.pool.rings.push(m);}
  // BOSS 場地
  G.boss=null;
  if(L.def.boss){
    const C=L.def.boss;
    G.boss=G.makeBoss();G.boss.g.visible=false;G.tele=makeTele();
    G.plate=gp(C.plate[0],0,C.plate[1]);cy(.12,.3,'#5a6a8a',0,.15,0,G.plate);
    G.plateM=gp(0,.3,0,G.plate);add(GEO.box,M('#dff6ff',{emissive:'#bfe0ff',emissiveIntensity:.4,roughness:.1}),.14,1.8,2.2,0,.9,0,G.plateM);bx(.18,.12,2.3,'#ffd23f',0,1.84,0,G.plateM);bx(.18,.12,2.3,'#ffd23f',0,.02,0,G.plateM);
    const rr=flat(GEO.ring,basic('#8fe3b4',.6),C.rest[0],.03,C.rest[1]);rr.scale.set(C.rest[2],C.rest[2],1);
    const rd=flat(GEO.circ,basic('#8fe3b4',.14),C.rest[0],.025,C.rest[1]);rd.scale.set(C.rest[2],C.rest[2],1);
    G.locks=[-1,0,1].map(function(i){const m=add(GEO.box,G.std({color:'#ef5d50',emissive:'#ef5d50',emissiveIntensity:.5,flatShading:true}),.34,.4,.2,15.5+i*.7,2.0,4.5);m.castShadow=false;return m;});
    G.frostBeam=null;
  }
};

/* ---------- 每幀同步角色 ---------- */
function syncCat(L,P,t,dt){
  const c=G.cat,S=PH.S,F=PH.FORMS[P.form];
  let vis=!P.hidden&&!P.pipe&&S.mode!=='title'&&S.mode!=='ending';
  if(P.grace>0&&S.mode==='play'&&Math.sin(t*26)>.4)vis=false;
  if(S.mode==='cut'&&G.cutCat)vis=true;
  c.g.visible=vis;if(!vis)return;
  c.g.position.set(P.x,(P.fz||0),P.y);c.g.rotation.y=-P.face;
  {const mk=P.morph>0?Math.sin((1-P.morph/0.35)*Math.PI):0;c.g.scale.set(1+mk*.3,1-mk*.22,1+mk*.3);}
  // 實測：窄處鏡頭被牆推到貼著貓時，整個畫面變成貓的後腦 → 太近就先不畫貓
  if(G.camera&&S.mode==='play'){const cp=G.camera.position;if(Math.hypot(cp.x-P.x,cp.y-.35*G.catS,cp.z-P.y)<.42*G.catS+.12){c.g.visible=false;return;}}
  const big=P.form==='mini'||P.form==='giant'||P.form==='normal';
  G.catS+=((big?F.scale:1)-G.catS)*Math.min(1,dt*9);
  let sq=1;if(P.warp){const w=P.warp;sq=w.t<.32?Math.max(.05,1-w.t/.32):Math.min(1,(w.t-.32)/.3);}
  c.norm.visible=big;c.liq.visible=P.form==='liquid';c.shd.visible=P.form==='shadow';
  c.norm.scale.set(G.catS*sq,G.catS*(2-sq),G.catS*sq);
  c.liq.scale.set(sq,1,sq);c.shd.scale.set(sq,1,sq);
  if(P.form==='liquid'){const wv=Math.sin(t*6)*.05;c.puddle.scale.set(.4+wv,.08,.34-wv);}
  const mv=P.moving?1:0,fq=P.form==='mini'?20:P.form==='giant'?9:14,sw=Math.sin(t*fq)*.6*mv,ez=Math.min(1,dt*8);
  const alert=PH.Dogs.any(['chase','pounce','bark']),sus=!alert&&PH.Dogs.any(['sus','inv','search','look']);
  // 姿勢：停下來一陣子會坐下；起疑、被追或輕腳時壓低身體
  c.still=mv||alert||P.sneak||P.holdId||P.aim?0:c.still+dt;
  c.sit+=((c.still>1.4?1:0)-c.sit)*Math.min(1,dt*(c.still>1.4?3:10));
  c.crouch+=((alert||sus||P.sneak?1:0)-c.crouch)*ez;
  const th=.38*c.sit,cs=Math.cos(th),sn=Math.sin(th),px=-.2,py=.1;   // 以臀部後下方為支點往後坐
  const bob=Math.abs(Math.sin(t*fq))*.02*mv,dip=-.05*c.crouch;
  c.body.rotation.set(P.lean*.25,0,th+Math.sin(t*fq)*.03*mv);
  c.body.position.set(px-(px*cs-py*sn),py-(px*sn+py*cs)+bob+dip,0);
  c.head.rotation.set(0,-P.lean*.6,-th*.8+Math.sin(t*fq+1)*.03*mv+(alert?.1:0));
  const legS=1-.33*c.crouch;
  c.legs[0].rotation.z=sw-th;c.legs[1].rotation.z=-sw-th;c.legs[0].scale.y=c.legs[1].scale.y=legS+.82*c.sit;   // 前腳：坐下時撐直
  c.legs[2].rotation.z=-sw+1.15*c.sit;c.legs[3].rotation.z=sw+1.15*c.sit;c.legs[2].scale.y=c.legs[3].scale.y=legS;   // 後腳：坐下時往前折
  // 尾巴：走路翹高捲成問號、輕腳壓低、被追炸毛、坐下時繞到身體側邊
  const ta=alert?1.0:P.sneak?-.35:mv?.75:c.sit>.5?-.15:.3+Math.sin(t*1.7)*.12,tc=alert?.15:P.sneak?.15:mv?.6:.85+Math.sin(t*2.3)*.15;
  c.ta+=(ta-c.ta)*ez;c.tc+=(tc-c.tc)*ez;c.puff+=((alert?1.45:1)-c.puff)*Math.min(1,dt*10);
  setCatTail(c,t,mv?.6:1);
  // 耳朵：起疑時轉向、被追和輕腳時往後貼，停著偶爾抖一下
  const twitch=!mv&&!alert&&Math.sin(t*.9)>.97?Math.sin(t*40)*.25:0;
  c.ears.forEach(function(e,i){const tgt=alert?.85:P.sneak?.55:sus?.3:twitch*(i?1:-1);e.rotation.z+=(tgt-e.rotation.z)*Math.min(1,dt*12);});
  c.can.visible=P.hasCan;
  if(P.hasCan){const s=big?Math.max(.45,G.catS):1;c.can.scale.setScalar(s);c.can.position.set(-.04*s,big?.46*G.catS:.14,0);}
}
function syncDogs(L,P,t,dt){
  L.dogs.forEach(function(d,i){
    const m=G.dogm[i];if(!m)return;
    m.g.visible=d.active;syncCone(m.cone,d,P);if(!d.active)return;
    const onSoup=W.kind(Math.floor(d.x),Math.floor(d.y))==='hazard';
    m.g.position.set(d.x,onSoup?.05:0,d.y);m.g.rotation.y=-d.ang;
    const sc=(d.K.heavy||d.K.sleeper?1.2:1)*(d.spawnT>0?Math.max(.1,1-d.spawnT/1.3):1);m.g.scale.setScalar(sc);
    const sw=d.moving?Math.sin(t*13+i)*.6:0;
    m.legs[0].rotation.z=sw;m.legs[3].rotation.z=sw;m.legs[1].rotation.z=-sw;m.legs[2].rotation.z=-sw;
    const sleep=d.state==='sleep'||(d.stunT>0&&d.stunKind==='sleepy');
    let by=d.moving?Math.abs(Math.sin(t*13+i))*.03:0,lean=0;
    if(sleep){by=-.2+Math.sin(t*1.6)*.03;lean=-.35;}
    else if(d.state==='pounce'&&d.ph===0){by=-.1;lean=.25;}
    else if(d.state==='bark'){lean=-.3;}
    else if(d.busy){lean=.4;}
    m.body.position.y=by;m.head.rotation.z=lean+(d.state==='look'||d.state==='inv'?Math.sin(t*9)*.08:0);
    m.body.rotation.z=d.stunT>0&&d.stunKind==='slip'?1.3:0;
    m.towel.visible=d.stunT>0&&d.stunKind==='towel';
    m.tape.visible=d.state==='seal';
    m.lid.visible=onSoup;
    if(m.beam)m.beam.visible=!sleep&&d.stunT<=0;
    if(m.mop)m.mop.rotation.y=d.state==='wipe'&&d.busy?Math.sin(t*10)*.5:0;
    if(m.lamp)m.lamp.rotation.x=d.moving?Math.sin(t*13+i)*.25:Math.sin(t*1.5)*.05;
  });
}
function syncBoss(L,P,t,dt){
  const o=G.boss,B=PH.Boss;if(!o)return;
  o.g.visible=B.active;
  G.plateM.rotation.y=U.lerp(G.plateM.rotation.y,L.f.lever1ready?.9:0,.1);
  G.locks.forEach(function(m,i){const open=B.locks[i];m.material.color.set(open?'#8fe3b4':'#ef5d50');m.material.emissive.set(open?'#8fe3b4':'#ef5d50');m.position.y=2.0+(open?.3:0)+Math.sin(t*2+i)*.03;m.visible=B.active;});
  syncTele(G.tele,L,t);
  if(!B.active)return;
  o.g.position.set(B.x,0,B.y);o.g.rotation.y=-B.ang;
  const st=B.state,walking=st==='walk'||st==='idle'||st==='ring'||st==='dash';
  const sw=walking?Math.sin(t*9)*.4:0;
  o.legs[0].rotation.z=sw;o.legs[3].rotation.z=sw;o.legs[1].rotation.z=-sw;o.legs[2].rotation.z=-sw;
  let by=0,hz=0;
  if(st==='tele'&&B.move==='pounce'){by=-.35;hz=.2;}
  else if(st==='tele'&&B.move==='sniff'){hz=-.5;}
  else if(st==='tele'&&(B.move==='shock'||B.move==='stomp')){by=.25+Math.sin(t*20)*.03;}
  else if(st==='stun'||st==='dizzy'){hz=Math.sin(t*6)*.3;by=-.2;}
  else if(st==='yield'){by=-.45;hz=-.15;}
  o.body.position.y+=(by-o.body.position.y)*.2;o.head.rotation.z=hz;
  o.tail.rotation.z=st==='tele'&&B.move==='tail'?.9:Math.sin(t*3)*.15;o.tail.rotation.y=st==='spin'||st==='ring'?Math.sin(t*10)*.5:0;
  o.fish.visible=!!L.f.fish;o.frost.visible=B.frostT>0;
  o.helm.visible=st!=='yield';o.gun.visible=st==='tele'&&B.move==='tape';
  o.lamp.material.emissiveIntensity=(st==='sweep'||(st==='tele'&&B.move==='sweep'))?2:.4;
}
G.sync=function(L,P,t,dt){
  for(const e of L.ents){const f=ES[e.t];if(f&&e.g)f(e,L,P,t,dt);}
  syncCat(L,P,t,dt);syncDogs(L,P,t,dt);syncBoss(L,P,t,dt);
  G.dropcan.visible=!!L.can;if(L.can){G.dropcan.position.set(L.can.x,Math.abs(Math.sin(t*5))*.03,L.can.y);G.dropcan.rotation.z=L.def.trouble==='walk'?Math.sin(t*8)*.15:0;}
  G.decoy.visible=!!L.decoy;if(L.decoy){G.decoy.position.set(L.decoy.x,0,L.decoy.y);G.decoy.rotation.y=-Math.atan2(L.decoy.vy,L.decoy.vx);}
  G.lure.visible=!!L.lure;if(L.lure)G.lure.position.set(L.lure.x,0,L.lure.y);
  const D=PH.Seams.draw,th=!!D&&!!D.from&&!!D.hover,n=G.thread.length;
  if(th){
    const A=D.from,Bn=D.hover,ok=!!D.res&&D.res.ok,ang=Math.atan2(Bn.y-A.y,Bn.x-A.x);
    G.threadM.color.set(ok?SEAM.mint:SEAM.coral);
    G.thread.forEach(function(m,i){
      const k=(i+.5)/n,x=U.lerp(A.x,Bn.x,k),z=U.lerp(A.y,Bn.y,k),y=.5+Math.sin(k*Math.PI)*.45+Math.sin(t*6+i)*.02;
      m.visible=i%2===0||ok;m.position.set(x,y,z);m.rotation.set(0,-ang,ok?0:(i%4?.8:-.8));
    });
  }else G.thread.forEach(function(m){m.visible=false;});
  const a=P.aim;G.aim.visible=G.aimDot.visible=!!a;
  if(a){const s=.5+Math.sin(t*8)*.08;G.aim.position.set(a.x,.06,a.y);G.aim.scale.set(s,s,1);G.aimDot.position.set(a.x,.055,a.y);}
};
})();

;
/* ===== js/ui.js ===== */
/* 介面：HUD、提示、聲音字幕、選單，以及鍵盤／滑鼠／觸控輸入 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,UI=PH.UI,IN=PH.IN;
const $=function(id){return document.getElementById(id);};
const keys={};
let cv,stage,toastT=0,hintSeen={},fine=false,vc={x:0,y:0},lastTxt={};
const FKEY={Digit1:'normal',Digit2:'mini',Digit3:'giant',Digit4:'liquid',Digit5:'shadow'};
const LOOK={sens:0.0026,psens:0.002,pmin:-0.45,pmax:0.55,turn:2.4};

function set(id,txt){if(lastTxt[id]!==txt){lastTxt[id]=txt;$(id).textContent=txt;}}
function show(id,v){const e=$(id);if(e.hidden===v)e.hidden=!v;}

/* ---------- 提示 ---------- */
UI.say=function(t,dur){const e=$('toast');e.textContent=t;e.hidden=false;toastT=dur||3.2;};
UI.once=function(k,t,dur){if(hintSeen[k]||!PH.opt.hints)return;hintSeen[k]=1;UI.say(t,dur||5);};
UI.fatal=function(t){$('fatalTxt').textContent=t;$('ovFatal').hidden=false;};
// 聲音字幕：只標方向，不標精確座標
const CUEP={'0':[50,17,'↑'],'1':[82,24,'↗'],'2':[90,48,'→'],'3':[82,70,'↘'],'4':[50,78,'↓'],'-4':[50,78,'↓'],'-3':[18,70,'↙'],'-2':[10,48,'←'],'-1':[18,24,'↖']};
let cueN=0,cueLast='',cueLastT=0;
UI.cue=function(text,x,y){
  if(!PH.opt.cap||PH.S.mode!=='play')return;
  const now=performance.now();if(text===cueLast&&now-cueLastT<1800)return;cueLast=text;cueLastT=now;
  const P=PH.P,S=PH.S;let idx=0;
  if(x!=null&&P)idx=Math.round(U.angd(S.yaw,Math.atan2(y-P.y,x-P.x))/(Math.PI/4));
  if(x!=null&&P&&U.dist(x,y,P.x,P.y)<1.2)idx=0;
  const q=CUEP[idx]||CUEP[0],sp=$('caps').children[cueN++%3];
  sp.textContent=q[2]+' '+text;sp.style.left=q[0]+'%';sp.style.top=q[1]+'%';
  sp.hidden=false;sp.style.animation='none';void sp.offsetWidth;sp.style.animation='capfade 2.6s forwards';
};
UI.audioState=function(){
  const a=PH.AU,e=$('audioState');
  if(!a.ready)e.textContent='按「開始」會同時開啟聲音。';
  else if(a.sfxFail&&a.musicFail)e.textContent='聲音啟動失敗——可以按「重試聲音」，或直接靜音遊玩。';
  else if(a.musicFail)e.textContent='配樂沒有播出來（音效正常）。可以按「重試聲音」。';
  else e.textContent=PH.opt.mute?'目前靜音。':'聲音已開啟。';
  $('btnAudioRetry').hidden=!(a.ready&&(a.musicFail||a.sfxFail));
};
UI.setCursor=function(x,y){vc.x=x;vc.y=y;};


/* ---------- 形態圖示：每種形態一隻不同狀態的咪嚕（按鈕、HUD、變身時的大圖都用這組） ---------- */
const LN='stroke="#2b1b2e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
function face(col,eye,ec){   // 標準貓臉：耳朵、大眼睛＋高光、粉鼻子、ω 嘴
  ec=ec||'#2b1b2e';
  return '<path d="M10 21 L12 6 L21 14 Q24 13 27 14 L36 6 L38 21 Q42 29 37 35 Q31 42 24 42 Q17 42 11 35 Q6 29 10 21Z" fill="'+col+'" '+LN+'/>'+
    '<path d="M14 11 L19.5 15 L15 17Z M34 11 L28.5 15 L33 17Z" fill="#f4a8b4"/>'+
    '<ellipse cx="17.2" cy="26" rx="'+eye+'" ry="'+(eye*1.3)+'" fill="'+ec+'"/><ellipse cx="30.8" cy="26" rx="'+eye+'" ry="'+(eye*1.3)+'" fill="'+ec+'"/>'+
    '<circle cx="18.4" cy="24.2" r="1.5" fill="#fff"/><circle cx="32" cy="24.2" r="1.5" fill="#fff"/><circle cx="16.4" cy="28" r=".7" fill="#fff"/><circle cx="30" cy="28" r=".7" fill="#fff"/>'+
    '<ellipse cx="12.5" cy="31" rx="2.6" ry="1.5" fill="#f4a8b4" opacity=".7"/><ellipse cx="35.5" cy="31" rx="2.6" ry="1.5" fill="#f4a8b4" opacity=".7"/>'+
    '<path d="M22.6 31 h2.8 l-1.4 1.7z" fill="#e7798f"/><path d="M24 32.7 q-1.8 2.4 -3.8 1 M24 32.7 q1.8 2.4 3.8 1" fill="none" stroke="#2b1b2e" stroke-width="1.4" stroke-linecap="round"/>';
}
const ORANGE='#F2A766';
const FICON={
  normal:face(ORANGE,3.6),
  // 迷你：縮成一小顆，旁邊有亮晶晶
  mini:'<g transform="translate(13 15) scale(.48)">'+face(ORANGE,4)+'</g>'+
    '<path d="M8 10 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z M38 8 l.9 2.2 2.2 .9 -2.2 .9 -.9 2.2 -.9 -2.2 -2.2 -.9 2.2 -.9z" fill="#ffd23f"/>'+
    '<path d="M6 40 h8 M34 40 h8" stroke="#7fd0e6" stroke-width="2.6" stroke-linecap="round"/>',
  // 巨大：臉撐滿整格，四角往外的箭頭
  giant:'<g transform="translate(-2.4 -1) scale(1.1)">'+face(ORANGE,3.4)+'</g>'+
    '<path d="M3 9 l5 0 M3 9 l0 5 M45 9 l-5 0 M45 9 l0 5 M3 45 l5 0 M3 45 l0 -5 M45 45 l-5 0 M45 45 l0 -5" stroke="#ef5d50" stroke-width="2.6" stroke-linecap="round"/>',
  // 液體：融化成一攤的貓，耳朵和眼睛浮在上面，邊緣往下滴，尾巴從旁邊捲出來
  liquid:'<path d="M41 37 q6 -1 5 -8 q-.6 -3 -3 -2.4" fill="none" stroke="#2b1b2e" stroke-width="6" stroke-linecap="round"/>'+
    '<path d="M41 37 q6 -1 5 -8 q-.6 -3 -3 -2.4" fill="none" stroke="'+ORANGE+'" stroke-width="3" stroke-linecap="round"/>'+
    '<path d="M4 38 Q3 31 10 29.5 Q11 23 14 21 L15.5 12 L21 18.5 Q24 18 27 18.5 L32.5 12 L34 21 Q37 23 38 29.5 Q45 31 44 38 Q44 41.5 38 42 Q36 46 33.5 42 L16 42 Q13.5 47 11 42 Q4 42 4 38Z" fill="'+ORANGE+'" '+LN+'/>'+
    '<path d="M17 15.5 L20 18.8 L17.4 19.6Z M31 15.5 L28 18.8 L30.6 19.6Z" fill="#f4a8b4"/>'+
    '<ellipse cx="18.5" cy="28" rx="3" ry="3.4" fill="#2b1b2e"/><ellipse cx="29.5" cy="28" rx="3" ry="3.4" fill="#2b1b2e"/>'+
    '<circle cx="19.5" cy="26.6" r="1.3" fill="#fff"/><circle cx="30.5" cy="26.6" r="1.3" fill="#fff"/>'+
    '<path d="M22.8 32 h2.4 l-1.2 1.4z" fill="#e7798f"/><path d="M24 33.4 q-1.6 2 -3.2 .8 M24 33.4 q1.6 2 3.2 .8" fill="none" stroke="#2b1b2e" stroke-width="1.3" stroke-linecap="round"/>'+
    '<path d="M9 34 q2 -4 6 -4.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"/>'+
    '<ellipse cx="7.5" cy="45" rx="1.6" ry="2" fill="'+ORANGE+'" stroke="#2b1b2e" stroke-width="1.2"/><ellipse cx="25" cy="46" rx="1.3" ry="1.6" fill="'+ORANGE+'" stroke="#2b1b2e" stroke-width="1.2"/>',
  // 影子：地上一片深紫剪影，只有金色眼睛亮著
  shadow:'<ellipse cx="24" cy="42" rx="19" ry="4" fill="#140a26" opacity=".5"/>'+
    '<path d="M10 21 L12 6 L21 14 Q24 13 27 14 L36 6 L38 21 Q42 29 37 35 Q31 42 24 42 Q17 42 11 35 Q6 29 10 21Z" fill="#2b1b3e" stroke="#7a5aa8" stroke-width="2" stroke-linejoin="round"/>'+
    '<path d="M13.5 26 q3.7 -4.6 7.4 0 q-3.7 2.6 -7.4 0Z M27.1 26 q3.7 -4.6 7.4 0 q-3.7 2.6 -7.4 0Z" fill="#ffd23f"/>'+
    '<ellipse cx="17.2" cy="25.3" rx=".9" ry="1.6" fill="#2b1b2e"/><ellipse cx="30.8" cy="25.3" rx=".9" ry="1.6" fill="#2b1b2e"/>'
};
UI.formIcon=function(f){return '<svg viewBox="0 0 48 48" aria-hidden="true">'+(FICON[f]||FICON.normal)+'</svg>';};
const FKEYN={normal:1,mini:2,giant:3,liquid:4,shadow:5};
// 變身時畫面中央跳出大圖示＋名稱
UI.formFx=function(f){
  const e=$('formFx');if(!e)return;
  e.innerHTML=UI.formIcon(f)+'<b>'+PH.FORMS[f].name+'</b>';
  e.hidden=false;e.classList.remove('go');void e.offsetWidth;e.classList.add('go');
  clearTimeout(UI._ffx);UI._ffx=setTimeout(function(){e.hidden=true;},900);
};

/* ---------- HUD ---------- */
const ALERT=['','一級騷動','二級封鎖','三級增援','四級搜查'];
UI.sync=function(dt){
  const S=PH.S,L=PH.L,P=PH.P,SM=PH.Seams;
  if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').hidden=true;}
  const play=S.mode==='play';
  show('hud',play||S.mode==='pause');show('pad',play);show('joy',play&&!fine);show('keys',play&&fine&&S.keys!==false);
  if(!L||!P||!(play||S.mode==='pause'))return;
  const F=PH.FORMS[P.form];
  set('formName',F.name);set('eNum',String(Math.round(P.energy)));
  $('ebar').style.width=Math.round(P.energy)+'%';$('formChip').classList.toggle('low',P.energy<20);
  let nf=0;   // 只顯示已解鎖的形態；只有普通貓時整排藏起來
  const shadeOk=PH.has('shadow')&&PH.World.isShade(Math.floor(P.x),Math.floor(P.y))&&!PH.World.lit(P.x,P.y);
  PH.FORM_ORDER.forEach(function(f){
    const b=$('f_'+f),h=PH.has(f);if(h)nf++;show('f_'+f,h);
    b.setAttribute('aria-pressed',P.form===f?'true':'false');
    const na=P.form!==f&&f!=='normal'&&(P.energy<8||(f==='shadow'&&!shadeOk)||!!P.hidden);
    b.classList.toggle('na',na);
  });
  show('forms',nf>1);
  if(lastTxt.formIco!==P.form){lastTxt.formIco=P.form;$('formIco').innerHTML=UI.formIcon(P.form);}
  const ob=PH.Game.obj;set('goal',ob?ob.t:'');
  const s=SM.seam;show('seamChip',!!s);
  if(s)set('seamT',s.state==='build'?'建立中…':s.life.toFixed(1)+' 秒　剩 '+s.uses+' 次');
  // 罐罐麻煩
  let ct='',warn=false;const tr=L.def.trouble;
  if(L.theft&&(P.hasCan||L.can)){
    if(tr==='burp'){warn=L.T.burp<PH.CFG.burp.warn;ct=warn?'要打嗝了！停下不動安撫':'打嗝倒數 '+Math.ceil(L.T.burp);}
    else if(tr==='scent'){warn=L.T.scent<PH.CFG.scent.warn;ct=warn?'香味要飄出來了！':'飄香倒數 '+Math.ceil(L.T.scent);}
    else if(tr==='glow')ct=P.hidden?'月光罐被遮住了':'月光罐發亮中（容易被看見）';
    else if(tr==='walk'&&L.can)ct='罐罐在夢遊，記得抱回來';
  }
  show('canChip',!!ct);if(ct){set('canTxt',ct);$('canChip').classList.toggle('warn',warn);}
  show('itemChip',!!P.item);if(P.item)set('itemChip','道具：'+PH.ITEMS[P.item]+(fine?'（右鍵使用）':''));
  show('btnItem',!!P.item);
  const hasT=L.id==='market'&&!L.theft;show('tickChip',hasT);if(hasT)set('tickChip','魚骨票 '+P.tickets+'/3');
  show('ambChip',!!L.amb.loud||!!L.amb.warn);if(L.amb.loud||L.amb.warn)set('ambChip',L.amb.loud?'洗衣機運轉中：聲音被蓋住':'洗衣機要開始轉了…');
  const B=PH.Boss;show('locks',!!(B&&B.active));
  if(B&&B.active)set('locks','月蓋鎖 '+B.locks.map(function(k){return k?'○':'●';}).join('')+'　失誤 '+B.faults+'/'+PH.CFG.boss.faults);
  show('lvl',L.alert>0);if(L.alert>0){set('lvl',ALERT[L.alert]);$('lvl').className='chip lvl l'+Math.min(3,L.alert);}
  let st='',txt='沒被注意';
  if(PH.Dogs.any(['chase','pounce','bark','inspect'])){st='chase';txt='被追捕！';}
  else if(PH.Dogs.any(['sus','inv','search','look','seal','guard']) ){st='sus';txt='有狗起疑';}
  if(B&&B.active&&!B.yield){st=B.state==='tele'||B.state==='dash'?'chase':'sus';txt=B.state==='stun'||B.state==='dizzy'||B.state==='frost'?'總督暈住了':B.state==='tele'?'總督出招！':'總督在找你';}
  if(L.spotT>0.05){st='sus';txt='被光照到！';}
  const al=$('alert');if(al.dataset.s!==st){al.dataset.s=st;al.className='chip alert '+st;}set('alertTxt',txt);
  show('sneakChip',P.sneak&&!P.hidden);
  // 互動提示
  const a=PH.Player.cur,pr=$('prompt');
  if(a&&play&&!SM.draw){
    pr.hidden=false;pr.classList.toggle('dis',!!a.dis);
    set('promptTxt',(fine?'點擊／E　':'')+a.label+(a.hold&&!a.dis?'（按住）':''));
    const k=a.purr?(P.holdId===a.id&&a.dog?a.dog.sleepy/2.5:0):(a.hold&&P.holdId===a.id?P.holdT/a.hold:0);
    $('promptBar').style.width=Math.min(100,k*100)+'%';
  }else if(play&&SM.draw){
    pr.hidden=false;pr.classList.remove('dis');
    set('promptTxt','點另一個縫點完成　點空白處取消');
    $('promptBar').style.width='0%';
  }else pr.hidden=true;
  syncKeys(P);
  // 紙箱裡的窺視縫
  const inBox=play&&P.hidden&&P.hidden.t==='box';show('slit',!!inBox);
  if(inBox)$('slit').style.setProperty('--h',(21-P.lift*14)+'%');   // 實測：上下各遮 31% 時畫面六成是紙板，看不到目標
  $('stage').classList.toggle('drawing',!!SM.draw);
};

// 按鍵說明跟著解鎖進度出現，不一次全列
const FNUM={normal:'1 普通',mini:'2 迷你',giant:'3 巨大',liquid:'4 液體',shadow:'5 影子'};
function syncKeys(P){
  if(!fine)return;
  const echo=PH.has('echo'),giant=PH.has('giant'),fs=PH.FORM_ORDER.filter(function(f){return PH.has(f);});
  const rows=['WASD 移動　滑鼠轉視角（先點一下畫面）',
    '左鍵點擊 互動（照畫面下方的提示，E 也可以）',
    '畫貓縫：在縫點旁點一下，再點另一個縫點',
    '空白鍵 喵'+(giant?'（巨大時是威嚇）':'')+(echo?'　按住瞄準、放開投射喵聲':''),
    'Shift 輕腳，停在遮蔽物後會自動探頭'];
  if(fs.length>1)rows.push('Q 切換形態　'+fs.map(function(f){return FNUM[f];}).join('　'));
  if(P.item)rows.push('右鍵 使用道具');
  rows.push('Esc 暫停　H 收起說明');
  set('keys',rows.join('\n'));
}

/* ---------- 選單 ---------- */
function ov(id,v){$(id).hidden=!v;if(v)UI.unlock();}
UI.overlay=ov;
UI.hideAll=function(){['ovTitle','ovLevels','ovPause','ovCaught','ovCut','ovResult','ovEnding'].forEach(function(k){$(k).hidden=true;});};
UI.title=function(){
  UI.hideAll();ov('ovTitle',true);
  const sv=PH.SAVE,any=Object.keys(sv.cleared).length>0;
  $('btnStart').textContent=any?'繼續遊戲':'開始遊戲';
  $('titleSub').textContent=sv.ended?'今晚整座宇宙都是我的罐罐（已通關'+(sv.hidden?'・隱藏結局':'')+'）':'今晚整座宇宙都是我的罐罐';
  $('btnEgg').hidden=!sv.ended;
  UI.audioState();
};
UI.levels=function(){
  const box=$('lvList');box.textContent='';
  const sv=PH.SAVE;let open=true;
  ['training'].concat(PH.ORDER).forEach(function(id){
    if(id==='escape')return;
    const d=PH.LEVELS[id],b=document.createElement('button'),done=!!sv.cleared[id],best=sv.best[id];
    b.textContent=d.title+'　'+d.name+(done?'　✓':'')+(best?'（'+U.fmtTime(best.time)+'）':'');
    b.disabled=!open&&!done;
    b.addEventListener('click',function(){PH.AU.init();goFull();PH.Game.start(id);});
    box.appendChild(b);
    if(d.trial){b.disabled=false;b.textContent=d.title+'　'+d.name+'（教學，所有能力都能試）'+(done?'　✓':'');return;}   // 體驗關隨時都能玩，不擋後面的關卡
    if(!done)open=false;
  });
  const n=Object.keys(sv.collect).length,bw=Object.keys(sv.bowls).length;
  $('lvInfo').textContent='隱藏收藏 '+n+'/5　空餐碗線索 '+bw+'/5　隱藏口味 '+Object.keys(sv.flavor).length+'/2';
  ov('ovTitle',false);ov('ovLevels',true);
};
function syncOpts(){
  const o=PH.opt;
  $('volM').value=Math.round(o.music*100);$('volS').value=Math.round(o.sfx*100);$('sens').value=Math.round(o.sens*100);
  ['mute','calm','flash','cap','cone','assist','hints','lowfx'].forEach(function(k){$('o_'+k).checked=!!o[k];});
}
UI.pause=function(fromTitle){
  syncOpts();
  $('pauseTitle').textContent=fromTitle?'設定':'暫停';
  ['btnResume','btnRetryCp','btnRestart','btnQuit'].forEach(function(k){$(k).hidden=!!fromTitle;});
  $('btnBack').hidden=!fromTitle;
  if(fromTitle)ov('ovTitle',false);
  ov('ovPause',true);
};
UI.caught=function(title,gag,why){$('caughtTitle').textContent=title;$('gag').textContent=gag;$('why').textContent=why;ov('ovCaught',true);};
UI.cut=function(text,more){$('cutTxt').textContent=text;$('cutMore').textContent=more||'點一下繼續';ov('ovCut',true);};
UI.result=function(r){
  $('resTitle').textContent=r.title;
  const st=$('stats');st.textContent='';
  r.rows.forEach(function(q){const a=document.createElement('span'),b=document.createElement('b');a.textContent=q[0];b.textContent=q[1];st.appendChild(a);st.appendChild(b);});
  $('rank').textContent=r.rank;$('unlock').textContent=r.unlock||'';
  $('btnPractice').hidden=!r.practice;$('btnNext').textContent=r.nextLabel;
  ov('ovResult',true);
};
UI.ending=function(o){
  $('endTitle').textContent=o.title||'';$('endTxt').textContent=o.text;
  const row=$('endBtns');row.textContent='';
  o.buttons.forEach(function(q){const b=document.createElement('button');b.textContent=q[0];b.addEventListener('click',q[1]);row.appendChild(b);});
  ov('ovEnding',true);
};

/* ---------- 輸入 ---------- */
function locked(){return document.pointerLockElement===cv;}
UI.lock=function(){if(fine&&!locked()&&cv.requestPointerLock){try{const p=cv.requestPointerLock();if(p&&p.catch)p.catch(function(){});}catch(e){}}};
UI.unlock=function(){if(locked()&&document.exitPointerLock)document.exitPointerLock();};
function clearInput(){for(const k in keys)keys[k]=false;IN.mx=IN.my=0;IN.eHeld=IN.sneak=IN.aim=false;spT=-1;joy.id=null;joy.x=joy.y=0;jk.style.transform='';jo.style.left=jo.style.bottom='';}
// 手機：按「開始」時順便進全螢幕、鎖橫向（iPhone Safari 不支援，會直接略過）
function goFull(){
  if(!PH.mobile||document.fullscreenElement||document.webkitFullscreenElement)return;
  const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;if(!f)return;
  try{
    const p=f.call(d,{navigationUI:'hide'});
    const lock=function(){try{const q=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');if(q&&q.catch)q.catch(function(){});}catch(x){}};
    if(p&&p.then)p.then(lock).catch(function(){});else lock();
  }catch(x){}
}
// 空白鍵／喵鈕：點一下喵；解鎖喵聲投射後，按住超過一下下就變成瞄準，放開投出
const AIM_DELAY=220;let spT=-1;
function canAim(){return PH.has('echo')&&PH.P&&PH.P.form!=='giant'&&!PH.P.hidden;}
function meowDown(){const PL=PH.Player;if(spT>=0)return;if(!canAim()){PL.meow();return;}spT=performance.now();}
function meowUp(){
  if(spT<0)return;spT=-1;
  if(PH.S.mode!=='play')return;
  const PL=PH.Player;
  if(PH.P&&PH.P.aim)PL.echo();else PL.meow();
}
UI.clearInput=clearInput;
function typing(e){const t=e.target;return !!t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT');}
const joy={x:0,y:0,id:null,bx:0,by:0};let jo,jk;
const look={id:null,x:0,y:0,btn:{}};
function stagePos(e){const r=stage.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
function rotate(dx,dy){
  const S=PH.S,m=PH.opt.sens;
  S.yaw+=U.clamp(dx,-120,120)*LOOK.sens*m;S.pitch=U.clamp(S.pitch-U.clamp(dy,-120,120)*LOOK.psens*m,LOOK.pmin,LOOK.pmax);
}
UI.poll=function(dt){
  const S=PH.S;
  let mx=(keys.KeyD?1:0)-(keys.KeyA?1:0),my=(keys.KeyW?1:0)-(keys.KeyS?1:0);
  if(keys.ArrowLeft)S.yaw-=LOOK.turn*dt;if(keys.ArrowRight)S.yaw+=LOOK.turn*dt;
  if(keys.ArrowUp)my=Math.max(my,1);if(keys.ArrowDown)my=Math.min(my,-1);
  if(joy.id!==null){mx=joy.x;my=-joy.y;}
  IN.mx=mx;IN.my=my;
  IN.sneak=!!(keys.ShiftLeft||keys.ShiftRight||IN.sneakT);
  IN.aim=spT>=0&&performance.now()-spT>AIM_DELAY&&canAim();
};
function bindBtn(id,down,up){
  const b=$(id);
  b.addEventListener('pointerdown',function(e){e.preventDefault();PH.AU.init();try{b.setPointerCapture(e.pointerId);}catch(x){}down();});
  if(up){const f=function(){up();};b.addEventListener('pointerup',f);b.addEventListener('pointercancel',f);}
  b.addEventListener('contextmenu',function(e){e.preventDefault();});
}
UI.init=function(){
  cv=$('cv');stage=$('stage');jo=$('joy');jk=jo.firstElementChild;
  try{fine=window.matchMedia('(pointer:fine)').matches;}catch(e){fine=true;}
  UI.fine=fine;
  for(let i=0;i<3;i++){const sp=document.createElement('span');sp.hidden=true;$('caps').appendChild(sp);}
  const G=PH.Game,PL=PH.Player,SM=PH.Seams;
  // 鍵盤
  window.addEventListener('keydown',function(e){
    if(typing(e))return;
    const S=PH.S,c=e.code;
    if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].indexOf(c)>=0)e.preventDefault();
    if(e.repeat){return;}
    keys[c]=true;
    if((c==='Escape'||c==='KeyP')&&S.mode==='play'&&SM.draw){SM.end();return;}   // 畫縫中按 Esc 先取消畫縫
    if(c==='Escape'||c==='KeyP'){G.togglePause();return;}
    if(S.mode==='cut'&&(c==='KeyE'||c==='Space'||c==='Enter')){G.cutNext();return;}
    if(S.mode==='caught'&&(c==='KeyE'||c==='Enter'||c==='Space')){G.retry();return;}
    if(S.mode!=='play')return;
    PH.AU.init();
    if(c==='KeyE'){if(SM.draw)SM.confirm();else{IN.eHeld=true;PL.pressE();}}
    else if(c==='KeyQ')PL.cycle();
    else if(FKEY[c])PL.transform(FKEY[c]);
    else if(c==='Space')meowDown();
    else if(c==='KeyF'){if(SM.draw)SM.end();else if(SM.begin()){vc.x=-1;}}
    else if(c==='KeyM'){PH.opt.mute=!PH.opt.mute;PH.AU.setVol();PH.saveGame();UI.say(PH.opt.mute?'已靜音':'聲音開啟',1.5);}
    else if(c==='KeyH'){S.keys=S.keys===false;}
  });
  window.addEventListener('keyup',function(e){
    const c=e.code;keys[c]=false;
    if(c==='KeyE')IN.eHeld=false;
    if(c==='Space')meowUp();
  });
  window.addEventListener('blur',function(){clearInput();if(PH.S.mode==='play')G.togglePause();});
  document.addEventListener('pointerlockchange',function(){if(!locked())look.btn={};});
  // 滑鼠／觸控：轉鏡頭；畫縫模式內拖曳只用來畫縫
  cv.addEventListener('pointerdown',function(e){
    PH.AU.init();
    const S=PH.S;
    if(S.mode==='cut'){G.cutNext();return;}
    if(S.mode!=='play')return;
    look.btn[e.button]=true;
    if(SM.draw){
      if(e.button===2){SM.end();return;}   // 右鍵取消畫縫
      if(e.button===0){if(locked())SM.ptr('down',vc.x,vc.y);else{const p=stagePos(e);vc.x=p.x;vc.y=p.y;SM.ptr('down',p.x,p.y);}}
      look.id=e.pointerId;return;
    }
    if(e.pointerType!=='mouse'&&!fine&&joy.id===null){   // 觸控：左半邊畫面任一處按下就是搖桿（浮動搖桿）
      const p=stagePos(e);
      if(p.x<stage.clientWidth*0.42){
        const w=jo.offsetWidth||150,h=jo.offsetHeight||150;
        jo.style.left=Math.max(4,p.x-w/2)+'px';jo.style.bottom=Math.max(4,stage.clientHeight-p.y-h/2)+'px';
        const r=jo.getBoundingClientRect();joy.id=e.pointerId;joy.bx=r.left+r.width/2;joy.by=r.top+r.height/2;
        try{cv.setPointerCapture(e.pointerId);}catch(x){}
        jmove(e);return;
      }
    }
    if(e.pointerType==='mouse'&&locked()){   // 已鎖定滑鼠時：左鍵＝互動（可按住），右鍵＝道具
      if(e.button===0){IN.eHeld=true;PL.pressE();}
      else if(e.button===2&&PH.P&&PH.P.item)PL.useItem();
    }
    if(e.pointerType==='mouse'&&fine&&!locked()){UI.lock();}
    look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY;look.sx=e.clientX;look.sy=e.clientY;look.t0=performance.now();
    try{cv.setPointerCapture(e.pointerId);}catch(x){}
  });
  cv.addEventListener('pointermove',function(e){
    const S=PH.S;if(S.mode!=='play')return;
    if(e.pointerId===joy.id){jmove(e);return;}
    if(SM.draw){
      if(locked()){vc.x=U.clamp(vc.x+e.movementX,0,stage.clientWidth);vc.y=U.clamp(vc.y+e.movementY,0,stage.clientHeight);SM.ptr('move',vc.x,vc.y);}
      else if(e.pointerType==='mouse'||e.pointerId===look.id){const p=stagePos(e);vc.x=p.x;vc.y=p.y;SM.ptr('move',p.x,p.y);}
      return;
    }
    if(locked()){rotate(e.movementX,e.movementY);return;}
    if(e.pointerId===look.id){rotate((e.clientX-look.x)*1.6,(e.clientY-look.y)*1.6);look.x=e.clientX;look.y=e.clientY;}
  });
  const pup=function(e){
    if(e.pointerId===joy.id){jend(e);return;}
    look.btn[e.button]=false;
    if(e.button===0&&e.pointerType==='mouse'&&!keys.KeyE)IN.eHeld=false;
    if(SM.draw&&e.button===0){if(locked())SM.ptr('up',vc.x,vc.y);else{const p=stagePos(e);SM.ptr('up',p.x,p.y);}}
    else if(e.type==='pointerup'&&e.pointerType!=='mouse'&&e.pointerId===look.id&&PH.S.mode==='play'&&
      performance.now()-look.t0<260&&Math.hypot(e.clientX-look.sx,e.clientY-look.sy)<12)PH.Player.pressE();   // 觸控：輕點畫面＝互動
    if(e.pointerId===look.id)look.id=null;
  };
  cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);
  cv.addEventListener('contextmenu',function(e){e.preventDefault();});
  // 虛擬搖桿
  const jmove=function(e){
    const R=jo.clientWidth*0.36;let dx=e.clientX-joy.bx,dy=e.clientY-joy.by;const d=Math.hypot(dx,dy);
    if(d>R){dx*=R/d;dy*=R/d;}
    joy.x=dx/R;joy.y=dy/R;jk.style.transform='translate('+dx+'px,'+dy+'px)';
  };
  jo.addEventListener('pointerdown',function(e){e.preventDefault();PH.AU.init();const r=jo.getBoundingClientRect();joy.id=e.pointerId;joy.bx=r.left+r.width/2;joy.by=r.top+r.height/2;try{jo.setPointerCapture(e.pointerId);}catch(x){}jmove(e);});
  jo.addEventListener('pointermove',function(e){if(e.pointerId===joy.id)jmove(e);});
  const jend=function(e){if(e.pointerId===joy.id){joy.id=null;joy.x=joy.y=0;jk.style.transform='';jo.style.left=jo.style.bottom='';}};
  jo.addEventListener('pointerup',jend);jo.addEventListener('pointercancel',jend);
  // 畫面按鈕
  bindBtn('btnE',function(){if(SM.draw){SM.confirm();return;}IN.eHeld=true;PL.pressE();},function(){IN.eHeld=false;});
  bindBtn('btnMeow',meowDown,meowUp);
  bindBtn('btnSneak',function(){IN.sneakT=!IN.sneakT;$('btnSneak').setAttribute('aria-pressed',IN.sneakT?'true':'false');});
  bindBtn('btnItem',function(){PL.useItem();});
  PH.FORM_ORDER.forEach(function(f){
    const b=$('f_'+f);b.innerHTML=UI.formIcon(f)+'<span class="fk">'+FKEYN[f]+'</span><span class="fn">'+PH.FORMS[f].name.replace('貓','')+'</span>';
    b.title=PH.FORMS[f].name+'（'+FKEYN[f]+'）';b.setAttribute('aria-label',PH.FORMS[f].name);
    bindBtn('f_'+f,function(){PL.transform(f);});
  });
  $('btnPause').addEventListener('click',function(){G.togglePause();});
  // 標題與選單
  $('btnRotOk').addEventListener('click',function(){stage.classList.add('portrait-ok');});
  $('btnStart').addEventListener('click',function(){PH.AU.init();goFull();G.adventure();});
  $('btnTrial').addEventListener('click',function(){PH.AU.init();goFull();G.start('training');});
  $('btnLevels').addEventListener('click',function(){UI.levels();});
  $('btnOpts').addEventListener('click',function(){UI.pause(true);});
  $('btnLvBack').addEventListener('click',function(){UI.title();});
  $('btnBack').addEventListener('click',function(){PH.saveGame();UI.title();});
  $('btnAudioRetry').addEventListener('click',function(){PH.AU.init();});
  $('btnEgg').addEventListener('click',function(){G.egg();});
  $('btnResume').addEventListener('click',function(){G.togglePause();});
  $('btnRetryCp').addEventListener('click',function(){$('ovPause').hidden=true;PH.S.mode='play';G.retry();});
  $('btnRestart').addEventListener('click',function(){G.start(PH.S.level);});
  $('btnQuit').addEventListener('click',function(){G.toTitle();});
  $('btnWipe').addEventListener('click',function(){
    const b=$('btnWipe');
    if(b.dataset.sure){PH.wipeSave();delete b.dataset.sure;b.textContent='清除遊戲進度';UI.say('進度已清除。',3);G.toTitle();}
    else{b.dataset.sure='1';b.textContent='再按一次確認清除（無法復原）';setTimeout(function(){delete b.dataset.sure;b.textContent='清除遊戲進度';},4000);}
  });
  $('btnTest').addEventListener('click',function(){PH.AU.test();UI.audioState();});
  $('volM').addEventListener('input',function(e){PH.opt.music=e.target.value/100;});
  $('volS').addEventListener('input',function(e){PH.opt.sfx=e.target.value/100;PH.AU.setVol();});
  $('sens').addEventListener('input',function(e){PH.opt.sens=e.target.value/100;});
  ['mute','calm','flash','cap','cone','assist','hints','lowfx'].forEach(function(k){
    $('o_'+k).addEventListener('change',function(e){PH.opt[k]=e.target.checked;if(k==='mute'){PH.AU.setVol();UI.audioState();}if(k==='lowfx')PH.GFX.setLow();PH.saveGame();});
  });
  $('btnRetry').addEventListener('click',function(){G.retry();});
  $('ovCut').addEventListener('click',function(){G.cutNext();});
  $('btnPractice').addEventListener('click',function(){G.practice();});
  $('btnNext').addEventListener('click',function(){G.next();});
  $('btnResTitle').addEventListener('click',function(){G.toTitle();});
};
})();

;
/* ===== js/main.js ===== */
/* 主流程：開始 → 潛入 → 偷罐 → 逃脫 → 回箱開罐 → 練習區 → 下一關；被抓與檢查點；結局與彩蛋 */
(function(){
'use strict';
const PH=window.PH,U=PH.U,W=PH.World,UI=PH.UI,AU=PH.AU,S=PH.S;
const Game=PH.Game={obj:null};
let last=0,objT=0,cut=null,eggN=0;
const $=function(id){return document.getElementById(id);};

function loadLevel(id){
  const def=PH.LEVELS[id],SV=PH.SAVE;
  S.level=id;S.practice=false;S.yaw=def.start.yaw==null?-Math.PI/2:def.start.yaw;S.pitch=0;S.camSnap=true;
  const L=W.load(id);
  // 已經收過的收藏不會重複出現
  for(const e of L.by.item)if((e.kind==='collect'&&SV.collect[e.id])||(e.kind==='bowl'&&SV.bowls[e.id])||(e.kind==='flavor'&&SV.flavor[e.id]))e.taken=true;
  PH.Player.spawn(def.start.x,def.start.y,def.start.box);
  PH.Dogs.init();PH.Seams.reset();PH.Boss.reset();
  PH.GFX.cut=null;PH.GFX.cutCat=false;
  PH.GFX.load(L);
  W.checkpoint('enter',def.start.x,def.start.y);
  Game.obj=null;objT=0;cut=null;
  return L;
}
Game.start=function(id){
  const def=PH.LEVELS[id];if(!def)return;
  UI.hideAll();UI.clearInput();
  loadLevel(id);
  S.mode='play';
  if(id==='escape')AU.music('boss');else AU.mood('calm');
  if(id!=='escape'&&!def.trial){PH.SAVE.at=id;PH.saveGame();}
  UI.say(def.title+'　'+def.name,4);
  UI.lock();
};
Game.toTitle=function(){
  UI.hideAll();UI.clearInput();PH.saveGame();
  loadLevel('prologue');S.mode='title';AU.mood('calm');UI.title();
};
Game.togglePause=function(){
  if(S.mode==='play'){S.mode='pause';UI.clearInput();PH.Seams.end();UI.pause(false);}
  else if(S.mode==='pause'){S.mode='play';UI.overlay('ovPause',false);PH.saveGame();UI.lock();}
};

/* ---------- 被抓與重試 ---------- */
const GAGS={
  pounce:['柴柴把咪嚕叼起來，一臉「我有好好上班」的表情。','「依據秩序局第 3 條：貓不得吃飽。」','咪嚕假裝自己是一顆抱枕。沒有用。','狗撲過來——這次抓到的不是假尾巴。'],
  box:['紙箱被掀開了。咪嚕和狗對看了三秒。','「紙箱不是隱形斗篷。」秩序局這樣寫報告。'],
  sniff:['罐罐太香了，連紙箱都在流口水。','鼻鼻警官：「這個箱子聞起來像晚餐。」'],
  plant:['會走路的盆栽引起了懷疑。','貴賓的燈照過來：這株植物有鬍鬚。'],
  walker:['夢遊犬一把抱住你，還說了一句夢話：「抓到……雞腿……」'],
  collapse:['罐蓋的影子蓋了下來。總督喊：「我撐不了那麼久！」']
};
const WHY={pounce:'原因：牠親眼確認了你的位置，撲抓命中。',box:'原因：牠親眼看見你躲進去。',sniff:'原因：罐罐的香味從藏身處飄出來，被聞到了。',
  plant:'原因：你在盆栽裡亂動時被看見了。',walker:'原因：你擋在夢遊犬的路線上（牠閉著眼，只會被聲音帶偏）。',collapse:'原因：月亮消氣得比你跑得快。'};
Game.caught=function(why,dog){
  const L=PH.L;
  if(S.mode!=='play')return;
  if(L.f.bossOn&&PH.Boss.active){PH.Boss.fault(why==='pounce'||why==='box'?'minion':why);return;}
  L.stats.caught++;S.mode='caught';AU.play('caught');PH.FX.shake(8);UI.clearInput();PH.Seams.end();
  UI.caught(why==='collapse'?'被罐蓋追上了！':'被逮到了！',U.pick(GAGS[why]||GAGS.pounce),
    (WHY[why]||'')+(L.def.trial?'　體驗關不會懲罰你：回到這一站的開頭再試一次。':L.def.tutorial?'　序章不會懲罰你：回到起點，學會的縮小會保留。':L.theft?'　會回到偷罐後的檢查點，罐罐還在身上。':'　會回到最近的安全點，已完成的機關會保留。'));
};
Game.bossRetry=function(){
  S.mode='caught';UI.clearInput();PH.Seams.end();
  UI.caught('三次失誤！','總督把咪嚕拎起來，放回場邊，還拍了拍灰塵。','已解開的月蓋鎖會保留；這個階段的機關與位置會重設，從階段開頭再來一次。');
};
Game.retry=function(){
  if(S.mode!=='caught'&&S.mode!=='play')return;
  UI.overlay('ovCaught',false);
  W.restore();
  S.mode='play';UI.lock();
  AU.mood(PH.Boss.active?'boss':PH.L.theft?'escape':'calm');
};

/* ---------- 過場字卡 ---------- */
function playCut(lines,done){cut={lines:lines,i:0,t:0,done:done};S.mode='cut';UI.cut(lines[0]);}
Game.cutNext=function(){
  if(!cut||cut.t<0.35)return;
  cut.i++;cut.t=0;
  if(cut.i>=cut.lines.length){const d=cut.done;cut=null;UI.overlay('ovCut',false);d();}
  else{UI.cut(cut.lines[cut.i]);AU.play('blip');}
};

/* ---------- 回箱開罐、結算 ---------- */
const RW={mini:'迷你貓',giant:'巨大貓',liquid:'液體貓',shadow:'影子貓',echo:'喵聲投射'};
Game.finish=function(box){
  const L=PH.L,def=L.def,P=PH.P;
  if(S.mode!=='play')return;
  P.hidden=box;P.x=box.x;P.y=box.y;P.vx=P.vy=0;UI.clearInput();PH.Seams.reset();
  PH.GFX.cut={x:box.x,y:box.y};S.camSnap=true;
  AU.play('canopen');
  if(def.final){S.mode='cut';Game.ending();return;}
  AU.mood('calm');
  playCut((def.openCut||['咪嚕回到紙箱。']).slice(),function(){
    // 開罐演出結束才寫入永久能力；重複通關不會重複發獎
    const SV=PH.SAVE;let unlock='';
    if(def.reward){
      if(!SV.unl[def.reward]){SV.unl[def.reward]=true;unlock='永久解鎖：'+RW[def.reward];}
      else unlock=RW[def.reward]+'之前就解鎖過了，不會重複給。';
    }
    SV.cleared[def.id]=1;
    const st=L.stats,b=SV.best[def.id];
    if(!b||st.time<b.time)SV.best[def.id]={time:Math.round(st.time),caught:st.caught};
    if(def.next&&def.next!=='escape'&&!def.trial)SV.at=def.next;
    PH.saveGame();AU.play('unlock');
    showResult(unlock);
  });
};
function rank(st){
  if(st.caught===0&&st.detected===0)return '宇宙級隱形貓';
  if(st.extreme>=2)return '極限鑽縫藝術家';
  if(st.caught===0)return '沒被抓到的毛球';
  if(st.falls>=3)return '落湯貓';
  if(st.seams===0)return '堅持走路派';
  if(st.caught>=4)return '汪汪秩序局常客';
  if(Object.keys(st.forms).length>=4)return '形態收藏家';
  return '今晚有罐罐的貓';
}
function showResult(unlock){
  const L=PH.L,st=L.stats,def=L.def;
  S.mode='result';
  const forms=Object.keys(st.forms).map(function(k){return PH.FORMS[k].name;}).join('、')||'普通貓';
  UI.result({title:def.title+'完成　'+(def.canName||'練習地圖罐')+'到手',
    rows:[['時間',U.fmtTime(st.time)],['被發現',st.detected+' 次'],['被逮到',st.caught+' 次'],['落水',st.falls+' 次'],['用過的形態',forms],['畫出的貓縫',st.seams+' 組'],['極限鑽縫',st.extreme+' 次']],
    rank:rank(st),unlock:unlock,practice:L.by.exit.length>0,nextLabel:def.trial?(Object.keys(PH.SAVE.cleared).some(function(k){return k!=='training';})?'回到冒險':'開始正式冒險'):def.next?'直接前往下一關':'看結局'});
}
// 安全練習區：沒有狗，試用剛解鎖的能力
Game.practice=function(){
  const L=PH.L,P=PH.P,box=W.finishBox();
  UI.overlay('ovResult',false);
  S.practice=true;L.theft=false;L.can=null;L.alert=0;P.hasCan=false;L.T={};
  for(const d of L.dogs)d.active=false;
  W.set('practice');W.set('backdoor');
  P.hidden=null;const q=W.findFit(box.x,box.y+0.9,'normal',1.5)||W.nearest(box.x,box.y,'normal');
  P.x=q.x;P.y=q.y;P.form='normal';P.r=PH.FORMS.normal.r;P.energy=100;P.grace=1;
  PH.GFX.cut=null;S.mode='play';S.camSnap=true;UI.lock();
  UI.say('安全練習區開放了：這裡沒有狗。試試新能力，再從亮著的出口前往下一關。',7);
};
Game.adventure=function(){Game.start(PH.SAVE.at&&PH.LEVELS[PH.SAVE.at]&&!PH.LEVELS[PH.SAVE.at].trial?PH.SAVE.at:'prologue');};
Game.next=function(){
  const def=PH.L.def;
  if(def.trial){Game.adventure();return;}
  if(def.next)Game.start(def.next);else Game.ending();
};
// 取得宇宙第一罐 → 月亮消氣逃亡
Game.moonEscape=function(){
  const L=PH.L;
  UI.clearInput();PH.Seams.reset();
  PH.GFX.cut={x:15.5,y:6.4};PH.GFX.cutCat=true;AU.play('take');
  playCut(['三道鎖全開。咪嚕抱起了宇宙第一罐。','月亮總督卸下頭盔，小聲說：「……其實我也餓了。」','轟——罐頭月亮開始消氣！','總督用背撐住倒下來的罐蓋：「快走！原本的紙箱在那一頭！」'],function(){
    const SV=PH.SAVE,st=L.stats;SV.cleared.moon=1;
    if(!SV.best.moon||st.time<SV.best.moon.time)SV.best.moon={time:Math.round(st.time),caught:st.caught};
    PH.saveGame();Game.start('escape');
  });
};

/* ---------- 結局 ---------- */
function cards(list,done){
  let i=0;
  const step=function(){
    if(i>=list.length){done();return;}
    const c=list[i++];AU.play('blip');
    UI.ending({title:c[0],text:c[1],buttons:[['繼續',step]]});
  };
  step();
}
Game.ending=function(){
  const SV=PH.SAVE,n=Object.keys(SV.bowls).length;
  S.mode='ending';UI.hideAll();AU.music('bgm');AU.mood('calm');
  SV.cleared.escape=1;
  const fin=function(hidden){
    SV.ended=1;if(hidden)SV.hidden=1;PH.saveGame();AU.play('choir');
    UI.ending({title:hidden?'隱藏結局：今晚不分貓狗':'一般結局：宇宙最好的罐罐',
      text:(hidden?'汪汪秩序局隔天換了招牌——宵夜秩序局。':'「有些宇宙，是從一罐開始的。」')+'\n\n感謝遊玩《喵不可罐：抓開宇宙的縫》。\n隱藏收藏 '+Object.keys(SV.collect).length+'/5　空餐碗 '+n+'/5'+(n<5&&!hidden?'\n（每一關都藏著一個空餐碗。集齊五個，結局會多一個選擇。）':'')+'\n新能力可以回舊關卡探索隱藏區域。標題畫面多了一個空罐，可以去戳戳看。',
      buttons:[['回標題',function(){Game.toTitle();}]]});
  };
  const normal=function(){
    cards([['','咪嚕踩了兩下，在暖毯上睡著了。'],['','鏡頭拉遠——一隻流浪貓在紙箱裡做夢。'],['','一雙人手，把一個真正的罐罐輕輕放在箱子旁邊。']],function(){fin(false);});
  };
  cards([['回到原本的紙箱','咪嚕撬開宇宙第一罐。'],['','罐裡不是魚。\n是一片陽光、一條暖毯，還有一句話：\n「這裡可以安心睡覺。」']],function(){
    if(n>=5){
      UI.ending({title:'總督站在箱子外面',text:'一路上那五個空餐碗，都是秩序局的。\n總督看著罐罐，肚子叫了一聲。',buttons:[
        ['分一口',function(){cards([['','你把罐罐往外推了一點。'],['','總督愣了一下：「我可以……不用抓你了嗎？」'],['','那天晚上，貓和狗在月亮上一起吃宵夜。']],function(){fin(true);});}],
        ['自己吃',normal]]});
    }else normal();
  });
};
// 彩蛋：通關後對空罐互動九次
Game.egg=function(){
  eggN++;AU.play(eggN>=9?'unlock':'click');
  if(eggN>=9){eggN=0;PH.SAVE.egg=1;PH.saveGame();UI.say('（切到罐視角）「恭喜，你成功僱用一隻貓，把自己送到安全地點。」——空罐長出腿，跑掉了。',9);}
  else UI.say('空罐被戳了 '+eggN+' 下'+(eggN>5?'……它好像在忍笑。':'。'),2);
};

/* ---------- 主迴圈 ---------- */
function tick(rdt){
  UI.poll(rdt);
  if(S.mode==='play'){
    const SM=PH.Seams,P=PH.P;
    let sc=1;
    if(SM.draw&&P.focus>0){sc=PH.CFG.seam.slow;P.focus=Math.max(0,P.focus-rdt);}   // 畫縫專注：只在畫縫時變慢，最多 2 秒現實時間
    const dt=rdt*sc;
    PH.Player.update(dt,rdt);
    if(S.mode==='play')W.update(dt);
    if(S.mode==='play')PH.Dogs.update(dt);
    if(S.mode==='play')PH.Boss.update(dt);
    if(S.mode==='play')SM.update(dt);
    objT-=rdt;
    if(objT<=0&&S.mode==='play'){objT=0.2;const d=PH.L.def;Game.obj=d.objective?d.objective(PH.L):null;}
  }else if(S.mode==='cut'&&cut){cut.t+=rdt;if(cut.t>7)Game.cutNext();}
}
function frame(ts){
  requestAnimationFrame(frame);
  const rdt=Math.min(0.05,Math.max(0,(ts-last)/1000));last=ts;
  try{tick(rdt);}catch(e){console.error(e);Game.err=String(e&&e.stack||e);}
  AU.tick(rdt);
  PH.GFX.draw(rdt);
  UI.sync(rdt);
}
Game.boot=function(){
  PH.loadSave();
  UI.init();
  if(!PH.GFX.init($('cv'),$('ov')))return;
  loadLevel('prologue');S.mode='title';UI.title();
  requestAnimationFrame(function(ts){last=ts;requestAnimationFrame(frame);});
};
// 測試與除錯用
PH.debug={
  tick:function(n,dt){for(let i=0;i<(n||1);i++)tick(dt||1/60);},
  tp:function(x,y){const P=PH.P;P.x=x;P.y=y;P.vx=P.vy=0;P.lastSafe={x:x,y:y};P.hidden=null;S.camSnap=true;},
  state:function(){
    const P=PH.P,L=PH.L,B=PH.Boss;
    return {mode:S.mode,level:S.level,practice:S.practice,x:+P.x.toFixed(2),y:+P.y.toFixed(2),form:P.form,energy:Math.round(P.energy),hasCan:P.hasCan,hidden:P.hidden?P.hidden.id:null,
      theft:L.theft,alert:L.alert,flags:Object.keys(L.f).filter(function(k){return L.f[k];}),obj:Game.obj&&Game.obj.t,err:Game.err||null,
      dogs:L.dogs.filter(function(d){return d.active;}).map(function(d){return d.id+':'+d.state;}),
      boss:{on:B.active,phase:B.phase,state:B.state,move:B.move,locks:B.locks.slice(),faults:B.faults}};
  }
};
// 打包成單一檔、在頁面載入完成後才執行時，DOMContentLoaded 已經過了，直接啟動
if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',Game.boot);else Game.boot();
})();

;