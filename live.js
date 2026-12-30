// The "Live" tab: a dotted globe, the latest satellite picture as dots, and the alerts of one of the two models.
// Everything comes from their last runs (repo fire-project): v1, pipeline/s5_1_live.py, branch "live", which also makes the pictures;
// v2 (the new rule), pipeline/s5_6_live_rule.py, branch "live-rule", a few minutes after v1.
{
const RAW='https://raw.githubusercontent.com/tomasschweizer09/fire-project/',SRC=RAW+'live/',RUN={v2:RAW+'live-rule/latest.json',v1:SRC+'latest.json'};
const LAND='data:image/png;base64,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'; // land mask, 1 pixel = 1 degree (Natural Earth, public domain)
const LINES=[[-1152,-604,-1157,-612,-1156,-617,-1161,-630,-1160,-632,-1164,-638,-1162,-645,-1164,-651,-1163,-659,-1165,-662,-1168,-662,-1171,-673,-1168,-684,-1171,-686,-1166,-694,-1151,-700,-1143,-707,-1143,-710,-1147,-714,-1148,-718,-1142,-726,-1134,-728,-1135,-739,-1148,-755,-1151,-762,-1164,-769,-1197,-777,-1222,-780,-1237,-779,-1247,-776,-1246,-785,-1241,-787,-1244,-788,-1242,-789,-1243,-797,-1246,-798,-1248,-804,-1248,-809,-1245,-813,-1248,-818,-1259,-822,-1272,-823,-1297,-816,-1297,-815,-1301,-816,-1303,-822,-1300,-842,-1291,-845,-1291,-848,-1288,-849,-1282,-848,-1281,-845,-1285,-844,-1276,-842,-1273,-846,-1272,-854,-1274,-856,-1281,-858,-1290,-850,-1299,-853,-1301,-855,-1286,-859,-1297,-864,-1305,-871,-1305,-886,-1307,-890,-1313,-893,-1313,-900,-1324,-899,-1339,-905,-1352,-921,-1350,-929,-1336,-940,-1317,-943,-1315,-947,-1316,-951,-1318,-954,-1325,-957,-1319,-957,-1316,-959,-1349,-979,-1354,-985,-1356,-997,-1358,-1000,-1365,-1002,-1373,-995,-1373,-999,-1380,-1000,-1372,-1000,-1368,-1003,-1379,-1008,-1383,-1017,-1387,-1021,-1384,-1020,-1381,-1031,-1389,-1032,-1379,-1034,-1368,-1046,-1399,-1040,-1439,-1039,-1439,-1038,-1448,-1031,-1446,-1026,-1448,-1022,-1446,-1018,-1447,-1014,-1450,-1012,-1463,-1015,-1470,-1003,-1469,-996,-1472,-992,-1469,-986,-1463,-986,-1461,-980,-1452,-976,-1452,-970,-1446,-965,-1450,-958,-1447,-950,-1438,-944,-1439,-937,-1434,-933,-1438,-923,-1433,-919,-1435,-917,-1435,-912,-1430,-910,-1427,-905,-1432,-900,-1441,-898,-1441,-895,-1425,-895,-1423,-891,-1424,-889,-1436,-888,-1436,-882,-1434,-879,-1438,-867,-1435,-865,-1443,-860,-1443,-852,-1441,-849,-1442,-845,-1435,-841,-1438,-833,-1439,-814,-1434,-808,-1436,-804,-1433,-800,-1434,-793,-1431,-792,-1428,-779,-1419,-775,-1417,-772,-1423,-755,-1424,-746,-1422,-742,-1424,-737,-1421,-730,-1415,-728,-1408,-721,-1408,-710,-1411,-705,-1408,-703,-1401,-686,-1397,-684,-1396,-666,-1402,-664,-1400,-658,-1407,-644,-1407,-641,-1405,-639,-1409,-637,-1412,-631,-1411,-626,-1410,-623,-1406,-620,-1407,-618,-1403,-608,-1399,-607,-1397,-604,-1399,-602,-1401,-586,-1397,-582,-1393,-568,-1383,-558,-1377,-543,-1372,-543,-1366,-539,-1372,-529,-1368,-523,-1372,-510,-1371,-505,-1368,-502,-1371,-497,-1370,-493,-1365,-488,-1347,-481,-1340,-460,-1344,-456,-1334,-444,-1327,-442,-1324,-436,-1315,-442,-1300,-442,-1292,-445,-1287,-457,-1278,-441,-1257,-440,-1244,-452,-1239,-461,-1221,-475,-1198,-482,-1184,-491,-1167,-499,-1159,-501,-1153,-507,-1151,-511,-1162,-524,-1164,-533,-1172,-543,-1172,-546,-1163,-545,-1129,-551,-1123,-546,-1114,-548,-1109,-540,-1103,-539,-1097,-533,-1094,-526,-1092,-512,-1080,-512,-1078,-513,-1073,-525,-1074,-538,-1077,-542,-1087,-548,-1097,-551,-1102,-557,-1115,-564,-1114,-568,-1118,-567,-1139,-592,-1152,-604],[-1373,-1097,-1373,-1053,-1365,-1062,-1369,-1061,-1370,-1065,-1363,-1066,-1360,-1071,-1346,-1081,-1325,-1091,-1304,-1094,-1309,-1098,-1330,-1101,-1343,-1098,-1373,-1097],[-1291,-1094,-1276,-1095,-1293,-1098,-1295,-1097,-1291,-1094]]; // outline of Argentina: [lon, lat, ... in 1/20 degree] (Natural Earth)
const T={
en:{lead:'Fire alerts for Argentina, from a new satellite image about every 10 minutes.',
 which:'Model',models:{v2:'New (v2)',v1:'First (v1)'},
 warn:{v2:'Experimental. In a test from 23 to 29 December 2026, a NASA satellite confirmed 39 of every 100 alerts (first model: 24). Not for emergencies.',
  v1:'Experimental. In a test from 23 to 29 December 2026, a NASA satellite confirmed 24 of every 100 alerts (new model: 39). Not for emergencies.'},
 load:'Loading the last result…',fail:'The live results could not be loaded. Try again in a few minutes.',
 old:m=>`The model is not running right now. This is its last result, from ${m} ago.`,
 now:'alerts now',day:'alerts in the last 24 hours',noaa:'found by NOAA in the same image',ago:m=>`last image, ${m} ago`,
 globe:'Black dots are clouds. Drag to turn.',globeA:'Turning globe with the clouds the satellite GOES-19 sees now and the alerts',
 pic:['now','earlier'],picA:'Latest infrared satellite picture of Argentina with the alerts',
 list:'Latest alerts',more:'Show more',less:'Show fewer',none:'No alerts.'},
es:{lead:'Alertas de incendios en Argentina, con una imagen satelital nueva cada 10 minutos, más o menos.',
 which:'Modelo',models:{v2:'Nuevo (v2)',v1:'Primero (v1)'},
 warn:{v2:'Experimental. En una prueba del 23 al 29 de diciembre de 2026, un satélite de la NASA confirmó 39 de cada 100 alertas (el primer modelo: 24). No usar para emergencias.',
  v1:'Experimental. En una prueba del 23 al 29 de diciembre de 2026, un satélite de la NASA confirmó 24 de cada 100 alertas (el modelo nuevo: 39). No usar para emergencias.'},
 load:'Cargando el último resultado…',fail:'No se pudieron cargar los resultados. Probá de nuevo en unos minutos.',
 old:m=>`El modelo no está corriendo en este momento. Este es su último resultado, de hace ${m}.`,
 now:'alertas ahora',day:'alertas en las últimas 24 horas',noaa:'encontradas por la NOAA en la misma imagen',ago:m=>`última imagen, hace ${m}`,
 globe:'Los puntos negros son nubes. Arrastrá para girar.',globeA:'Globo que gira con las nubes que ve ahora el satélite GOES-19 y las alertas',
 pic:['ahora','antes'],picA:'Última imagen satelital infrarroja de Argentina con las alertas',
 list:'Últimas alertas',more:'Ver más',less:'Ver menos',none:'Sin alertas.'}
};
const $=id=>document.getElementById(id),root=$('p-live'),FIRE='#ff5a1f',R=Math.PI/180;
const lang=()=>T[document.documentElement.lang]||T.en;
root.innerHTML=`<div class="lv-top"><p id="lv-lead"></p><p class="lv-mut" id="lv-warn"></p></div><div class="lv-sw" id="lv-sw" role="group">${Object.keys(RUN).map(m=>`<button type="button" data-m="${m}"></button>`).join('')}</div><p class="lv-msg" id="lv-msg" role="status"></p>
<dl class="lv-nums" id="lv-nums"></dl>
<div class="lv-main"><figure class="lv-g"><canvas id="lv-globe" role="img"></canvas><figcaption id="lv-gc"></figcaption></figure>
<section class="lv-l"><h2 id="lv-h"></h2><div id="lv-list"></div></section>
<figure class="lv-m"><div class="lv-map"><canvas id="lv-pic" role="img"></canvas><div id="lv-dots"></div></div><figcaption id="lv-pc"></figcaption></figure></div>`;
const FEW=6,STEP=5;let shown=FEW; // the list shows the newest 6, and 5 more with each "Show more"
let hot=null; // id of the alert under the mouse, marked in the list, on the map and on the globe
let model='v2',got={},bad={}; // the last result of each model, and whether its last download failed
let D=null,failed=false,land=null,disk=null,arg=null,shot=null;

const image=(url)=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{
 const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});
 x.drawImage(i,0,0);const d=x.getImageData(0,0,i.width,i.height).data,g=new Uint8Array(i.width*i.height);
 for(let k=0;k<g.length;k++)g[k]=d[4*k];ok({w:i.width,h:i.height,g})};i.onerror=no;i.src=url});
// grey level -> how cold (0 = warm ground, 1 = very high cloud); the grey scale is explained in the runner
const cold=g=>g?Math.min(1,Math.max(0,(285-(190+(g-1)*130/254))/75)):0;
const at=(m,lon,lat)=>m.g[Math.min(m.h-1,Math.floor(90-lat))*m.w+Math.min(m.w-1,Math.floor(lon+180))];

/* ---- numbers and list ---- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clock=(t,day)=>new Date(t).toLocaleString(document.documentElement.lang==='es'?'es-AR':'en-GB',{timeZone:'America/Argentina/Buenos_Aires',hour:'2-digit',minute:'2-digit',hour12:false,...(day?{day:'numeric',month:'short'}:{})});
const span=t=>{const m=Math.max(0,Math.round((Date.now()-new Date(t))/6e4));return m<100?`${m} min`:m<2880?`${Math.round(m/60)} h`:`${Math.round(m/1440)} d`};
const place=e=>`${Math.abs(e.lat).toFixed(2)}° S, ${Math.abs(e.lon).toFixed(2)}° W`;
function text(){
 const L=lang();$('lv-lead').textContent=L.lead;$('lv-warn').textContent=L.warn[model];$('lv-sw').setAttribute('aria-label',L.which);
 for(const b of $('lv-sw').children){b.textContent=L.models[b.dataset.m];b.setAttribute('aria-pressed',b.dataset.m===model)}
 $('lv-gc').textContent=L.globe;
 $('lv-pc').innerHTML=`<i class="on"></i>${L.pic[0]} <i></i>${L.pic[1]}`;$('lv-h').textContent=D?L.list:'';
 $('lv-globe').setAttribute('aria-label',L.globeA);$('lv-pic').setAttribute('aria-label',L.picA);
 const msg=$('lv-msg');
 if(!D){msg.textContent=failed?L.fail:L.load;$('lv-nums').innerHTML=$('lv-list').innerHTML=$('lv-dots').innerHTML='';return}
 msg.textContent=Date.now()-new Date(D.image.finished)>60*6e4?L.old(span(D.image.finished)):'';
 const n=x=>Number(x).toLocaleString(document.documentElement.lang==='es'?'es-AR':'en-US');
 $('lv-nums').innerHTML=[[n(D.alerts_now),L.now],[n(D.noaa_fires_now??D.noaa_strict_now),L.noaa],[n(D.alerts_24h),L.day],[clock(D.image.argentina_seen),L.ago(span(D.image.argentina_seen))]]
  .map((r,i)=>`<div${i===0&&D.alerts_now?' class="hot"':''}><dd>${esc(r[0])}</dd><dt>${esc(r[1])}</dt></div>`).join('');
 const N=D.events.length,today=clock(D.image.argentina_seen,true).split(',')[0];
 const when=t=>{const c=clock(t,true);return c.split(',')[0]===today?clock(t):c}; // the date only if it isn't the image's day
 $('lv-list').innerHTML=N?`<ul>${D.events.slice(0,shown).map(e=>`<li data-id="${esc(e.id)}"><i${e.now?' class="on"':''}></i><span>${when(e.start)}</span><span>${place(e)}</span></li>`).join('')}</ul>${N>shown?`<button type="button" class="lv-more" data-n="${shown+STEP}">${L.more}</button>`:''}${shown>FEW?`<button type="button" class="lv-more" data-n="${FEW}">${L.less}</button>`:''}`:`<p>${L.none}</p>`;
 dots();mark();
}
function mark(){document.querySelectorAll('#lv-list li[data-id]').forEach(t=>t.classList.toggle('hov',t.dataset.id===hot))}
function point(id){if(id===hot)return;hot=id;mark();drawPic();if(still)drawGlobe(0)}
$('lv-list').addEventListener('pointerover',e=>{const t=e.target.closest('li[data-id]');point(t?t.dataset.id:null)});
$('lv-list').addEventListener('pointerleave',()=>point(null));
$('lv-list').addEventListener('click',e=>{const b=e.target.closest('.lv-more');if(b){shown=+b.dataset.n;text();$('lv-list').querySelector('.lv-more')?.focus({preventScroll:true})}});

/* ---- the picture of Argentina, as dots ---- */
function size(c,w,h){const r=Math.min(2,devicePixelRatio||1);c.width=Math.round(w*r);c.height=Math.round(h*r);c.style.height=h+'px';const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);return x}
function drawPic(){
 const c=$('lv-pic'),w=c.clientWidth;if(!w)return;
 const box=D?D.picture_box:{west:-76,south:-56,east:-52,north:-21},h=Math.round(w*532/288),x=size(c,w,h);
 const X=lon=>(lon-box.west)/(box.east-box.west)*w,Y=lat=>(box.north-lat)/(box.north-box.south)*h;
 if(arg){const s=4;x.fillStyle='#777';x.beginPath();
  for(let j=0,y=s/2;y<h;j++,y+=s*.87)for(let px=j%2?s:s/2;px<w;px+=s){
   const v=arg.g[Math.floor(y/h*arg.h)*arg.w+Math.floor(px/w*arg.w)],k=cold(v),q=k>.16?.35+k*1.35:0;
   if(q){x.moveTo(px+q,y);x.arc(px,y,q,0,7)}}
  x.fill()}
 x.lineJoin='round';
 for(const p of LINES){x.beginPath();for(let i=0;i<p.length;i+=2)x[i?'lineTo':'moveTo'](X(p[i]/20),Y(p[i+1]/20));
  x.strokeStyle='#fff';x.lineWidth=5;x.stroke();x.strokeStyle='#000';x.lineWidth=1.3;x.stroke()}
 if(D)for(const e of [...D.events].sort((p,q)=>(p.id===hot)-(q.id===hot)||p.now-q.now)){const a=X(e.lon),b=Y(e.lat),big=e.id===hot;
  x.beginPath();x.arc(a,b,big?10:e.now?6:5,0,7);x.fillStyle='#fff';x.fill();
  if(big){x.strokeStyle='#000';x.lineWidth=1.4;x.stroke()}
  x.beginPath();x.arc(a,b,e.now?4:3,0,7);if(e.now){x.fillStyle=FIRE;x.fill()}else{x.strokeStyle=FIRE;x.lineWidth=1.4;x.stroke()}}
}
// invisible spots over the alerts, so the mouse finds them whatever the zoom
function dots(){const b=D.picture_box;$('lv-dots').innerHTML=D.events.map(e=>`<span data-id="${esc(e.id)}" style="left:${(e.lon-b.west)/(b.east-b.west)*100}%;top:${(b.north-e.lat)/(b.north-b.south)*100}%"></span>`).join('')}
$('lv-dots').addEventListener('pointerover',e=>point(e.target.dataset.id||null));
$('lv-dots').addEventListener('pointerleave',()=>point(null));

/* ---- the globe ---- */
const N=19000,P=[];
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.399963229728653;P.push({x:r*Math.sin(a),y,z:r*Math.cos(a),q:0})}
function prepare(){for(const p of P){const lat=Math.asin(p.y)/R,lon=Math.atan2(p.x,p.z)/R,l=land&&at(land,lon,lat),k=disk?cold(at(disk,lon,lat)):0;
 p.c=k>.2;p.q=p.c?.4+k*.7:l?.5:0}}
let spin=-64,tilt=-24,drag=null,seen=false,prev=0;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function drawGlobe(t){
 const cv=$('lv-globe'),w=cv.clientWidth;if(!w)return;
 const x=size(cv,w,w),r=w/2-6,s=w/520,cx=w/2,sa=Math.sin(-spin*R),ca=Math.cos(-spin*R),st=Math.sin(tilt*R),ct=Math.cos(tilt*R);
 const turn=(a,b,d)=>{const u=a*ca+d*sa,v=d*ca-a*sa;return [u,b*ct-v*st,b*st+v*ct]};
 for(const c of [false,true]){x.fillStyle=c?'#000':'#a8a8a8';x.beginPath();
  for(const p of P){if(!p.q||p.c!==c)continue;const [a,b,d]=turn(p.x,p.y,p.z);if(d<=.02)continue;
   const q=p.q*s*(.45+.75*d)*1.25,X=cx+a*r,Y=cx-b*r;x.moveTo(X+q,Y);x.arc(X,Y,q,0,7)}
  x.fill()}
 x.beginPath();x.arc(cx,cx,r+3,0,7);x.strokeStyle='#bbb';x.lineWidth=1;x.stroke();
 if(D)for(const e of D.events)if(e.now||e.id===hot){const la=e.lat*R,lo=e.lon*R,[a,b,d]=turn(Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo));
  if(d<=0)continue;const X=cx+a*r,Y=cx-b*r,k=still?.4:(t/1800+e.lon*7%1+1)%1;
  x.beginPath();x.arc(X,Y,3+k*9,0,7);x.strokeStyle=`rgba(255,90,31,${(1-k)*.8})`;x.stroke();
  x.beginPath();x.arc(X,Y,e.id===hot?5:2.8,0,7);x.fillStyle=FIRE;x.fill();if(e.id===hot){x.strokeStyle='#000';x.lineWidth=1.4;x.stroke();x.lineWidth=1}}
}
function frame(t){
 if(!seen||root.hidden||document.hidden){prev=0;return}
 if(!still&&!drag&&prev)spin=(spin+(t-prev)*.004)%360; // one turn in 90 seconds
 if(t-prev>30||!prev){drawGlobe(t);prev=t}else if(!still&&!drag)spin-=(t-prev)*.004;
 requestAnimationFrame(frame)}
const start=()=>{const s=!root.hidden&&!document.hidden;if(s&&!seen){seen=true;requestAnimationFrame(frame)}else if(!s)seen=false};
const g=$('lv-globe');
g.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,spin,tilt];g.setPointerCapture(e.pointerId)});
g.addEventListener('pointermove',e=>{if(!drag)return;spin=drag[2]-(e.clientX-drag[0])*.35;tilt=Math.max(-80,Math.min(80,drag[3]+(drag[1]-e.clientY)*-.35))});
for(const n of ['pointerup','pointercancel'])g.addEventListener(n,()=>drag=null);

/* ---- loading: when the tab opens, then every 2 minutes ---- */
let last={};
async function load(){
 const m=model;if(Date.now()-(last[m]||0)<11e4)return;last[m]=Date.now();
 const v='?t='+Math.floor(Date.now()/12e4);
 try{const r=await fetch(RUN[m]+v);if(!r.ok)throw 0;const d=await r.json();
  if(!disk||d.image.start!==shot){[disk,arg]=await Promise.all([image(SRC+'globe.png'+v),image(SRC+'argentina.png'+v)]);shot=d.image.start;prepare()}
  got[m]=d;bad[m]=false}catch(e){bad[m]=true}
 if(m===model)show()}
function show(){D=got[model]||null;failed=!!bad[model];text();drawPic();if(still)drawGlobe(0)}
$('lv-sw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.m===model)return;model=b.dataset.m;hot=null;shown=FEW;show();load()});
function open(){if(root.hidden||document.hidden){start();return}text();drawPic();start();load()}
image(LAND).then(m=>{land=m;prepare()});
new MutationObserver(open).observe(root,{attributes:true,attributeFilter:['hidden']});
new MutationObserver(()=>{if(!root.hidden)text()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',open);
addEventListener('resize',()=>{if(!root.hidden)drawPic()});
setInterval(()=>{if(!root.hidden&&!document.hidden)load()},3e4);
open();
}
