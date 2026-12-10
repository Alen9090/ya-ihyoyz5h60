/* Oyun motoru: ekranlar, sesli diyalog, gözlem, dava, açık dünya bağlantıları */
(function(){
const {CAST,IT,SUS,MOT}=STORY;
const KEY='yol-arkadasi-v3',SKEY='yol-arkadasi-ayar';
const LBL={sezgi:'Sezgi',kariyer:'Kariyer',bag:'Bağlar',huzur:'Huzur'};
const clamp=v=>Math.max(0,Math.min(10,v));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const HAIRS=[['uzun','Uzun'],['dalga','Dalgalı'],['kisa','Küt'],['topuz','Topuz'],['at','At kuyruğu'],['kivircik','Kıvırcık']];
const ACCS=[['yok','Yok'],['gozluk','Gözlük'],['kupe','Küpe'],['atki','Atkı']];
const defMe=()=>({skin:1,hair:'dalga',hc:1,eye:0,cloth:0,acc:'kupe',pitch:1.05});
const fresh=()=>({name:'Hanife',me:defMe(),stats:{sezgi:3,kariyer:3,bag:4,huzur:5},f:{},partner:null,job:null,clues:[],visits:{},vc:0,days:0,fails:0,wrong:0,hit:0,miss:0,scene:'p1',wmode:null,wpos:null,enc:{},age:29,names:{},done:{},notes:{},solved:0,unsolved:0,turna:0,per:0});
let settings={voice:1,narr:1,music:1,fast:0};
try{Object.assign(settings,JSON.parse(localStorage.getItem(SKEY)||'{}'))}catch(e){}
const saveSet=()=>{try{localStorage.setItem(SKEY,JSON.stringify(settings))}catch(e){}};
const G={s:null,name:()=>esc(G.s.name),P:()=>G.s.partner==='deniz'?'Deniz':G.s.partner==='kaan'?'Alen':''};
let SC,s,prev=null;
function setS(ns){s=ns;G.s=ns;SC=STORY.SC(G)}
let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
setS(saved||fresh());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};

/* ---------- SES: müzik ve efekt ---------- */
let AC=null,amb=null;
function audio(){if(AC)return AC;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}return AC}
function startAmb(){
  const a=audio();if(!a||amb||!settings.music)return;
  const len=a.sampleRate*3,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);let l=0;
  for(let i=0;i<len;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*3.5}
  const n=a.createBufferSource();n.buffer=buf;n.loop=true;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=420;
  const g=a.createGain();g.gain.value=.05;const lfo=a.createOscillator();lfo.frequency.value=.11;const lg=a.createGain();lg.gain.value=.035;lfo.connect(lg).connect(g.gain);
  n.connect(f).connect(g).connect(a.destination);n.start();lfo.start();
  const pad=a.createGain();pad.gain.value=.0;pad.connect(a.destination);
  [146.8,220,277.2,329.6].forEach((fr,i)=>{const o=a.createOscillator();o.type='sine';o.frequency.value=fr;o.detune.value=i*4;const og=a.createGain();og.gain.value=.012;o.connect(og).connect(pad);o.start()});
  pad.gain.linearRampToValueAtTime(1,a.currentTime+4);
  amb={g,pad,n};
}
function stopAmb(){if(!amb)return;try{amb.n.stop();amb.g.disconnect();amb.pad.disconnect()}catch(e){}amb=null}
function tone(fr,dur,type='sine',vol=.08,when=0){const a=audio();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(vol,a.currentTime+when);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+when+dur);o.connect(g).connect(a.destination);o.start(a.currentTime+when);o.stop(a.currentTime+when+dur+.05)}
const SFX={
  chime(){tone(880,.4,'sine',.07);tone(1320,.6,'sine',.05,.12)},
  phone(){for(let i=0;i<3;i++){tone(440,.35,'sine',.05,i*.8);tone(480,.35,'sine',.05,i*.8)}},
  door(){[0,.22,.44].forEach(t=>tone(90,.12,'triangle',.18,t))},
  horn(){tone(110,1.2,'sawtooth',.05);tone(55,1.2,'sine',.08)},
  tap(){tone(620,.05,'sine',.025)},
  fail(){tone(220,.5,'triangle',.07);tone(165,.7,'triangle',.06,.2)},
  win(){[523,659,784,1046].forEach((f,i)=>tone(f,.5,'sine',.05,i*.12))},
  thunder(){const a=audio();if(!a)return;const len=a.sampleRate*2.2,b=a.createBuffer(1,len,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);const n=a.createBufferSource();n.buffer=b;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=260;const g=a.createGain();g.gain.value=.5;n.connect(f);f.connect(g);g.connect(a.destination);n.start()},
  sting(){tone(98,1.4,'sawtooth',.05);tone(103.8,1.4,'sawtooth',.04);tone(1568,.8,'sine',.02,.1)},
  heart(){[0,.25,1,1.25].forEach(t=>tone(60,.14,'sine',.22,t))},
  paper(){const a=audio();if(!a)return;const len=a.sampleRate*.35,b=a.createBuffer(1,len,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*.5*(Math.random()<.3?1:.2);const n=a.createBufferSource();n.buffer=b;const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=2200;const g=a.createGain();g.gain.value=.25;n.connect(f);f.connect(g);g.connect(a.destination);n.start()},
  glass(){tone(2093,.6,'sine',.05);tone(2637,.5,'sine',.04,.03);tone(3136,.4,'sine',.03,.06)},
  bell(){[0,1.1].forEach(t=>{tone(392,2,'sine',.07,t);tone(784,1.4,'sine',.03,t)})},
  gull(){[0,.3].forEach(t=>{tone(1400,.18,'triangle',.04,t);tone(1100,.25,'triangle',.03,t+.12)})},
  type(){for(let i=0;i<6;i++)tone(900+Math.random()*300,.03,'square',.02,i*.09)},
  steps(){[0,.4,.8,1.2].forEach(t=>tone(70,.08,'triangle',.12,t))},
  siren(){for(let i=0;i<4;i++){tone(700,.4,'sine',.04,i*.8);tone(950,.4,'sine',.04,i*.8+.4)}}
};
/* ---------- GÖRSEL EFEKTLER ---------- */
const FX={
  shake(){app.classList.remove('shk');void app.offsetWidth;app.classList.add('shk')},
  flash(){const d=document.createElement('div');d.className='fxflash';app.appendChild(d);setTimeout(()=>d.remove(),900)},
  red(){const d=document.createElement('div');d.className='fxflash red';app.appendChild(d);setTimeout(()=>d.remove(),1400)},
  rain(on=1){fxLayer('rain',on,60,()=>`<i style="left:${Math.random()*100}%;animation-delay:${-Math.random()*1}s;animation-duration:${.5+Math.random()*.4}s"></i>`)},
  snow(on=1){fxLayer('snow',on,40,()=>`<i style="left:${Math.random()*100}%;animation-delay:${-Math.random()*8}s;animation-duration:${6+Math.random()*5}s"></i>`)},
  dust(on=1){fxLayer('dust',on,26,()=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${-Math.random()*9}s"></i>`)},
  storm(){FX.rain(1);FX.flash();SFX.thunder();FX.shake()},
  clear(){['rain','snow','dust'].forEach(k=>fxLayer(k,0))},
  crane(){const d=document.createElement('div');d.className='fxcrane';d.innerHTML='<svg viewBox="0 0 120 90"><path d="M8 58 L60 40 L112 30 L70 52 L84 80 L56 56 Z" fill="#f3efe4" stroke="#9a2f2f" stroke-width="2"/><path d="M60 40 L56 56 L70 52 Z" fill="#d9d2c0"/></svg>';app.appendChild(d);SFX.paper();setTimeout(()=>d.remove(),3200)},
  spark(){const d=document.createElement('div');d.className='fxspark';d.innerHTML=Array.from({length:18},(_,i)=>`<i style="--a:${i*20}deg;animation-delay:${Math.random()*.15}s"></i>`).join('');app.appendChild(d);setTimeout(()=>d.remove(),1300)},
  zoom(){bg.classList.remove('zm');void bg.offsetWidth;bg.classList.add('zm')},
  dark(on=1){app.classList.toggle('fxdark',!!on)},
  sepia(on=1){app.classList.toggle('fxsepia',!!on)}
};
function fxLayer(k,on,n,mk){let el=document.getElementById('fx-'+k);if(!on){el&&el.remove();return}if(el)return;el=document.createElement('div');el.id='fx-'+k;el.className='fxl '+k;el.innerHTML=Array.from({length:n},mk).join('');$('stage').appendChild(el)}

/* ---------- KONUŞMA ---------- */
let trVoice=null;const sy=window.speechSynthesis;
function loadV(){if(!sy)return;const vs=sy.getVoices();trVoice=vs.find(v=>/^tr/i.test(v.lang))||null}
if(sy){loadV();sy.onvoiceschanged=loadV}
let unlocked=false;
function unlock(){if(unlocked)return;unlocked=true;audio();AC&&AC.resume&&AC.resume();startAmb();if(sy){const u=new SpeechSynthesisUtterance(' ');u.volume=0;sy.speak(u)}}
function speak(text,who,onend){
  if(!sy||!settings.voice||(who==='n'&&!settings.narr)){return false}
  sy.cancel();
  const u=new SpeechSynthesisUtterance(text.replace(/[“”"«»]/g,''));u.lang='tr-TR';if(trVoice)u.voice=trVoice;
  const v=who==='me'?{p:s.me.pitch,r:1}:(CAST[who]&&CAST[who].v)||{p:1,r:1};u.pitch=v.p;u.rate=v.r*(settings.fast?1.15:1);
  u.onend=onend;u.onerror=onend;sy.speak(u);return true;
}
const hush=()=>{if(sy)sy.cancel()};

/* ---------- KARAKTER GÖRÜNÜMÜ ---------- */
function meOpts(m=s.me,old){
  const a={};if(m.acc==='gozluk')a.glasses='#1b1412';if(m.acc==='kupe')a.earrings='#c9a063';if(m.acc==='atki')a.scarf='#7cc4b4';a.lashes=1;if(old)a.old=1;
  return{skin:m.skin,hair:m.hair,hc:old?(m.hc>=5?m.hc:5):m.hc,eye:m.eye,cloth:m.cloth,acc:a};
}
function castOpts(id){if(id==='me')return meOpts();const c=CAST[id];if(!c||!c.o)return null;if(id==='ada')return{...c.o,hc:s.me.hc,skin:s.me.skin};return c.o}
const nameOf=id=>id==='me'?esc(s.name):id==='n'?'':TX(CAST[id]?.name||'');
const LET='A-Za-zÇĞİÖŞÜÂÎÛçğıöşüâîû';
const lowTr=t=>t.toLocaleLowerCase('tr');
function harm(nm,sf){
  const l=lowTr(nm),v=[...l].filter(c=>'aeıioöuüâîû'.includes(c)).pop()||'e',back='aıouâû'.includes(v),endV='aeıioöuü'.includes(l.slice(-1)),hard='çfhkpsşt'.includes(l.slice(-1));
  const V2=back?'a':'e',V4={a:'ı',ı:'ı',â:'ı',e:'i',i:'i',î:'i',o:'u',u:'u',û:'u',ö:'ü',ü:'ü'}[v]||'i';
  if(/^n?[ıiuü]n$/.test(sf))return(endV?'n':'')+V4+'n';
  if(/^n?[ıiuü]nla$|^n?[ıiuü]nle$/.test(sf))return(endV?'n':'')+V4+'nl'+V2;
  if(/^y?[ıiuü]$/.test(sf))return(endV?'y':'')+V4;
  if(/^y?[ae]$/.test(sf))return(endV?'y':'')+V2;
  if(/^y?l[ae]$/.test(sf))return(endV?'y':'')+'l'+V2;
  if(/^[dt][ae]n$/.test(sf))return(hard?'t':'d')+V2+'n';
  if(/^[dt][ae]$/.test(sf))return(hard?'t':'d')+V2;
  if(/^[dt][ae]ki$/.test(sf))return(hard?'t':'d')+V2+'ki';
  if(/^c[ıiuü]ğ[ıiuü]m$/.test(sf))return(hard?'ç':'c')+V4+'ğ'+V4+'m';
  return sf;
}
const REN=()=>{const m={};if(s.names.child&&s.names.child!=='Ada')m.Ada=s.names.child;if(s.names.cat&&s.names.cat!=='Tarçın')m['Tarçın']=s.names.cat;return m};
function TX(t){
  t=String(t);const m=REN();const ks=Object.keys(m);if(!ks.length)return t;
  const re=new RegExp(`(^|[^${LET}])(${ks.join('|')})(?:'([a-zçğıöşü]+))?(?![${LET}])`,'g');
  return t.replace(re,(a,pre,k,sf)=>pre+m[k]+(sf?"'"+harm(m[k],sf):''));
}
const fold=t=>lowTr(String(t)).replace(/[çğıöşüâîû]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i',û:'u'}[c])).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function matches(inp,ans){const f=fold(inp);if(!f)return false;const toks=f.split(' ');return ans.some(a=>{const g=fold(a);if(f.includes(g))return true;return g.length>=4&&toks.some(t=>lev(t,g)<=1||(t.length>=g.length&&lev(t.slice(0,g.length),g)<=1))})}

/* ---------- DOM ---------- */
const app=$('app'),bg=$('bg'),pL=$('pL'),pR=$('pR'),dlg=$('dlg'),dnm=$('dnm'),dtx=$('dtx'),chs=$('chs'),ov=$('ov'),hud=$('hud'),cv=$('cv'),act=$('act'),toastE=$('toast'),fade=$('fade');
WORLD.init(cv);WORLD.me=()=>s.me;WORLD.hasCat=()=>!!s.f.cat;

function setMode(m){app.dataset.mode=m}
function setBg(k){
  const el=document.createElement('div');el.className='bgl';el.innerHTML=`<svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice">${ART.BG[k]||ART.BG.city}</svg>`;
  bg.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));
  [...bg.children].slice(0,-1).forEach(c=>{c.classList.remove('on');setTimeout(()=>c.remove(),900)});
}
function toast(t){toastE.innerHTML=t;toastE.classList.add('on');clearTimeout(toastE._t);toastE._t=setTimeout(()=>toastE.classList.remove('on'),2600)}
function chips(list){list.forEach(([k,v],i)=>{const c=document.createElement('div');c.className='chipf'+(v<0?' neg':'');c.textContent=`${v>0?'+':''}${v} ${LBL[k]}`;c.style.animationDelay=i*.25+'s';app.appendChild(c);setTimeout(()=>c.remove(),2600+i*250)})}
function applyD(d){const out=[];for(const k in d||{}){const b=s.stats[k];s.stats[k]=clamp(b+d[k]);if(s.stats[k]!==b)out.push([k,s.stats[k]-b])}if(out.length){chips(out);renderHud()}}
function fadeTo(fn){fade.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>fade.classList.remove('on'),60)},380)}

/* ---------- HUD ---------- */
let curCh='',curAge=null;
function renderHud(){
  const w=app.dataset.mode==='world',r=app.dataset.mode==='room';
  hud.innerHTML=`<div class="hrow"><div class="hch">${esc(curCh)}${curAge?` · <b>${curAge} yaş</b>`:''}</div>
  <div class="hbtn">${s.f.taken&&s.clues.length?'<button data-h="nb">Defter</button>':''}${w?'<button data-h="map">Harita</button>':''}${w&&s.wmode==='case'&&s.clues.length>=3?'<button data-h="th">Teori</button>':''}<button data-h="menu" aria-label="Menü">☰</button></div></div>
  <div class="hst">${Object.keys(LBL).map(k=>`<div class="${k}">${LBL[k]}<i><u style="width:${s.stats[k]*10}%"></u></i></div>`).join('')}</div>
  ${w&&s.wmode==='case'?`<div class="hgoal">${Array.from({length:Math.max(0,s.days)},()=>'<span class="dp"></span>').join('')}${s.days?` ${s.days} gün kaldı`:'Gün kalmadı. Emniyet\'e git, teorini kur.'}</div>`:''}
  ${w&&s.wmode==='meet'?`<div class="hgoal">${esc(SC.w_meet.goal)}</div>`:''}
  ${w&&s.wmode==='period'?`<div class="hgoal">${STORY.periodList(s.per).length} hikâye bekliyor · ${s.solved} dava çözüldü${s.turna?` · Turna ${s.turna}/7`:''} · hazır olunca Ev</div>`:''}
  ${r?`<div class="hgoal">İnceleme hakkı: ${room.left} · ${room.picked.length} not</div>`:''}`;
}
hud.addEventListener('click',e=>{const h=e.target.closest('[data-h]')?.dataset.h;if(!h)return;unlock();SFX.tap();
  if(h==='menu')menu();if(h==='nb')notebook();if(h==='map')fastTravel();if(h==='th')theory()});

/* ---------- SAHNE AKIŞI ---------- */
let Q=[],qi=0,afterQ=null,wait=false,typing=null,full='',talkWho=null,slotL=null,slotR=null,meSpoke=false;
function goScene(id){
  while(SC[id]&&SC[id].route)id=SC[id].route();
  if(id==='_world'){return enterWorld(s.wmode)}
  s.scene=id;save();
  const sc=SC[id];
  if(!sc){console.error('sahne yok',id);return}
  if(sc.world==='period'){s.per=sc.per;return enterWorld('period',true)}
  if(sc.world)return enterWorld(sc.world,true);
  if(sc.room)return enterRoom(sc);
  if(sc.special==='end')return ending();
  showVN(sc);
}
const val=v=>typeof v==='function'?v():v;
function showVN(sc){
  WORLD.stop();setMode('vn');act.classList.remove('on');
  const ch=val(sc.ch)||'',age=val(sc.age);
  if(age)s.age=age;curAge=s.age;
  setBg(val(sc.bg)||'city');pL.className='pt0';pR.className='pt0';slotL=slotR=null;meSpoke=false;chs.innerHTML='';dtx.textContent='';dnm.textContent='';dlg.classList.remove('nar');
  const chap=ch.split(' · ')[0];const prevChap=curCh.split(' · ')[0];curCh=ch;renderHud();
  FX.clear();FX.dark(0);FX.sepia(0);if(sc.fx)[].concat(val(sc.fx)).forEach(f=>FX[f]&&FX[f](1));
  const run=()=>runBeats(sc.beats(),()=>{if(sc.c)showChoices(sc.c());else if(s.wmode==='period')fadeTo(()=>enterWorld('period'));else if(s.wmode)afterLocation();});
  if(/^Bölüm|^Önsöz|^Dava|^Turna|^Hayat|dosyası$/.test(chap)&&chap!==prevChap){chapterCard(chap,ch.split(' · ')[1]||'',age,run)}else run();
}
function chapterCard(t,sub,age,cb){
  ov.innerHTML=`<div class="chap"><div class="cn">${esc(TX(t))}</div><div class="cs2">${esc(TX(sub))}</div>${age?`<div class="ca">${age} yaş</div>`:''}</div>`;ov.classList.add('on');
  let done=false;const go=()=>{if(done)return;done=true;ov.classList.remove('on');ov.innerHTML='';cb()};
  ov.onclick=()=>{unlock();go()};setTimeout(go,2200);
}
function runBeats(arr,done){Q=arr.slice();qi=0;afterQ=done;next()}
function next(){
  wait=false;
  if(qi>=Q.length){const f=afterQ;afterQ=null;f&&f();return}
  const b=Q[qi++];
  if(typeof b==='function'){Q.splice(qi,0,...b());return next()}
  if(Array.isArray(b))return say(b[0],b[1]);
  if(b.bg){setBg(b.bg);return next()}
  if(b.sfx){SFX[b.sfx]&&SFX[b.sfx]();return next()}
  if(b.fx){[].concat(b.fx).forEach(f=>{const[k,v]=f.split(':');FX[k]&&FX[k](v==='0'?0:1)});return next()}
  if(b.f){b.f();return next()}
  if(b.ask)return showAsk(b.ask);
  if(b.obs)return showObs(b.obs);
  next();
}
function setSlot(el,id,active){
  const o=castOpts(id);if(!o){el.className='pt0';return}
  if(el.dataset.id!==id){el.innerHTML=ART.portrait(o,id);el.dataset.id=id;el.classList.remove('in');void el.offsetWidth;el.classList.add('in')}
  el.classList.remove('pt0');el.classList.add('on');el.classList.toggle('dim',!active);
}
function say(who,text){
  if(who==='me')meSpoke=true;
  if(who&&who!=='n'&&who!=='me')slotR=who;
  if(slotR)setSlot(pR,slotR,who===slotR);else pR.className='pt0';
  if(meSpoke)setSlot(pL,'me',who==='me');else pL.className='pt0';
  if(who==='n'){pL.classList.add('dim');pR.classList.add('dim')}
  dlg.classList.toggle('nar',who==='n');dlg.classList.toggle('mine',who==='me');
  dnm.textContent=nameOf(who);
  text=TX(text);full=text;dtx.textContent='';let i=0;
  const el=who==='me'?pL:pR;[pL,pR].forEach(p=>p.classList.remove('talk'));
  const voiced=speak(text,who,()=>{el.classList.remove('talk')});
  if(who!=='n')el.classList.add('talk');
  clearInterval(typing);
  const spd=settings.fast?10:24;
  typing=setInterval(()=>{i+=2;dtx.textContent=full.slice(0,i);if(!voiced&&i%6===0)SFX.tap();if(i>=full.length){clearInterval(typing);typing=null;if(!voiced)el.classList.remove('talk');wait=true;dlg.classList.add('ready')}},spd);
  dlg.classList.remove('ready');wait=false;
}
function advance(){
  if(chs.children.length)return;
  if(typing){clearInterval(typing);typing=null;dtx.textContent=full;wait=true;dlg.classList.add('ready');return}
  if(wait){hush();[pL,pR].forEach(p=>p.classList.remove('talk'));next()}
}
$('stage').addEventListener('click',e=>{if(app.dataset.mode!=='vn'||ov.classList.contains('on'))return;if(e.target.closest('#chs,#hud'))return;unlock();advance()});

function showChoices(list){
  wait=false;chs.innerHTML=list.map((c,i)=>`<button class="ch ${c.pri?'pri':''}" data-c="${i}" style="animation-delay:${i*.08}s">${TX(c.t)}${c.s?`<small>${TX(c.s)}</small>`:''}</button>`).join('');
  chs.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;unlock();SFX.tap();const c=list[+b.dataset.c];chs.innerHTML='';choose(c)};
}
function choose(c){
  prev=JSON.stringify(s);hush();
  if(c.f)c.f();applyD(c.d);save();
  const go=val(c.go);
  if(c.r){const r=typeof c.r==='string'?[['n',c.r]]:c.r;runBeats(r,()=>goScene(go))}else goScene(go);
}

/* ---------- SERBEST METİN ---------- */
function showAsk(a){window.__ask=a;
  wait=false;if(a.who){slotR=a.who;setSlot(pR,a.who,true)}
  const q=TX(val(a.q));
  ov.innerHTML=`<div class="card paper ask"><div class="ptag">${a.ans?'Senin cevabın':'Sen yaz'}</div><p>${esc(q)}</p>${a.hint?`<p class="sm">${esc(TX(val(a.hint)))}</p>`:''}
  <input class="inp" id="askI" maxlength="${a.store?18:80}" autocomplete="off" autocapitalize="${a.store?'words':'sentences'}" placeholder="${esc(a.ph||'Yaz…')}" value="${esc(a.def&&!a.store?'':'')}">
  <button class="btn pri" data-o="ok">${a.ans?'Söyle':'Tamam'}</button></div>`;
  ov.classList.add('on');speak(q,'n');
  const I=ov.querySelector('#askI');setTimeout(()=>{try{I.focus()}catch(e){}},250);
  const done=()=>{let v=I.value.trim().replace(/\s+/g,' ');hush();
    if(a.store){if(!v)v=a.def||'';if(!v)return;v=v.charAt(0).toLocaleUpperCase('tr')+v.slice(1);s.names[a.store]=v.slice(0,18)}
    if(a.keep){if(!v&&!a.ans)return;s.notes[a.keep]=v}
    let add=[];
    if(a.ans){if(!v)return;const ok=matches(v,a.ans);
      if(ok){SFX.win();FX.spark();if(a.okD)applyD(a.okD);a.okF&&a.okF();add=val(a.ok)||[]}
      else{SFX.fail();FX.shake();if(a.noD)applyD(a.noD);a.noF&&a.noF();add=val(a.no)||[]}}
    else{SFX.chime();add=(typeof a.then==='function'?a.then(v):a.then)||[]}
    save();ov.classList.remove('on');ov.innerHTML='';Q.splice(qi,0,...add);next()};
  ov.onclick=e=>{if(e.target.closest('[data-o=ok]')){unlock();done()}};
  I.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();done()}};
}

/* ---------- GÖZLEM (metne dokunma) ---------- */
let obs=null;
function showObs(def){
  obs={def,sel:[],hint:false};
  if(def.who){slotR=def.who;setSlot(pR,def.who,true)}
  renderObs();
}
const taps=d=>d.taps+(s.stats.sezgi>=7?1:0);
function renderObs(){
  const d=obs.def,n=taps(d);
  const txt=TX(d.x()).replace(/\{(\w+)\|([^}]+)\}/g,(m,k,t)=>`<span role="button" tabindex="0" class="dd ${obs.sel.includes(k)?'on':''} ${obs.hk===k?'hint':''}" data-d="${k}">${t}</span>`);
  ov.innerHTML=`<div class="card paper"><div class="ptag">Gözlem</div>${txt.split(/\n\s*\n/).map(p=>`<p>${p}</p>`).join('')}
  <div class="obar"><span>Seçilen ${obs.sel.length}/${n}</span>${s.stats.sezgi>=4&&!obs.hint?'<button class="sb" data-o="hint">Sezgine güven</button>':''}</div>
  <button class="btn pri" data-o="done" ${obs.sel.length?'':'disabled'}>Gözlemi bitir</button></div>`;
  ov.classList.add('on');
  ov.onclick=e=>{
    const t=e.target.closest('[data-d],[data-o]');if(!t)return;unlock();
    if(t.dataset.d){const k=t.dataset.d;if(obs.sel.includes(k))obs.sel=obs.sel.filter(x=>x!==k);else if(obs.sel.length<n){obs.sel.push(k);SFX.tap()}else return;return renderObs()}
    if(t.dataset.o==='hint'){const all=[...d.x().matchAll(/\{(\w+)\|/g)].map(m=>m[1]);obs.hint=true;obs.hk=all.find(k=>IT[k].key&&!obs.sel.includes(k));renderObs();return}
    if(t.dataset.o==='done')obsDone();
  };
}
function scoreSel(sel,all){
  const keys=sel.filter(k=>IT[k].key),miss=all.filter(k=>IT[k].key&&!sel.includes(k));
  s.hit+=keys.length;s.miss+=sel.length-keys.length;s.f.lastKeys=keys.length;
  let g=0;if(keys.length>=2)g++;if(keys.length===sel.length&&keys.length>=2)g++;
  if(keys.length)SFX.chime();
  applyD({sezgi:g});return{keys,miss};
}
function obsDone(){
  const d=obs.def,all=[...d.x().matchAll(/\{(\w+)\|/g)].map(m=>m[1]);
  const{keys,miss}=scoreSel(obs.sel,all);d.done&&d.done(keys.length);
  let h;
  if(d.reveal){h=`<h2>Ne gördün?</h2><ul class="res">${obs.sel.map(k=>`<li class="${IT[k].key?'ok':'no'}"><b>${IT[k].key?'Önemliydi':'Yanıltıcı'}</b>${IT[k].why}</li>`).join('')}${miss.map(k=>`<li class="ms"><b>Kaçırdığın</b>${IT[k].why}</li>`).join('')}</ul><p class="sm">Gerçek ipuçları sezgini besler. Sezgi 4'te "Sezgine güven" açılır; 7'de her gözlemde bir hakkın daha olur ve olay yerlerinde daha uzağı görürsün.</p>`}
  else{obs.sel.forEach(k=>{if(!s.clues.includes(k))s.clues.push(k)});h=notesCard(obs.sel,keys.length)}
  save();
  ov.innerHTML=`<div class="card">${h}<button class="btn pri" data-o="go">Devam</button></div>`;
  ov.onclick=e=>{if(!e.target.closest('[data-o=go]'))return;ov.classList.remove('on');ov.innerHTML='';obs=null;renderHud();next()};
}
const notesCard=(sel,k)=>`<h2>Deftere geçti</h2>${sel.map(x=>`<div class="note"><span>${IT[x].n}<em>${IT[x].w}</em></span></div>`).join('')||'<p class="sm">Hiçbir şey not etmedin.</p>'}<p class="sm">İçgüdün: bu notlardan <b>${k}</b> tanesi davayı ilerletecek. Hangileri olduğunu sen bulacaksın.</p>`;

/* ---------- AÇIK DÜNYA ---------- */
const CITY={
 deniz:[1330,1380,'Kuzguncuk · Deniz\'in şantiyesi'],kaan:[880,1960,'Karaköy · Meyhane'],ev:[760,1760,'Ev · Cihangir'],
 yali:[975,330,'Leyla\'nın yalısı'],bekci:[935,445,'Nail Efendi\'nin kulübesi'],meltem:[1700,2280,'Meltem · Moda'],galeri:[720,1990,'Galeri Tan'],cem:[1480,330,'Cem · Beykoz'],cemL:[60,1700,'Silivri Cezaevi'],emniyet:[380,2310,'Emniyet · Vatan'],
 simit:[930,2035,'Simitçi'],kedi:[1400,1450,'Bir kedi'],balik:[590,2120,'Balıkçı'],muzik:[1820,2320,'Sokak müzisyeni'],yankesici:[1500,2195,'İskele kalabalığı']
};
Object.values(CITY).forEach(c=>{c[0]*=1.5;c[1]*=1.5});
const ENC=['simit','kedi','balik','muzik','yankesici'];
function citySpots(){
  const out=[];const add=(id,kind,extra={})=>{const c=CITY[id];out.push({id,kind,x:c[0],y:c[1],label:c[2],...extra})};
  Object.entries(WORLD.PIERS).forEach(([id,p])=>out.push({id,kind:'ferry',x:p[0],y:p[1],label:'Vapur → '+WORLD.PIERS[WORLD.FERRY[id]][2]}));
  ENC.forEach(id=>{if(!s.enc[id])add(id,'enc')});
  if(s.wmode==='meet'){add('deniz','loc',{goal:1,glow:1});add('kaan','loc',{goal:1,glow:1});add('ev','loc',{goal:1,glow:1,label:'Ev · kendine zaman ayır'})}
  if(s.wmode==='period'){
    STORY.periodList(s.per).forEach(x=>out.push({id:x.id,kind:'story',x:x.at[0],y:x.at[1],label:x.t,goal:1,glow:1,tag:x.kind}));
    out.push({id:'ev',kind:'loc',x:CITY.ev[0],y:CITY.ev[1],label:'Ev · yılları ilerlet',goal:1,glow:1});
  }
  if(s.wmode==='case'){
    const L=s.f.late;
    const lo=(id,lab)=>add(id,'loc',{goal:1,glow:1,done:!!s.visits[id.replace('L','')],label:(lab||CITY[id][2])+(s.visits[id.replace('L','')]?' ✓':'')});
    if(!L){lo('yali');lo('bekci')}
    lo('meltem');lo('galeri',L?'Bora\'nın atölyesi':null);lo(L?'cemL':'cem');
    add('emniyet','loc',{goal:1,glow:1,label:'Emniyet · Murat'});add('ev','loc',{glow:1});
  }
  return out;
}
let nearCur=null;
function enterWorld(mode,first){
  if(first&&s.wmode!==mode)s.wpos=null;
  s.wmode=mode;save();
  const sc=mode==='meet'?SC.w_meet:mode==='period'?STORY.PERIODS[s.per]:SC.w_case;curCh=val(sc.ch);if(sc.age)s.age=val(sc.age);curAge=s.age;FX.clear();FX.dark(0);FX.sepia(0);
  setMode('world');ov.classList.remove('on');ov.innerHTML='';chs.innerHTML='';hush();
  WORLD.spots=citySpots;
  const pos=s.wpos||(mode==='case'?[570,3525]:[1140,2700]);
  WORLD.start('city',{x:pos[0],y:pos[1],night:mode==='case'?.5:mode==='period'?sc.night:.18});
  WORLD.onNear(sp=>{nearCur=sp;if(!sp){act.classList.remove('on');return}
    act.innerHTML=sp.kind==='ferry'?`⛴ ${esc(sp.label)}`:sp.kind==='story'?`${sp.tag==='turna'?'🕊':sp.tag==='dava'?'🔎':'♥'} ${esc(TX(sp.label))}`:sp.kind==='enc'?`Yaklaş: ${esc(sp.label)}`:`Gir: ${esc(sp.label.replace(' ✓',''))}`;act.classList.add('on')});
  renderHud();
  if(first&&mode==='period'){const n=STORY.periodList(s.per).length;setTimeout(()=>sheet(sc.ch,`${sc.intro}<br><br><b>${n} hikâye</b> haritada seni bekliyor: 🔎 davalar, ♥ hayatın, 🕊 Turna. En az ikisini yaşa, sonra Ev'e dönüp yılları ilerlet. Daha büyük şehirde vapurla Adalar'a da gidebilirsin.`,[['Şehre çık',null]]),300)}
  else if(first)toast(mode==='meet'?'Sürükleyerek yürü ya da gideceğin yere dokun. Vapur iskelelerinden karşıya geçebilirsin.':'Şehir gece. Turuncu noktalar davanın durakları; her giriş bir gün.');
  clearInterval(enterWorld._t);enterWorld._t=setInterval(()=>{if(app.dataset.mode==='world'){const p=WORLD.pos();s.wpos=[p.x,p.y];save()}},4000);
}
function leaveWorld(){const p=WORLD.pos();s.wpos=[p.x,p.y];WORLD.stop();act.classList.remove('on');save()}
act.addEventListener('click',()=>{unlock();const sp=nearCur;if(!sp)return;SFX.tap();
  if(app.dataset.mode==='room')return inspect(sp);
  if(sp.kind==='ferry'){act.classList.remove('on');SFX.horn();WORLD.sail(sp.id,()=>toast(WORLD.PIERS[WORLD.FERRY[sp.id]][2]+' iskelesi'));return}
  if(sp.kind==='enc'){s.enc[sp.id]=1;leaveWorld();return fadeTo(()=>goScene('e_'+sp.id))}
  if(sp.kind==='story'){const x=STORY.periodList(s.per).find(y=>y.id===sp.id);return sheet(TX(x.t),TX(x.tease),[['Başla',()=>{prev=JSON.stringify(s);s.done[x.id]=s.per;leaveWorld();fadeTo(()=>goScene(x.id))}],['Sonra',null]])}
  if(s.wmode==='period'&&sp.id==='ev'){const did=Object.values(s.done).filter(v=>v===s.per).length,left=STORY.periodList(s.per).length,P=STORY.PERIODS[s.per];
    if(did<2&&left>0)return sheet('Ev',`Bu dönemde ${did} hikâye yaşadın. Yılları ilerletmeden önce en az ${2-did} tane daha yaşa.`,[['Şehre dön',null]]);
    return sheet('Yıllar geçsin mi?',left?`Haritada ${left} hikâye daha var. Şimdi ilerlersen bazıları geride kalır.`:'Bu dönemin bütün hikâyelerini yaşadın.',[['Evet, ilerle',()=>{prev=JSON.stringify(s);s.wmode=null;s.wpos=null;leaveWorld();fadeTo(()=>goScene(P.next))}],['Biraz daha kal',null]])}
  if(s.wmode==='meet'){
    const m={deniz:['Deniz\'le buluş','Bu yol bir restorasyon mimarına çıkıyor.',()=>{s.partner='deniz'},'c2d'],kaan:['Alen\'in meyhanesine gir','Bu yol bir gazeteciye çıkıyor.',()=>{s.partner='kaan'},'c2k'],ev:['Kimseyi arama','Önce kendi hayatın. Bu yol seni yalnız ama özgür bırakır.',()=>{s.partner=null;applyD({kariyer:1})},'c2n']}[sp.id];
    return sheet(m[0],m[1],[[ 'Evet, bu yol',()=>{prev=JSON.stringify(s);m[2]();s.wpos=null;s.wmode=null;leaveWorld();s.wmode=null;fadeTo(()=>goScene(m[3]))}],['Biraz daha dolaş',null]]);
  }
  if(sp.id==='ev'){if(!s.f.rest){s.f.rest=1;applyD({huzur:1});toast(fam()?'Evde bir saat. Bir sarılma, bir çay. Dosya kapıda bekliyor.':'Evde bir saat; sessizlik iyi geldi.')}else toast('Ev sessiz. Dava bekliyor.');return}
  if(sp.id==='emniyet'){
    const o=[];if(!s.visits.dosya&&s.days>0)o.push(['Murat\'ın dosyasını incele (1 gün)',()=>visit('dosya')]);
    else if(s.days>0)o.push(['Dosyaya yeniden bak (1 gün)',()=>visit('dosya')]);
    if(s.clues.length>=3)o.push(['Teorini kur',()=>theory()]);o.push(['Vazgeç',null]);
    return sheet('Emniyet · Vatan',s.fails>=2?'Murat: "Bir şeyi atlıyoruz. Bu davanın açılmasını en çok kim istedi, ve neden?"':'Murat çakmağını çeviriyor. "Ne buldun?"',o);
  }
  const id=sp.id==='cemL'?'cem':sp.id;
  if(s.days<=0)return toast('Gün kalmadı. Emniyet\'e git, teorini kur.');
  sheet(sp.label.replace(' ✓',''),s.visits[id]?'Buraya daha önce geldin. Yeniden bakmak bir gün daha sürer.':'Bir gün harcanacak.',[['Git',()=>visit(id)],['Vazgeç',null]]);
});
const fam=()=>!!(s.partner||s.f.child);
function visit(id){prev=JSON.stringify(s);s.days--;s.visits[id]=(s.visits[id]||0)+1;s.vc++;s.f.rest=0;leaveWorld();fadeTo(()=>goScene('L_'+id))}
function afterLocation(){
  let nx=null;
  if(s.vc>=2&&s.f.child&&!s.f.e1){s.f.e1=1;nx='ev1'}
  else if(s.vc>=3&&s.partner&&!s.f.e2){s.f.e2=1;nx='ev2'}
  fadeTo(()=>nx?goScene(nx):enterWorld('case'));
}
function fastTravel(){
  const list=citySpots().filter(x=>x.kind==='loc'||x.kind==='enc'||x.kind==='story').map(x=>({...x,label:TX(x.label)}));
  sheet('Taksi çağır','Nereye? (Taksi ücretsiz; zaman sadece bir yere girince geçer.)',list.map(x=>[x.label,()=>fadeTo(()=>{WORLD.teleport(x.x,x.y+40);toast(x.label.replace(' ✓',''))})]).concat([['Vazgeç',null]]));
}

/* ---------- ODA KEŞFİ ---------- */
let room=null;
function enterRoom(sc){
  const R=WORLD.ROOMS[sc.room];curCh=val(sc.ch);curAge=s.age;
  room={id:sc.room,left:3+(s.stats.sezgi>=7?1:0),picked:[],hint:null};
  setMode('room');ov.classList.remove('on');chs.innerHTML='';hush();
  const vr=()=>80+s.stats.sezgi*16;
  WORLD.spots=()=>R.spots.map(([id,x,y,label])=>({id,x,y,label,kind:'clue',vr:vr(),vis:d=>d<vr(),taken:room.picked.includes(id),hint:room.hint===id,r:52}));
  WORLD.start('room',{room:sc.room,night:.35});
  WORLD.onNear(sp=>{nearCur=sp;if(!sp){act.classList.remove('on');return}act.innerHTML=`🔍 İncele: ${esc(sp.label)}`;act.classList.add('on')});
  renderHud();
  $('rbar').innerHTML=`${s.stats.sezgi>=4?'<button data-r="hint">Sezgine güven</button>':''}<button data-r="out">Odadan çık</button>`;
  sheet(curCh,val(sc.intro),[['Başla',null]]);
}
$('rbar').addEventListener('click',e=>{const r=e.target.closest('[data-r]')?.dataset.r;if(!r)return;unlock();
  if(r==='hint'){const R=WORLD.ROOMS[room.id],p=WORLD.pos();const ks=R.spots.filter(x=>IT[x[0]].key&&!room.picked.includes(x[0])).sort((a,b)=>Math.hypot(a[1]-p.x,a[2]-p.y)-Math.hypot(b[1]-p.x,b[2]-p.y));if(ks[0]){room.hint=ks[0][0];toast('İçinden bir ses: "'+ks[0][3]+'" tarafına bir daha bak.')}e.target.remove();return}
  if(r==='out')sheet('Odadan çıkılsın mı?',room.left?`Daha ${room.left} inceleme hakkın var.`:'Defterin hazır.',[['Çık',roomDone],['Kal',null]]);
});
function inspect(sp){
  const it=IT[sp.id],taken=room.picked.includes(sp.id);
  sheet(sp.label,it.n,taken?[['Tamam',null]]:room.left?[[`Deftere ekle (${room.left} hak)`,()=>{room.picked.push(sp.id);room.left--;SFX.tap();renderHud();if(!room.left)setTimeout(()=>sheet('İnceleme hakkın bitti','Gördüklerini defterine geçirdin.',[['Odadan çık',roomDone]]),300)}],['Önemsiz, bırak',null]]:[['Hakkın kalmadı',null]]);
}
function roomDone(){
  const R=WORLD.ROOMS[room.id];const{keys}=scoreSel(room.picked,R.spots.map(x=>x[0]));
  room.picked.forEach(k=>{if(!s.clues.includes(k))s.clues.push(k)});save();
  WORLD.stop();act.classList.remove('on');setMode('vn');setBg(room.id==='yali'?'yali':'city');pL.className=pR.className='pt0';dtx.textContent='';dnm.textContent='';
  ov.innerHTML=`<div class="card">${notesCard(room.picked,keys.length)}<button class="btn pri" data-o="go">Devam</button></div>`;ov.classList.add('on');
  ov.onclick=e=>{if(!e.target.closest('[data-o=go]'))return;ov.classList.remove('on');ov.innerHTML='';afterLocation()};
}

/* ---------- SAYFALAR: sheet, defter, teori, menü ---------- */
function sheet(title,body,btns){
  const d=document.createElement('div');d.className='sheet';WORLD.lock(true);
  d.innerHTML=`<div class="sh"><h2>${esc(title)}</h2>${body?`<p>${body}</p>`:''}<div class="sbtns">${btns.map((b,i)=>`<button class="btn ${i===0?'pri':''}" data-i="${i}">${esc(b[0])}</button>`).join('')}</div></div>`;
  d.onclick=e=>{const b=e.target.closest('[data-i]');if(!b&&e.target!==d)return;unlock();d.remove();WORLD.lock(false);const f=b&&btns[+b.dataset.i][1];f&&f()};
  app.appendChild(d);
}
function notesHtml(pick,th){
  const star=s.fails>=3?(s.clues.find(k=>IT[k].key&&IT[k].p)||s.clues.find(k=>IT[k].key)):null;
  return s.clues.map(k=>`<label class="note ${k===star?'star':''}">${pick?`<input type="checkbox" data-e="${k}" ${th.ev.includes(k)?'checked':''}>`:''}<span>${IT[k].n}<em>${IT[k].w}${k===star?' · Murat bunu işaretlemiş':''}</em></span></label>`).join('');
}
function notebook(){
  const d=document.createElement('div');d.className='sheet';WORLD.lock(true);
  d.innerHTML=`<div class="sh tall"><h2>Defter</h2><p class="sm">${s.clues.length} not. Hepsi önemli değil.</p>${notesHtml(false)}<div class="sbtns"><button class="btn pri">Kapat</button></div></div>`;
  d.onclick=e=>{if(e.target===d||e.target.closest('.btn')){d.remove();WORLD.lock(false)}};app.appendChild(d);
}
let th={sus:null,mot:null,ev:[]};
function theory(){
  const d=document.createElement('div');d.className='sheet';WORLD.lock(true);
  const r=()=>{const ok=th.sus&&(th.sus==='intihar'||(th.mot&&th.ev.length===3));
    d.innerHTML=`<div class="sh tall"><h2>Savcıya ne götürüyorsun?</h2><p class="sm">Bir şüpheli, bir sebep ve tam üç kanıt.</p>
    <div class="grp">Şüpheli</div><div class="opt">${SUS.map(([k,t])=>`<button data-sus="${k}" class="${th.sus===k?'on':''}">${t}</button>`).join('')}</div>
    <div class="grp">Sebep</div><div class="opt">${MOT.map(([k,t])=>`<button data-mot="${k}" class="${th.mot===k?'on':''}">${t}</button>`).join('')}</div>
    <div class="grp">Kanıtlar · ${th.ev.length}/3</div>${notesHtml(true,th)}
    <div class="sbtns"><button class="btn pri" data-a="judge" ${ok?'':'disabled'}>Savcıya götür</button><button class="btn" data-a="x">Henüz değil</button></div></div>`};
  r();
  d.onclick=e=>{const t=e.target.closest('[data-sus],[data-mot],[data-e],[data-a]');if(!t){if(e.target===d){d.remove();WORLD.lock(false)}return}
    if(t.dataset.sus)th.sus=t.dataset.sus;
    if(t.dataset.mot)th.mot=t.dataset.mot;
    if(t.dataset.e){e.preventDefault();const k=t.dataset.e;if(th.ev.includes(k))th.ev=th.ev.filter(x=>x!==k);else if(th.ev.length<3)th.ev.push(k)}
    if(t.dataset.a==='x'){d.remove();WORLD.lock(false);return}
    if(t.dataset.a==='judge'){d.remove();WORLD.lock(false);return judge()}
    r();
  };
  app.appendChild(d);
}
function judge(){
  prev=JSON.stringify(s);
  const keys=th.ev.filter(k=>IT[k].key).length,pres=th.ev.some(k=>IT[k].p);
  if(th.sus==='meltem'&&th.mot==='sigorta'&&keys===3&&pres){th={sus:null,mot:null,ev:[]};SFX.win();leaveWorld();s.wmode=null;s.wpos=null;return fadeTo(()=>goScene('win'))}
  let t;
  if(th.sus==='meltem'){t=th.mot!=='sigorta'?`${MOT.find(m=>m[0]===th.mot)[1]}? Savcı bunu zayıf buldu. Kız kardeşler kavga eder, öldürmez, dedi. Meltem'in avukatı gülümseyerek dosyayı kapattı.`:keys<3?'Kanıtlarından bazıları hiçbir şey kanıtlamıyor. Avukat onları birer birer, kibarca dağıttı. Geriye bir his kaldı. His kanıt değildir.':'Bir cinayeti ve bir sebebi kanıtladın. Ama Meltem\'i o gece o terasa koyan tek bir şey yok elimizde. Avukatı tek cümle kurdu: "Müvekkilim Kadıköy\'deydi."'}
  else if(th.sus==='cem'){s.wrong++;t=`${s.f.late?'Cem\'in tutukluluğu uzatıldı.':'Cem Tan\'ı tutukladık.'} Sonra komşu kamerası onun 22:15'te çıktığını gösterdi; ölüm saatiyle uyuşmuyor. Kızı adliye koridorunda bana öyle bir baktı ki… Teorin çöktü.`}
  else if(th.sus==='bora'){s.wrong++;t='Bora\'nın sahte ekspertizleri ortaya çıktı, dolandırıcılıktan yargılanacak. Ama o gece Beyoğlu\'nda, evli bir adamın yanındaymış. Sessizliği bir ilişkiyi koruyordu, bir cinayeti değil.'}
  else if(th.sus==='kol')t='Koleksiyoner o hafta Londra\'daymış. "Pişman olacaksın" bir tablo pazarlığının cümlesiymiş.';
  else t='İntihar mı? Kolundaki morlukları gördün mü? Sen bile inanmıyorsun buna.';
  s.fails++;s.days+=2;applyD(fam()?{huzur:-1,bag:-1}:{huzur:-1});th={sus:null,mot:null,ev:[]};SFX.fail();save();
  leaveWorld();
  const fake={ch:'Leyla Tan dosyası · Çöken teori',bg:'office',beats:()=>[['murat',t],['murat','Dava seni bırakmıyor. Sana iki gün daha veriyorum.'],...(s.fails>=2?[['murat','Bir şeyi atlıyoruz. Bu davanın açılmasını en çok kim istedi, ve neden?']]:[]),...(s.fails>=3?[['n','Murat defterindeki bir notun yanına kalemle bir yıldız koyuyor.']]:[])]};
  SC._fail=fake;s.scene='_fail';fadeTo(()=>showVN({...fake,c:()=>[{t:'Şehre dön',pri:1,go:'_world'}]}));
}

function menu(){
  const d=document.createElement('div');d.className='sheet';WORLD.lock(true);
  const r=()=>{d.innerHTML=`<div class="sh"><h2>Menü</h2>
  <label class="tg"><input type="checkbox" data-s="voice" ${settings.voice?'checked':''}> Karakter sesleri</label>
  <label class="tg"><input type="checkbox" data-s="narr" ${settings.narr?'checked':''}> Anlatıcı sesi</label>
  <label class="tg"><input type="checkbox" data-s="music" ${settings.music?'checked':''}> Ortam müziği</label>
  <label class="tg"><input type="checkbox" data-s="fast" ${settings.fast?'checked':''}> Hızlı metin</label>
  <div class="sbtns">${prev?'<button class="btn" data-m="undo">Son seçimi geri al</button>':''}<button class="btn" data-m="title">Başlık ekranı</button><button class="btn" data-m="new">Yeni bir hayat</button><button class="btn pri" data-m="x">Devam et</button></div></div>`};
  r();
  d.onchange=e=>{const k=e.target.dataset.s;if(!k)return;settings[k]=e.target.checked?1:0;saveSet();if(k==='music'){settings.music?startAmb():stopAmb()}if(k==='voice'&&!settings.voice)hush()};
  d.onclick=e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(!m&&e.target!==d)return;d.remove();WORLD.lock(false);
    if(m==='undo'){setS(JSON.parse(prev));prev=null;hush();s.scene.startsWith('_')||/^P\d$/.test(s.scene)?enterWorld(s.wmode||'case'):goScene(s.scene)}
    if(m==='title'){hush();WORLD.stop();title()}
    if(m==='new'){hush();WORLD.stop();creator(true)}};
  app.appendChild(d);
}

/* ---------- SON ---------- */
const ENDS=[
['Görmeyi Seçen',()=>s.stats.sezgi>=8&&s.stats.bag>=6,'En nadir son. Hem odadaki değişikliği hem odadaki insanı gördün.'],
['Geç Kalan Adalet',()=>s.f.late&&s.wrong,'Davaya geç girdin ve bir kez daha yanıldın. Doğruyu buldun, ama bedelini başkaları da ödedi.'],
['Yalnız Dedektif',()=>s.stats.kariyer>=8&&s.stats.bag<=4,'Herkesin davasını çözdün. Kendi evinin kapısını ise çoğu gece dışarıdan açtın.'],
['Eve Dönen',()=>s.stats.bag>=7&&s.stats.huzur>=5,'Sezgini bir silah gibi değil, bir lamba gibi taşıdın.'],
['Herkesi Okuyan',()=>s.stats.huzur<=2,'Herkesi okudun. Kendi sayfanı en son, belki de hiç açmadın.'],
['Sıradan Bir Mucize',()=>1,'Ne kahraman ne kurban; dikkatli, sevilen, yer yer yanılan bir hayat.']];
function ending(){
  WORLD.stop();setMode('end');hush();act.classList.remove('on');FX.clear();FX.dark(0);FX.sepia(0);
  const e=ENDS.find(x=>x[1]()),k=s.stats,L=[];
  L.push(k.kariyer>=8?'Adın, davranış analizi denince akla gelen ilk isim. Öğrencilerin seni "odaya girip çıkan kadın" diye anlatıyor.':k.kariyer>=5?'İşinde saygı duyulan, sessiz bir uzmansın; ses çıkarmadan çok şeyi değiştirdin.':'Kariyerin hiçbir zaman hayatının merkezinde olmadı; olmasını da istemedin belki.');
  if(s.partner==='deniz')L.push(s.f.ayv?'Ayvalık\'ta, penceresi denize bakan odada birlikte yaşlanıyorsunuz. Deniz artık kirişleri değil, günleri onarıyor.':s.f.dist?'Deniz\'le aranızda yıllarca bir köprü vardı. Köprüler ayakta kalır, ama üzerinde hep rüzgâr eser.':s.f.sevim?'Sevim Hanım son yıllarını sizin evde, seni "Gülten" diye çağırarak geçirdi. Bunu hiç düzeltmedin.':'Deniz\'le hayatınız, onun restore ettiği evler gibi: eski, sağlam, yer yer yenilenmiş.');
  else if(s.partner==='kaan')L.push(s.f.divorced?'Alen\'le yolların ayrıldı. Bazen bir gazete köşesinde adını görüyorsun; hâlâ iyi yazıyor, hâlâ fazla şey biliyor.':s.f.elif?'Elif artık otuzunda; seni "ikinci annem" diye tanıştırıyor, gerçekte hangisi olduğunu ikiniz de bilseniz.':s.f.therapy?'Alen\'le bir sırrın üzerine yeniden bir ev kurdunuz. Temeli çatlak ama ayakta.':'Alen\'le hayat, sonu hiç yazılmamış bir haber gibi: hâlâ heyecanlı, hâlâ bitmemiş.');
  else L.push('Hayatını kimseyle paylaşmadın, ama kimseden de saklamadın.'+(s.f.cat?' Tarçın on yedi yaşına kadar yaşadı.':''));
  if(s.f.child)L.push(s.f.trust?'Ada sana hâlâ her şeyi anlatıyor; en çok da anlatmasına gerek olmayanları.':s.f.inter?'Ada\'yla aranızda hep ince bir sorgu odası camı kaldı; ikiniz de yıllardır onu silmeye çalışıyorsunuz.':'Ada bir şey anlatırken hâlâ senin zaten bilip bilmediğini anlamaya çalışıyor. Sen hâlâ belli etmiyorsun.');
  L.push(s.f.late?'Cem Tan\'ın iki yılını geri veremedin. Her yıl Zeynep\'ten bir kart geliyor; tek kelime yok, sadece imza.':'Leyla Tan davası ders kitaplarına "davayı açtıran şüpheli" örneği olarak girdi.');
  const tot=s.solved+s.unsolved;if(tot)L.push(`Yıllar içinde Murat'la ${tot} dosyaya baktın; ${s.solved} tanesinde ilk söylediğin isim doğruydu.${s.solved>=tot*.75?' Emniyette senin için "o bakınca dosya kapanır" derler.':''}`);
  L.push(s.f.turnaCaught?'Turna\'yı sen buldun. Masanda hâlâ kâğıttan bir turna duruyor; artık korkutmuyor, hatırlatıyor.':s.f.turnaMiss?'Turna o gece adını duymadan kayboldu. Bazı sabahlar kapının önünde katlanmış bir kâğıt arıyorsun.':s.turna?'Turna\'nın izini bir yerde bıraktın. Dosyası hâlâ açık.':'');
  if(s.notes.anne)L.push(`Annene yazdığın not hâlâ cüzdanında: "${esc(s.notes.anne)}"`);
  if(s.notes.son)L.push(`Defterinin son sayfası: "${esc(s.notes.son)}"`);
  if(s.wrong)L.push('Yanlış birini işaret ettiğin o hafta, bazı geceler hâlâ aklına geliyor.');
  L.push(k.sezgi>=8?'Bir odaya girdiğinde neyin değiştiğini hâlâ ilk sen fark ediyorsun. Artık ne zaman söylemeyeceğini de biliyorsun.':'Hâlâ bazı ayrıntıları kaçırıyorsun. Bazılarını bile bile.');
  const acc=s.hit+s.miss?Math.round(100*s.hit/(s.hit+s.miss)):0;
  setBg(s.f.ayv?'olive':'yali');
  ov.innerHTML=`<div class="endc"><div class="ept">${ART.portrait(meOpts(s.me,true),'me')}</div><p class="sm">Altmış bir yaşındasın, ${esc(s.name)}.</p><h1>${e[0]}</h1><p class="ded">${e[2]}</p>${L.filter(Boolean).map(x=>`<p>${TX(x)}</p>`).join('')}
  <p class="sm">İpucu isabetin %${acc} · gerçek ipucu ${s.hit} · yanıltıcı ${s.miss} · çöken teori ${s.fails}</p><p class="sm">Altı sondan biri. Başka bir hayat başka bir son getirir.</p>
  <div class="sbtns"><button class="btn pri" data-a="new">Yeni bir hayat</button><button class="btn" data-a="title">Başlık ekranı</button></div></div>`;
  ov.classList.add('on');
  ov.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a==='new')creator(true);if(a==='title')title()};
  speak(e[0]+'. '+e[2],'n');
}

/* ---------- BAŞLIK ve KARAKTER YARATMA ---------- */
function title(){
  setMode('title');setBg('yali');hush();
  const can=saved||s.scene!=='p1';
  ov.innerHTML=`<div class="tit"><div class="tlogo"><span>Alen'den</span>Yol Arkadaşına</div>
  <p>Bir hayat, bir yalı davası ve gözden kaçan ayrıntılar. Kimi seveceğine, nerede yaşayacağına ve hangi davadan çıkamayacağına sen karar verirsin.</p>
  <div class="sbtns">${can&&s.scene!=='end'?'<button class="btn pri" data-a="cont">Kaldığın yerden devam et</button>':''}<button class="btn ${can&&s.scene!=='end'?'':'pri'}" data-a="new">Yeni bir hayat</button></div>
  <p class="sm">Sesli oynamak için telefonun sessiz modda olmasın. Safari'de Paylaş → Ana Ekrana Ekle ile tam ekran açılır.</p></div>`;
  ov.classList.add('on');
  ov.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;unlock();SFX.tap();ov.classList.remove('on');
    if(a==='new')creator(false);
    if(a==='cont'){if(s.scene==='_fail'||s.scene==='_world'||/^P\d$/.test(s.scene))enterWorld(s.wmode||'case');else goScene(s.scene)}};
}
function creator(keepName){
  setMode('title');setBg('city');
  const name=s.name;const me=keepName?{...s.me}:defMe();
  const r=()=>{
    ov.innerHTML=`<div class="cre"><h2>Kendini yarat</h2><div class="cpv">${ART.portrait(meOpts(me),'me')}</div>
    <label class="sm" for="nm">Adın</label><input id="nm" class="inp" maxlength="24" value="${esc(name)}" autocomplete="off">
    <div class="grp">Ten</div><div class="sw">${ART.SKIN.map((c,i)=>`<button data-k="skin" data-v="${i}" class="${me.skin===i?'on':''}" style="background:${c}" aria-label="Ten ${i+1}"></button>`).join('')}</div>
    <div class="grp">Saç</div><div class="opt">${HAIRS.map(([k,t])=>`<button data-k="hair" data-v="${k}" class="${me.hair===k?'on':''}">${t}</button>`).join('')}</div>
    <div class="grp">Saç rengi</div><div class="sw">${ART.HAIRC.map((c,i)=>`<button data-k="hc" data-v="${i}" class="${me.hc===i?'on':''}" style="background:${c}" aria-label="Saç rengi ${i+1}"></button>`).join('')}</div>
    <div class="grp">Gözler</div><div class="sw">${ART.EYEC.map((c,i)=>`<button data-k="eye" data-v="${i}" class="${me.eye===i?'on':''}" style="background:${c}" aria-label="Göz ${i+1}"></button>`).join('')}</div>
    <div class="grp">Kıyafet</div><div class="sw">${ART.CLOTH.map((c,i)=>`<button data-k="cloth" data-v="${i}" class="${me.cloth===i?'on':''}" style="background:${c}" aria-label="Kıyafet ${i+1}"></button>`).join('')}</div>
    <div class="grp">Aksesuar</div><div class="opt">${ACCS.map(([k,t])=>`<button data-k="acc" data-v="${k}" class="${me.acc===k?'on':''}">${t}</button>`).join('')}</div>
    <div class="grp">Ses tonu</div><div class="opt">${[[.9,'Pes'],[1.05,'Orta'],[1.25,'İnce']].map(([v,t])=>`<button data-k="pitch" data-v="${v}" class="${me.pitch==v?'on':''}">${t}</button>`).join('')}<button data-a="hear">▶ Dinle</button></div>
    <div class="sbtns"><button class="btn pri" data-a="go">Hayatına başla</button><button class="btn" data-a="back">Geri</button></div></div>`;
  };
  r();ov.classList.add('on');
  let nameNow=name;
  ov.oninput=e=>{if(e.target.id==='nm')nameNow=e.target.value};
  ov.onclick=e=>{const t=e.target.closest('[data-k],[data-a]');if(!t)return;unlock();
    if(t.dataset.k){const k=t.dataset.k,v=t.dataset.v;me[k]=k==='hair'||k==='acc'?v:+v;SFX.tap();const sc=ov.querySelector('.cre').scrollTop;r();ov.querySelector('.cre').scrollTop=sc;ov.querySelector('#nm').value=nameNow;return}
    const a=t.dataset.a;
    if(a==='hear'){const ns=nameNow.trim()||'Hanife';const old=s.me;s.me=me;speak(`Merhaba, ben ${ns}. Bir şeyin eksik olduğunu hemen anlarım.`,'me');s.me=old;return}
    if(a==='back')return title();
    if(a==='go'){const n=(nameNow||'').trim()||'Hanife';const ns=fresh();ns.name=n;ns.me=me;setS(ns);saved=null;prev=null;save();ov.classList.remove('on');ov.innerHTML='';goScene('p1')}
  };
}
window.addEventListener('pagehide',()=>{if(app.dataset.mode==='world'){const p=WORLD.pos();s.wpos=[p.x,p.y]}save()});
(window.__gate||Promise.resolve()).then(title,()=>{});
window.__G={get s(){return s},goScene,SC:()=>SC,WORLD};
})();
