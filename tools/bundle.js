// 把整個遊戲（Three.js、後製、CSS、HTML 介面、所有 js）打包成一個檔：dist/purrfect-heist.js
// 用法：node tools/bundle.js。任何空白頁面只要載入這個檔就會自己建好畫面並啟動。
const fs=require('fs'),path=require('path');
const R=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=R('index.html');
const body=html.slice(html.indexOf('<body>')+6,html.indexOf('<script'));
const scripts=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
const pre=`/* Purrfect Heist — single-file build (${new Date().toISOString().slice(0,10)}). Do not edit; rebuild with node tools/bundle.js */
(function(){
  if(document.getElementById('stage'))return;
  var d=document,h=d.head;
  if(!d.querySelector('meta[name=viewport]')){var m=d.createElement('meta');m.name='viewport';m.content='width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no';h.appendChild(m);}
  var f=d.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@500;800&display=swap';h.appendChild(f);
  var s=d.createElement('style');s.textContent=${JSON.stringify(R('css/game.css'))};h.appendChild(s);
  var w=d.createElement('div');w.innerHTML=${JSON.stringify(body)};
  while(w.firstChild)d.body.appendChild(w.firstChild);
})();
`;
const out=pre+scripts.map(s=>'\n/* ===== '+s+' ===== */\n'+R(s)+'\n;').join('');
fs.mkdirSync(path.join(__dirname,'..','dist'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'..','dist','purrfect-heist.js'),out);
console.log('dist/purrfect-heist.js',out.length,'bytes,',scripts.length,'scripts');
