// The "Live" tab: a dotted globe, the latest satellite picture as dots, and the alerts of one of the two models.
// Everything comes from their last runs (repo fire-project): v1, pipeline/s5_1_live.py, branch "live", which also makes the pictures;
// v2 (the new rule), pipeline/s5_6_live_rule.py, branch "live-rule", a few minutes after v1. Towns and provinces: places.js.
// A click on an alert adds NASA's measure of its strength (branch "nasa-points") and the weather there (Open-Meteo).
{
const RAW='https://raw.githubusercontent.com/tomasschweizer09/fire-project/',SRC=RAW+'live/',RUN={v2:RAW+'live-rule/latest.json',v1:SRC+'latest.json'};
const LAND='data:image/png;base64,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'; // land mask, 1 pixel = 1 degree (Natural Earth, public domain)
const T={
en:{lead:'Fire alerts for Argentina, from a new satellite image about every 10 minutes.',
 which:'Model',models:{v2:'New (v2)',v1:'First (v1)'},
 warn:'Experimental',
 load:'Loading the last result…',fail:'The live results could not be loaded. Try again in a few minutes.',
 old:m=>`The model is not running right now. This is its last result, from ${m} ago.`,
 now:'alerts now',now1:'alert now',ago:m=>`last image, ${m} ago`,
 globeA:'Turning globe with the clouds the satellite GOES-19 sees now and the alerts',
 zoom:['Zoom in','Zoom out'],pic:['now','earlier','clouds'],picA:'Latest infrared satellite picture of Argentina with the alerts',
 near:t=>`Near ${t}`,at:(k,t)=>`${k} km from ${t}`,still:'now',
 seen:'Detected',pics:(n,t)=>n===1?'in 1 image':`in ${n} images over ${t}`,nasa:'NASA satellite',wait:'…',noData:'no data yet',not:'not seen',wind:'Wind',to:d=>`to ${d}`,dirs:['N','NE','E','SE','S','SW','W','NW'],temp:'Temperature',hum:'Humidity',rain:'Last rain',days:n=>n===0?'today':n===1?'yesterday':`${n} days ago`,dry:'over 14 days ago',
 where:'Location',src:'Sources: GOES-19, NASA FIRMS, Open-Meteo',min:m=>`${m} min`,hr:h=>`${h} h`,
 list:'Latest alerts',more:'Show more',less:'Show fewer',none:'No alerts.'},
es:{lead:'Alertas de incendios en Argentina, con una imagen satelital nueva cada 10 minutos, más o menos.',
 which:'Modelo',models:{v2:'Nuevo (v2)',v1:'Primero (v1)'},
 warn:'Experimental',
 load:'Cargando el último resultado…',fail:'No se pudieron cargar los resultados. Probá de nuevo en unos minutos.',
 old:m=>`El modelo no está corriendo en este momento. Este es su último resultado, de hace ${m}.`,
 now:'alertas ahora',now1:'alerta ahora',ago:m=>`última imagen, hace ${m}`,
 globeA:'Globo que gira con las nubes que ve ahora el satélite GOES-19 y las alertas',
 zoom:['Acercar','Alejar'],pic:['ahora','antes','nubes'],picA:'Última imagen satelital infrarroja de Argentina con las alertas',
 near:t=>`Cerca de ${t}`,at:(k,t)=>`A ${k} km de ${t}`,still:'ahora',
 seen:'Detectado',pics:(n,t)=>n===1?'en 1 imagen':`en ${n} imágenes durante ${t}`,nasa:'Satélite NASA',wait:'…',noData:'sin datos aún',not:'no lo vio',wind:'Viento',to:d=>`hacia ${d}`,dirs:['N','NE','E','SE','S','SO','O','NO'],temp:'Temperatura',hum:'Humedad',rain:'Última lluvia',days:n=>n===0?'hoy':n===1?'ayer':`hace ${n} días`,dry:'hace más de 14 días',
 where:'Ubicación',src:'Fuentes: GOES-19, NASA FIRMS, Open-Meteo',min:m=>`${m} min`,hr:h=>`${h} h`,
 list:'Últimas alertas',more:'Ver más',less:'Ver menos',none:'Sin alertas.'}
};
const $=id=>document.getElementById(id),root=$('p-live'),FIRE='#ff5a1f',R=Math.PI/180;
const lang=()=>T[document.documentElement.lang]||T.en;
root.innerHTML=`<div class="lv-top"><p id="lv-lead"></p><p class="lv-mut" id="lv-warn"></p><canvas id="lv-globe" role="img"></canvas></div><div class="lv-sw" id="lv-sw" role="group">${Object.keys(RUN).map(m=>`<button type="button" data-m="${m}"></button>`).join('')}</div><p class="lv-msg" id="lv-msg" role="status"></p>
<div class="lv-main"><dl class="lv-nums" id="lv-nums"></dl>
<section class="lv-l" id="lv-l"><div id="lv-list"></div></section>
<figure class="lv-m"><div class="lv-map" id="lv-map"><canvas id="lv-back" aria-hidden="true"></canvas><canvas id="lv-pic" role="img"></canvas><div id="lv-dots"></div></div><figcaption id="lv-pc"></figcaption><div class="lv-zoom" id="lv-zoom"><button type="button" data-k="2">+</button><button type="button" data-k=".5">−</button></div></figure></div>`;
const FEW=6,STEP=5;let shown=FEW; // the list shows the newest 6, and 5 more with each "Show more"
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sel=null; // id of the alert that is open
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
 const L=lang();$('lv-lead').textContent=L.lead;$('lv-warn').textContent=L.warn;$('lv-sw').setAttribute('aria-label',L.which);
 for(const b of $('lv-sw').children){b.textContent=L.models[b.dataset.m];b.setAttribute('aria-pressed',b.dataset.m===model)}
 $('lv-pc').innerHTML=`<i class="on"></i>${L.pic[0]} <i></i>${L.pic[1]} <i class="cl"></i>${L.pic[2]}`;$('lv-l').setAttribute('aria-label',L.list);
 $('lv-globe').setAttribute('aria-label',L.globeA);$('lv-pic').setAttribute('aria-label',L.picA);[...$('lv-zoom').children].forEach((b,i)=>b.setAttribute('aria-label',L.zoom[i]));
 const msg=$('lv-msg');
 if(!D){msg.textContent=failed?L.fail:L.load;$('lv-nums').innerHTML=$('lv-list').innerHTML=$('lv-dots').innerHTML='';return}
 msg.textContent=Date.now()-new Date(D.image.finished)>60*6e4?L.old(span(D.image.finished)):'';
 const n=x=>Number(x).toLocaleString(document.documentElement.lang==='es'?'es-AR':'en-US');
 $('lv-nums').innerHTML=[[n(D.alerts_now),D.alerts_now===1?L.now1:L.now],[clock(D.image.argentina_seen),L.ago(span(D.image.argentina_seen))]]
  .map((r,i)=>`<div${i===0&&D.alerts_now?' class="hot"':''}><dd>${esc(r[0])}</dd><dt>${esc(r[1])}</dt></div>`).join('');
 const N=D.events.length,today=clock(D.image.argentina_seen,true).split(',')[0];
 const when=t=>{const c=clock(t,true);return c.split(',')[0]===today?clock(t):c}; // the date only if it isn't the image's day
 $('lv-list').innerHTML=N?`<ul>${D.events.filter((e,i)=>i<shown||e.id===sel).map(e=>`<li data-id="${esc(e.id)}"><button type="button" class="lv-row" aria-expanded="${e.id===sel}"><i${e.now?' class="on"':''}></i><span><b>${esc(named(e))}</b><span class="lv-mut">${esc(near(e).p)}, ${when(e.start)}${e.now?` – ${L.still}`:e.last===e.start?'':` – ${when(e.last).split(', ')[0]===when(e.start).split(', ')[0]?clock(e.last):when(e.last)}`}</span></span><em aria-hidden="true">${e.id===sel?'–':'+'}</em></button>${e.id===sel?details(e,when):''}</li>`).join('')}</ul>${N>shown?`<button type="button" class="lv-more" data-n="${shown+STEP}">${L.more}</button>`:''}${shown>FEW?`<button type="button" class="lv-more" data-n="${FEW}">${L.less}</button>`:''}`:`<p>${L.none}</p>`;
 dots();mark();
}
const focusRow=(id,o)=>{const r=[...document.querySelectorAll('#lv-list li')].find(t=>t.dataset.id===id);r?.firstChild.focus({preventScroll:true});if(o)r?.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})};
function mark(){document.querySelectorAll('#lv-list li[data-id]').forEach(t=>t.classList.toggle('hov',t.dataset.id===hot));for(const d of $('lv-dots').children)d.classList.toggle('big',d.dataset.id===hot||d.dataset.id===sel)}
function point(id){if(id===hot)return;hot=id;mark();if(still)drawGlobe(0)}
$('lv-list').addEventListener('pointerover',e=>{const t=e.target.closest('li[data-id]');point(t?t.dataset.id:null)});
$('lv-list').addEventListener('pointerleave',()=>point(null));
$('lv-list').addEventListener('click',e=>{const r=e.target.closest('.lv-row');if(r){const id=r.parentNode.dataset.id;pick(id);focusRow(id);return}const b=e.target.closest('.lv-more');if(b){shown=+b.dataset.n;text();$('lv-list').querySelector('.lv-more')?.focus({preventScroll:true})}});

/* ---- what opens with a click: measurements only ---- */
const NASA=RAW+'nasa-points/points/',HOUR=36e5;
const km=(a,b,c,d)=>{const h=Math.sin((c-a)*R/2)**2+Math.cos(a*R)*Math.cos(c*R)*Math.sin((d-b)*R/2)**2;return 12742*Math.asin(Math.sqrt(Math.min(1,h)))};
const town={};function near(e){if(town[e.id])return town[e.id];let b=null,d=1e9;for(const t of TOWNS.list){const la=t[2]/1000;if(Math.abs(la-e.lat)*111>d)continue;const k=km(e.lat,e.lon,la,t[3]/1000);if(k<d){d=k;b=t}}
 return town[e.id]={n:b[0],p:TOWNS.prov[b[1]].split(',')[0],d}}
const named=e=>{const L=lang(),t=near(e);return t.d<6?L.near(t.n):L.at(t.d<30?Math.round(t.d):Math.round(t.d/5)*5,t.n)};
const rows=t=>{const [h,...b]=t.trim().split(/\r?\n/).map(l=>l.split(','));return b.map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])))};
const files={};function once(key,f){const o=files[key];if(o&&Date.now()-o.t<6e5)return o.p;const p=f();files[key]={t:Date.now(),p};p.catch(()=>delete files[key]);return p} // asked again after 10 minutes
// NASA's fire points of one UTC day, saved twice a day by pipeline/s5_5_nasa_points.py; low confidence is left out, as in the daily check
const points=day=>once('n'+day,async()=>{const r=await fetch(NASA+day+'.csv.gz?t='+Math.floor(Date.now()/6e5));if(r.status===404)return [];if(!r.ok)throw 0;
 return rows(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text()).map(p=>({lat:+p.latitude,lon:+p.longitude,mw:+p.frp,t:Date.parse(`${p.acq_date}T${p.acq_time.slice(0,2)}:${p.acq_time.slice(2)}Z`),set:p.set,ok:p.set==='MODIS'?+p.confidence>=30:p.confidence[0]!=='l'}))});
// the pixels v2 sent in the last 48 h; an alert is its first pixel and all that follow within 3 pixels and 2 hours (src/fires/alerts.py)
const sent=()=>once('sent'+D.image.start,async()=>{const r=await fetch(RAW+'live-rule/sent.csv?t='+Math.floor(Date.now()/12e4));if(!r.ok)throw 0;return rows(await r.text()).map(p=>({t:+p.ts,r:+p.row,c:+p.col,lat:+p.lat,lon:+p.lon})).sort((a,b)=>a.t-b.t)});
function pixels(all,e){const [t0,r0,c0]=e.id.split('-').map(Number),t1=Date.parse(e.last)/1e3,mine=[],left=new Set(all.filter(p=>p.t>=t0&&p.t<=t1));
 const joins=p=>p.t===t0&&p.r===r0&&p.c===c0||mine.some(q=>p.t-q.t<7200&&p.t>=q.t&&Math.abs(p.r-q.r)<=3&&Math.abs(p.c-q.c)<=3);
 for(let n=-1;n!==mine.length;){n=mine.length;for(const p of left)if(joins(p)){mine.push(p);left.delete(p)}}return mine}
async function nasa(e,px){ // confirmed = a point within 5 km of the alert's first hour, in the 12 h after it starts (pipeline/s5_9_daily_check.py)
 const t0=Date.parse(e.start),t1=t0+12*HOUR,day=t=>new Date(t).toISOString().slice(0,10);
 const P=(await Promise.all([...new Set([day(t0),day(Math.min(t1,Date.now()))])].map(points))).flat(),first=px.length?px.filter(p=>p.t*1e3<=t0+HOUR):[e];
 const passes={};for(const p of P)if(p.ok&&p.t>=t0&&p.t<=t1&&first.some(q=>km(p.lat,p.lon,q.lat,q.lon)<=5)){const k=p.set+p.t;(passes[k]||=({t:p.t,mw:0})).mw+=p.mw}
 const top=Object.values(passes).sort((a,b)=>b.mw-a.mw)[0];if(top)return top;
 const until=P.length?Math.max(...P.map(p=>p.t)):0;return {none:true,until,state:until>=t1?'never':until>=t0?'sofar':'soon'}}
const INFO={};
function info(e){const key=model+e.id+e.last,o=INFO[key];if(o&&Date.now()-o.at<6e5)return o;const n=INFO[key]={at:Date.now()},again=()=>{if(sel===e.id)text()};
 (model==='v2'?sent():Promise.resolve([])).then(a=>pixels(a,e),()=>[]).then(async px=>{
  try{n.nasa=await nasa(e,px)}catch(x){n.nasa={fail:true}}again()});
 fetch(`https://api.open-meteo.com/v1/forecast?latitude=${e.lat}&longitude=${e.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m&daily=precipitation_sum&past_days=14&forecast_days=1&timezone=America%2FArgentina%2FBuenos_Aires`)
  .then(r=>r.ok?r.json():0).then(w=>{if(w){n.w=w.current;const d=w.daily.precipitation_sum;let k=d.length-1;while(k>=0&&!(d[k]>=1))k--;n.rain=k<0?-1:d.length-1-k;again()}}).catch(()=>{});
 return n}
function details(e,when){
 const L=lang(),o=info(e),a=o.nasa,w=o.w,m=Math.round((Date.parse(e.last)-Date.parse(e.start))/6e4);
 const F=[[L.seen,L.pics(e.images,m<100?L.min(m):L.hr(Math.round(m/60)))],
  [L.nasa,!a?L.wait:a.mw!==undefined?`${Math.round(a.mw)||'< 1'} MW, ${when(a.t)}`:a.fail||a.state==='soon'?L.noData:L.not]];
 if(w)F.push([L.wind,`${Math.round(w.wind_speed_10m)} km/h ${L.to(L.dirs[Math.round(((w.wind_direction_10m+180)%360)/45)%8])}`],[L.temp,Math.round(w.temperature_2m)+' °C'],[L.hum,Math.round(w.relative_humidity_2m)+'%'],[L.rain,o.rain<0?L.dry:L.days(o.rain)]);
 F.push([L.where,`<a href="https://www.google.com/maps?q=${e.lat},${e.lon}&z=11" target="_blank" rel="noopener noreferrer">${place(e)}</a>`]);
 return `<div class="lv-det"><dl>${F.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><p class="lv-mut">${L.src}</p></div>`}
function pick(id){sel=sel===id?null:id;text();
 const e=sel&&view.k>1&&D.events.find(e=>e.id===sel);if(e){const a=(U(e.lon)-view.u)*view.k,b=(V(e.lat)-view.v)*view.k;if(a<.05||a>.95||b<.05||b>.95)go({k:view.k,u:U(e.lon)-.5/view.k,v:V(e.lat)-.5/view.k})}} // out of sight: bring it in

/* ---- the picture of Argentina, as dots ---- */
function size(c,w,h){const r=Math.min(2,devicePixelRatio||1),a=Math.round(w*r),b=Math.round(h*r);if(c.width!==a||c.height!==b){c.width=a;c.height=b}const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);return x}
const BOX={west:-76,south:-56,east:-52,north:-21},MW=288,MH=532,MAX=10; // the picture's box and size (pipeline/s5_1_live.py)
const U=lon=>(lon-BOX.west)/(BOX.east-BOX.west),V=lat=>(BOX.north-lat)/(BOX.north-BOX.south);
const path=ls=>{const P=new Path2D();for(const q of ls)for(let i=0;i<q.length;i+=2)P[i?'lineTo':'moveTo'](U(q[i]/1e3)*MW,V(q[i+1]/1e3)*MH);return P};
const EDGE=path(MAP.edge),INNER=path(MAP.inner),NAMES=MAP.names.map(([n,lo,la,w])=>({n,u:U(lo/1e3),v:V(la/1e3),w:w/1e3/(BOX.east-BOX.west)}));
const M=$('lv-map'),pic=$('lv-pic'),back=$('lv-back');
// what part of the map is in sight: k times bigger, from the corner u, v (0 to 1); goal: where a move under way will end
let view={k:1,u:0,v:0},goal=view,W=0,H=0;
function clamp(o){const k=Math.min(MAX,Math.max(1,o.k)),m=1-1/k;return {k,u:Math.min(m,Math.max(0,o.u)),v:Math.min(m,Math.max(0,o.v))}}
const about=(f,x,y)=>{const a=goal,k=Math.min(MAX,Math.max(1,a.k*f));return {k,u:a.u+x/a.k-x/k,v:a.v+y/a.k-y/k}}; // zoom that keeps the point x, y (0 to 1) in place
// clouds, borders and names of one view. This is the slow part (the alerts are not here): it runs when the map is at rest, never while it moves
function paint(c,{k,u,v}){
 const x=size(c,W,H);x.fillStyle='#fff';x.fillRect(0,0,W,H);
 if(arg){const s=4,dy=s*.87,oy=(v*k*H)%(2*dy),ox=(u*k*W)%s;x.fillStyle='#777';x.beginPath(); // the cloud dots stay in place when the map moves
  const G=(i,j)=>cold(arg.g[Math.min(arg.h-1,Math.max(0,j))*arg.w+Math.min(arg.w-1,Math.max(0,i))]);
  for(let j=0,y=s/2-oy;y<H+s;j++,y+=dy)for(let px=(j%2?s:s/2)-ox;px<W+s;px+=s){
   const a=(u+px/W/k)*arg.w,b=(v+y/H/k)*arg.h;let q;
   if(k===1)q=G(Math.floor(a),Math.floor(b));else{const i=Math.floor(a-.5),l=Math.floor(b-.5),m=a-.5-i,n=b-.5-l;q=(G(i,l)*(1-m)+G(i+1,l)*m)*(1-n)+(G(i,l+1)*(1-m)+G(i+1,l+1)*m)*n}
   if(q>.16){q=.35+q*1.35;x.moveTo(px+q,y);x.arc(px,y,q,0,7)}}
  x.fill()}
 const S=W*k/MW;x.save();x.transform(S,0,0,S,-u*k*W,-v*k*H);x.lineJoin='round';
 for(const [P,color,width] of [[INNER,'#fff',4],[INNER,'#aaa',.8],[EDGE,'#fff',5],[EDGE,'#000',1.3]]){x.strokeStyle=color;x.lineWidth=width/S;x.stroke(P)}
 x.restore();
 if(k>1.4){x.font='11px "Roboto Mono",monospace';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
  for(const p of NAMES)if(x.measureText(p.n).width<p.w*k*W*.95){const a=(p.u-u)*k*W,b=(p.v-v)*k*H;x.strokeStyle='#fff';x.lineWidth=4;x.strokeText(p.n,a,b);x.fillStyle='#777';x.fillText(p.n,a,b)}}
}
// while the map moves, the last drawing is only shifted and stretched, over a drawing of the whole country; it is drawn again 90 ms after it stops
let drawn=view,rest=0;
const shift=(c,o)=>{const s=view.k/o.k,a=(o.u-view.u)*view.k*W,b=(o.v-view.v)*view.k*H;c.style.transform=s===1&&!a&&!b?'none':`translate(${a}px,${b}px) scale(${s})`};
function arrange(){if(!W)return;shift(pic,drawn);shift(back,{k:1,u:0,v:0});for(const d of $('lv-dots').children)d.style.transform=`translate(${(d.dataset.u-view.u)*view.k*W}px,${(d.dataset.v-view.v)*view.k*H}px)`}
function sharp(){paint(pic,view);drawn=view;shift(pic,drawn)}
function look(o){view=clamp(o);M.classList.toggle('in',view.k>1);const b=$('lv-zoom').children;b[0].disabled=view.k>=MAX;b[1].disabled=view.k<=1;arrange();clearTimeout(rest);rest=setTimeout(sharp,90)}
function drawPic(){W=M.clientWidth;if(!W)return;H=Math.round(W*MH/MW);paint(back,{k:1,u:0,v:0});sharp();arrange()}
let trip=0;function go(o){const a=view,z=goal=clamp(o),id=++trip,t0=performance.now();if(still)return look(z); // a short move, straight to z
 const step=t=>{if(id!==trip)return;const p=Math.min(1,Math.max(0,(t-t0)/220)),e=1-(1-p)**3,k=a.k*(z.k/a.k)**e,f=Math.abs(z.k-a.k)<1e-6?e:(1/a.k-1/k)/(1/a.k-1/z.k);look({k,u:a.u+(z.u-a.u)*f,v:a.v+(z.v-a.v)*f});if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
// the alerts: one element each, drawn and made to blink by the style sheet, in step with the clock so a new list doesn't restart them
function dots(){const t=Date.now()/1e3;$('lv-dots').innerHTML=D.events.map(e=>`<span data-id="${esc(e.id)}" data-u="${U(e.lon)}" data-v="${V(e.lat)}"${e.now?` class="on" style="--d:-${((t-e.lon*7)%1.8).toFixed(2)}s"`:''}></span>`).join('');arrange()}
$('lv-dots').addEventListener('pointerover',e=>{if(!moved)point(e.target.dataset.id||null)});
$('lv-dots').addEventListener('pointerleave',()=>point(null));
$('lv-dots').addEventListener('click',e=>{const id=e.target.dataset.id;if(id&&!moved){if(sel===id)sel=null;pick(id);focusRow(id,true)}});

/* ---- moving around the map: wheel, two fingers, drag, double click or the buttons ---- */
const hands=new Map();let moved=false,grip=null; // grip: what was under the fingers when they came down
const spot=e=>{const b=M.getBoundingClientRect();return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
function hold(){const p=[...hands.values()],x=p.reduce((s,q)=>s+q[0],0)/p.length,y=p.reduce((s,q)=>s+q[1],0)/p.length,b=M.getBoundingClientRect();
 return {x,y,d:p.length>1?Math.hypot((p[0][0]-p[1][0])*b.width,(p[0][1]-p[1][1])*b.height):0,px:b.width,py:b.height}}
const regrip=()=>{goal=view;grip=hands.size?{...hold(),view}:null};
M.addEventListener('pointerdown',e=>{if(e.button)return;if(!hands.size)moved=false;trip++;hands.set(e.pointerId,spot(e));regrip()});
M.addEventListener('pointermove',e=>{if(!hands.has(e.pointerId))return;hands.set(e.pointerId,spot(e));const n=hold(),g=grip;
 if(!moved){if(Math.hypot((n.x-g.x)*n.px,(n.y-g.y)*n.py)<5&&Math.abs(n.d-g.d)<5)return;if(g.view.k===1&&!n.d)return;moved=true;for(const i of hands.keys())M.setPointerCapture(i);M.classList.add('drag')}
 const k=Math.min(MAX,Math.max(1,g.view.k*(n.d&&g.d?n.d/g.d:1)));look({k,u:g.view.u+g.x/g.view.k-n.x/k,v:g.view.v+g.y/g.view.k-n.y/k});goal=view});
for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>{if(hands.delete(e.pointerId)){regrip();if(!hands.size){M.classList.remove('drag');setTimeout(()=>{if(!hands.size)moved=false},0)}}});
M.addEventListener('touchmove',e=>{if(e.touches.length>1||view.k>1)e.preventDefault()},{passive:false}); // one finger scrolls the page until the map is zoomed
M.addEventListener('wheel',e=>{if(e.deltaY>0?goal.k<=1:goal.k>=MAX)return;e.preventDefault();const d=e.deltaY*(e.deltaMode?16:1);go(about(Math.exp(-Math.max(-120,Math.min(120,d))*(e.ctrlKey?.01:.0025)),...spot(e)))},{passive:false});
M.addEventListener('dblclick',e=>{if(!e.target.dataset.id)go(about(2,...spot(e)))});
$('lv-zoom').addEventListener('click',e=>{const f=+e.target.dataset.k;if(f)go(about(f,.5,.5))});

/* ---- the globe ---- */
const N=2600,P=[];
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.399963229728653;P.push({x:r*Math.sin(a),y,z:r*Math.cos(a),q:0})}
function prepare(){for(const p of P){const lat=Math.asin(p.y)/R,lon=Math.atan2(p.x,p.z)/R,l=land&&at(land,lon,lat),k=disk?cold(at(disk,lon,lat)):0;
 p.c=k>.2;p.q=p.c?.4+k*.7:l?.5:0}}
let spin=-64,tilt=-24,drag=null,seen=false,prev=0;
function drawGlobe(t){
 const cv=$('lv-globe'),w=cv.clientWidth;if(!w)return;
 const x=size(cv,w,w),r=w/2-3,s=w/125,cx=w/2,sa=Math.sin(-spin*R),ca=Math.cos(-spin*R),st=Math.sin(tilt*R),ct=Math.cos(tilt*R);
 const turn=(a,b,d)=>{const u=a*ca+d*sa,v=d*ca-a*sa;return [u,b*ct-v*st,b*st+v*ct]};
 for(const c of [false,true]){x.fillStyle=c?'#000':'#a8a8a8';x.beginPath();
  for(const p of P){if(!p.q||p.c!==c)continue;const [a,b,d]=turn(p.x,p.y,p.z);if(d<=.02)continue;
   const q=p.q*s*(.45+.75*d)*1.25,X=cx+a*r,Y=cx-b*r;x.moveTo(X+q,Y);x.arc(X,Y,q,0,7)}
  x.fill()}
 x.beginPath();x.arc(cx,cx,r+2,0,7);x.strokeStyle='#bbb';x.lineWidth=1;x.stroke();
 if(D)for(const e of D.events)if(e.now||e.id===hot){const la=e.lat*R,lo=e.lon*R,[a,b,d]=turn(Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo));
  if(d<=0)continue;const X=cx+a*r,Y=cx-b*r,k=still?.4:(t/1800+e.lon*7%1+1)%1;
  x.beginPath();x.arc(X,Y,2+k*6,0,7);x.strokeStyle=`rgba(255,90,31,${(1-k)*.8})`;x.stroke();
  x.beginPath();x.arc(X,Y,e.id===hot?3.5:2.4,0,7);x.fillStyle=FIRE;x.fill();if(e.id===hot){x.strokeStyle='#000';x.lineWidth=1.4;x.stroke();x.lineWidth=1}}
}
function frame(t){
 if(!seen||root.hidden||document.hidden){prev=0;return}
 if(!still&&!drag&&prev)spin=(spin+(t-prev)*.004)%360; // one turn in 90 seconds
 drawGlobe(t);prev=t;
 if(drag)requestAnimationFrame(frame);else setTimeout(()=>requestAnimationFrame(frame),still?500:75)} // asking for every frame, even without drawing, was most of the page's work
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
function show(){D=got[model]||null;failed=!!bad[model];if(sel&&!D?.events.some(e=>e.id===sel))sel=null;text();drawPic();if(still)drawGlobe(0)}
$('lv-sw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.m===model)return;model=b.dataset.m;hot=sel=null;shown=FEW;show();load()});
function open(){if(root.hidden||document.hidden){start();return}text();drawPic();start();load()}
image(LAND).then(m=>{land=m;prepare()});
new MutationObserver(open).observe(root,{attributes:true,attributeFilter:['hidden']});
new MutationObserver(()=>{if(!root.hidden)text()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',open);
addEventListener('resize',()=>{if(!root.hidden)drawPic()});
setInterval(()=>{if(!root.hidden&&!document.hidden)load()},3e4);
look(view);open();
}
