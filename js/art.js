/* Portreler ve animasyonlu arka planlar */
(function(){
const SKIN=['#f7dcc8','#efc4a3','#dba57f','#bb7d57','#8f5c3c','#5f3c27'];
const HAIRC=['#1b1412','#3b2418','#6b3e22','#a0582a','#c9a063','#8a8a8a','#e8e4dc','#7a1f2b'];
const EYEC=['#3d2a1c','#5a3b1e','#2f5d3a','#3a6a8c','#6b6b4a'];
const CLOTH=['#ff7a5c','#7cc4b4','#2c4f7c','#6b2d3c','#d8b26e','#2b2b2b','#e9efe8','#4e6b3a','#8a4fa0'];
const darker=(h,a=.82)=>{const n=parseInt(h.slice(1),16);const r=Math.round((n>>16)*a),g=Math.round(((n>>8)&255)*a),b=Math.round((n&255)*a);return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)};

function hairBack(st,c){
  switch(st){
    case 'uzun':return `<path d="M48 92 Q40 160 44 214 Q100 230 156 214 Q160 160 152 92 Q150 40 100 38 Q50 40 48 92Z" fill="${c}"/>`;
    case 'dalga':return `<path d="M50 90 Q34 130 46 160 Q30 190 50 220 Q100 236 150 220 Q170 190 154 160 Q166 130 150 90 Q148 38 100 36 Q52 38 50 90Z" fill="${c}"/>`;
    case 'kisa':return `<path d="M48 92 Q44 140 52 158 Q100 168 148 158 Q156 140 152 92 Q150 40 100 38 Q50 40 48 92Z" fill="${c}"/>`;
    case 'topuz':return `<circle cx="100" cy="34" r="22" fill="${c}"/><circle cx="100" cy="34" r="22" fill="#000" opacity=".12"/>`;
    case 'at':return `<path d="M146 70 Q178 110 164 178 Q158 196 150 186 Q160 130 138 88Z" fill="${c}"/>`;
    case 'kivircik':return [[56,90],[50,120],[60,148],[144,90],[150,120],[140,148],[70,60],[130,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="${c}"/>`).join('');
    default:return '';
  }
}
function hairFront(st,c){
  const cap=`M52 100 Q50 42 100 38 Q150 42 148 100 Q142 66 100 60 Q60 66 52 100Z`;
  switch(st){
    case 'uzun':return `<path d="M52 104 Q52 40 100 38 Q150 40 148 104 Q138 64 112 60 Q90 78 52 104Z" fill="${c}"/>`;
    case 'dalga':return `<path d="M52 102 Q50 40 100 37 Q150 40 148 102 Q142 70 120 62 Q96 82 74 74 Q60 84 52 102Z" fill="${c}"/>`;
    case 'kisa':return `<path d="M50 104 Q50 40 100 38 Q150 40 150 104 Q146 72 100 70 Q56 72 50 104Z" fill="${c}"/>`;
    case 'topuz':case 'at':return `<path d="${cap}" fill="${c}"/>`;
    case 'erkek':return `<path d="M54 96 Q50 44 100 40 Q150 44 146 96 Q142 70 128 64 Q100 74 72 66 Q58 72 54 96Z" fill="${c}"/>`;
    case 'kivircik':return [[62,62],[80,48],[100,44],[120,48],[138,62],[70,78],[130,78],[100,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="${c}"/>`).join('');
    case 'kel':return `<path d="M52 104 Q52 84 58 78 L62 100Z M148 104 Q148 84 142 78 L138 100Z" fill="${c}"/>`;
    case 'kasket':return `<path d="M50 84 Q52 44 100 42 Q148 44 150 84 Z" fill="#3a3a34"/><path d="M48 84 Q100 70 160 88 Q120 96 48 92Z" fill="#2a2a26"/><path d="M52 92 L56 104 M148 92 L144 104" stroke="${c}" stroke-width="6"/>`;
    default:return '';
  }
}
/* o: {skin,hair,hc,eye,cloth,acc:{glasses,earrings,beard,mustache,stubble,lips,old,blush,scarf}} */
function portrait(o,id){
  const sk=SKIN[o.skin??1],hc=typeof o.hc==='string'?o.hc:HAIRC[o.hc??0],ey=EYEC[o.eye??0],cl=typeof o.cloth==='string'?o.cloth:CLOTH[o.cloth??0];
  const a=o.acc||{},sd=darker(sk,.86),lip=a.lips||darker(sk,.7);
  const d=(Math.abs([...(id||'x')].reduce((h,c)=>h*31+c.charCodeAt(0),7))%40)/10;
  return `<svg viewBox="0 0 200 240" class="pt" aria-hidden="true"><g class="breath">
  ${hairBack(o.hair,hc)}
  <path d="M26 240 Q30 188 78 174 L100 190 L122 174 Q170 188 174 240Z" fill="${cl}"/>
  <path d="M78 174 L100 206 L122 174 L114 172 L100 192 L86 172Z" fill="${darker(cl,.75)}"/>
  ${a.scarf?`<path d="M74 170 Q100 196 126 170 L130 184 Q100 210 70 184Z" fill="${a.scarf}"/>`:''}
  <path d="M86 146 H114 V182 Q100 192 86 182Z" fill="${sd}"/>
  <ellipse cx="53" cy="110" rx="8" ry="12" fill="${sd}"/><ellipse cx="147" cy="110" rx="8" ry="12" fill="${sd}"/>
  <ellipse cx="100" cy="102" rx="47" ry="57" fill="${sk}"/>
  ${a.old?`<path d="M66 108 l-6 3 M66 113 l-5 4 M134 108 l6 3 M134 113 l5 4 M84 64 q16 -4 32 0 M88 70 q12 -3 24 0" stroke="${sd}" stroke-width="1.6" fill="none"/>`:''}
  ${a.blush?`<ellipse cx="74" cy="124" rx="10" ry="6" fill="#ff8a7a" opacity=".28"/><ellipse cx="126" cy="124" rx="10" ry="6" fill="#ff8a7a" opacity=".28"/>`:''}
  <g class="eye"><ellipse cx="82" cy="104" rx="9.5" ry="6.5" fill="#fff"/><circle cx="82" cy="104" r="5" fill="${ey}"/><circle cx="82" cy="104" r="2.4" fill="#111"/><circle cx="84" cy="102" r="1.4" fill="#fff"/>
  <ellipse cx="118" cy="104" rx="9.5" ry="6.5" fill="#fff"/><circle cx="118" cy="104" r="5" fill="${ey}"/><circle cx="118" cy="104" r="2.4" fill="#111"/><circle cx="120" cy="102" r="1.4" fill="#fff"/></g>
  ${a.lashes?`<path d="M72 99 q10 -6 20 0 M108 99 q10 -6 20 0" stroke="#1a1010" stroke-width="2.2" fill="none"/>`:''}
  <g class="lid" style="animation-delay:${d}s"><ellipse cx="82" cy="104" rx="10.5" ry="7.5" fill="${sk}"/><ellipse cx="118" cy="104" rx="10.5" ry="7.5" fill="${sk}"/></g>
  <path d="M70 ${a.brow||90} q12 -7 24 -1 M106 ${(a.brow||90)-1} q12 -6 24 1" stroke="${o.hair==='kel'||a.old?'#9a948a':darker(hc,.8)}" stroke-width="${a.thick?4.5:3}" fill="none" stroke-linecap="round"/>
  <path d="M100 108 Q95 124 99 128 Q104 130 107 126" stroke="${darker(sk,.72)}" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${a.stubble?`<path d="M58 128 Q64 166 100 160 Q136 166 142 128 Q138 154 100 156 Q62 154 58 128Z" fill="${hc}" opacity=".28"/>`:''}
  ${a.beard?`<path d="M56 120 Q60 176 100 170 Q140 176 144 120 Q138 150 120 150 Q100 140 80 150 Q62 150 56 120Z" fill="${hc}"/>`:''}
  <g class="mouth"><path class="m0" d="M88 140 Q100 147 112 140" stroke="${lip}" stroke-width="${a.lips?4:2.6}" fill="none" stroke-linecap="round"/><ellipse class="m1" cx="100" cy="142" rx="8" ry="5" fill="#5a2020" stroke="${lip}" stroke-width="2"/></g>
  ${a.mustache?`<path d="M84 134 Q100 126 116 134 Q100 132 84 134Z" fill="${a.mustache===1?hc:a.mustache}" stroke="${a.mustache===1?hc:a.mustache}" stroke-width="3"/>`:''}
  ${hairFront(o.hair,hc)}
  ${a.glasses?`<g fill="#ffffff14" stroke="${a.glasses}" stroke-width="2.4"><rect x="68" y="94" width="28" height="20" rx="7"/><rect x="104" y="94" width="28" height="20" rx="7"/><path d="M96 102 Q100 98 104 102 M68 100 L54 98 M132 100 L146 98" fill="none"/></g>`:''}
  ${a.earrings?`<circle cx="52" cy="124" r="3.5" fill="${a.earrings}"/><circle cx="148" cy="124" r="3.5" fill="${a.earrings}"/>`:''}
  </g></svg>`;
}

/* ---------- Animasyonlu arka planlar (400x700 dikey) ---------- */
const stars=n=>Array.from({length:n},(_,i)=>{const x=(i*97)%400,y=(i*53)%300,r=(i%3)*.5+.6;return `<circle class="tw" style="animation-delay:${(i%7)*.4}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`}).join('');
const waves=(y,c,n=8)=>`<g class="wv">${Array.from({length:n},(_,i)=>`<rect x="${(i*71)%400-40}" y="${y+i*14}" width="${30+(i*13)%40}" height="2" rx="1" fill="${c}" opacity="${.25+(i%3)*.15}"/>`).join('')}</g>`;
const sky=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="700" fill="url(#${id})"/>`;
const BG={
yali:`${sky('gy','#07161a','#1d4a4f')}${stars(40)}
<circle cx="300" cy="120" r="70" fill="#ffd9cc" opacity=".06"/><circle cx="300" cy="120" r="26" fill="#ffe3d8"/>
<path d="M0 330 Q80 290 170 312 T330 300 T400 306 V420 H0Z" fill="#12343a"/>
<g fill="#0c262a"><rect x="40" y="290" width="200" height="120"/><path d="M28 294 L140 236 L252 294Z"/><rect x="180" y="262" width="96" height="148"/><path d="M170 266 L228 228 L286 266Z"/></g>
<g fill="#ffb39f"><rect class="fl" x="62" y="312" width="16" height="26" rx="2"/><rect x="96" y="312" width="16" height="26" rx="2" opacity=".3"/><rect class="fl" style="animation-delay:1.3s" x="130" y="312" width="16" height="26" rx="2"/><rect x="200" y="286" width="16" height="26" rx="2" opacity=".3"/><rect class="fl" style="animation-delay:.6s" x="236" y="286" width="16" height="26" rx="2"/></g>
<rect x="180" y="336" width="100" height="6" fill="#ff7a5c"/>
<rect y="410" width="400" height="290" fill="#0a1d20"/>
${waves(424,'#ffd9cc',14)}
<g class="boat"><rect x="0" y="470" width="44" height="8" rx="3" fill="#183a40"/><circle cx="36" cy="466" r="2.5" fill="#ff7a5c"/></g>`,
city:`${sky('gc','#081719','#27595d')}${stars(30)}
<circle class="blk" cx="320" cy="90" r="2.4" fill="#ff5a4a"/>
<g fill="#12343a"><rect x="0" y="380" width="80" height="320"/><rect x="76" y="340" width="56" height="360"/><rect x="270" y="360" width="80" height="340"/><rect x="340" y="320" width="60" height="380"/></g>
<g fill="#0c262a"><rect x="176" y="250" width="40" height="450"/><path d="M170 252 L196 180 L222 252Z"/><rect x="120" y="400" width="70" height="300"/><rect x="212" y="380" width="70" height="320"/></g>
<g fill="#ffb39f"><rect class="fl" x="188" y="270" width="6" height="10"/><rect x="198" y="270" width="6" height="10"/><rect x="134" y="420" width="8" height="12"/><rect class="fl" style="animation-delay:2s" x="232" y="400" width="8" height="12"/><rect x="290" y="390" width="8" height="12" opacity=".4"/><rect x="20" y="410" width="8" height="12" opacity=".4"/></g>
<rect y="610" width="400" height="90" fill="#071416"/>
<g class="car"><rect x="-60" y="640" width="40" height="4" rx="2" fill="#ffd9cc"/></g><g class="car c2"><rect x="-60" y="660" width="40" height="4" rx="2" fill="#ff5a4a"/></g>`,
room:`<rect width="400" height="700" fill="#0b1c1f"/>
<rect x="250" y="120" width="130" height="200" fill="#071416" stroke="#2a525a" stroke-width="3"/><rect x="250" y="120" width="130" height="200" fill="#7cc4b4" opacity=".05"/>
<g class="lamp"><path d="M200 0 V120" stroke="#2a525a" stroke-width="3"/><path d="M168 120 H232 L256 156 H144Z" fill="#1d4a4f"/><path d="M146 156 L40 700 H360 L254 156Z" fill="#ffd9cc" opacity=".08"/><ellipse cx="200" cy="158" rx="40" ry="6" fill="#ffe3d8" opacity=".7"/></g>
<rect x="60" y="520" width="280" height="18" rx="4" fill="#1d4a4f"/><rect x="80" y="538" width="12" height="160" fill="#143238"/><rect x="308" y="538" width="12" height="160" fill="#143238"/>
<rect x="150" y="496" width="20" height="24" rx="3" fill="#7cc4b4" opacity=".6"/><rect x="200" y="508" width="56" height="12" rx="2" fill="#e9efe8" opacity=".7"/>`,
home:`<rect width="400" height="700" fill="#143238"/>
<rect x="70" y="90" width="260" height="300" rx="6" fill="#0a1a1d"/>
<g class="rain">${Array.from({length:22},(_,i)=>`<rect x="${80+(i*37)%240}" y="${(i*61)%280}" width="1.4" height="22" fill="#9fbab4" opacity=".5"/>`).join('')}</g>
<circle cx="260" cy="160" r="18" fill="#ffd9cc" opacity=".8"/>
<path d="M200 90 V390 M70 240 H330" stroke="#2a525a" stroke-width="8"/>
<rect x="56" y="390" width="288" height="14" fill="#2a525a"/>
<g class="glow"><circle cx="340" cy="470" r="80" fill="#ffb39f" opacity=".12"/><path d="M320 700 V500 L340 470 L360 500 V700" fill="#0f2427"/><circle cx="340" cy="482" r="10" fill="#ffb39f"/></g>
<rect x="30" y="560" width="120" height="140" rx="10" fill="#1d4a4f"/><path d="M50 560 Q60 500 90 480 Q100 520 120 560" fill="#4e6b3a"/>`,
cafe:`${sky('gk','#08181b','#1a3f44')}${stars(18)}
<path d="M0 140 Q100 180 200 150 T400 160" stroke="#2a525a" fill="none"/>${Array.from({length:12},(_,i)=>`<circle class="tw" style="animation-delay:${i*.3}s" cx="${i*36+10}" cy="${150+Math.sin(i)*14}" r="4" fill="#ffd2a8"/>`).join('')}
<rect y="330" width="400" height="120" fill="#0a1d20"/>${waves(340,'#ffd9cc',6)}
<g class="boat"><rect x="0" y="380" width="70" height="12" rx="4" fill="#e9efe8" opacity=".75"/><rect x="14" y="368" width="36" height="12" fill="#e9efe8" opacity=".6"/></g>
<rect y="450" width="400" height="250" fill="#1d3a3e"/><ellipse cx="200" cy="560" rx="150" ry="40" fill="#e9efe8" opacity=".9"/><ellipse cx="200" cy="556" rx="150" ry="36" fill="#f4f1ea"/>
<rect x="150" y="510" width="14" height="40" rx="3" fill="#fff" opacity=".7"/><rect x="236" y="510" width="14" height="40" rx="3" fill="#fff" opacity=".7"/><circle cx="200" cy="548" r="14" fill="#ff7a5c" opacity=".7"/>`,
garden:`${sky('gg','#1d3b3f','#ff9c7a')}
<circle cx="90" cy="240" r="40" fill="#ffd9cc" opacity=".7"/>
<path d="M0 400 Q100 340 200 380 T400 360 V700 H0Z" fill="#244a40"/>
<g class="sway">${Array.from({length:7},(_,i)=>`<path d="M${i*60+20} 120 V160" stroke="#3a2a2c"/><circle cx="${i*60+20}" cy="168" r="10" fill="#ffcf9e" opacity=".9"/>`).join('')}</g>
<path d="M0 110 Q200 160 400 110" stroke="#3a2a2c" fill="none" stroke-width="2"/>
<g fill="#183a30"><circle cx="40" cy="420" r="60"/><circle cx="360" cy="430" r="70"/></g>
<rect x="100" y="520" width="200" height="12" rx="4" fill="#e9efe8"/><rect x="120" y="532" width="8" height="160" fill="#cfd8d2"/><rect x="272" y="532" width="8" height="160" fill="#cfd8d2"/>`,
olive:`${sky('go','#ff9a6e','#ffd9b0')}
<circle cx="280" cy="300" r="50" fill="#fff1dc"/><rect y="320" width="400" height="80" fill="#3a6f8c"/>${waves(330,'#fff1dc',6)}
<path d="M0 380 Q200 350 400 380 V700 H0Z" fill="#6f7d4a"/>
${[60,170,300,370].map((x,i)=>`<g class="sway" style="animation-delay:${i*.5}s"><path d="M${x} 520 Q${x-6} 460 ${x+4} 420" stroke="#5a4636" stroke-width="10" fill="none"/><ellipse cx="${x}" cy="410" rx="50" ry="30" fill="#7e8f5a"/><ellipse cx="${x+20}" cy="396" rx="30" ry="20" fill="#93a46c"/></g>`).join('')}`,
office:`<rect width="400" height="700" fill="#122a2e"/>
<rect x="40" y="80" width="320" height="260" fill="#0a1a1d"/><g class="blinds">${Array.from({length:12},(_,i)=>`<rect x="40" y="${86+i*21}" width="320" height="9" fill="#ffd9cc" opacity=".14"/>`).join('')}</g>
<g class="fan"><ellipse cx="200" cy="30" rx="120" ry="6" fill="#1d4a4f"/></g>
<rect x="40" y="520" width="320" height="16" fill="#2a525a"/><rect x="250" y="470" width="60" height="50" fill="#1d4a4f"/><path d="M280 470 L270 440 H310 Z" fill="#7cc4b4" opacity=".7"/><ellipse cx="280" cy="520" rx="60" ry="10" fill="#ffd9cc" opacity=".12"/>
<rect x="80" y="496" width="100" height="24" fill="#e9efe8" opacity=".8"/><rect x="84" y="490" width="100" height="24" fill="#dfece8" opacity=".9"/>`,
hospital:`<rect width="400" height="700" fill="#dfe8e5"/><rect y="440" width="400" height="260" fill="#b9c9c4"/>
${[0,1,2,3].map(i=>`<rect x="${20+i*100}" y="200" width="60" height="230" fill="#9fb8b3"/><rect class="fl" style="animation-delay:${i*.7}s" x="${20+i*100}" y="60" width="60" height="10" fill="#fff"/>`).join('')}
<path d="M200 440 L0 700 M200 440 L400 700" stroke="#9fb8b3"/>`,
ferry:`${sky('gf','#2a4a55','#8fb3b8')}
<g class="rain">${Array.from({length:26},(_,i)=>`<rect x="${(i*31)%400}" y="${(i*47)%500}" width="1.4" height="26" fill="#fff" opacity=".35"/>`).join('')}</g>
<path d="M0 330 Q120 300 240 320 T400 310 V360 H0Z" fill="#3e6670"/>
<rect y="360" width="400" height="200" fill="#2a5560"/>${waves(370,'#fff',10)}
<g class="gull"><path d="M40 160 q10 -10 20 0 q10 -10 20 0" stroke="#fff" fill="none" stroke-width="2"/></g><g class="gull g2"><path d="M300 120 q8 -8 16 0 q8 -8 16 0" stroke="#fff" fill="none" stroke-width="2"/></g>
<rect y="540" width="400" height="160" fill="#c8d2cf"/><rect y="520" width="400" height="20" fill="#e9efe8"/>${Array.from({length:9},(_,i)=>`<rect x="${i*50}" y="470" width="4" height="60" fill="#e9efe8"/>`).join('')}<rect y="468" width="400" height="6" fill="#e9efe8"/>`,
court:`<rect width="400" height="700" fill="#2a2320"/><rect x="0" y="0" width="400" height="300" fill="#3a2e28"/>
${[0,1,2,3,4].map(i=>`<rect x="${i*90+10}" y="40" width="40" height="260" fill="#4a3a30"/>`).join('')}
<rect x="60" y="360" width="280" height="80" fill="#5a4334"/><rect x="0" y="560" width="400" height="140" fill="#1f1916"/>
<circle cx="200" cy="200" r="34" fill="#c9a063" opacity=".5"/>`
};
window.ART={portrait,BG,SKIN,HAIRC,EYEC,CLOTH,darker};
})();
