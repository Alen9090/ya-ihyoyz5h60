/* Açık dünya: İstanbul haritası ve olay yeri odaları (canvas) */
(function(){
const pip=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c};
const inR=(x,y,r)=>x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3];
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}

/* ---------- ŞEHİR (3000x4200, Adalar dahil) ---------- */
const K=1.5,sc=a=>a.map(([x,y,...r])=>[x*K,y*K,...r]);
const WATER=[[[1050,0],[1260,0],[1300,400],[1200,800],[1280,1200],[1220,1600],[1320,2000],[1500,2350],[2000,2400],[2000,2800],[0,2800],[0,2450],[700,2400],[960,2250],[1000,2000],[1080,1600],[1010,1200],[1090,800],[1000,400]],
 [[0,2060],[700,2080],[1010,2100],[1000,2220],[700,2200],[0,2190]]].map(sc);
const ISLANDS=[[[1480,3790],[1700,3740],[1800,3860],[1690,3990],[1500,3950]],[[1120,3680],[1300,3650],[1350,3760],[1170,3800]],[[860,3560],[960,3540],[990,3610],[880,3630]]];
const BRIDGES=[[560*K,2040*K,60*K,180*K,'Galata Köprüsü'],[960*K,880*K,360*K,40*K,'FSM Köprüsü'],[1000*K,1380*K,300*K,36*K,'Boğaziçi Köprüsü']];
const isWaterC=(x,y)=>WATER.some(p=>pip(x,y,p))&&!ISLANDS.some(p=>pip(x,y,p));
const cityBlocked=(x,y)=>x<10||y<10||x>2990||y>4190||(isWaterC(x,y)&&!BRIDGES.some(b=>inR(x,y,b)));
const LABELS=[['Sarıyer',700,200],['Yeniköy',1250,560],['Beykoz',2300,420],['Rumeli Hisarı',1300,1150],['Kandilli',2050,1120],['Bebek',1250,1620],['Çengelköy',2050,1700],['Ortaköy',1300,2020],['Kuzguncuk',2150,1980],['Beşiktaş',1180,2300],['Üsküdar',2100,2500],['Nişantaşı',800,2150],['Levent',700,1400],['Şişli',500,1900],['Cihangir',1050,2580],['Taksim',800,2500],['Karaköy',1140,2860],['Eminönü',800,3330],['Fatih',420,3400],['Balat',250,3180],['Sultanahmet',1000,3500],['Kadıköy',2250,3300],['Moda',2500,3450],['Fenerbahçe',2800,3500],['Haydarpaşa',2150,3120],['Büyükada',1640,3900],['Heybeliada',1230,3740],['Burgazada',920,3600],['Boğaziçi',1720,900],['Haliç',450,3190],['Marmara',800,3900]];
const PIERS={karakoy:[1462,3015,'Karaköy'],kadikoy:[2205,3360,'Kadıköy'],besiktas:[1552,2340,'Beşiktaş'],uskudar:[1897,2340,'Üsküdar'],yenikoy:[1477,375,'Yeniköy'],beykoz:[1980,375,'Beykoz'],buyukada:[1600,3790,'Büyükada'],adakad:[2240,3420,'Kadıköy (Adalar)']};
const FERRY={karakoy:'kadikoy',kadikoy:'karakoy',besiktas:'uskudar',uskudar:'besiktas',yenikoy:'beykoz',beykoz:'yenikoy',buyukada:'adakad',adakad:'buyukada'};
const SHIP=sc([[1150,-40],[1150,400],[1150,800],[1150,1200],[1150,1600],[1170,2000],[1250,2300],[1400,2700]]);
function snap(x,y){if(!cityBlocked(x,y))return[x,y];for(let r=10;r<400;r+=10)for(let a=0;a<6.28;a+=.4){const nx=x+Math.cos(a)*r,ny=y+Math.sin(a)*r;if(!cityBlocked(nx,ny)&&!cityBlocked(nx+10,ny)&&!cityBlocked(nx-10,ny))return[nx,ny]}return[x,y]}
Object.keys(PIERS).forEach(k=>{const[a,b]=snap(PIERS[k][0],PIERS[k][1]);PIERS[k][0]=a;PIERS[k][1]=b});

let blocks=null,trees=null;const chunks=new Map(),CH=600,CS=1.5;
function genCity(){
  const r=rng(42);blocks=[];trees=[];
  for(let i=0;i<3600;i++){const bx=r()*3000,by=r()*4200,w=22+r()*46,h=20+r()*40,c=(r()*7)|0;if(isWaterC(bx+w/2,by+h/2)||isWaterC(bx,by)||isWaterC(bx+w,by+h))continue;blocks.push([bx,by,w,h,c])}
  for(let i=0;i<700;i++){const tx=r()*3000,ty=r()*4200,rr=6+r()*8,c=r()>.5;if(!isWaterC(tx,ty))trees.push([tx,ty,rr,c])}
}
function chunk(cx,cy){
  const key=cx+','+cy;if(chunks.has(key)){const c=chunks.get(key);chunks.delete(key);chunks.set(key,c);return c}
  const c=document.createElement('canvas');c.width=CH*CS;c.height=CH*CS;const x=c.getContext('2d');x.scale(CS,CS);x.translate(-cx*CH,-cy*CH);
  const X0=cx*CH,Y0=cy*CH,X1=X0+CH,Y1=Y0+CH,ins=(a,b,w,h)=>a+w>X0&&a<X1&&b+h>Y0&&b<Y1;
  x.fillStyle='#24433c';x.fillRect(X0,Y0,CH,CH);
  x.strokeStyle='#2d5047';x.lineWidth=6;
  for(let i=-200;i<3200;i+=90){x.beginPath();x.moveTo(i,0);x.lineTo(i+60,4200);x.stroke()}
  for(let j=0;j<4200;j+=90){x.beginPath();x.moveTo(0,j);x.lineTo(3000,j+30);x.stroke()}
  const roofs=['#3b5d55','#46675d','#6b4d43','#7a5a49','#355761','#5e6f52','#8a6a55'];
  blocks.forEach(([bx,by,w,h,ci])=>{if(!ins(bx-6,by-6,w+12,h+12))return;x.fillStyle='#0003';x.fillRect(bx+4,by+5,w,h);x.fillStyle=roofs[ci];x.fillRect(bx,by,w,h);x.fillStyle='#ffffff10';x.fillRect(bx,by,w,4)});
  trees.forEach(([tx,ty,rr,cc])=>{if(!ins(tx-rr,ty-rr,rr*2,rr*2))return;x.fillStyle=cc?'#2f6a4a':'#3a7a52';x.beginPath();x.arc(tx,ty,rr,0,7);x.fill()});
  const poly=p=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath()};
  x.fillStyle='#0e2c35';WATER.forEach(p=>{poly(p);x.fill()});
  x.strokeStyle='#3f6b6a';x.lineWidth=5;WATER.forEach(p=>{poly(p);x.stroke()});
  ISLANDS.forEach(p=>{poly(p);x.fillStyle='#2a4a40';x.fill();x.strokeStyle='#4a7a6a';x.stroke()});
  blocks.forEach(([bx,by,w,h,ci])=>{if(!ins(bx,by,w,h)||!ISLANDS.some(p=>pip(bx+w/2,by+h/2,p)))return;x.fillStyle=roofs[ci];x.fillRect(bx,by,w,h)});
  x.fillStyle='#2b4a46';x.beginPath();x.arc(1875,3225,22,0,7);x.fill();x.fillStyle='#e9efe8';x.fillRect(1869,3200,12,22);x.fillStyle='#ff7a5c';x.beginPath();x.moveTo(1863,3203);x.lineTo(1875,3183);x.lineTo(1887,3203);x.fill();
  BRIDGES.forEach(([bx,by,w,h])=>{x.fillStyle='#0006';x.fillRect(bx+6,by+8,w,h);x.fillStyle='#8f9894';x.fillRect(bx,by,w,h);x.strokeStyle='#d8ded9';x.lineWidth=2;x.strokeRect(bx+2,by+2,w-4,h-4)});
  x.fillStyle='#c9cfcb';[[1590,1305],[1845,1305],[1560,2050],[1890,2050]].forEach(([a,b])=>x.fillRect(a,b-40,12,110));
  x.fillStyle='#d9cbb6';x.beginPath();x.arc(1140,2895,22,0,7);x.fill();x.fillStyle='#ff7a5c';x.beginPath();x.moveTo(1118,2895);x.lineTo(1140,2852);x.lineTo(1162,2895);x.fill();
  x.font='600 40px "Young Serif",Georgia,serif';x.textAlign='center';
  LABELS.forEach(([t,a,b])=>{if(!ins(a-260,b-50,520,70))return;x.fillStyle='#e9efe838';x.fillText(t,a,b)});
  chunks.set(key,c);if(chunks.size>9)chunks.delete(chunks.keys().next().value);
  return c;
}

/* ---------- ODALAR ---------- */
const ROOMS={
yali:{w:700,h:1010,spawn:[350,960],
 zones:[[60,120,580,210,'#b9b2a4','Teras'],[60,344,360,276,'#6b4f3e','Salon'],[434,344,206,276,'#5b4a5a','Yatak odası'],[60,634,580,226,'#d7d2c6','Mutfak'],[60,874,580,130,'#4a6b4a','Bahçe']],
 walls:[[0,0,60,1010],[640,0,60,1010],[0,0,700,120],[60,120,580,14],[60,330,260,14],[380,330,260,14],[420,344,14,216],[420,610,14,24],[60,620,140,14],[260,620,380,14],[60,860,260,14],[380,860,260,14]],
 furn:[[100,420,170,50,'#2f4f4f','kanepe'],[170,520,80,40,'#3a2a20','sehpa'],[470,380,150,110,'#e9e3f0','yatak'],[590,520,36,30,'#3a2a20','komodin'],[80,650,330,40,'#8a8f8a','tezgah'],[480,700,120,90,'#7a5a40','masa'],[90,900,60,60,'#2f6a4a',''],[540,900,60,60,'#2f6a4a','']],
 spots:[['kadeh',430,200,'Kırık cam'],['korkuluk',250,150,'Korkuluk'],['tablo',385,400,'Yere yaslı tuval'],['tel3',210,500,'Telefon'],['hap',600,500,'Komodin'],['lavabo',330,705,'Süzgeç'],['kapi',610,940,'Bahçe kapısı']],
 water:[0,0,700,120]},
galeri:{w:700,h:800,spawn:[600,740],
 zones:[[60,60,580,420,'#e7e3dc','Sergi salonu'],[60,494,380,246,'#cfc6b8','Leyla\'nın ofisi'],[454,494,186,246,'#d9d3c8','Giriş']],
 walls:[[0,0,60,800],[640,0,60,800],[0,0,700,60],[0,740,700,60],[60,480,280,14],[400,480,240,14],[440,494,14,140],[440,694,14,46],[250,200,14,160]],
 furn:[[500,370,140,40,'#3a3a3a','Bora\'nın masası'],[110,590,220,50,'#6b4f3e','Leyla\'nın masası'],[520,560,80,60,'#b8a88a','kutular']],
 paintings:[[90,62,80],[200,62,110],[360,62,70],[480,62,120],[62,140,60],[62,300,60]],
 spots:[['bora',140,90,'Fotoğraf'],['gozk',470,300,'Bora'],['alibi',540,350,'Bora\'nın telefonu'],['sert',600,420,'Masadaki belgeler'],['police',140,660,'Çekmece'],['avukat',240,660,'Kartvizit'],['katalog',330,690,'Katalog']],
 npc:[470,290,'bora']}
};

/* ---------- MOTOR ---------- */
const W={};let cv,ctx,dpr=1,vw=0,vh=0,raf=0,last=0,map=null,P={x:0,y:0,dir:1,ph:0,moving:false},cam={x:0,y:0},keys={},joy=null,target=null,peds=[],ships=[],cat=null,locked=false,overlay=null,onNear=null,nearSpot=null,time=0;
W.mode=null;
function resize(){dpr=Math.min(2,window.devicePixelRatio||1);vw=cv.clientWidth;vh=cv.clientHeight;cv.width=vw*dpr;cv.height=vh*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(overlay){overlay.width=vw;overlay.height=vh}}
function blocked(x,y){
  if(map.kind==='city')return cityBlocked(x,y);
  if(x<0||y<0||x>map.w||y>map.h)return true;
  if(map.water&&inR(x,y,map.water))return true;
  return map.walls.some(r=>inR(x,y,r))||map.furn.some(r=>inR(x,y,r));
}
const free=(x,y)=>!blocked(x-9,y)&&!blocked(x+9,y)&&!blocked(x,y+4)&&!blocked(x,y-6);

function drawPerson(c,x,y,o,ph,dir,s=1,moving=false){
  const sw=moving?Math.sin(ph*10)*4:0;
  c.save();c.translate(x,y);c.scale(s*dir,s);
  c.fillStyle='#0005';c.beginPath();c.ellipse(0,14,11,4,0,0,7);c.fill();
  c.fillStyle='#222';c.fillRect(-6+sw*.5,4,4,10);c.fillRect(2-sw*.5,4,4,10);
  c.fillStyle=o.cloth;c.beginPath();c.roundRect(-9,-10,18,18,6);c.fill();
  if(o.long){c.fillStyle=o.hc;c.beginPath();c.roundRect(-8,-22,16,20,6);c.fill()}
  c.fillStyle=o.skin;c.beginPath();c.arc(0,-17,8,0,7);c.fill();
  c.fillStyle=o.hc;c.beginPath();c.arc(-1,-20,8,Math.PI*1.05,Math.PI*2.05);c.fill();
  if(o.bun){c.beginPath();c.arc(-2,-27,4,0,7);c.fill()}
  c.fillStyle='#111';c.fillRect(3,-18,2,2);
  c.restore();
}
function meLook(){const m=W.me();return{cloth:ART.CLOTH[m.cloth],skin:ART.SKIN[m.skin],hc:ART.HAIRC[m.hc],long:['uzun','dalga','at'].includes(m.hair),bun:m.hair==='topuz'}}

function setupCity(){
  if(!blocks)genCity();
  map={kind:'city',w:3000,h:4200};
  const r=rng(7);peds=[];
  const cols=['#ff7a5c','#7cc4b4','#d8b26e','#e9efe8','#8a4fa0','#2c4f7c','#6b2d3c'],sk=ART.SKIN,hcs=ART.HAIRC;
  while(peds.length<110){const x=r()*3000,y=r()*4200;if(!cityBlocked(x,y))peds.push({x,y,a:r()*7,o:{cloth:cols[(r()*7)|0],skin:sk[(r()*6)|0],hc:hcs[(r()*5)|0],long:r()>.5},ph:r()*9,t:r()*4})}
  ships=[{t:0,sp:.018},{t:.45,sp:.012},{t:.8,sp:.02}];
}
function setupRoom(id){const R=ROOMS[id];map={kind:'room',id,...R};peds=[];ships=[]}

function shipPos(t){const n=SHIP.length-1,f=t*n,i=Math.min(n-1,f|0),k=f-i;return[SHIP[i][0]+(SHIP[i+1][0]-SHIP[i][0])*k,SHIP[i][1]+(SHIP[i+1][1]-SHIP[i][1])*k]}

function update(dt){
  time+=dt;
  if(!locked){
    let vx=0,vy=0;
    if(keys.ArrowLeft||keys.a)vx--;if(keys.ArrowRight||keys.d)vx++;if(keys.ArrowUp||keys.w)vy--;if(keys.ArrowDown||keys.s)vy++;
    if(joy&&joy.dx!=null){const m=Math.hypot(joy.dx,joy.dy);if(m>8){vx=joy.dx/Math.max(m,50);vy=joy.dy/Math.max(m,50)}}
    if(!vx&&!vy&&target){const dx=target[0]-P.x,dy=target[1]-P.y,m=Math.hypot(dx,dy);if(m<6)target=null;else{vx=dx/m;vy=dy/m}}
    const m=Math.hypot(vx,vy);
    if(m>0){if(m>1){vx/=m;vy/=m}const sp=(map.kind==='city'?230:150)*dt;
      const nx=P.x+vx*sp,ny=P.y+vy*sp;
      let moved=false;
      if(free(nx,P.y)){P.x=nx;moved=true}
      if(free(P.x,ny)){P.y=ny;moved=true}
      if(!moved)target=null;
      P.moving=moved;if(vx)P.dir=vx<0?-1:1;P.ph+=dt;
    }else P.moving=false;
  }
  peds.forEach(p=>{p.t-=dt;if(p.t<0){p.a+=Math.random()*2-1;p.t=1+Math.random()*3}const nx=p.x+Math.cos(p.a)*28*dt,ny=p.y+Math.sin(p.a)*28*dt;if(cityBlocked(nx,ny))p.a+=Math.PI;else{p.x=nx;p.y=ny}p.ph+=dt});
  ships.forEach(s=>{s.t+=s.sp*dt;if(s.t>1)s.t=0});
  if(cat){const dx=P.x-18*P.dir-cat.x,dy=P.y+6-cat.y,m=Math.hypot(dx,dy);if(m>8){cat.x+=dx*Math.min(1,dt*3);cat.y+=dy*Math.min(1,dt*3);cat.dir=dx<0?-1:1;cat.ph+=dt}}
  cam.x=Math.max(0,Math.min(map.w-vw,P.x-vw/2));cam.y=Math.max(0,Math.min(map.h-vh,P.y-vh*.55));
  if(map.w<vw)cam.x=(map.w-vw)/2;if(map.h<vh)cam.y=(map.h-vh)/2;
  // yakındaki nokta
  let best=null,bd=1e9;
  W.spots().forEach(s=>{const d=Math.hypot(s.x-P.x,s.y-P.y);const R=s.r||(map.kind==='city'?60:46);if(d<R&&d<bd&&(!s.vis||s.vis(d))){bd=d;best=s}});
  if(best!==nearSpot){nearSpot=best;onNear&&onNear(best)}
}

function draw(){
  const c=ctx;c.clearRect(0,0,vw,vh);
  c.save();c.translate(-cam.x,-cam.y);
  if(map.kind==='city'){
    for(let cx=Math.floor(cam.x/CH);cx<=Math.floor((cam.x+vw)/CH);cx++)for(let cy=Math.floor(cam.y/CH);cy<=Math.floor((cam.y+vh)/CH);cy++)if(cx>=0&&cy>=0&&cx<5&&cy<7)c.drawImage(chunk(cx,cy),cx*CH,cy*CH,CH,CH);
    c.save();c.beginPath();WATER.forEach(p=>{p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath()});c.clip();
    c.fillStyle='#ffffff22';
    for(let i=0;i<160;i++){const gx=((i*137)%3000)+Math.sin(time*.6+i)*18,gy=((i*251)%4200)+((time*12+i*9)%40);if(gx>cam.x-40&&gx<cam.x+vw+40&&gy>cam.y-40&&gy<cam.y+vh+40)c.fillRect(gx,gy,22,2)}
    c.restore();
    ships.forEach((s,i)=>{const[x,y]=shipPos(s.t);c.fillStyle='#0005';c.fillRect(x-8,y-26,22,56);c.fillStyle=i==1?'#c9a063':'#e9efe8';c.beginPath();c.roundRect(x-11,y-30,22,56,9);c.fill();c.fillStyle='#ff7a5c';c.fillRect(x-4,y-8,8,10);c.fillStyle='#ffffff33';c.fillRect(x-1,y+28,2,30)});
  }else drawRoom(c);
  W.spots().forEach(s=>drawSpot(c,s));
  peds.forEach(p=>{if(p.x>cam.x-30&&p.x<cam.x+vw+30&&p.y>cam.y-40&&p.y<cam.y+vh+30)drawPerson(c,p.x,p.y,p.o,p.ph,Math.cos(p.a)<0?-1:1,.9,true)});
  if(map.npc){const[nx,ny,id]=map.npc;drawPerson(c,nx,ny,{cloth:'#d8b26e',skin:ART.SKIN[1],hc:'#3b2418'},0,-1,1.1)}
  if(cat){c.save();c.translate(cat.x,cat.y);c.scale(cat.dir,1);c.fillStyle='#0004';c.beginPath();c.ellipse(0,6,8,3,0,0,7);c.fill();c.fillStyle='#e08a3c';c.beginPath();c.ellipse(0,0,9,6,0,0,7);c.fill();c.beginPath();c.arc(8,-4,5,0,7);c.fill();c.beginPath();c.moveTo(6,-8);c.lineTo(8,-13);c.lineTo(10,-8);c.fill();c.strokeStyle='#e08a3c';c.lineWidth=3;c.beginPath();c.moveTo(-8,-1);c.quadraticCurveTo(-16,-10+Math.sin(time*4)*3,-12,-14);c.stroke();c.restore()}
  if(W.ferry){const f=W.ferry;c.fillStyle='#e9efe8';c.save();c.translate(P.x,P.y);c.rotate(Math.atan2(f.dy,f.dx));c.beginPath();c.roundRect(-34,-14,68,28,12);c.fill();c.fillStyle='#ff7a5c';c.fillRect(-10,-8,20,16);c.restore()}
  drawPerson(c,P.x,P.y,meLook(),P.ph,P.dir,map.kind==='city'?1.15:1.3,P.moving);
  c.restore();
  if(W.night>0){
    const o=overlay.getContext('2d');o.globalCompositeOperation='source-over';o.clearRect(0,0,vw,vh);o.fillStyle=`rgba(3,10,14,${W.night})`;o.fillRect(0,0,vw,vh);
    o.globalCompositeOperation='destination-out';
    const g=o.createRadialGradient(P.x-cam.x,P.y-cam.y,10,P.x-cam.x,P.y-cam.y,map.kind==='city'?170:220);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(0,0,vw,vh);
    W.spots().forEach(s=>{if(!s.glow)return;const sx=s.x-cam.x,sy=s.y-cam.y;if(sx<-100||sy<-100||sx>vw+100||sy>vh+100)return;const g2=o.createRadialGradient(sx,sy,4,sx,sy,70);g2.addColorStop(0,'rgba(0,0,0,.9)');g2.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g2;o.fillRect(sx-70,sy-70,140,140)});
    ctx.drawImage(overlay,0,0,vw,vh);
  }
  drawArrows();
}
function drawRoom(c){
  c.fillStyle='#0b1c1f';c.fillRect(-500,-500,map.w+1000,map.h+1000);
  if(map.water){const[a,b,w,h]=map.water;c.fillStyle='#0e2c35';c.fillRect(a,b,w,h);c.fillStyle='#ffffff22';for(let i=0;i<20;i++)c.fillRect((i*97+time*20)%w,b+10+(i*23)%(h-20),24,2)}
  map.zones.forEach(([x,y,w,h,col,lab])=>{c.fillStyle=col;c.fillRect(x,y,w,h);c.fillStyle='#0000000d';for(let i=x;i<x+w;i+=40)c.fillRect(i,y,1,h);c.fillStyle='#0000004d';c.font='600 15px Literata,Georgia,serif';c.fillText(lab,x+12,y+24)});
  c.fillStyle='#1d3b40';map.walls.forEach(([x,y,w,h])=>c.fillRect(x,y,w,h));
  (map.paintings||[]).forEach(([x,y,w])=>{c.fillStyle='#3a2a20';c.fillRect(x,y,w,12);c.fillStyle=['#ff7a5c','#7cc4b4','#2c4f7c','#d8b26e'][(x/10|0)%4];c.fillRect(x+3,y+2,w-6,8)});
  map.furn.forEach(([x,y,w,h,col,lab])=>{c.fillStyle='#0004';c.fillRect(x+4,y+6,w,h);c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,6);c.fill();c.fillStyle='#ffffff18';c.fillRect(x,y,w,5);if(lab){c.fillStyle='#ffffffaa';c.font='12px Literata,Georgia,serif';c.fillText(lab,x+6,y+h/2+4)}});
  if(map.id==='yali'){c.fillStyle='#6b6b6b';c.fillRect(60,124,580,8)}
}
function drawSpot(c,s){
  if(s.hidden)return;
  const d=Math.hypot(s.x-P.x,s.y-P.y);
  if(s.vis&&!s.vis(d))return;
  const a=s.vis?Math.max(0,Math.min(1,1-(d-s.vr*.6)/(s.vr*.4))):1;
  c.save();c.globalAlpha=a;
  const pul=(Math.sin(time*3+s.x)*.5+.5);
  if(s.kind==='clue'){
    c.fillStyle=s.hint?'#7cc4b4':s.taken?'#ff7a5c':'#fff6d8';
    c.beginPath();for(let i=0;i<8;i++){const r=i%2?4:12+pul*4,an=i*Math.PI/4+time;c.lineTo(s.x+Math.cos(an)*r,s.y+Math.sin(an)*r)}c.closePath();c.fill();
    if(s.hint){c.strokeStyle='#7cc4b4';c.lineWidth=3;c.beginPath();c.arc(s.x,s.y,22+pul*10,0,7);c.stroke()}
    if(d<90){c.font='600 13px Literata,Georgia,serif';c.textAlign='center';c.fillStyle='#0b1c1fcc';const tw=c.measureText(s.label).width+14;c.beginPath();c.roundRect(s.x-tw/2,s.y-40,tw,22,11);c.fill();c.fillStyle='#fff';c.fillText(s.label,s.x,s.y-25)}
  }else{
    const col=s.kind==='enc'?'#7cc4b4':s.kind==='ferry'?'#e9efe8':s.done?'#9fbab4':'#ff7a5c';
    c.strokeStyle=col;c.lineWidth=3;c.globalAlpha=a*(1-pul*.6);c.beginPath();c.arc(s.x,s.y,18+pul*16,0,7);c.stroke();c.globalAlpha=a;
    c.fillStyle=col;c.beginPath();c.arc(s.x,s.y,9,0,7);c.fill();
    c.font='600 14px Literata,Georgia,serif';c.textAlign='center';const tw=c.measureText(s.label).width+16;
    c.fillStyle='#0b1c1fd9';c.beginPath();c.roundRect(s.x-tw/2,s.y-46,tw,24,12);c.fill();c.fillStyle='#fff';c.fillText(s.label,s.x,s.y-29);
  }
  c.restore();
}
function drawArrows(){
  const c=ctx;W.spots().filter(s=>s.goal&&!s.done).forEach(s=>{
    const sx=s.x-cam.x,sy=s.y-cam.y;if(sx>20&&sx<vw-20&&sy>90&&sy<vh-150)return;
    const cx=vw/2,cy=vh/2,an=Math.atan2(sy-cy,sx-cx);
    const m=26,ex=Math.max(m,Math.min(vw-m,cx+Math.cos(an)*vw)),ey=Math.max(150,Math.min(vh-120,cy+Math.sin(an)*vh));
    c.save();c.translate(ex,ey);c.rotate(an);c.fillStyle='#ff7a5c';c.beginPath();c.moveTo(14,0);c.lineTo(-8,-9);c.lineTo(-8,9);c.fill();c.restore();
    c.font='600 12px Literata,Georgia,serif';c.textAlign='center';c.fillStyle='#0b1c1fcc';const t=s.label.length>16?s.label.slice(0,15)+'…':s.label;const tw=c.measureText(t).width+12;
    const ly=ey+(ey>vh/2?-24:22),lx=Math.max(tw/2+6,Math.min(vw-tw/2-6,ex));c.beginPath();c.roundRect(lx-tw/2,ly-14,tw,20,10);c.fill();c.fillStyle='#fff';c.fillText(t,lx,ly);
  });
}
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;update(dt);draw();raf=requestAnimationFrame(loop)}

W.init=function(canvas){
  cv=canvas;ctx=cv.getContext('2d');overlay=document.createElement('canvas');
  window.addEventListener('resize',()=>{if(W.mode)resize()});
  window.addEventListener('keydown',e=>{keys[e.key]=true});window.addEventListener('keyup',e=>{keys[e.key]=false});
  const jb=document.getElementById('joy'),jk=jb.querySelector('i');
  cv.addEventListener('pointerdown',e=>{if(locked)return;cv.setPointerCapture(e.pointerId);joy={x0:e.clientX,y0:e.clientY,t:performance.now(),dx:null,dy:null};});
  cv.addEventListener('pointermove',e=>{if(!joy)return;const dx=e.clientX-joy.x0,dy=e.clientY-joy.y0;if(Math.hypot(dx,dy)>10){joy.dx=dx;joy.dy=dy;target=null;jb.style.display='block';jb.style.left=joy.x0+'px';jb.style.top=joy.y0+'px';const m=Math.min(46,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);jk.style.transform=`translate(${Math.cos(a)*m}px,${Math.sin(a)*m}px)`}});
  const up=e=>{if(!joy)return;if(joy.dx==null&&performance.now()-joy.t<350){const r=cv.getBoundingClientRect();target=[e.clientX-r.left+cam.x,e.clientY-r.top+cam.y]}joy=null;jb.style.display='none'};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
};
W.start=function(kind,opts){
  W.mode=kind;opts=opts||{};
  if(kind==='city')setupCity();else setupRoom(opts.room);
  P.x=opts.x??map.spawn?.[0]??760;P.y=opts.y??map.spawn?.[1]??1800;target=null;
  cat=W.hasCat&&W.hasCat()&&kind==='city'?{x:P.x-20,y:P.y,dir:1,ph:0}:null;
  W.night=opts.night||0;nearSpot=null;
  resize();cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop);
};
W.stop=function(){W.mode=null;cancelAnimationFrame(raf);joy=null;keys={};document.getElementById('joy').style.display='none'};
W.onNear=f=>onNear=f;
W.lock=v=>{locked=v;if(v){target=null;joy=null}};
W.pos=()=>({x:P.x,y:P.y});
W.teleport=(x,y)=>{P.x=x;P.y=y;target=null;if(cat){cat.x=x-20;cat.y=y}};
W.addCat=()=>{cat={x:P.x-20,y:P.y,dir:1,ph:0}};
W.sail=function(from,cb){
  const a=PIERS[from],b=PIERS[FERRY[from]];locked=true;const t0=performance.now(),dur=3600;
  W.ferry={dx:b[0]-a[0],dy:b[1]-a[1]};const sx=P.x,sy=P.y;
  const step=t=>{const k=Math.min(1,(t-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.x=sx+(b[0]-sx)*e;P.y=sy+(b[1]-sy)*e;if(k<1)requestAnimationFrame(step);else{W.ferry=null;locked=false;if(cat){cat.x=P.x-20;cat.y=P.y}cb&&cb()}};
  requestAnimationFrame(step);
};
W.blockedAt=(x,y)=>cityBlocked(x,y);W.snap=snap;W.K=K;
W.PIERS=PIERS;W.FERRY=FERRY;W.ROOMS=ROOMS;
W.spots=()=>[];
window.WORLD=W;
})();
