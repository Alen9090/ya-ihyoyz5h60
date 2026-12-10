/* Dönemler ve hikâye havuzu: davalar, Turna dizisi, hayat sahneleri */
(function(){
const {CAST,IT}=STORY;
const YA={G:null,X:[]};
const S=()=>YA.G.s;
YA.S=S;

/* Dönemler: her biri açık dünyada geçen bir yıllar dilimi */
const PERIODS={
 1:{ch:'Yıllar · Otuzuna girerken',age:30,next:'c2a',night:.12,intro:'İlk yılın. Murat ara sıra arıyor, annen her pazar.'},
 2:{ch:'Yıllar · Otuzlar',age:33,next:'c4',night:.22,intro:'Adın emniyette duyulmaya başladı. Şehir de seni tanıyor.'},
 3:{ch:'Yıllar · Bir karar öncesi',age:35,next:'c5',night:.3,intro:'Hayatın bir şekil aldı. Şehrin karanlık köşeleri de.'},
 4:{ch:'Yıllar · Yalıdan sonra',age:39,next:'c6',night:.2,intro:'Leyla Tan davasından sonra telefonun daha sık çalıyor.'},
 5:{ch:'Yıllar · Kırklar',age:45,next:'c7',night:.35,intro:'Saçlarında ilk beyazlar. Turna hâlâ bir yerlerde.'},
 6:{ch:'Yıllar · Son dosyalar',age:52,next:'end',night:.45,intro:'Murat emekliliğe sayıyor. Senin hâlâ bakacak çok şeyin var.'}
};
YA.PERIODS=PERIODS;

/* Yer adları (3000x4200 harita) */
const PL={
 sariyer:[700,230],yenikoy:[1330,620],beykoz:[2300,470],rumeli:[1330,1180],kandilli:[2080,1150],bebek:[1300,1660],cengelkoy:[2080,1740],
 ortakoy:[1330,1960],kuzguncuk:[2180,2030],besiktas:[1200,2340],uskudar:[2120,2540],nisantasi:[830,2190],levent:[720,1440],sisli:[520,1940],
 cihangir:[1080,2620],taksim:[820,2540],karakoy:[1170,2900],eminonu:[820,3420],fatih:[440,3440],balat:[260,3380],sultanahmet:[1000,3520],
 kadikoy:[2280,3330],moda:[2520,3460],fenerbahce:[2820,3500],haydarpasa:[2180,3150],buyukada:[1640,3880],heybeli:[1230,3720]
};
let jit={};
function spot(at){
  const k=Array.isArray(at)?at.join(','):at;
  let [x,y]=Array.isArray(at)?at:PL[at];const n=(jit[at]=(jit[at]||0)+1)-1;
  x+=Math.cos(n*2.4)*n*55;y+=Math.sin(n*2.4)*n*55;
  if(window.WORLD&&WORLD.snap)[x,y]=WORLD.snap(x,y);
  return[x,y];
}

/* Portre kısayolu */
YA.cast=(id,name,o,p=1,r=1)=>{CAST[id]={name,o,v:{p,r}}};

/* Kayıt */
function reg(o){o.atXY=null;YA.X.push(o);return o}
YA.periodList=per=>{
  const s=S();
  return YA.X.filter(x=>{
    if(s.done[x.id]!==undefined)return false;
    if(x.kind==='turna'){if(per<x.per)return false;if(x.n>1&&!s.done['turna'+(x.n-1)]&&s.done['turna'+(x.n-1)]!==0)return false;if(x.n>1&&s.done['turna'+(x.n-1)]===undefined)return false}
    else if(x.per!==per)return false;
    return !x.cond||x.cond(s);
  }).map(x=>{if(!x.atXY)x.atXY=spot(x.at);return{...x,at:x.atXY}});
};

/* Dava: gözlem + serbest metinle şüpheli adı */
YA.dava=(id,o)=>{
  const its=o.obs.it,taps=Object.values(its).filter(v=>v[0]).length;
  Object.entries(its).forEach(([k,v])=>{IT[id+'_'+k]={key:v[0]?1:0,why:v[1]}});
  const x=o.obs.x.replace(/\{(\w+)\|/g,(m,k)=>`{${id}_${k}|`);
  return reg({id,kind:o.kind||'dava',per:o.per,n:o.n,at:o.at,t:o.t,tease:o.tease,cond:o.cond,
   scene:()=>({ch:(o.kind==='turna'?'Turna · ':'Dava · ')+o.t,age:PERIODS[S().per]?.age,bg:o.bg||'office',fx:o.fx,beats:()=>[
     ...(typeof o.intro==='function'?o.intro():o.intro),
     {obs:{taps,reveal:1,who:o.who,x:()=>x}},
     ...(o.mid||[]),
     {ask:{q:o.q||'Kim yaptı?',hint:o.hint||('Şüpheliler: '+o.sus.join(', ')+'. Adını yaz.'),ph:o.ph||'Bir isim yaz',ans:o.ans,
       ok:()=>[...o.ok],no:()=>[...o.no],okD:o.okD||{sezgi:1,kariyer:1},noD:o.noD||{huzur:-1},
       okF:()=>{S().solved++;o.okF&&o.okF()},noF:()=>{S().unsolved++;o.noF&&o.noF()}}},
     ...(o.outro?(typeof o.outro==='function'?o.outro():o.outro):[])],
     c:o.c||(()=>[{t:'Şehre dön',pri:1,go:'_world'}])})});
};
/* Hayat sahnesi: serbest kurgulu */
YA.hayat=(id,o)=>reg({id,kind:'hayat',per:o.per,at:o.at,t:o.t,tease:o.tease,cond:o.cond,
  scene:()=>({ch:'Hayat · '+o.t,age:PERIODS[S().per]?.age,bg:o.bg||'home',fx:o.fx,beats:o.beats,c:o.c||(()=>[{t:'Şehre dön',pri:1,go:'_world'}])})});

/* Sahne haritasına ekle */
const baseSC=STORY.SC;
STORY.SC=G=>{YA.G=G;const m=baseSC(G);YA.X.forEach(x=>{Object.defineProperty(m,x.id,{get:()=>x.scene(),enumerable:true})});return m};
STORY.PERIODS=PERIODS;STORY.periodList=YA.periodList;
window.YA=YA;
})();
