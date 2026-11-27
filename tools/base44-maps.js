// 把每關的地圖與物件寫成英文純文字「地圖卡」，給 Base44 直接貼進對話（它的聊天只收圖片和音檔，收不到 json/js）
// 用法：node tools/base44-maps.js → docs/base44/maps/<關卡>.txt
const fs=require('fs'),path=require('path'),vm=require('vm');
global.window=global;
['core.js','world.js','levels0.js','levels1.js','levels2.js'].forEach(f=>vm.runInThisContext(fs.readFileSync(path.join(__dirname,'..','js',f),'utf8'),{filename:f}));
const PH=global.PH,W=PH.World,n=()=>{};
PH.Dogs={hearAll:n,smellAll:n,onTheft:n,spawnAt:n,routes:n,any:()=>false,reset:n,exitSearch:n,stun:n};PH.Seams={reset:n};PH.Player={respawn:n};PH.Boss=null;PH.Game={};
const KIND={floor:'floor',solid:'solid (blocks movement)',gap:'gap: ONLY Mini Cat can pass under it',pipe:'pipe grate: only Liquid Cat passes',water:'shallow water (walkable, splashy, washes scent)',hazard:'soup/sea: falling in respawns you at the last safe spot',shade:'light fence: only Shadow Cat passes'};
const MODEL={wall:'wall',none:'drawn as a prop',block:'counter/block',gapblock:'low furniture with a crawl gap underneath',table:'table (Mini crawls under)',sofa:'sofa',counter:'kitchen counter',basket:'basket',rack:'towel rack',fence:'light fence',grate:'floor grate',pillar:'pillar',rim:'moon rim wall',cloudwall:'cloud wall'};
const DOG={shiba:'Sentry Shiba',nose:'Officer Sniffs',ear:'Officer Big-Ears',poodle:'Lamp Poodle',captain:'Captain Snooze',corgi:'Alarm Corgi',bulldog:'Armored Bulldog',sleepwalk:'Sleepwalker',mop:'Mop Dog'};
const ITEM={smallcan:'small can (+50 Wonder)',furball:'Furball Decoy',sticker:'Fish Sticker',fish:'Dried Fish',ticket:'Fishbone Ticket',key:'key item',collect:'hidden collectible',bowl:'empty bowl (hidden-ending clue)',flavor:'hidden flavor can'};
const r1=v=>Math.round(v*100)/100,pt=q=>'('+r1(q[0])+','+r1(q[1])+')',pts=a=>a.map(pt).join(' -> ');
const rp=a=>a.map(q=>pt(q)+(q[2]?'*':'')).join(' -> ');
const fl=(w,f)=>f?' '+w+' "'+f+'"':'';
function ent(e){
  switch(e.t){
  case 'box':return 'Cardboard box "'+e.id+'" at '+pt([e.x,e.y])+(e.finish?' - FINISH box (bring the can here)':'')+(e.safe?' - safe hiding spot':'');
  case 'anchor':return 'Cat Seam stitch "'+e.id+'" at '+pt([e.x,e.y])+' pairs with "'+e.pair+'"'+fl('usable only when flag',e.on)+fl('disabled when flag',e.off)+(e.found0?' (already discovered)':'')+(e.follow?' (moves with push object "'+e.follow[0]+'")':'');
  case 'ped':return 'MAIN CAN pedestal at '+pt([e.x,e.y])+', player stands at '+pt([e.fx||e.x,e.fy||e.y])+', hold '+(e.hold||0.8)+'s'+fl('needs flag',e.need)+(e.tickets?' - needs '+e.tickets+' tickets':'');
  case 'sw':return 'Switch "'+e.id+'" ('+(e.model||'button')+') at '+pt([e.x,e.y])+(e.hold?', hold '+e.hold+'s':'')+fl('sets flag',e.flag)+fl('needs flag',e.need)+fl('only visible when flag',e.show)+(e.form?' - needs '+e.form+' form':'')+(e.any?' - Liquid can use it':'')+(e.repeat?' - reusable':'')+(e.fn?' - triggers rule "'+e.fn+'"':'');
  case 'push':return 'Heavy push object "'+e.id+'" ('+(e.model||'crate')+', height '+(e.h||1)+') moves between tiles '+e.slots.map(pt).join(' / ')+(e.form==='giant'?' - Giant Cat only':' - any form except Mini/Liquid/Shadow')+(e.flags?' - at slot '+Object.keys(e.flags).join(',')+' sets flag "'+Object.values(e.flags).join('","')+'"':'');
  case 'plate':return 'Pressure plate "'+e.id+'" at '+pt([e.x,e.y])+' radius '+(e.r||1)+(e.by==='dog'?' - pressed by a DOG walking on it':' - pressed by '+(e.form||'giant')+' form')+fl('sets flag',e.flag)+fl('active only after flag',e.need);
  case 'pipe':return 'Liquid pipe "'+e.id+'" from '+pt(e.a)+' to '+pt(e.b)+(e.via?' via '+pts(e.via):'')+fl('only visible when flag',e.show)+fl('blocked until flag',e.need);
  case 'gate':{let c=e.cycle?'opens periodically (period '+e.cycle.period+'s, open from '+e.cycle.from+' to '+e.cycle.to+'s'+(e.cycle.on?', only after flag "'+e.cycle.on+'"':'')+')':e.open?'closed until flag "'+e.open+'"':e.base?'closed':'open';
    if(e.close)c+=', closes when flag "'+e.close+'"';
    return 'Gate "'+e.id+'" ('+(e.model||'door')+') on tiles '+e.tiles.map(pt).join(' ')+': '+c+(e.k==='hazard'?' (it is a bridge: when "closed" the tiles become soup/sea)':'')+(e.k==='gap'?' (when closed it becomes a Mini-only gap)':'')+(e.dp?' (dogs can walk through)':'');}
  case 'zone':return 'Trigger zone "'+e.id+'" rect x '+e.rect[0]+'-'+e.rect[2]+', y '+e.rect[1]+'-'+e.rect[3]+fl('sets flag',e.flag)+(e.cp?' - checkpoint "'+e.cp[0]+'" at '+pt([e.cp[1],e.cp[2]]):'')+(e.fn?' - triggers rule "'+e.fn+'"':'')+fl('needs flag',e.need)+fl('not when flag',e.not)+(e.say?' - shows a hint':'');
  case 'light':return 'Searchlight "'+e.id+'"'+(e.mx!=null?' mounted at '+pt([e.mx,e.my]):'')+', lit circle radius '+e.r+(e.pts&&(e.pts[0][0]!==e.pts[1][0]||e.pts[0][1]!==e.pts[1][1])?' sweeping '+pts(e.pts)+' every '+e.period+'s':' at '+pt([e.x,e.y]))+(e.blink?' - blinks '+e.blink.on+'s on / '+e.blink.off+'s off':'')+fl('only after flag',e.on)+fl('off after flag',e.off)+(e.detect===false?' (does not alert dogs)':'');
  case 'mover':return 'Moving '+(e.model||'platform')+' "'+e.id+'" along '+pts(e.pts)+', speed '+e.speed+', waits '+e.wait+'s at ends, radius '+e.r+(e.hide?' - the cat can HIDE inside it':' - the cat can stand on it')+fl('only after flag',e.on)+(e.park?' (parked when inactive)':'');
  case 'item':return (ITEM[e.kind]||e.kind)+' at '+pt([e.x,e.y])+(e.flag?' (sets flag "'+e.flag+'")':'');
  case 'toy':return 'Kickable toy ball at '+pt([e.x,e.y])+' (makes a noise where it stops)';
  case 'knock':return 'Knock-off object (makes a noise) at '+pt([e.x,e.y])+', lands at '+pt([e.fx,e.fy]);
  case 'towel':return 'Towel to swat down at '+pt([e.x,e.y])+', drops on '+pt([e.dx,e.dy])+' (stuns a dog under it)';
  case 'soap':return 'Soap at '+pt([e.x,e.y])+' (chasing dogs slip into the basket at '+pt([e.bx,e.by])+')';
  case 'bell':return 'Coin bell at '+pt([e.x,e.y])+' (rings unless tiptoeing)';
  case 'wind':return 'Bubble gust from '+pt(e.from)+' to '+pt(e.to)+' (carries Mini Cat), blows '+e.dur+'s every '+e.period+'s';
  case 'plant':return 'Walking potted plant (hiding spot) at '+pt([e.x,e.y]);
  case 'shy':return 'Shy Door trigger zone x '+e.zone[0]+'-'+e.zone[2]+', y '+e.zone[1]+'-'+e.zone[3]+': cat AND camera facing away for 2s opens door tiles '+e.tiles.map(pt).join(' ')+' (flag "'+e.flag+'")';
  case 'door':return 'Dog entry door "'+e.id+'" at '+pt([e.x,e.y]);
  case 'chute':return 'Slide at '+pt([e.x,e.y])+' to '+pt(e.to);
  case 'exit':return 'Practice-area exit to next level at '+pt([e.x,e.y])+fl('needs flag',e.need);
  }
  return e.t+' '+(e.id||'');
}
const outDir=path.join(__dirname,'..','docs','base44','maps');fs.mkdirSync(outDir,{recursive:true});
for(const id of ['training'].concat(PH.ORDER)){
  const def=PH.LEVELS[id];PH.P={x:def.start.x,y:def.start.y,hidden:null,form:'normal',r:.3};
  const L=W.load(id),used=new Set(L.base);
  let t='LEVEL MAP CARD: '+id+'  ('+L.w+' x '+L.h+' tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)\n\n';
  t+='     '+Array.from({length:L.w},(_,i)=>i%10).join('')+'\n';
  for(let r=0;r<L.h;r++){let s='';for(let c=0;c<L.w;c++)s+=L.base[r*L.w+c];t+=('   '+r).slice(-3)+'  '+s+'\n';}
  t+='\nTile legend:\n';
  for(const ch of used){const g=L.leg[ch];t+="  '"+ch+"' = "+(KIND[g.k]||g.k)+(g.h?', height '+g.h+' m':'')+(g.lo?', crawl gap under it '+g.lo+' m':'')+(g.see?', does NOT block sight':'')+(g.m&&MODEL[g.m]?' - looks like: '+MODEL[g.m]:'')+'\n';}
  if(def.shade&&def.shade.length)t+='Shadow areas (Shadow Cat can move here): '+def.shade.map(q=>'x '+q[0]+'-'+(q[2]+1)+' y '+q[1]+'-'+(q[3]+1)).join('; ')+' (plus every light-fence tile)\n';
  t+='\nStart: '+pt([def.start.x,def.start.y])+(def.start.box?' hidden inside box "'+def.start.box+'"':'')+', camera facing '+(def.start.yaw==null?'north':Math.abs(def.start.yaw)<0.01?'east':r1(def.start.yaw)+' rad')+'\n';
  t+='\nObjects:\n'+L.ents.map(e=>'  - '+ent(e)).join('\n')+'\n';
  if(def.dogs&&def.dogs.length){t+='\nDogs:\n';for(const d of def.dogs)t+='  - '+(DOG[d.kind]||d.kind)+' "'+d.id+'" starts at '+pt([d.x,d.y])+(d.post?' and stands guard facing '+r1(d.face||0)+' rad':'')+(d.lurk?' (hidden until released by the level rule)':'')+(d.at?' (only appears on event "'+d.at+'"'+(d.door?' through door "'+d.door+'"':'')+')':'')+'\n      patrol: '+rp(d.route||[[d.x,d.y]])+(d.route2?'\n      patrol after theft/lockdown: '+rp(d.route2):'')+'\n';
    t+='  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))\n';}
  if(def.boss){const b=def.boss;t+='\nBoss arena: center '+pt(b.c)+', radius '+b.R+', reflector '+pt(b.plate)+', projector '+pt(b.proj)+', central latch '+pt(b.peg)+', cold zone '+pt(b.cold)+' r '+b.cold[2]+', ring path radius '+b.ringR+', energy nook '+pt(b.rest)+' r '+b.rest[2]+', boss start '+pt(b.start)+', safe respawn '+pt(b.safe)+', outer seam stitches '+b.anchors.join(', ')+'\n';}
  const extra=[];['reward','trouble','maxAlert','coreR','cpTheft','ambient','exitRoute','startCan','final','free','tutorial','allForms'].forEach(k=>{if(def[k]!=null)extra.push(k+'='+JSON.stringify(def[k]));});
  t+='\nLevel settings: '+(extra.join('; ')||'none')+'\n';
  fs.writeFileSync(path.join(outDir,id+'.txt'),t);
}
console.log('ok',fs.readdirSync(outDir).join(' '));

// 組出完整的 Base44 prompt 套組：範本裡的 @@MAP:關卡@@ 換成地圖卡、@@CODE:檔名@@ 換成 docs/base44/models/ 的模型程式碼，
// 再依 <!--STEP 名稱--> 拆成 docs/base44/steps/名稱.md，一次送一個檔案
{
  const B44=path.join(__dirname,'..','docs','base44'),tp=path.join(B44,'prompt-template.md');
  if(fs.existsSync(tp)){
    let doc=fs.readFileSync(tp,'utf8')
      .replace(/@@MAP:(\w+)@@/g,function(_,id){return fs.readFileSync(path.join(outDir,id+'.txt'),'utf8').trim();})
      .replace(/@@CODE:(\w+)@@/g,function(_,f){return fs.readFileSync(path.join(B44,'models',f+'.js'),'utf8').trim();});
    fs.writeFileSync(path.join(__dirname,'..','docs','base44-prompt.md'),doc);
    const sd=path.join(B44,'steps');fs.mkdirSync(sd,{recursive:true});
    for(const f of fs.readdirSync(sd))if(f.endsWith('.md'))fs.unlinkSync(path.join(sd,f));
    const parts=doc.split(/<!--STEP ([\w-]+)-->\s*\r?\n/);
    const names=[];
    for(let i=1;i<parts.length;i+=2){
      const body=parts[i+1].replace(/\n---\s*$/,'').trim()+'\n';
      fs.writeFileSync(path.join(sd,parts[i]+'.md'),body);names.push(parts[i]);
    }
    console.log('docs/base44-prompt.md',doc.length,'chars; steps:',names.join(' '));
  }
}
