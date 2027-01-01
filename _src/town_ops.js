/* ===== 😷 수술실 · 🦷 어린이 치과: 아림이가 손으로 직접 해요 (2026-12-29) =====
   단계마다 ① 할 일을 읽고 알맞은 도구 고르기 → ② 손가락으로 직접 하기(긋기·문지르기·끌기·꾹 누르기·누르기).
   환자 이름표, 아픈 자리, 크기, 개수가 매번 달라져서 외워서 풀 수 없어요. */
(function(){
  const g=id=>document.getElementById(id),snd=n=>{try{window.SFX&&SFX(n);}catch(e){}};
  const R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pk=a=>a[Math.floor(R()*a.length)],shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const jo=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return w+(c>=44032&&c<=55203&&(c-44032)%28?a:b);};
  const day=()=>{const n=new Date();return Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);};
  const KEY="arim-b2-ops",ld=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&x.s)return x;}catch(e){}return {s:{},t:0,op:0,dt:0};};
  let O=ld();const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(O));}catch(e){}window.PTS.ops=O.t||0;};window.PTS.ops=O.t||0;
  const MAXD=3,tdy=k=>{const v=O[k]||0;return Math.floor(v/100)===day()?v%100:0;};

  /* ---------- 그림 재료 ---------- */
  const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
   <linearGradient id="oMet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset=".45" stop-color="#b9c7d6"/><stop offset=".6" stop-color="#eef4fa"/><stop offset="1" stop-color="#8496a9"/></linearGradient>
   <linearGradient id="oDrp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fcfc0"/><stop offset="1" stop-color="#3f9f97"/></linearGradient>
   <radialGradient id="oSkin" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#ffeadb"/><stop offset=".6" stop-color="#fbcfb2"/><stop offset="1" stop-color="#e9a987"/></radialGradient>
   <radialGradient id="oIn" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffb3b0"/><stop offset=".7" stop-color="#e98088"/><stop offset="1" stop-color="#c75c6c"/></radialGradient>
   <radialGradient id="oGut" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#ffe0dc"/><stop offset=".5" stop-color="#ffaeb0"/><stop offset="1" stop-color="#e07a86"/></radialGradient>
   <radialGradient id="oRed" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#ff9d8f"/><stop offset=".5" stop-color="#ef4f4f"/><stop offset="1" stop-color="#b32a3b"/></radialGradient>
   <radialGradient id="oYel" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#fffbe0"/><stop offset=".6" stop-color="#ffe07a"/><stop offset="1" stop-color="#e0b23c"/></radialGradient>
   <radialGradient id="oBlu" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#eaf7ff"/><stop offset=".55" stop-color="#8ccbf5"/><stop offset="1" stop-color="#4a95d6"/></radialGradient>
   <radialGradient id="oGrn" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#eaffd9"/><stop offset=".55" stop-color="#9bdc7a"/><stop offset="1" stop-color="#5aab49"/></radialGradient>
   <radialGradient id="oBone" cx=".4" cy=".2" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#fbf2dc"/><stop offset="1" stop-color="#d9c59b"/></radialGradient>
   <linearGradient id="oTth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#fdf8ec"/><stop offset="1" stop-color="#dccfb2"/></linearGradient>
   <radialGradient id="oLamp" cx=".5" cy=".1" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
   <linearGradient id="oHdl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb27a"/><stop offset=".4" stop-color="#ff8a65"/><stop offset="1" stop-color="#d9603d"/></linearGradient>
   <linearGradient id="oHdb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9d8ff"/><stop offset=".4" stop-color="#5aa9e6"/><stop offset="1" stop-color="#2f78b8"/></linearGradient>
   <filter id="oSh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#3b2030" flood-opacity=".28"/></filter></defs></svg>`;
  const shine=(x,y,rx,ry,r)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(${r||0} ${x} ${y})"/>`;
  /* 도구: 100×100 칸, 끝이 왼쪽 아래(12,88)를 향해요 */
  const rod=(c,w,x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const TOOL={
   knife:["메스","살을 조금 여는 칼이에요",`${rod("#5b6b7c",13,44,56,84,16)}${rod("#dfe8f1",8,44,56,84,16)}<path d="M12 88 Q16 62 38 50 L50 62 Q34 82 12 88Z" fill="url(#oMet)" stroke="#7c8fa3" stroke-width="2"/>`],
   swab:["소독솜","균을 닦아 내는 솜이에요",`${rod("#7c8fa3",8,40,60,86,14)}${rod("#e8eff6",4,40,60,86,14)}<circle cx="28" cy="72" r="20" fill="#d99a56"/><circle cx="24" cy="66" r="13" fill="#f0bd84"/>${shine(20,61,6,4,-30)}`],
   mask:["잠 오는 마스크","수술 동안 푹 자게 해 줘요",`<path d="M66 26 Q96 20 90 62 Q86 88 98 94" fill="none" stroke="#8ccbf5" stroke-width="9" stroke-linecap="round"/><ellipse cx="42" cy="54" rx="34" ry="30" fill="url(#oBlu)" opacity=".92"/><ellipse cx="42" cy="58" rx="22" ry="17" fill="#ffffff" opacity=".45"/><circle cx="62" cy="32" r="11" fill="#4a95d6"/>${shine(28,38,9,5,-30)}`],
   needle:["바늘과 실","열린 곳을 꿰매요",`<path d="M12 88 Q30 40 76 26" fill="none" stroke="#7c8fa3" stroke-width="7" stroke-linecap="round"/><path d="M12 88 Q30 40 76 26" fill="none" stroke="#f3f7fb" stroke-width="3" stroke-linecap="round"/><path d="M76 26 Q100 34 84 54 Q64 74 90 90" fill="none" stroke="#6c5ce7" stroke-width="5" stroke-linecap="round"/>`],
   gauze:["거즈","꾹 눌러 피를 멈춰요",`<rect x="16" y="22" width="66" height="62" rx="10" fill="#fff" stroke="#cfd9e4" stroke-width="3"/><path d="M16 42h66M16 62h66M38 22v62M60 22v62" stroke="#dfe7ef" stroke-width="3"/><rect x="22" y="28" width="26" height="9" rx="4" fill="#fff"/>`],
   band:["반창고","꿰맨 곳을 덮어요",`<g transform="rotate(-40 50 50)"><rect x="6" y="34" width="88" height="32" rx="16" fill="#f7b98d"/><rect x="34" y="34" width="32" height="32" fill="#ffe2cd"/><circle cx="18" cy="44" r="2" fill="#d98c5c"/><circle cx="18" cy="56" r="2" fill="#d98c5c"/><circle cx="82" cy="44" r="2" fill="#d98c5c"/><circle cx="82" cy="56" r="2" fill="#d98c5c"/><rect x="12" y="38" width="76" height="6" rx="3" fill="#fff" opacity=".4"/></g>`],
   forc:["집게","작은 것을 집어요",`<path d="M12 88 L64 22 Q74 12 84 20" fill="none" stroke="#7c8fa3" stroke-width="9" stroke-linecap="round"/><path d="M16 92 L82 40 Q92 30 84 20" fill="none" stroke="#7c8fa3" stroke-width="9" stroke-linecap="round"/><path d="M12 88 L64 22 Q74 12 84 20" fill="none" stroke="#f3f7fb" stroke-width="4" stroke-linecap="round"/><path d="M16 92 L82 40 Q92 30 84 20" fill="none" stroke="#dfe8f1" stroke-width="4" stroke-linecap="round"/>`],
   clip:["클립","꼭 집어서 막아요",`<rect x="18" y="38" width="66" height="13" rx="6" fill="url(#oHdb)"/><rect x="18" y="58" width="66" height="13" rx="6" fill="url(#oHdb)"/><circle cx="80" cy="54" r="14" fill="#2f78b8"/>${shine(40,42,16,2.5)}`],
   suck:["빨아들이는 관","고인 물을 쪽 빨아요",`<path d="M58 40 Q100 20 86 70 Q80 92 98 96" fill="none" stroke="#bfe3f5" stroke-width="11" stroke-linecap="round"/>${rod("#7c8fa3",13,16,84,58,40)}${rod("#f3f7fb",7,16,84,58,40)}`],
   drv:["나사 돌리개","나사를 돌려 박아요",`${rod("#7c8fa3",8,14,86,52,48)}${rod("#f3f7fb",4,14,86,52,48)}<g transform="rotate(45 68 32)"><rect x="56" y="4" width="24" height="52" rx="11" fill="url(#oHdl)"/><path d="M63 10v40M72 10v40" stroke="#c9532f" stroke-width="2.5"/></g>`],
   scope:["내시경","몸속을 보는 긴 카메라예요",`<path d="M14 86 Q34 88 32 62 Q30 34 58 36" fill="none" stroke="#2f3b4a" stroke-width="12" stroke-linecap="round"/><circle cx="14" cy="86" r="8" fill="#fff3b0"/><circle cx="14" cy="86" r="4" fill="#ffd23f"/><rect x="54" y="18" width="36" height="34" rx="9" fill="#4a5a6d"/><rect x="60" y="24" width="24" height="15" rx="4" fill="#8ce0ff"/>`],
   o2:["산소 마스크","숨을 편하게 해 줘요",`<path d="M62 30 Q98 20 92 92" fill="none" stroke="#bfeccb" stroke-width="9" stroke-linecap="round"/><path d="M14 58 Q18 22 48 22 Q72 26 70 58 Q58 84 42 84 Q24 84 14 58Z" fill="url(#oGrn)" opacity=".9"/><text x="42" y="64" text-anchor="middle" font-size="26" font-family="Jua,sans-serif" fill="#23682a">O₂</text>`],
   iv:["링거 약","피로 약을 천천히 넣어요",`<rect x="28" y="8" width="44" height="58" rx="12" fill="#dff3ff" stroke="#7fb6dc" stroke-width="3"/><path d="M31 36h38v18q0 9-9 9H40q-9 0-9-9Z" fill="#7cc7f4"/><path d="M50 66v16q0 10-10 10H22" fill="none" stroke="#7fb6dc" stroke-width="5" stroke-linecap="round"/>${shine(38,22,4,9)}`],
   mirror:["치과 거울","이를 구석구석 비춰 봐요",`${rod("#7c8fa3",9,42,58,86,14)}${rod("#f3f7fb",4,42,58,86,14)}<circle cx="28" cy="72" r="22" fill="url(#oMet)"/><circle cx="28" cy="72" r="16" fill="#cfeaff"/>${shine(22,66,7,4,-35)}`],
   drill:["드릴","썩은 곳을 갈아 내요",`${rod("#7c8fa3",5,12,88,28,70)}<g transform="rotate(45 56 44)"><rect x="42" y="4" width="26" height="66" rx="11" fill="url(#oMet)"/><rect x="42" y="14" width="26" height="12" fill="#5aa9e6"/></g><path d="M80 20 Q98 14 96 40" fill="none" stroke="#9fb3c8" stroke-width="7" stroke-linecap="round"/>`],
   resin:["이 반죽","구멍을 하얗게 메워요",`<g transform="rotate(45 50 50)"><rect x="37" y="6" width="26" height="60" rx="7" fill="#fff" stroke="#cdbf9c" stroke-width="3"/><rect x="37" y="20" width="26" height="20" fill="#f7e3ad"/><path d="M42 66h16l-5 24h-6Z" fill="#8fa3b7"/></g>`],
   light:["파란 빛","반죽을 단단하게 굳혀요",`<path d="M6 98 L38 58 L52 72Z" fill="#6bb8ff" opacity=".65"/><g transform="rotate(45 60 40)"><rect x="47" y="4" width="26" height="58" rx="11" fill="#f3f7fb" stroke="#a9b8c8" stroke-width="3"/><circle cx="60" cy="24" r="6" fill="#3f8cff"/><rect x="50" y="60" width="20" height="9" rx="4" fill="#3f8cff"/></g>`],
   scaler:["치석 긁개","딱딱한 치석을 떼요",`<path d="M12 80 Q12 96 28 84 L42 60" fill="none" stroke="#7c8fa3" stroke-width="7" stroke-linecap="round"/>${rod("#7c8fa3",13,44,56,84,16)}${rod("#eef4fa",7,44,56,84,16)}`],
   brush:["칫솔","이를 뽀득뽀득 닦아요",`<g transform="rotate(-45 50 50)"><rect x="4" y="44" width="92" height="13" rx="6" fill="url(#oHdb)"/><rect x="6" y="24" width="32" height="22" rx="4" fill="#fff" stroke="#9fd0f2" stroke-width="2"/><path d="M12 26v18M18 26v18M24 26v18M30 26v18" stroke="#7cc7f4" stroke-width="3"/><path d="M8 24q10-12 28 0" fill="#ff9ebb"/></g>`],
   fpl:["이 뽑는 집게","흔들리는 젖니를 잡아요",`<path d="M14 82 Q8 62 30 56 L82 14" fill="none" stroke="#7c8fa3" stroke-width="11" stroke-linecap="round"/><path d="M22 90 Q42 92 44 68 L92 32" fill="none" stroke="#7c8fa3" stroke-width="11" stroke-linecap="round"/><path d="M14 82 Q8 62 30 56 L82 14M22 90 Q42 92 44 68 L92 32" fill="none" stroke="#f3f7fb" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="62" r="7" fill="#7c8fa3"/>`],
   gel:["안 아픈 젤","잇몸을 얼얼하게 해요",`<g transform="rotate(40 50 50)"><rect x="32" y="14" width="36" height="56" rx="9" fill="#ff9ebb"/><rect x="32" y="8" width="36" height="9" rx="4" fill="#e0668a"/><path d="M40 70h20l-4 14h-12Z" fill="#fff" stroke="#e0a5b7" stroke-width="2"/><circle cx="50" cy="42" r="10" fill="#fff"/></g><circle cx="16" cy="86" r="7" fill="#ffc3d5"/>`],
   floss:["치실","이 사이에 낀 것을 빼요",`<path d="M20 82 Q6 50 36 34 L80 12" fill="none" stroke="#3fb58f" stroke-width="10" stroke-linecap="round"/><path d="M20 82 Q44 92 50 56" fill="none" stroke="#3fb58f" stroke-width="8" stroke-linecap="round"/><line x1="20" y1="82" x2="50" y2="54" stroke="#fff" stroke-width="3"/>`],
   coat:["코팅 붓","이에 튼튼 옷을 입혀요",`${rod("#d9603d",10,44,56,86,14)}${rod("#ffb27a",4,44,56,86,14)}<rect x="30" y="54" width="18" height="16" fill="url(#oMet)" transform="rotate(45 39 62)"/><path d="M12 88 Q12 68 30 60 L40 70 Q32 88 12 88Z" fill="#fff" stroke="#9fd0f2" stroke-width="3"/>`],
   brk:["교정 단추","이에 붙여 줄을 끼워요",`<rect x="16" y="26" width="68" height="50" rx="12" fill="url(#oMet)" stroke="#7c8fa3" stroke-width="3"/><path d="M16 51h68" stroke="#6b7d90" stroke-width="7"/><path d="M38 26v50M62 26v50" stroke="#93a5b8" stroke-width="4"/>${shine(32,34,10,3)}`]};
  const OPT=["knife","swab","mask","needle","gauze","band","forc","clip","suck","drv","scope","o2","iv"],DTT=["mirror","drill","resin","light","scaler","brush","fpl","gel","floss","coat","brk","gauze"];
  const tico=k=>`<svg viewBox="0 0 100 100">${TOOL[k][2]}</svg>`;

  /* ---------- 화면 ---------- */
  const W=640,H=420;
  const lamp=()=>`<rect width="${W}" height="${H}" fill="url(#oLamp)" pointer-events="none"/>`;
  /* 초록 천 가운데로 살이 보여요. c: cut(0~1), open(속 그림), st(꿰맨 수), band */
  const LINE=(n)=>({x1:320-n/2,x2:320+n/2,y:215});
  function skin(c,inside){
    const L=LINE(c.len||280);let h=`<rect width="${W}" height="${H}" fill="url(#oDrp)"/><path d="M0 60Q160 30 320 62T640 50M0 380Q180 350 330 384T640 366" stroke="#ffffff44" stroke-width="6" fill="none"/>
     <ellipse cx="320" cy="215" rx="252" ry="166" fill="#2f857e"/><ellipse cx="320" cy="211" rx="244" ry="158" fill="url(#oSkin)"/>${shine(210,110,60,18,-22)}`;
    if(c.deco)h+=c.deco;
    if(c.open){h+=`<g><ellipse cx="320" cy="215" rx="190" ry="118" fill="#f7b79c"/><ellipse cx="320" cy="217" rx="180" ry="108" fill="url(#oIn)"/>${inside||""}<path d="M320 97v-52M320 333v52" stroke="url(#oMet)" stroke-width="14" stroke-linecap="round"/><path d="M296 101h48M296 329h48" stroke="#93a5b8" stroke-width="12" stroke-linecap="round"/></g>`;}
    else if(c.cut&&!c.band)h+=`<path d="M${L.x1} 215Q320 ${c.st?215:229} ${L.x2} 215Q320 ${c.st?215:201} ${L.x1} 215Z" fill="#d9606c" stroke="#d9606c" stroke-width="5" stroke-linejoin="round"/>`;
    if(c.st&&!c.open)for(let i=0;i<c.st;i++){const x=stX(i,c.st,c.len);h+=stitch(x,215);}
    if(c.band)h+=bandG(320,215);
    return h+lamp();}
  const stX=(i,n,len)=>{const L=LINE(len||280);return L.x1+(L.x2-L.x1)*(i+.5)/n;};
  const stitch=(x,y)=>`<path d="M${x-9} ${y-22}L${x+9} ${y+22}M${x+9} ${y-22}L${x-9} ${y+22}" stroke="#6c5ce7" stroke-width="6" stroke-linecap="round"/>`;
  const bandG=(x,y)=>`<g filter="url(#oSh)"><rect x="${x-140}" y="${y-38}" width="280" height="76" rx="36" fill="#f7b98d"/><rect x="${x-60}" y="${y-38}" width="120" height="76" fill="#ffe2cd"/><rect x="${x-120}" y="${y-30}" width="240" height="13" rx="6" fill="#fff" opacity=".4"/></g>`;
  const germ=(x,y,r,i)=>{const c=["url(#oGrn)","url(#oYel)","url(#oBlu)"][i%3];let sp="";for(let k=0;k<8;k++){const a=k*Math.PI/4;sp+=`<line x1="${x+Math.cos(a)*r*.7}" y1="${y+Math.sin(a)*r*.7}" x2="${x+Math.cos(a)*r*1.3}" y2="${y+Math.sin(a)*r*1.3}" stroke="#7bb765" stroke-width="5" stroke-linecap="round"/>`;}
    return `${sp}<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.3}" cy="${y-r*.05}" r="${r*.14}" fill="#33302e"/><circle cx="${x+r*.3}" cy="${y-r*.05}" r="${r*.14}" fill="#33302e"/><path d="M${x-r*.25} ${y+r*.4}q${r*.25} ${-r*.25} ${r*.5} 0" stroke="#33302e" stroke-width="2.5" fill="none"/>${shine(x-r*.35,y-r*.5,r*.25,r*.14,-30)}`;};
  const bowl=(x,y)=>`<g filter="url(#oSh)"><ellipse cx="${x}" cy="${y}" rx="66" ry="22" fill="#8fa3b7"/><path d="M${x-66} ${y}q8 52 66 52t66-52Z" fill="url(#oMet)"/><ellipse cx="${x}" cy="${y}" rx="55" ry="15" fill="#5f7386"/></g>`;
  /* 얼굴(마취·마무리) */
  function face(P,o){o=o||{};const hc=P.hc;return `<rect width="${W}" height="${H}" fill="${o.bg||"#d9f1ee"}"/><rect y="300" width="${W}" height="120" fill="${o.bg2||"#7ccfc4"}"/><rect x="150" y="190" width="340" height="190" rx="60" fill="#fff"/><rect x="150" y="190" width="340" height="30" rx="15" fill="#fff" opacity=".7"/>
     <g filter="url(#oSh)">${P.g==="f"?`<ellipse cx="184" cy="262" rx="32" ry="50" fill="${hc}" transform="rotate(14 184 262)"/><ellipse cx="456" cy="262" rx="32" ry="50" fill="${hc}" transform="rotate(-14 456 262)"/><circle cx="203" cy="214" r="13" fill="#ff8fb3"/><circle cx="437" cy="214" r="13" fill="#ff8fb3"/>`:""}<ellipse cx="320" cy="215" rx="122" ry="116" fill="url(#oSkin)"/><path d="M198 205Q196 88 320 86T442 205Q420 142 350 136Q250 150 198 205Z" fill="${hc}"/><ellipse cx="270" cy="112" rx="40" ry="12" fill="#fff" opacity=".22" transform="rotate(-20 270 112)"/></g>
     <circle cx="252" cy="252" r="20" fill="#ff9aa8" opacity=".5"/><circle cx="388" cy="252" r="20" fill="#ff9aa8" opacity=".5"/>
     ${o.sleep?`<path d="M256 222q16 14 32 0M352 222q16 14 32 0" stroke="#4a3528" stroke-width="7" fill="none" stroke-linecap="round"/><text x="450" y="110" font-size="42" font-family="Jua,sans-serif" fill="#6c84c9">z</text><text x="482" y="78" font-size="30" font-family="Jua,sans-serif" fill="#6c84c9">z</text>`
       :`<ellipse cx="272" cy="220" rx="13" ry="17" fill="#33302e"/><ellipse cx="368" cy="220" rx="13" ry="17" fill="#33302e"/><circle cx="277" cy="213" r="5" fill="#fff"/><circle cx="373" cy="213" r="5" fill="#fff"/>`}
     ${o.mask?`<g><ellipse cx="320" cy="272" rx="62" ry="46" fill="url(#oBlu)" opacity=".9"/>${shine(296,250,16,8,-30)}</g>`:`<path d="${o.sad?"M298 284q22 -18 44 0":"M292 268q28 30 56 0"}" stroke="#a8483f" stroke-width="7" fill="${o.sad?"none":"#d9606c"}" stroke-linecap="round" stroke-linejoin="round"/>`}`;}

  /* 입안: 젖니 스무 개 */
  const TX=i=>{const up=i<10,k=up?i:i-10,a=Math.PI*(up?1.07+.86*k/9:.93-.86*k/9);return {x:320+196*Math.cos(a),y:(up?218:232)+(up?112:118)*Math.sin(a),r:up?(k-4.5)*13:180-(k-4.5)*13,up:up,k:k};};
  const thP="M-20 -24Q-22 -34 0 -34Q22 -34 20 -24L21 10Q20 27 0 27Q-20 27 -21 10Z";
  const tooth=(i,o)=>{o=o||{};const t=TX(i),s=(t.k<2||t.k>7)?1.12:1;return `<g transform="translate(${t.x+(o.dx||0)} ${t.y+(o.dy||0)}) rotate(${t.r+(o.rot||0)}) scale(${s})" class="${o.cls||""}"><path d="${o.path||thP}" fill="${o.fill||"url(#oTth)"}" stroke="#d8c9a8" stroke-width="2"/><ellipse cx="-8" cy="-12" rx="4.5" ry="10" fill="#fff" opacity=".9"/>${o.in||""}</g>`;};
  function mouth(P,T,o){o=o||{};let h=`<rect width="${W}" height="${H}" fill="#fbcfb2"/><rect width="${W}" height="${H}" fill="url(#oSkin)"/><circle cx="70" cy="190" r="54" fill="#ff9aa8" opacity=".4"/><circle cx="570" cy="190" r="54" fill="#ff9aa8" opacity=".4"/><path d="M298 10q-16 22 6 28q16 6 32 0q22 -6 6 -28" fill="#f3b491"/>
     <ellipse cx="320" cy="225" rx="262" ry="184" fill="#e8808a"/><ellipse cx="320" cy="222" rx="256" ry="176" fill="#f59aa2"/>${shine(230,64,70,9,-10)}<ellipse cx="320" cy="225" rx="236" ry="158" fill="#8c2f42"/>
     <path d="M92 214Q100 72 320 70T548 214Q500 128 320 124T92 214Z" fill="#f8a0a8"/><path d="M92 238Q104 380 320 382T548 238Q500 326 320 330T92 238Z" fill="#f8a0a8"/>
     <ellipse cx="320" cy="262" rx="104" ry="54" fill="#f27f8c"/><path d="M320 226v66" stroke="#d9606f" stroke-width="5" stroke-linecap="round"/>${shine(280,238,26,8,-14)}`;
    for(let i=0;i<20;i++){const t=T[i];if(t&&t.gone){if(t.hole){const q=TX(i);h+=`<ellipse cx="${q.x}" cy="${q.y}" rx="13" ry="11" fill="#c94a5b"/>${t.newt?`<path d="M${q.x-9} ${q.y+3}q9 -15 18 0Z" fill="#fff"/>`:""}`;}continue;}h+=tooth(i,t);}
    return h+(o.top||"");}

  /* ---------- 진행 ---------- */
  let G=null;
  const say=h=>{const e=g("opsSay");if(e)e.innerHTML=h;};
  const ovl=()=>window.ARIM_OV.ov();
  function shell(){
    const o=ovl();o.classList.add("on");
    o.innerHTML=`${DEFS}<div class="ambbox wide opsbox" style="--oc:${G.kind==="op"?"#2f9c92":"#4a95d6"}"><button class="dexx" id="opsX">✕</button><div class="opshd"><b>${G.kind==="op"?"😷 수술실":"🦷 어린이 치과"}</b><span>${G.title}</span></div><div class="opsdots" id="opsD"></div>
      <div class="opsv" id="opsV"></div><div class="opssay" id="opsSay"></div><div class="optray" id="opsT"></div></div>`;
    g("opsX").onclick=quit;}
  function quit(){if(!G||G.end||G.i<2){close();return;}
    const t=g("opsT");if(t.querySelector(".opsq")){return;}
    G.pause=1;const q=document.createElement("div");q.className="opsq";q.innerHTML=`<div><b>아직 치료가 안 끝났어요. 나갈까요?</b><button class="hbtn" id="opsStay">계속할래요</button><button class="hbtn gray" id="opsOut">나갈래요</button></div>`;
    ovl().querySelector(".opsbox").appendChild(q);g("opsStay").onclick=()=>{q.remove();G.pause=0;};g("opsOut").onclick=close;}
  function close(){G=null;const o=ovl();o.classList.remove("on");o.innerHTML="";}
  const cur=()=>G.steps[G.i];
  function step(){
    if(!G)return;if(G.i>=G.steps.length){finish();return;}
    const s=cur(),n=G.steps.length;
    g("opsD").innerHTML=G.steps.map((_,i)=>`<i class="${i<G.i?"dn":i===G.i?"on":""}"></i>`).join("");
    g("opsV").innerHTML=`<svg id="opsS" viewBox="0 0 ${W} ${H}"><g id="opsB">${s.v()}</g><g id="opsA"></g><g id="opsC" pointer-events="none"></g></svg>`;
    g("opsT").innerHTML="";
    if(s.tool&&G.tool!==s.tool)return pickTool(s);
    act(s);}
  function pickTool(s){
    const pool=G.kind==="op"?OPT:DTT,bad=shf(pool.filter(x=>x!==s.tool&&!(s.not||[]).includes(x))).slice(0,3),L=shf(bad.concat([s.tool]));
    say(`<b>${s.ask}</b><br><small>알맞은 도구를 골라요</small>`);
    const T=g("opsT");delete T.dataset.ok;T.className="optray wait";T.innerHTML=L.map(k=>`<button data-tl="${k}">${tico(k)}<b>${TOOL[k][0]}</b></button>`).join("");
    setTimeout(()=>{if(g("opsT")===T)T.classList.remove("wait");},1600);
    T.querySelectorAll("[data-tl]").forEach(b=>b.onclick=()=>{if(T.classList.contains("wait")||b.classList.contains("no")||T.dataset.ok)return;const k=b.dataset.tl;
      if(k===s.tool){T.dataset.ok=1;G.tool=k;b.classList.add("ok");snd("ok");const me=G;setTimeout(()=>{if(G===me)act(s);},650);}
      else{G.miss++;b.classList.add("no");snd("no");say(`<b>${TOOL[k][0]}</b>: ${TOOL[k][1]}<br>${s.ask}`);T.classList.add("wait");setTimeout(()=>T.classList.remove("wait"),1100);}});}
  function act(s){
    const T=g("opsT");delete T.dataset.ok;T.className="optray";T.innerHTML=s.tool?`<div class="opshold">${tico(s.tool)}<span>${s.how||""}</span></div>`:(s.how?`<div class="opshold"><span>${s.how}</span></div>`:"");
    say(s.say);
    let done=false;const me=G,fin=()=>{if(done||G!==me)return;done=true;snd("ok");s.done&&s.done();const c=g("opsC");if(c)c.innerHTML="";
      if(s.good)say(`<b>${s.good}</b>`);setTimeout(()=>{if(G!==me)return;G.i++;step();},s.good?1700:800);};
    if(s.a!=="ask"){const b=document.createElement("button");b.className="opsre";b.id="opsRe";b.textContent="🔄 이 단계 다시";b.onclick=()=>{if(done||G!==me||G.pause)return;snd("pop");step();};g("opsV").appendChild(b);}
    ACT[s.a](s,()=>{fin();const b=g("opsRe");if(b)b.remove();});}
  function ptr(h,tool){
    const S=g("opsS"),C=g("opsC");let dn=false,id=null;
    /* 아이패드·갤럭시에서 꾹 누를 때 확대경·메뉴가 떠서 손을 뗀 것으로 끊기지 않게 */
    ["touchstart","touchmove"].forEach(n=>S.addEventListener(n,e=>{if(e.cancelable)e.preventDefault();},{passive:false}));S.addEventListener("contextmenu",e=>e.preventDefault());
    const P=e=>{const m=S.getScreenCTM().inverse(),p=S.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(m);return {x:q.x,y:q.y};};
    const cu=p=>{if(tool)C.innerHTML=`<g transform="translate(${p.x-12} ${p.y-88})" filter="url(#oSh)">${TOOL[tool][2]}</g>`;};
    S.addEventListener("pointerdown",e=>{if(!G||G.pause)return;e.preventDefault();if(dn){if(!e.isPrimary)return;up();}dn=true;id=e.pointerId;try{S.setPointerCapture(e.pointerId);}catch(_){}const p=P(e);cu(p);h.down&&h.down(p);});
    S.addEventListener("pointermove",e=>{if(!dn||e.pointerId!==id)return;const p=P(e);cu(p);h.move&&h.move(p);});
    const up=e=>{if(!dn||(e&&e.pointerId!==id))return;dn=false;C.innerHTML="";h.up&&h.up();};S.addEventListener("pointerup",up);S.addEventListener("pointercancel",up);}
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const ring=(x,y,r,t)=>`<g class="opsring" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#6c5ce7" stroke-width="4" stroke-dasharray="9 8"/></g>${t?`<text x="${x}" y="${y+10}" text-anchor="middle" font-size="28" font-family="Jua,sans-serif" fill="#4b3fb0" stroke="#fff" stroke-width="5" paint-order="stroke">${t}</text>`:""}`;
  const ACT={
    /* 문질러서 없애기 */
    rub(s,fin){const A=g("opsA"),L=G.L=s.items().map(o=>Object.assign({hp:100},o));A.innerHTML=L.map((o,i)=>`<g data-r="${i}">${o.svg}</g>`).join("");let last=null,left=L.length;
      const hit=(p,d)=>{L.forEach((o,i)=>{if(o.hp<=0||dist(o,p)>(o.r||24)+30)return;o.hp-=d;const e=A.querySelector(`[data-r="${i}"]`),k=Math.max(0,o.hp/100);e.setAttribute("opacity",s.fade?k:1);if(!s.fade)e.setAttribute("transform",`translate(${o.x*(1-k)} ${o.y*(1-k)}) scale(${k})`);
        if(o.hp<=0){e.remove();left--;snd("tick");if(!left)fin();}});};
      ptr({down:p=>{last=p;},move:p=>{const d=Math.min(40,dist(last,p));last=p;hit(p,d*(s.pow||.75));},up:()=>{last=null;}},s.tool);},
    /* 점선 따라 긋기 */
    trace(s,fin){const A=g("opsA"),d=s.d();A.innerHTML=`<path id="opP" d="${d}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".65"/><path d="${d}" fill="none" stroke="#6c5ce7" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/><path id="opQ" d="${d}" fill="none" stroke="${s.col||"#d9606c"}" stroke-width="${s.w||9}" stroke-linecap="round"/><g id="opK"></g>`;
      const P=g("opP"),Q=g("opQ"),len=P.getTotalLength();let L=0,on=false;
      const dr=()=>{Q.setAttribute("stroke-dasharray",L+" "+(len+50));if(!L)Q.setAttribute("stroke-dasharray","0 "+(len+50));const p=P.getPointAtLength(L);g("opK").innerHTML=ring(p.x,p.y,24);};dr();
      const go=p=>{let n=0;while(L<len&&n<14&&dist(P.getPointAtLength(Math.min(len,L+6)),p)<34){L+=6;n++;}if(n)dr();if(L>=len-1){g("opK").innerHTML="";Q.removeAttribute("stroke-dasharray");fin();}};
      ptr({down:p=>{on=dist(P.getPointAtLength(L),p)<90;if(on)go(p);else say(s.say+"<br><small>동그라미가 있는 곳부터 시작해요</small>");},move:p=>{if(on)go(p);},up:()=>{if(on&&L<len-1)say(s.say+"<br><small>괜찮아요! 멈춘 동그라미부터 이어서 해요</small>");on=false;}},s.tool);},
    /* 자리를 차례로 누르기 */
    tap(s,fin){const A=g("opsA"),L=G.L=s.pts();let k=0;
      const dr=()=>{A.innerHTML=L.map((p,i)=>i<k||p.ok?s.mk(p,i):ring(p.x,p.y,s.r||22,s.ord?i+1:"")).join("");};dr();
      ptr({down:p=>{let b=-1,bd=48;L.forEach((q,i)=>{if(q.ok)return;const d=dist(q,p);if(d<bd){bd=d;b=i;}});if(b<0)return;
        if(s.ord&&b!==L.findIndex(q=>!q.ok)){snd("no");say(s.say+`<br><small>${L.findIndex(q=>!q.ok)+1}번 차례예요. 숫자 순서대로 해요</small>`);return;}
        L[b].ok=1;snd("tick");dr();if(L.every(q=>q.ok))fin();}},s.tool);},
    /* 끌어다 놓기 */
    drag(s,fin){const A=g("opsA"),L=G.L=s.items(),me=G;let c=-1,o={x:0,y:0};const at=o=>`translate(${o.x} ${o.y})`,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
      L.forEach(q=>{q.hx=q.x;q.hy=q.y;});
      A.innerHTML=(s.under?s.under():"")+L.map(q=>q.ghost===0?"":`<g transform="translate(${q.tx} ${q.ty})" opacity=".45">${q.gs||`<circle r="34" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="10 9"/>`}</g>`).join("")+L.map((q,i)=>`<g data-m="${i}" transform="${at(q)}" class="opsmv">${q.svg}</g>`).join("")+`<g id="opG" pointer-events="none"></g>`;
      const E=i=>A.querySelector(`[data-m="${i}"]`),put=i=>{const e=E(i);if(e)e.setAttribute("transform",at(L[i]));};
      /* 아직 옮길 것이 남아 있으면 잡을 곳을 동그라미로 알려 줘요 */
      const hint=()=>{const e=g("opG");if(e)e.innerHTML=c>=0||L.some(q=>q.bad)?"":L.filter(q=>!q.ok&&!q.fly).map(q=>ring(q.x,q.y,L.length>1?24:30)).join("");};hint();
      const set=i=>{const q=L[i];q.ok=1;q.x=q.tx;q.y=q.ty;put(i);E(i).classList.remove("gb");snd("tick");c=-1;hint();if(L.every(z=>z.ok||z.bad)){g("opG").innerHTML="";fin();}};
      /* 놓치면 처음 자리로 스르르 돌아와요 */
      const home=i=>{const q=L[i],x=q.x,y=q.y,k={};q.fly=k;let t0=0;const go=t=>{if(G!==me||q.fly!==k||!E(i))return;t0=t0||t;const f=Math.min(1,(t-t0)/320),e=1-(1-f)*(1-f);q.x=x+(q.hx-x)*e;q.y=y+(q.hy-y)*e;put(i);if(f<1)requestAnimationFrame(go);else{q.fly=0;hint();}};requestAnimationFrame(go);};
      const near=(q,k)=>dist(q,{x:q.tx,y:q.ty})<k;
      ptr({down:p=>{c=-1;const rest=L.filter(q=>!q.ok).length;L.forEach((q,i)=>{if(!q.ok&&dist(q,p)<Math.max(q.gr||70,rest===1?140:0)&&(c<0||dist(q,p)<dist(L[c],p)))c=i;});if(c>=0){L[c].fly=0;o={x:L[c].x-p.x,y:L[c].y-p.y};E(c).classList.add("gb");hint();}},
        move:p=>{if(c<0)return;const q=L[c];q.x=cl(p.x+o.x,16,W-16);q.y=cl(p.y+o.y,16,H-16);put(c);if(!q.bad&&near(q,q.sr||38))set(c);},
        up:()=>{if(c<0)return;const i=c,q=L[i];c=-1;E(i).classList.remove("gb");
          if(q.bad&&near(q,70)){G.miss++;snd("no");say(`<b>${q.bad}</b>`);home(i);}
          else if(!q.bad&&near(q,Math.max(60,(q.sr||38)*1.6)))set(i);
          else{const far=dist(q,{x:q.hx,y:q.hy})>24;home(i);if(far)say(s.say+"<br><small>괜찮아요! 제자리로 돌아왔어요. 다시 끌어 봐요</small>");}}},s.free?null:s.tool);},
    /* 꾹 누르고 있기 */
    hold(s,fin){const A=g("opsA"),q=G.L=s.at(),ms=s.ms||2200;let f=0,on=false,t0=0,me=G;const cr=2*Math.PI*46;
      A.innerHTML=`<g id="opFx">${s.fx?s.fx(0):""}</g>${ring(q.x,q.y,38)}<circle id="opR" cx="${q.x}" cy="${q.y}" r="46" fill="none" stroke="#3fb58f" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 ${cr}" transform="rotate(-90 ${q.x} ${q.y})"/>`;
      const tk=t=>{if(!on||G!==me||!g("opR"))return;f=Math.min(1,f+(t-t0)/ms);t0=t;g("opR").setAttribute("stroke-dasharray",cr*f+" "+cr);if(s.fx)g("opFx").innerHTML=s.fx(f);if(s.cnt)say(`<b>${s.cnt[Math.min(s.cnt.length-1,Math.floor(f*s.cnt.length))]}</b>`);if(f>=1){on=false;fin();return;}requestAnimationFrame(tk);};
      ptr({down:p=>{if(dist(p,q)<110&&f<1){on=true;t0=performance.now();requestAnimationFrame(tk);}},move:p=>{if(on&&dist(p,q)>150)on=false;},up:()=>{if(on&&f<1)say(s.say+"<br><small>괜찮아요! 다시 누르면 이어서 돼요</small>");on=false;}},s.tool);},
    /* 그림에서 찾기 */
    find(s,fin){const A=g("opsA"),L=G.L=s.pts();let n=L.filter(q=>q.ok).length;const got=[];
      ptr({down:p=>{let b=null,bd=s.r||46;L.forEach(q=>{const d=dist(q,p);if(!q.hit&&d<bd){bd=d;b=q;}});if(!b)return;
        if(b.ok){b.hit=1;got.push(b);snd("tick");A.innerHTML=got.map(q=>`<circle cx="${q.x}" cy="${q.y}" r="${s.mr||34}" fill="none" stroke="#3fb58f" stroke-width="8"/>`).join("");if(got.length>=n)fin();else say(s.say+`<br><small>찾았어요! ${n-got.length}개 더 있어요</small>`);}
        else if(Date.now()-(G.lt||0)>500){G.lt=Date.now();G.miss++;snd("no");say(`${b.tip||s.tip}<br><small>${s.say}</small>`);}}},s.tool);},
    /* 글을 읽고 고르기 */
    ask(s,fin){const T=g("opsT"),L=G.L=shf(s.opts());T.className="optray col wait";T.innerHTML=L.map((o,i)=>`<button class="opsb" data-q="${i}">${o.t}</button>`).join("");setTimeout(()=>T.classList.remove("wait"),s.wait||2500);
      T.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{if(T.classList.contains("wait")||T.dataset.ok||b.classList.contains("no"))return;const o=L[+b.dataset.q];if(o.ok){T.dataset.ok=1;b.classList.add("ok");fin();}
        else{G.miss++;b.classList.add("no");snd("no");say(`${s.say}<br><small>${o.tip}</small>`);T.classList.add("wait");setTimeout(()=>T.classList.remove("wait"),1500);}});}
  };

  /* ---------- 환자 ---------- */
  const NM=[["이서준","이서진","이세준"],["김하윤","김하은","김아윤"],["박지우","박지유","박시우"],["최예린","최예림","최애린"],["정도윤","정도운","정두윤"],["한소율","한서율","한소윤"],["윤시아","윤지아","윤시하"],["오건우","오선우","오건후"],["강유나","강윤아","강유라"],["송민재","송민채","송인재"]];
  const mkP=old=>{const n=pk(NM);const gd=/린|아|율|나|윤/.test(n[0].slice(-1))?"f":"m";return {n:n[0],al:n.slice(1),age:old?ri(65,78):ri(5,9),g:gd,hc:old?"#cfd3d8":pk(["#4a3528","#33302e","#6b4a33"])};};
  const SIDE=["왼쪽","오른쪽"];
  /* 이름표 맞추기: 셋이 글자 하나, 숫자 하나씩만 달라요 */
  function tagStep(P,where){const T=(n,a,w)=>`🏷️ ${n} · ${a}살${w?" · "+w:""}`,sw=w=>w.includes("왼쪽")?w.replace("왼쪽","오른쪽"):w.replace("오른쪽","왼쪽"),sd=/쪽/.test(where)&&/왼쪽|오른쪽/.test(where);
    return {a:"ask",v:()=>face(P)+`<g filter="url(#oSh)"><rect x="24" y="22" width="222" height="136" rx="16" fill="#fff"/><rect x="24" y="22" width="222" height="34" rx="16" fill="#2f9c92"/><text x="135" y="46" text-anchor="middle" font-size="19" font-family="Jua,sans-serif" fill="#fff">수술 차트</text><g font-size="21" font-family="Jua,sans-serif" fill="#33302e"><text x="42" y="86">이름 ${P.n}</text><text x="42" y="114">나이 ${P.age}살</text><text x="42" y="142">수술 ${where}</text></g></g>`,
      say:`<b>수술 전에 꼭 확인해요!</b><br>차트와 <b>똑같은</b> 팔찌는 어느 것일까요?`,
      opts:()=>[{t:T(P.n,P.age,where),ok:1},{t:T(pk(P.al),P.age,where),tip:"이름을 한 글자씩 다시 읽어 봐요 🔎"},sd?{t:T(P.n,P.age,sw(where)),tip:"왼쪽과 오른쪽을 다시 봐요 🔎"}:{t:T(P.n,P.age+(R()<.5?1:-1),where),tip:"나이를 다시 봐요 🔎"}],good:"맞아요! 다른 사람을 수술하면 큰일이니까 꼭 확인해요"};}
  const rnd=(n,x0,x1,y0,y1,md,av)=>{const L=[];let t=0;while(L.length<n&&t++<900){const p={x:ri(x0,x1),y:ri(y0,y1)};if(L.every(q=>dist(p,q)>md)&&(!av||av(p)))L.push(p);}return L;};
  const wash=()=>({a:"rub",v:()=>`<rect width="${W}" height="${H}" fill="#cfeaf7"/><path d="M0 330h640v90H0Z" fill="#9fcfe6"/><rect x="290" y="0" width="60" height="70" rx="14" fill="url(#oMet)"/><path d="M306 70h28v60q-14 14-28 0Z" fill="#8ccbf5" opacity=".8"/><image href="emo/1f932.webp" x="170" y="100" width="300" height="300"/>`,
     items:()=>rnd(6,215,425,180,350,62).map((p,i)=>({x:p.x,y:p.y,r:22,svg:germ(p.x,p.y,ri(16,23),i)})),say:"<b>손부터 깨끗이!</b><br>손에 붙은 균을 문질러 없애요",how:"손가락으로 쓱싹쓱싹 문질러요",good:"수술 전에는 팔꿈치까지 오래 씻어요"});
  const sleep=P=>({a:"hold",tool:"mask",not:["o2"],ask:`${jo(P.n,"이가","가")} 안 아프게 푹 자야 해요. 무엇을 씌울까요?`,v:()=>face(P,{sad:1}),at:()=>({x:320,y:272}),ms:2800,cnt:["하나… 숨을 들이마셔요","둘… 눈이 스르르","셋… 쿨쿨 잠들었어요"],say:"<b>마스크를 입에 대고 꾹!</b>",how:"손을 떼지 말고 꾹 누르고 있어요",good:"마취를 하면 수술하는 동안 하나도 안 아파요"});
  const clean=c=>({a:"rub",tool:"swab",ask:"수술할 살에 균이 있어요. 무엇으로 닦을까요?",v:()=>skin(c),items:()=>rnd(ri(5,7),170,470,130,300,66).map((p,i)=>({x:p.x,y:p.y,r:22,svg:germ(p.x,p.y,ri(15,22),i)})),say:"<b>균을 모두 닦아 내요</b>",how:"문질러서 균을 없애요"});
  const cutS=(c,ask,d)=>({a:"trace",tool:"knife",ask:ask||"살을 조금만 열어야 해요. 무엇을 쓸까요?",v:()=>skin(c),d:()=>{const L=LINE(c.len||280);return d||`M${L.x1} 215L${L.x2} 215`;},say:"<b>점선을 따라 천천히 그어요</b>",how:"동그라미부터 점선을 따라가요",done:()=>{c.cut=1;c.open=1;}});
  const closeS=c=>{const n=ri(4,7);return [{a:"tap",tool:"needle",ask:"고친 다음 열린 살을 닫아요. 무엇을 쓸까요?",v:()=>{c.open=0;c.cut=1;return skin(c);},pts:()=>Array.from({length:n},(_,i)=>({x:stX(i,n,c.len),y:215})),r:17,ord:1,mk:p=>stitch(p.x,p.y),say:`<b>${n}땀을 꿰매요</b><br>1번부터 차례로 눌러요`,how:"숫자 순서대로 눌러요",done:()=>{c.st=n;}},
    {a:"drag",tool:"band",free:1,ask:"꿰맨 곳에 균이 못 들어가게 덮어요. 무엇일까요?",not:["gauze"],v:()=>skin(c),items:()=>[{x:320,y:372,tx:320,ty:215,sr:34,gr:150,svg:bandG(0,0),gs:`<rect x="-140" y="-38" width="280" height="76" rx="36" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="12 9"/>`}],say:"<b>반창고를 끌어다 붙여요</b>",how:"꿰맨 자리 위로 끌어요",done:()=>{c.band=1;}}];};
  /* 수술 중 깜짝 일: 숫자를 읽고 판단해요 */
  const monG=(t,v,bad)=>`<g filter="url(#oSh)"><rect x="452" y="16" width="172" height="104" rx="16" fill="#22303f"/><path d="M466 70h28l8-22 12 44 10-30 6 8h20" stroke="${bad?"#ff6b6b":"#6be38f"}" stroke-width="5" fill="none" class="opsbeat"/><text x="466" y="42" font-size="19" font-family="Jua,sans-serif" fill="#bcd3e8">${t}</text><text x="612" y="106" text-anchor="end" font-size="36" font-family="Jua,sans-serif" fill="${bad?"#ff6b6b":"#6be38f"}">${v}</text></g>`;
  function event(c,ins){const k=pk(["o2","iv","bl"]),v=k==="o2"?ri(86,92):ri(145,165),bg=()=>skin(c,ins()),q={x:ri(240,400),y:ri(180,250)};
    if(k==="o2")return {a:"hold",tool:"o2",not:["mask"],ask:`삐삐! 산소 숫자가 ${v}로 내려갔어요. 95보다 높아야 해요. 무엇이 필요할까요?`,v:()=>bg()+monG("산소",v,1),at:()=>({x:120,y:350}),ms:2000,fx:f=>monG("산소",Math.round(v+(98-v)*f),f<.7),say:"<b>산소를 넣어 줘요</b>",how:"숫자가 올라갈 때까지 꾹 눌러요",good:"산소가 98! 다시 안전해요"};
    if(k==="iv")return {a:"hold",tool:"iv",ask:`삐삐! 심장이 1분에 ${v}번이나 뛰어요. 피로 약을 넣어야 해요. 무엇일까요?`,v:()=>bg()+monG("심장",v,1),at:()=>({x:120,y:350}),ms:2000,fx:f=>monG("심장",Math.round(v+(95-v)*f),f<.7),say:"<b>약을 천천히 넣어요</b>",how:"숫자가 내려갈 때까지 꾹 눌러요",good:"심장이 다시 편안하게 뛰어요"};
    return {a:"hold",tool:"gauze",ask:"작은 핏줄에서 피가 나요. 꾹 눌러 멈춰야 해요. 무엇일까요?",v:bg,at:()=>q,ms:2200,fx:f=>`<circle cx="${q.x}" cy="${q.y}" r="${24*(1-f)}" fill="#e0404f"/>`,say:"<b>거즈로 꾹 눌러요</b>",how:"멈출 때까지 떼지 않아요",good:"피가 멈췄어요! 혈소판도 도와줬어요"};}
  const tool1=(s)=>s;

  /* ---------- 수술 ---------- */
  const gut=()=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M176 190Q200 140 240 176T310 170T380 176T452 190Q470 226 430 240T350 236T270 246T196 236" stroke="#d9707e" stroke-width="50"/><path d="M176 190Q200 140 240 176T310 170T380 176T452 190Q470 226 430 240T350 236T270 246T196 236" stroke="#ffb0b2" stroke-width="40"/><path d="M176 180Q200 132 240 168T310 162T380 168T452 182" stroke="#ffe0dc" stroke-width="8" opacity=".8"/></g>`;
  const worm=(x,y,bad,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot||0})"><path d="M0 -26Q22 0 2 34" fill="none" stroke="${bad?"#b32a3b":"#d9707e"}" stroke-width="${bad?36:22}" stroke-linecap="round"/><path d="M0 -26Q22 0 2 34" fill="none" stroke="${bad?"#ef4f4f":"#ffb0b2"}" stroke-width="${bad?28:15}" stroke-linecap="round"/><path d="M-3 -24Q12 -4 2 14" fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/></g>`;
  const fat=(x,y)=>`<g><path d="M${x-26} ${y-8}q4 -22 22 -14q22 -12 28 8q10 20 -10 24q-14 12 -26 0q-20 0 -14 -18Z" fill="url(#oYel)" stroke="#e0b23c" stroke-width="2"/><ellipse cx="${x-6}" cy="${y-8}" rx="8" ry="4" fill="#fff" opacity=".6"/></g>`;
  const boneH=(x,y,w,l)=>`<g transform="translate(${x} ${y})"><path d="${l?`M${-w} -20Q${-w-34} -44 ${-w-40} -14Q${-w-58} 0 ${-w-40} 16Q${-w-34} 44 ${-w} 20L-4 20L8 8L-8 -4L6 -20Z`:`M${w} -20Q${w+34} -44 ${w+40} -14Q${w+58} 0 ${w+40} 16Q${w+34} 44 ${w} 20L-4 20L8 8L-8 -4L6 -20Z`}" fill="url(#oBone)" stroke="#cdb98a" stroke-width="3" stroke-linejoin="round"/><rect x="${l?-w:10}" y="-14" width="${w-14}" height="8" rx="4" fill="#fff" opacity=".9"/></g>`;
  const heart=o=>`<g filter="url(#oSh)"><path d="M250 130q-10 -44 18 -46t28 40M330 120q4 -46 34 -42t20 50" fill="none" stroke="#5a8fd8" stroke-width="26" stroke-linecap="round"/><path d="M320 316C210 270 186 190 226 142Q270 104 320 146Q372 104 414 142Q452 192 320 316Z" fill="url(#oRed)"/><ellipse cx="256" cy="160" rx="28" ry="13" fill="#fff" opacity=".4" transform="rotate(-35 256 160)"/></g>${o||""}`;
  const shp=(k,r)=>k==="동그라미"?`<circle r="${r}"/>`:k==="세모"?`<path d="M0 ${-r*1.1}L${r*1.1} ${r*.8}H${-r*1.1}Z" stroke-linejoin="round"/>`:k==="네모"?`<rect x="${-r}" y="${-r}" width="${r*2}" height="${r*2}" rx="6"/>`:`<path d="M0 ${r}C${-r*1.6} 0 ${-r} ${-r*1.1} 0 ${-r*.4}C${r} ${-r*1.1} ${r*1.6} 0 0 ${r}Z"/>`;
  const drumV=c=>`<rect width="${W}" height="${H}" fill="#f0b493"/><ellipse cx="320" cy="210" rx="290" ry="200" fill="#d98d6c"/><ellipse cx="320" cy="210" rx="212" ry="188" fill="#a85a48"/><circle cx="320" cy="210" r="166" fill="${c.fl>0?"#f0b46a":"#f7d9c6"}"/><circle cx="320" cy="210" r="166" fill="url(#oLamp)"/>${c.fl>0?`<path d="M${320-Math.sqrt(1-Math.pow(1-2*c.fl*.8,2))*160} ${210+160*(1-2*c.fl*.8)}A160 160 0 1 0 ${320+Math.sqrt(1-Math.pow(1-2*c.fl*.8,2))*160} ${210+160*(1-2*c.fl*.8)}Z" fill="#e0a02c" opacity=".75"/>`:""}<path d="M340 70L318 200" stroke="#fff3e6" stroke-width="16" stroke-linecap="round" opacity=".85"/>${shine(250,130,30,14,-35)}${c.cut?`<ellipse cx="${c.x}" cy="${c.y}" rx="22" ry="10" fill="#7a2f33"/>`:""}${c.tube?tubeG(c.x,c.y):""}`;
  const tubeG=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="25" fill="url(#oBlu)" stroke="#2f78b8" stroke-width="3"/><circle r="10" fill="#22405e"/>${shine(-9,-12,7,4,-30)}</g>`;
  const throat=c=>`<rect width="${W}" height="${H}" fill="#8c2f42"/><ellipse cx="320" cy="214" rx="290" ry="214" fill="#e98088"/><path d="M90 420Q110 150 320 120T550 420Z" fill="#a33c4e"/><path d="M302 110q18 92 36 0" fill="#ffb0b2" stroke="#d9707e" stroke-width="4"/><path d="M110 420Q130 300 320 300T530 420Z" fill="#f27f8c"/>${shine(260,322,50,9,-6)}<path d="M100 40Q320 -30 540 40L520 66Q320 6 120 66Z" fill="#f8a0a8"/>${c.ooz||""}`;
  const tonsil=(x,y,m)=>`<g transform="translate(${x||0} ${y||0}) scale(${m||1} 1)"><ellipse rx="46" ry="62" fill="url(#oRed)" stroke="#b32a3b" stroke-width="3"/><circle cx="-10" cy="-18" r="7" fill="#fff6d6"/><circle cx="12" cy="6" r="6" fill="#fff6d6"/><circle cx="-6" cy="26" r="7" fill="#fff6d6"/>${shine(-18,-36,12,6,-30)}</g>`;
  const eyeV=c=>`<rect width="${W}" height="${H}" fill="url(#oDrp)"/><ellipse cx="320" cy="210" rx="280" ry="180" fill="url(#oSkin)"/><path d="M70 214Q200 62 320 62T570 214Q440 358 320 358T70 214Z" fill="#fff" stroke="#e0a98a" stroke-width="5"/><circle cx="320" cy="210" r="132" fill="#7b5136"/><circle cx="320" cy="210" r="132" fill="url(#oLamp)"/><circle cx="320" cy="210" r="78" fill="${c.cl?"#1b1f2a":"#40414a"}"/>${c.lens===1?`<circle cx="320" cy="210" r="66" fill="#dfe3e8" opacity=".92"/>${shine(296,180,16,9,-30)}`:c.lens===2?`<circle cx="320" cy="210" r="62" fill="#bfe6ff" opacity=".45" stroke="#8ccbf5" stroke-width="4"/>${shine(296,178,18,9,-30)}`:""}`;
  const TUBE="M320 -10C318 60 250 80 262 140S390 190 372 250S270 290 232 330";
  const gul=c=>`<rect width="${W}" height="${H}" fill="#7a2f43"/><path d="${TUBE}" fill="none" stroke="#c75c6c" stroke-width="118" stroke-linecap="round"/><path d="${TUBE}" fill="none" stroke="#ffb0b2" stroke-width="96" stroke-linecap="round"/><ellipse cx="236" cy="334" rx="150" ry="92" fill="#c75c6c"/><ellipse cx="236" cy="334" rx="138" ry="80" fill="url(#oGut)"/>${c.in?`<path d="${TUBE}" fill="none" stroke="#2f3b4a" stroke-width="16" stroke-linecap="round"/>`:""}${c.it||""}`;

  const OPS=[
   {id:"app",dz:"충수염",e:"🐛",at:P=>"배 아래",why:"빨갛게 부은 충수를 떼어 내면 배가 더 안 아파요. 충수는 없어도 잘 지낼 수 있어요.",mk(P){const c={deco:`<ellipse cx="320" cy="92" rx="13" ry="9" fill="#d98d6c"/>`},r=0,X=[[ri(186,214),ri(272,288)],[ri(312,336),ri(284,294)],[ri(424,446),ri(272,286)]],S={cl:0,out:0};
     const ins=()=>gut()+X.map((p,i)=>i===r&&S.out?"":i===r?worm(p[0],p[1],1,0):fat(p[0],p[1])).join("")+(S.cl&&!S.out?`<rect x="${X[r][0]-26}" y="${X[r][1]-26}" width="52" height="12" rx="6" fill="#2f78b8"/>`:"");
     return [clean(c),cutS(c),{a:"find",v:()=>skin(c,ins()),pts:()=>X.map((p,i)=>({x:p[0],y:p[1],ok:i===r,tip:"그건 노란 지방이에요. 창자를 폭신하게 감싸 줘요"})),r:60,mr:52,say:"<b>충수가 어디 있을까요?</b><br>빨갛고 퉁퉁 부은 것을 찾아 눌러요"},
      {a:"tap",tool:"clip",ask:"떼어 내기 전에 꼭 집어서 막아야 해요. 무엇일까요?",v:()=>skin(c,ins()),pts:()=>[{x:X[r][0],y:X[r][1]-20}],r:30,mk:p=>`<rect x="${p.x-28}" y="${p.y-8}" width="56" height="14" rx="7" fill="#2f78b8"/>`,say:"<b>충수 위쪽을 클립으로 집어요</b>",how:"동그라미를 눌러요",done:()=>{S.cl=1;}},
      event(c,ins),
      {a:"drag",tool:"forc",ask:"막은 충수를 꺼내요. 무엇으로 집을까요?",v:()=>{S.out=1;return skin(c,ins())+bowl(556,330);},items:()=>[{x:X[r][0],y:X[r][1],tx:556,ty:326,sr:56,ghost:0,svg:worm(0,0,1)}],say:"<b>충수를 집어 그릇에 담아요</b>",how:"그릇까지 끌고 가요",good:"아픈 충수가 나왔어요!"}].concat(closeS(c));}},
   {id:"bone",dz:"뼈 골절",e:"🦴",at:P=>pk(SIDE)+" 팔",why:"부러진 뼈를 제자리에 맞추고 나사로 잡아 주면 뼈가 스스로 다시 붙어요.",mk(P){const c={len:300},n=pk([4,5,6]),dx=ri(24,40),dy=pk([-1,1])*ri(26,38),S={fit:0,pl:0,n:0};
     const plate=`<rect x="-120" y="-17" width="240" height="34" rx="17" fill="url(#oMet)" stroke="#7c8fa3" stroke-width="3"/>`,sx=i=>320-100+200*i/(n-1),scr=x=>`<circle cx="${x}" cy="215" r="11" fill="#5f7386"/><path d="M${x-6} 215h12M${x} 209v12" stroke="#e8eff6" stroke-width="3"/>`;
     const ins=()=>boneH(316,215,110,1)+(S.fit?boneH(324,215,110,0):"")+(S.pl?`<g transform="translate(320 215)">${plate}</g>`:"")+(S.n?Array.from({length:n},(_,i)=>scr(sx(i))).join(""):"");
     return [clean(c),cutS(c),{a:"drag",tool:"forc",ask:"부러진 뼈를 잡아서 맞춰야 해요. 무엇일까요?",v:()=>skin(c,ins()),items:()=>[{x:324+dx,y:215+dy,tx:324,ty:215,sr:9,gr:150,svg:boneH(0,0,110,0),gs:`<g opacity=".5">${boneH(0,0,110,0)}</g>`}],say:"<b>오른쪽 뼈를 끌어서 딱 맞춰요</b>",how:"틈이 없게 맞춰요",good:"딱 맞았어요!",done:()=>{S.fit=1;}},
      event(c,ins),
      {a:"drag",free:1,v:()=>skin(c,ins()),items:()=>[{x:320,y:374,tx:320,ty:215,sr:20,gr:140,svg:plate,gs:`<rect x="-120" y="-17" width="240" height="34" rx="17" fill="none" stroke="#6c5ce7" stroke-width="4" stroke-dasharray="9 7"/>`}],say:"<b>쇠로 된 판을 뼈 위에 올려요</b>",how:"뼈가 안 움직이게 잡아 주는 판이에요",done:()=>{S.pl=1;}},
      {a:"tap",tool:"drv",ask:"판에 나사를 박아요. 무엇으로 돌릴까요?",v:()=>skin(c,ins()),pts:()=>Array.from({length:n},(_,i)=>({x:sx(i),y:215})),r:17,ord:1,mk:p=>scr(p.x),say:`<b>나사 ${n}개를 차례로 박아요</b>`,how:"숫자 순서대로 눌러요",done:()=>{S.n=n;}}].concat(closeS(c));}},
   {id:"hern",dz:"탈장",e:"🎈",at:P=>pk(SIDE)+" 배",why:"배 벽의 구멍으로 나온 창자를 넣고 구멍을 막으면 다시 튀어나오지 않아요.",mk(P){const c={len:270},S={in:0,p:0},hx=ri(270,370);
     const ins=()=>`<ellipse cx="320" cy="217" rx="168" ry="96" fill="#f3a093"/><path d="M170 180Q320 150 470 180M166 250Q320 280 474 250" stroke="#e08077" stroke-width="8" fill="none"/>${S.p?`<rect x="${hx-52}" y="170" width="104" height="90" rx="14" fill="#f7fbff" stroke="#a9c3dc" stroke-width="3"/><path d="M${hx-52} 200h104M${hx-52} 230h104M${hx-18} 170v90M${hx+18} 170v90" stroke="#c6d8e8" stroke-width="3"/>`:`<ellipse cx="${hx}" cy="215" rx="36" ry="30" fill="#8c2f42"/>`}`;
     const loop=`<g><path d="M-30 14Q-40 -34 0 -34T30 14" fill="none" stroke="#d9707e" stroke-width="34" stroke-linecap="round"/><path d="M-30 14Q-40 -34 0 -34T30 14" fill="none" stroke="#ffb0b2" stroke-width="25" stroke-linecap="round"/></g>`;
     return [clean(c),cutS(c),{a:"drag",free:1,v:()=>skin(c,ins()),items:()=>[{x:hx+pk([-1,1])*ri(80,105),y:215+ri(-46,46),tx:hx,ty:215,sr:22,svg:loop}],say:"<b>튀어나온 창자를 구멍 속으로 넣어요</b>",how:"살살 끌어서 구멍에 넣어요",good:"쏙! 제자리로 들어갔어요",done:()=>{S.in=1;}},event(c,ins),
      {a:"drag",free:1,v:()=>skin(c,ins()),items:()=>[{x:320,y:372,tx:hx,ty:215,sr:22,gr:110,svg:`<rect x="-52" y="-45" width="104" height="90" rx="14" fill="#f7fbff" stroke="#a9c3dc" stroke-width="3"/><path d="M-52 -15h104M-52 15h104M-18 -45v90M18 -45v90" stroke="#c6d8e8" stroke-width="3"/>`}],say:"<b>튼튼한 그물로 구멍을 막아요</b>",how:"그물을 구멍 위로 끌어요",done:()=>{S.p=1;}}].concat(closeS(c));}},
   {id:"boil",dz:"종기",e:"🌋",at:P=>pk(SIDE)+" 다리",why:"종기를 열어 고름을 빼 주면 열도 내리고 새살이 돋아요.",mk(P){const x=ri(250,390),y=ri(180,240),r=ri(48,60),c={len:120},S={o:0,p:1};c.deco="";
     const bump=()=>`<circle cx="${x}" cy="${y}" r="${r+20}" fill="#f59a92" opacity=".6"/><circle cx="${x}" cy="${y}" r="${r*(.55+.45*S.p)}" fill="url(#oRed)"/>${S.p>0?`<circle cx="${x}" cy="${y}" r="${r*.55*S.p}" fill="url(#oYel)"/>`:""}${shine(x-r*.4,y-r*.5,r*.25,r*.12,-30)}`,v=()=>skin(c)+bump();
     return [clean(c),{a:"trace",tool:"knife",ask:"고름이 나오게 살짝 열어요. 무엇일까요?",v:v,d:()=>`M${x-r*.7} ${y}L${x+r*.7} ${y}`,say:"<b>노란 곳을 점선대로 살짝 열어요</b>",how:"짧게 그어요"},
      {a:"hold",tool:"suck",ask:"노란 고름이 고여 있어요. 무엇으로 뺄까요?",v:v,at:()=>({x:x,y:y}),ms:2600,fx:f=>{S.p=1-f;return `<circle cx="${x}" cy="${y}" r="${r+2}" fill="#f59a92"/>${bump()}`;},say:"<b>고름을 쪽 빨아들여요</b>",how:"노란 것이 없어질 때까지 꾹",good:"고름이 다 나왔어요. 고름은 균과 싸운 백혈구들이에요"},
      {a:"rub",tool:"swab",ask:"빈 자리에 남은 균을 닦아요. 무엇일까요?",v:v,items:()=>rnd(5,x-90,x+90,y-70,y+70,44).map((p,i)=>({x:p.x,y:p.y,r:18,svg:germ(p.x,p.y,15,i)})),say:"<b>남은 균을 닦아요</b>",how:"문질러요"},
      {a:"drag",tool:"gauze",free:1,not:["band"],ask:"꿰매지 않고 폭신하게 덮어 둬요. 무엇일까요?",v:v,items:()=>[{x:320,y:368,tx:x,ty:y,sr:30,gr:100,svg:`<rect x="-62" y="-56" width="124" height="112" rx="16" fill="#fff" stroke="#cfd9e4" stroke-width="4"/><path d="M-62 -18h124M-62 20h124M-20 -56v112M22 -56v112" stroke="#dfe7ef" stroke-width="4"/>`}],say:"<b>거즈로 덮어요</b>",how:"아픈 자리 위로 끌어요"}];}},
   {id:"ear",dz:"중이염",e:"👂",at:P=>pk(SIDE)+" 귀",why:"고막에 아주 작은 관을 넣으면 물이 빠져서 다시 소리가 잘 들려요. 관은 나중에 저절로 빠져요.",mk(P){const c={fl:ri(50,85)/100,x:320+ri(-60,60),y:265+ri(-10,34)};c.cut=0;const v=()=>drumV(c);
     return [{a:"trace",tool:"knife",ask:"고막 뒤에 물이 찼어요. 물이 나올 작은 틈을 내요. 무엇일까요?",v:v,d:()=>`M${c.x-22} ${c.y}L${c.x+22} ${c.y}`,say:"<b>고막에 아주 작은 틈을 내요</b>",how:"짧은 점선이에요. 살살!",done:()=>{c.cut=1;}},
      {a:"hold",tool:"suck",ask:"귓속에 고인 물을 빼요. 무엇일까요?",v:v,at:()=>({x:c.x,y:c.y}),ms:3000,fx:f=>{const k={fl:c.fl0*(1-f),x:c.x,y:c.y,cut:1};return drumV(k);},say:"<b>노란 물을 쪽 빨아들여요</b>",how:"물이 다 빠질 때까지 꾹",good:"물이 다 빠졌어요!",done:()=>{c.fl=0;}},
      {a:"drag",tool:"forc",ask:"아주 작은 관을 집어서 넣어요. 무엇일까요?",v:v,items:()=>[{x:pk([110,530]),y:350,tx:c.x,ty:c.y,sr:14,svg:tubeG(0,0),gs:`<circle r="25" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 6"/>`}],say:"<b>파란 관을 틈에 쏙 넣어요</b>",how:"틈에 딱 맞게 끌어요",good:"이제 귀에 물이 안 고여요",done:()=>{c.tube=1;}}].map(s=>{c.fl0=c.fl;return s;});}},
   {id:"ton",dz:"편도염",e:"👅",at:P=>"목",why:"자꾸 붓는 편도를 떼어 내면 잘 때 숨쉬기가 편해져요. 며칠은 차갑고 부드러운 음식을 먹어요.",mk(P){const c={},S={n:0},yy=ri(196,224);const bl=[[196,yy],[444,yy]];
     return [{a:"drag",tool:"forc",ask:"퉁퉁 부은 편도 두 개를 꺼내요. 무엇으로 집을까요?",v:()=>throat(c)+bowl(320,372),items:()=>[{x:196,y:yy,tx:320,ty:366,sr:58,ghost:0,svg:tonsil()},{x:444,y:yy,tx:320,ty:366,sr:58,ghost:0,svg:tonsil(0,0,-1)}],say:"<b>부은 편도 두 개를 그릇에 담아요</b>",how:"하나씩 끌어요",good:"편도 두 개가 나왔어요!"},
      {a:"hold",tool:"gauze",ask:"떼어 낸 자리에서 피가 조금 나요. 무엇일까요?",v:()=>throat(c),at:()=>({x:196,y:yy}),ms:1700,fx:f=>`<ellipse cx="196" cy="${yy}" rx="30" ry="40" fill="#c9404f" opacity="${1-f}"/><ellipse cx="444" cy="${yy}" rx="30" ry="40" fill="#c9404f"/>`,say:"<b>왼쪽을 꾹 눌러요</b>",how:"멈출 때까지 꾹"},
      {a:"hold",tool:"gauze",v:()=>throat(c),at:()=>({x:444,y:yy}),ms:1700,fx:f=>`<ellipse cx="444" cy="${yy}" rx="30" ry="40" fill="#c9404f" opacity="${1-f}"/>`,say:"<b>오른쪽도 꾹 눌러요</b>",how:"멈출 때까지 꾹",good:"양쪽 다 피가 멈췄어요"},
      {a:"ask",v:()=>face(P,{sleep:1}),say:"<b>깨어나면 목이 따끔할 거예요.</b><br>무엇을 먼저 주면 좋을까요?",opts:()=>[pk([{t:"🍦 차갑고 부드러운 것",ok:1},{t:"🍮 시원한 푸딩 한 입",ok:1}])].concat(shf([{t:"🌶️ 맵고 뜨거운 떡볶이",tip:"맵고 뜨거우면 상처가 더 아파요"},{t:"🥨 바삭하고 딱딱한 과자",tip:"딱딱한 조각이 상처를 긁어요"},{t:"🍜 펄펄 끓는 뜨거운 라면",tip:"뜨거우면 피가 다시 날 수 있어요"}]).slice(0,2)),good:"차가운 음식은 붓기도 가라앉혀요"}];}},
   {id:"heart",dz:"심장 구멍",e:"❤️",at:P=>"심장",why:"심장 벽의 작은 구멍을 천 조각으로 막아 주면 피가 새지 않고 힘차게 돌아요.",mk(P){const c={},K=shf(["동그라미","세모","네모","하트"]),k=K[0],r=ri(24,30),hx=ri(290,350),hy=ri(186,226),S={p:0,s:0},n=ri(5,7),col="#f3d6b8";
     const ang=i=>-Math.PI/2+i*2*Math.PI/n,rr=r+12,ins=()=>heart(`<g transform="translate(${hx} ${hy})">${S.p?`<g fill="${col}" stroke="#d1a779" stroke-width="3">${shp(k,r+7)}</g>`:`<g fill="#5d1424">${shp(k,r)}</g>`}</g>${S.s?Array.from({length:n},(_,i)=>`<circle cx="${hx+rr*Math.cos(ang(i))}" cy="${hy+rr*Math.sin(ang(i))}" r="6" fill="#6c5ce7"/>`).join(""):""}`);
     return [clean(c),cutS(c,"심장이 보이게 가슴을 열어요. 무엇일까요?"),event(c,ins),
      {a:"drag",free:1,v:()=>skin(c,ins()),items:()=>{const L=shf(K.slice(0,3));return L.map((q,i)=>{const x=[110,320,530][i];return {x:x,y:378,hx:x,hy:378,tx:hx,ty:hy,sr:22,gr:52,ghost:0,bad:q===k?0:`${jo(q,"은","는")} 구멍 모양과 달라서 피가 새요`,svg:`<circle r="44" fill="#fff" opacity=".85"/><g fill="${col}" stroke="#d1a779" stroke-width="3">${shp(q,r)}</g>`};});},say:"<b>심장 구멍과 똑같은 모양은?</b><br>맞는 조각을 끌어다 막아요",how:"모양을 잘 봐요",good:`${k} 구멍을 막았어요!`,done:()=>{S.p=1;}},
      {a:"tap",tool:"needle",ask:"조각이 떨어지지 않게 해요. 무엇일까요?",v:()=>skin(c,ins()),pts:()=>Array.from({length:n},(_,i)=>({x:hx+(rr+14)*Math.cos(ang(i)),y:hy+(rr+14)*Math.sin(ang(i))})),r:14,ord:1,mk:p=>`<circle cx="${p.x}" cy="${p.y}" r="7" fill="#6c5ce7"/>`,say:`<b>둘레를 ${n}번 꿰매요</b>`,how:"숫자 순서대로 빙 둘러요",done:()=>{S.s=1;}}].concat(closeS(c));}},
   {id:"cat",dz:"백내장",e:"👓",old:1,at:P=>pk(SIDE)+" 눈",why:"뿌옇게 된 눈 속 렌즈를 맑은 새 렌즈로 바꾸면 세상이 다시 또렷하게 보여요.",mk(P){const c={lens:1},pw=ri(18,24);
     return [{a:"trace",tool:"knife",ask:"눈 가장자리에 아주 작은 문을 내요. 무엇일까요?",v:()=>eyeV(c),d:()=>"M210 262A124 124 0 0 0 262 318",w:7,say:"<b>짧은 점선을 살살 따라가요</b>",how:"눈은 아주 조심조심"},
      {a:"drag",tool:"forc",ask:"뿌연 렌즈를 꺼내요. 무엇으로 집을까요?",v:()=>eyeV({lens:0,cl:1})+bowl(560,350),items:()=>[{x:320,y:210,tx:560,ty:346,sr:52,gr:90,ghost:0,svg:`<circle r="66" fill="#dfe3e8" opacity=".95" stroke="#b8c0c9" stroke-width="3"/>${shine(-24,-30,16,9,-30)}`}],say:"<b>뿌연 렌즈를 그릇에 담아요</b>",how:"그릇까지 끌어요",done:()=>{c.lens=0;c.cl=1;}},
      {a:"drag",free:1,v:()=>eyeV(c),items:()=>shf([pw,pw+3,pw-3]).map((d,i)=>{const x=[96,320,544][i];return {x:x,y:366,hx:x,hy:366,tx:320,ty:210,sr:26,gr:60,ghost:0,bad:d===pw?0:`이건 ${d}번이에요. 차트에는 ${pw}번이라고 적혀 있어요`,svg:`<circle r="44" fill="#d5efff" stroke="#6db3e6" stroke-width="5"/><text y="11" text-anchor="middle" font-size="30" font-family="Jua,sans-serif" fill="#22547d">${d}</text>${shine(-16,-24,10,5,-30)}`};}),say:`<b>차트: 새 렌즈 ${pw}번</b><br>${pw}번 렌즈를 찾아 눈에 넣어요`,how:"번호를 잘 읽어요",good:"맑은 렌즈가 들어갔어요!",done:()=>{c.lens=2;}},
      {a:"drag",tool:"gauze",free:1,not:["band"],ask:"눈을 비비지 않게 폭신하게 덮어요. 무엇일까요?",v:()=>eyeV(c),items:()=>[{x:320,y:372,tx:320,ty:210,sr:36,gr:120,svg:`<rect x="-120" y="-78" width="240" height="156" rx="60" fill="#fff" stroke="#cfd9e4" stroke-width="5"/>`}],say:"<b>눈 위에 안대를 덮어요</b>",how:"눈 위로 끌어요"}];}},
   {id:"coin",dz:"삼킨 동전",e:"🪙",at:P=>"배 속",why:"몸을 열지 않고 긴 카메라로 꺼냈어요. 작은 물건은 입에 넣지 않아요.",mk(P){const K=pk([["동전","🪙","1fa99"],["구슬","🔵","1f535"],["단추","🔘","1f518"]]),c={},q={x:ri(180,290),y:ri(320,350)},im=`<image href="emo/${K[2]}.webp" x="-34" y="-34" width="68" height="68"/>`,others=shf([["1f353","딸기"],["1f35e","빵"],["1f955","당근"],["1f347","포도"]]).slice(0,2);
     const pos=shf([[166,330],[238,350],[308,330]]);c.it="";const food=()=>others.map((o,i)=>`<image href="emo/${o[0]}.webp" x="${pos[i+1][0]-26}" y="${pos[i+1][1]-26}" width="52" height="52"/>`).join("");
     return [{a:"trace",tool:"scope",ask:"몸을 열지 않고 속을 들여다봐요. 무엇일까요?",v:()=>{c.it=food()+`<g transform="translate(${pos[0][0]} ${pos[0][1]})">${im}</g>`;return gul(c);},d:()=>"M320 14C316 66 250 84 262 140S390 190 372 250S290 280 262 300",col:"#2f3b4a",w:16,say:"<b>카메라를 꼬불꼬불한 길로 넣어요</b>",how:"벽에 안 닿게 점선을 따라가요",good:"위까지 도착했어요!",done:()=>{c.in=1;}},
      {a:"find",v:()=>gul(c),pts:()=>pos.map((p,i)=>({x:p[0],y:p[1],ok:i===0,tip:`그건 먹은 ${i?jo(others[i-1][1],"이에요","예요"):""}. 그냥 둬도 소화돼요`})),r:44,mr:40,say:"<b>먹으면 안 되는 것을 찾아요</b><br>위 속에 소화가 안 되는 것이 있어요",good:`${jo(K[0],"을","를")} 찾았어요!`},
      {a:"drag",tool:"forc",ask:`${jo(K[0],"을","를")} 집어서 꺼내요. 무엇일까요?`,v:()=>{c.it=food();return gul(c);},items:()=>[{x:pos[0][0],y:pos[0][1],tx:320,ty:30,sr:40,svg:im}],say:`<b>${jo(K[0],"을","를")} 입 쪽으로 끌어 올려요</b>`,how:"위쪽 끝까지 데려가요",good:"밖으로 나왔어요!"}];}}
  ];
  function mkOp(C){const P=mkP(C.old),w=C.at(P);const mid=C.mk(P);return {P:P,steps:[tagStep(P,w),wash(),sleep(P)].concat(mid)};}

  /* ---------- 어린이 치과 ---------- */
  const mirS=(P,T,bad,txt,tip)=>({a:"find",tool:"mirror",ask:"먼저 이를 구석구석 살펴봐요. 무엇일까요?",v:()=>mouth(P,T),pts:()=>Array.from({length:20},(_,i)=>{const q=TX(i);return {x:q.x,y:q.y,ok:bad.includes(i)};}),r:36,mr:32,how:"이를 하나하나 살펴보고 눌러요",tip:tip||"그 이는 하얗고 튼튼해요",say:txt});
  const hello=(P,line,qs)=>({a:"ask",v:()=>face(P,{sad:1,bg:"#e3f1ff",bg2:"#a9d2f5"}),say:`<b>${P.n}</b>: "${line}"<br>${jo(P.n,"이가","가")} 조금 무서운가 봐요. 어떻게 말해 줄까요?`,opts:()=>[{t:pk(["💬 아프면 왼손을 들어요. 멈출게요","💬 거울로 먼저 보여 줄게요. 볼래요?","💬 무엇을 할지 하나씩 말해 줄게요"]),ok:1}].concat(shf([{t:"💬 하나도 안 무서우니까 울지 마요",tip:"무서운 마음을 몰라 주면 더 무서워요"},{t:"💬 아무 말 없이 바로 시작할게요",tip:"갑자기 시작하면 깜짝 놀라요"},{t:"💬 빨리 입 안 벌리면 혼나요",tip:"혼내면 치과가 싫어져요"}]).slice(0,2)),good:"마음이 편해졌어요! 이제 아~ 입을 벌려요"});
  const cav=r=>`<circle r="${r||10}" fill="#4a2c22"/><circle cx="-2" cy="-2" r="${(r||10)*.5}" fill="#2a1712"/>`;
  const rowN=i=>i<10?"위쪽":"아래쪽";
  const spk=`<path d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill="#fff" stroke="#8ccbf5" stroke-width="1.5"/>`;
  const DTS=[
   {id:"cav",dz:"충치",e:"🦷",why:"썩은 곳을 갈아 내고 하얗게 메우면 더 썩지 않아요. 자기 전 양치가 제일 중요해요.",line:"차가운 물을 마시면 이가 시려요",mk(P){const n=ri(2,3),up=R()<.5,B=shf([0,1,2,3,6,7,8,9]).slice(0,n).map(i=>up?i:i+10),T={};B.forEach(i=>T[i]={in:cav(ri(8,12))});const pts=()=>B.map(i=>{const q=TX(i);return {x:q.x,y:q.y};});
     return [mirS(P,T,B,`<b>${up?"위쪽":"아래쪽"} 이에 까만 충치가 ${n}개 있대요</b><br>모두 찾아 눌러요`)].concat([{a:"rub",tool:"drill",ask:"까맣게 썩은 곳을 갈아 내요. 무엇일까요?",v:()=>{const Z={};return mouth(P,Z);},items:()=>pts().map((p,i)=>({x:p.x,y:p.y,r:8,svg:`<g transform="translate(${p.x} ${p.y})">${cav(12)}</g>`})),pow:.5,say:"<b>까만 곳을 위이잉 갈아 내요</b>",how:"까만 점 위에서 살살 문질러요",good:"썩은 곳이 없어졌어요",done:()=>B.forEach(i=>T[i]={in:`<circle r="10" fill="#e3d3b0" stroke="#c9b482" stroke-width="2"/>`})},
       {a:"tap",tool:"resin",ask:"갈아 낸 구멍을 메워요. 무엇일까요?",v:()=>mouth(P,T),pts:pts,r:20,mk:p=>`<circle cx="${p.x}" cy="${p.y}" r="11" fill="#fff" stroke="#e8dcc0" stroke-width="2"/>`,say:`<b>구멍 ${n}개를 메워요</b>`,how:"구멍을 하나씩 눌러요",done:()=>B.forEach(i=>T[i]={in:`<circle r="10" fill="#fff"/>`})}])
       .concat(B.slice(0,1).map(()=>({a:"hold",tool:"light",ask:"말랑한 반죽을 단단하게 굳혀요. 무엇일까요?",v:()=>mouth(P,T),at:()=>{const q=TX(B[0]);return {x:q.x,y:q.y};},ms:2400,fx:f=>{const q=TX(B[0]);return `<circle cx="${q.x}" cy="${q.y}" r="${30+20*Math.abs(Math.sin(f*12))}" fill="#4aa3ff" opacity=".5"/>`;},say:"<b>파란 빛을 비춰요</b>",how:"단단해질 때까지 꾹",good:"반짝! 새 이처럼 됐어요"})));}},
   {id:"tart",dz:"잇몸염",e:"🪥",why:"치석을 떼고 잘 닦으면 부은 잇몸이 다시 분홍색이 돼요.",line:"양치할 때 피가 나고 잇몸이 부었어요",mk(P){const n=ri(5,7),B=shf(Array.from({length:20},(_,i)=>i)).slice(0,n);const pl=(p,i)=>`<g transform="translate(${p.x} ${p.y})"><path d="M-16 6Q-18 -12 -4 -10Q2 -18 10 -9Q20 -4 14 8Q4 18 -16 6Z" fill="url(#oYel)" stroke="#b98f2c" stroke-width="2"/></g>`;
     return [{a:"rub",tool:"scaler",ask:"이에 딱딱한 노란 치석이 붙었어요. 무엇으로 뗄까요?",v:()=>mouth(P,{}),items:()=>B.map((i,k)=>{const q=TX(i);return {x:q.x,y:q.y,r:12,svg:pl(q,k)};}),pow:.55,say:`<b>치석 ${n}개를 긁어서 떼어요</b>`,how:"노란 덩어리를 문질러요",good:"치석이 다 떨어졌어요!"},
      {a:"rub",tool:"brush",ask:"이제 뽀득뽀득 닦아요. 무엇일까요?",v:()=>mouth(P,{}),items:()=>shf(Array.from({length:20},(_,i)=>i)).slice(0,9).map((i,k)=>{const q=TX(i);return {x:q.x,y:q.y,r:16,svg:germ(q.x,q.y,13,k)};}),pow:1,say:"<b>숨어 있는 세균까지 닦아요</b>",how:"위쪽도 아래쪽도 쓱싹쓱싹"},
      {a:"tap",v:()=>mouth(P,{}),pts:()=>shf([0,3,6,9,11,14,18]).slice(0,5).map(i=>TX(i)),ord:1,r:20,mk:p=>`<g transform="translate(${p.x} ${p.y})">${spk}</g>`,say:"<b>반짝이는지 확인해요</b>",how:"숫자 순서대로 눌러요"}];}},
   {id:"baby",dz:"젖니 갈이",e:"🌱",why:"젖니가 빠지면 그 밑에서 기다리던 어른 이가 쏙 올라와요. 어른 이는 평생 써요.",line:"이가 흔들흔들해요!",mk(P){const b=pk([13,14,15,16,4,5]),q=TX(b),T={};T[b]={cls:"opswob"};
     return [mirS(P,T,[b],"<b>흔들흔들하는 이를 찾아요</b><br>가만히 보면 하나만 움직여요","그 이는 가만히 있어요. 움직이는 이를 찾아요"),
      {a:"hold",tool:"gel",ask:"뽑을 때 안 아프게 해 줘요. 무엇을 바를까요?",v:()=>mouth(P,T),at:()=>({x:q.x,y:q.y+(q.up?-34:34)}),ms:2200,fx:f=>`<ellipse cx="${q.x}" cy="${q.y+(q.up?-34:34)}" rx="${40*f}" ry="${16*f}" fill="#ffc3d5" opacity=".9"/>`,say:"<b>잇몸에 젤을 발라요</b>",how:"얼얼해질 때까지 꾹",good:"이제 안 아파요"},
      {a:"drag",tool:"fpl",ask:"흔들리는 이를 잡아서 빼요. 무엇일까요?",v:()=>mouth(P,Object.assign({},T,{[b]:{gone:1,hole:1}})),items:()=>[{x:q.x,y:q.y,tx:320,ty:240,sr:44,svg:`<g transform="rotate(${q.r})"><path d="${thP}" fill="url(#oTth)" stroke="#d8c9a8" stroke-width="2"/><ellipse cx="-8" cy="-12" rx="4.5" ry="10" fill="#fff"/></g>`}],say:"<b>하나, 둘, 셋! 이를 살살 빼요</b>",how:"가운데 동그라미로 끌어요",good:"쏙! 젖니가 빠졌어요",done:()=>{T[b]={gone:1,hole:1};}},
      {a:"hold",tool:"gauze",ask:"빠진 자리에서 피가 조금 나요. 무엇을 물릴까요?",v:()=>mouth(P,T),at:()=>q,ms:2000,fx:f=>f<1?`<rect x="${q.x-26}" y="${q.y-20}" width="52" height="40" rx="8" fill="#fff" stroke="#cfd9e4" stroke-width="3"/>`:"",say:"<b>거즈를 꾹 물어요</b>",how:"피가 멈출 때까지 꾹",good:"어? 새 이가 빼꼼 보여요!",done:()=>{T[b]={gone:1,hole:1,newt:1};}}];}},
   {id:"chip",dz:"이 깨짐",e:"💥",why:"깨진 자리에 꼭 맞게 붙이면 다시 잘 씹을 수 있어요. 달릴 때는 앞을 잘 봐요.",line:"넘어져서 앞니가 깨졌어요",mk(P){const b=pk([4,5]),k=ri(0,2),SH=["M-22 8L-6 -8L8 2L22 -8L21 12Q20 27 0 27Q-20 27 -21 12Z","M-22 -8L2 6L22 6L21 12Q20 27 0 27Q-20 27 -21 12Z","M-22 6L-8 6L-8 -10L8 -10L8 6L22 6L21 12Q20 27 0 27Q-20 27 -21 12Z"],TP=["M-20 -24Q-22 -34 0 -34Q22 -34 20 -24L22 -8L8 2L-6 -8L-22 8Z","M-20 -24Q-22 -34 0 -34Q22 -34 20 -24L22 6L2 6L-22 -8Z","M-20 -24Q-22 -34 0 -34Q22 -34 20 -24L22 6L8 6L8 -10L-8 -10L-8 6L-22 6Z"];
     const z=3,fx=done=>`<rect width="${W}" height="${H}" fill="#8c2f42"/><path d="M0 0h640v96Q320 150 0 96Z" fill="#f8a0a8"/>${[-1,1].map(s=>`<g transform="translate(${320+s*140} 160) scale(${z})"><path d="${thP}" fill="url(#oTth)" stroke="#d8c9a8" stroke-width="1"/><ellipse cx="-8" cy="-12" rx="4" ry="10" fill="#fff"/></g>`).join("")}<g transform="translate(320 160) scale(${z})"><path d="${TP[k]}" fill="url(#oTth)" stroke="#d8c9a8" stroke-width="1"/><ellipse cx="-8" cy="-20" rx="4" ry="6" fill="#fff"/>${done?`<path d="${SH[k]}" fill="url(#oTth)" stroke="#e9dfc6" stroke-width=".6"/>`:""}</g>`;
     const T={};T[b]={path:TP[k]};let ok=0;
     return [mirS(P,T,[b],"<b>깨진 이를 찾아요</b>"),
      {a:"drag",free:1,v:()=>fx(),items:()=>shf([0,1,2]).map((j,i)=>{const x=[110,320,530][i];return {x:x,y:328,hx:x,hy:328,tx:320,ty:160,sr:24,gr:80,ghost:0,bad:j===k?0:"모양이 달라서 틈이 생겨요. 깨진 모양을 다시 봐요",svg:`<g transform="scale(${z*.98})"><path d="${SH[j]}" fill="url(#oTth)" stroke="#8a7a55" stroke-width="1.2"/></g>`};}),say:"<b>깨진 곳에 꼭 맞는 조각은?</b><br>뾰족한 모양을 잘 보고 끌어다 붙여요",how:"위로 끌어 맞춰요",good:"딱 맞아요!",done:()=>{ok=1;}},
      {a:"hold",tool:"light",ask:"붙인 조각을 단단하게 굳혀요. 무엇일까요?",v:()=>fx(1),at:()=>({x:320,y:190}),ms:2400,fx:f=>`<circle cx="320" cy="190" r="${70+26*Math.abs(Math.sin(f*12))}" fill="#4aa3ff" opacity=".42"/>`,say:"<b>파란 빛을 비춰요</b>",how:"단단해질 때까지 꾹",good:"감쪽같아요!"}];}},
   {id:"seal",dz:"어금니 홈 메우기",e:"🛡️",why:"여섯 살 무렵 맨 뒤에 나는 어금니는 골짜기가 깊어요. 미리 메워 두면 충치균이 못 숨어요.",line:"맨 뒤에 큰 이가 새로 났어요",mk(P){const w=[ri(-24,24),ri(-24,24),ri(-20,20),ri(-20,20)],G1=`M196 ${206+w[0]}Q260 ${180+w[1]} 320 210T446 ${204+w[2]}`,G2=`M${318+w[3]} 106Q${300-w[3]} 160 320 210T${322+w[1]} 318`,L={a:0,b:0};
     const v=()=>`<rect width="${W}" height="${H}" fill="#f59aa2"/><ellipse cx="320" cy="212" rx="250" ry="186" fill="#e8808a"/><path d="M130 130Q120 40 230 46Q320 66 410 46Q520 40 510 130Q490 210 510 296Q520 388 410 380Q320 360 230 380Q120 388 130 296Q150 210 130 130Z" fill="url(#oTth)" stroke="#d8c9a8" stroke-width="5"/>${shine(196,92,34,14,-28)}<g fill="none" stroke-linecap="round"><path d="${G1}" stroke="${L.a?"#fff":"#b79d6c"}" stroke-width="${L.a?26:20}"/><path d="${G2}" stroke="${L.b?"#fff":"#b79d6c"}" stroke-width="${L.b?26:20}"/>${L.a?`<path d="${G1}" stroke="#d5efff" stroke-width="10"/>`:""}${L.b?`<path d="${G2}" stroke="#d5efff" stroke-width="10"/>`:""}</g>`;
     return [{a:"rub",tool:"brush",ask:"메우기 전에 골짜기를 깨끗이 닦아요. 무엇일까요?",v:v,items:()=>rnd(6,190,450,100,320,66).map((p,i)=>({x:p.x,y:p.y,r:20,svg:germ(p.x,p.y,18,i)})),say:"<b>골짜기에 숨은 충치균을 닦아요</b>",how:"문질러서 없애요"},
      {a:"trace",tool:"coat",ask:"골짜기에 튼튼한 옷을 입혀요. 무엇일까요?",v:v,d:()=>G1,col:"#ffffff",w:24,say:"<b>가로 골짜기를 따라 칠해요</b>",how:"점선을 따라가요",done:()=>{L.a=1;}},
      {a:"trace",tool:"coat",v:v,d:()=>G2,col:"#ffffff",w:24,say:"<b>이번엔 세로 골짜기예요</b>",how:"점선을 따라가요",done:()=>{L.b=1;}},
      {a:"hold",tool:"light",ask:"칠한 것을 단단하게 굳혀요. 무엇일까요?",v:v,at:()=>({x:320,y:210}),ms:2400,fx:f=>`<circle cx="320" cy="210" r="${110+30*Math.abs(Math.sin(f*12))}" fill="#4aa3ff" opacity=".35"/>`,say:"<b>파란 빛을 비춰요</b>",how:"단단해질 때까지 꾹",good:"충치균이 숨을 곳이 없어졌어요"}];}},
   {id:"brac",dz:"삐뚤빼뚤한 이",e:"😬",why:"단추와 줄이 이를 아주 천천히 밀어서 가지런하게 해 줘요. 보통 1년이 넘게 걸려요.",line:"이가 삐뚤빼뚤해서 잘 안 씹혀요",mk(P){const up=1,I=[1,2,3,4,5,6,7,8],T={};I.forEach(i=>T[i]={dy:ri(-9,9),rot:pk([-1,1])*ri(4,15)});const pts=()=>I.map(i=>{const q=TX(i);return {x:q.x,y:q.y+T[i].dy};}),col=pk(["#ff8fb3","#8ccbf5","#9bdc7a","#ffcf5c"]),bk=p=>`<rect x="${p.x-10}" y="${p.y-9}" width="20" height="18" rx="5" fill="url(#oMet)" stroke="#7c8fa3" stroke-width="2"/><circle cx="${p.x}" cy="${p.y}" r="4" fill="${col}"/>`;let S={b:0,w:0};
     const v=()=>mouth(P,T,{top:(S.b?pts().map(bk).join(""):"")});
     return [{a:"tap",tool:"brk",ask:"이마다 작은 단추를 붙여요. 무엇일까요?",v:v,pts:pts,r:17,ord:1,mk:bk,say:"<b>윗니에 교정 단추를 붙여요</b><br>1번부터 8번까지 차례로",how:"숫자 순서대로 눌러요",done:()=>{S.b=1;}},
      {a:"trace",v:v,d:()=>pts().map((p,i)=>(i?"L":"M")+p.x+" "+p.y).join(""),col:"#7c8fa3",w:6,say:"<b>단추 사이로 줄을 끼워요</b>",how:"왼쪽 동그라미부터 따라가요",good:"이제 이가 천천히 움직여요"},
      {a:"ask",v:()=>{I.forEach(i=>T[i]={});const pp=I.map(i=>TX(i));return mouth(P,T,{top:`<path d="${pp.map((p,i)=>(i?"L":"M")+p.x+" "+p.y).join("")}" fill="none" stroke="#7c8fa3" stroke-width="5"/>`+pp.map(bk).join("")});},say:"<b>시간이 지나 가지런해졌어요!</b><br>교정하는 동안 조심할 음식은?",opts:()=>[pk([{t:"🍬 끈적끈적한 캐러멜",ok:1},{t:"🌰 딱딱한 땅콩 사탕",ok:1}])].concat(shf([{t:"🍌 말랑말랑한 바나나",tip:"부드러운 음식은 괜찮아요"},{t:"🍚 따끈따끈한 쌀밥",tip:"밥은 먹어도 괜찮아요"},{t:"🥛 고소하고 흰 우유",tip:"우유는 이를 튼튼하게 해요"}]).slice(0,2)),good:"끈적하고 딱딱한 것은 단추를 떨어뜨려요"}];}},
   {id:"floss",dz:"이 사이 음식 끼임",e:"🥬",why:"칫솔이 못 들어가는 이 사이는 치실로 닦아요. 하루에 한 번이면 충분해요.",line:"이 사이에 뭐가 끼어서 답답해요",mk(P){const n=ri(3,4),B=shf([0,1,2,5,6,7,10,11,12,15,16,17]).slice(0,n),FD=[["시금치","1f96c"],["당근","1f955"],["고기","1f969"],["땅콩","1f95c"]],f=shf(FD),md=i=>{const a=TX(i),b=TX(i+1);return {x:(a.x+b.x)/2,y:(a.y+b.y)/2};};
     const top=()=>B.map((i,k)=>{const p=md(i);return `<image href="emo/${f[k][1]}.webp" x="${p.x-15}" y="${p.y-15}" width="30" height="30"/>`;}).join("");
     return [{a:"find",tool:"mirror",ask:"먼저 이 사이를 비춰 봐요. 무엇일까요?",v:()=>mouth(P,{},{top:top()}),pts:()=>B.map(i=>Object.assign(md(i),{ok:1})),r:34,mr:24,how:"낀 음식을 눌러요",tip:"",say:`<b>이 사이에 음식이 ${n}개 끼었어요</b><br>모두 찾아요`},
      {a:"drag",tool:"floss",ask:"이 사이에 낀 것을 빼요. 무엇일까요?",not:["brush"],v:()=>mouth(P,{}),items:()=>B.map((i,k)=>{const p=md(i);return {x:p.x,y:p.y,tx:320,ty:262,sr:62,gr:34,ghost:k?0:1,svg:`<image href="emo/${f[k][1]}.webp" x="-17" y="-17" width="34" height="34"/>`,gs:`<ellipse rx="70" ry="34" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>`};}),say:"<b>치실로 하나씩 끌어내요</b>",how:"가운데로 끌어내요",good:"이 사이가 시원해졌어요!"},
      {a:"rub",tool:"brush",ask:"마지막으로 이를 닦아요. 무엇일까요?",v:()=>mouth(P,{}),items:()=>shf(Array.from({length:20},(_,i)=>i)).slice(0,7).map((i,k)=>{const q=TX(i);return {x:q.x,y:q.y,r:16,svg:germ(q.x,q.y,13,k)};}),pow:1,say:"<b>세균을 모두 닦아요</b>",how:"쓱싹쓱싹 문질러요"}];}},
   {id:"fluo",dz:"불소 바르기",e:"✨",why:"불소는 이를 단단하게 만드는 영양제예요. 바르고 나서 30분은 아무것도 먹지 않아요.",line:"이가 안 썩게 해 주세요",mk(P){const L=shf(Array.from({length:20},(_,i)=>i));
     return [{a:"rub",tool:"brush",ask:"바르기 전에 이를 깨끗이 닦아요. 무엇일까요?",v:()=>mouth(P,{}),items:()=>L.slice(0,ri(7,9)).map((i,k)=>{const q=TX(i);return {x:q.x,y:q.y,r:16,svg:germ(q.x,q.y,13,k)};}),pow:1,say:"<b>세균부터 닦아요</b>",how:"쓱싹쓱싹 문질러요"},
      {a:"trace",tool:"coat",ask:"이에 불소를 발라요. 무엇일까요?",v:()=>mouth(P,{}),d:()=>Array.from({length:10},(_,i)=>TX(i)).map((p,i)=>(i?"L":"M")+p.x+" "+p.y).join(""),col:"#bfe6ff",w:18,say:"<b>윗니에 쭉 발라요</b>",how:"점선을 따라가요"},
      {a:"trace",tool:"coat",v:()=>mouth(P,{}),d:()=>Array.from({length:10},(_,i)=>TX(10+i)).map((p,i)=>(i?"L":"M")+p.x+" "+p.y).join(""),col:"#bfe6ff",w:18,say:"<b>아랫니에도 발라요</b>",how:"점선을 따라가요",good:"이가 튼튼한 옷을 입었어요"},
      (()=>{const h=ri(1,9),m=pk(["정각","30분"]),t=m==="정각"?`${h}시 30분`:`${h+1}시`;return {a:"ask",v:()=>face(P,{bg:"#e3f1ff",bg2:"#a9d2f5"}),say:`<b>30분 동안 아무것도 먹지 않아요.</b><br>지금은 ${h}시${m==="정각"?"":" 30분"}이에요. 언제부터 먹을 수 있을까요?`,opts:()=>[{t:t,ok:1},{t:m==="정각"?`${h+1}시 30분`:`${h+2}시`,tip:"그건 더 오래 뒤예요. 30분만 기다려요"},{t:m==="정각"?`${h}시 10분`:`${h}시 40분`,tip:"그러면 10분밖에 안 지났어요"}],good:"맞아요! 그때부터 먹어도 돼요"};})()];}}
  ];
  function mkDt(C){const P=mkP();return {P:P,steps:[hello(P,C.line)].concat(C.mk(P))};}

  /* ---------- 시작·끝 ---------- */
  const LST={op:OPS,dt:DTS},NMK={op:"😷 수술실",dt:"🦷 어린이 치과"};
  function open(kind){O=ld();const o=ovl(),left=MAXD-tdy(kind),L=LST[kind],n=L.filter(c=>O.s[c.id]).length;o.classList.add("on");snd("pop");
    const pv=/[?&]preview/.test(location.search),go=left>0||pv;
    o.innerHTML=`${DEFS}<div class="ambbox opsbox" style="--oc:${kind==="op"?"#2f9c92":"#4a95d6"}"><button class="dexx" id="opsX">✕</button><h2 style="color:var(--oc)">${NMK[kind]}</h2>
      <div class="opsdoc">${window.AVA&&AVA.draw?`<svg viewBox="-2 -8 62 94">${AVA.draw({})}</svg>`:""}<p>${go?(kind==="op"?"아림 선생님, 수술 준비가 됐어요!<br>도구를 고르고 손으로 직접 해요.":"아림 선생님, 꼬마 환자가 기다려요!<br>도구를 고르고 손으로 직접 해요."):"오늘 환자는 모두 끝났어요!<br>의사 선생님도 손을 쉬어야 해요. 내일 또 만나요."}</p></div>
      <div class="opslist">${L.map(c=>`<span class="${O.s[c.id]?"":"no"}"><i>${c.e}</i>${O.s[c.id]?`${c.dz}<small>×${O.s[c.id]}</small>`:"???"}</span>`).join("")}</div>
      <p class="ambsmall">${n} / ${L.length} 가지를 해 봤어요${go?` · 오늘 ${Math.max(1,left)}명 남았어요`:""}</p>${go?`<button class="hbtn" id="opsGo" style="background:var(--oc)">${kind==="op"?"수술 시작!":"다음 어린이, 들어오세요!"}</button>`:""}</div>`;
    window.ARIM_OV.hold(500);g("opsX").onclick=close;const b=g("opsGo");if(b)b.onclick=()=>start(kind);}
  function start(kind,id){const L=LST[kind],m=Math.min(...L.map(c=>O.s[c.id]||0)),C=id?L.find(c=>c.id===id):pk(L.filter(c=>(O.s[c.id]||0)===m)),X=kind==="op"?mkOp(C):mkDt(C);
    G={kind:kind,C:C,P:X.P,steps:X.steps,i:0,miss:0,tool:null,title:"환자 "+X.P.n+" · "+X.P.age+"살"};shell();step();}
  function finish(){const C=G.C,P=G.P,k=G.kind,st=G.miss<=1?3:G.miss<=4?2:1;G.end=1;O=ld();O.s[C.id]=(O.s[C.id]||0)+1;O.t=(O.t||0)+1;O[k]=day()*100+Math.min(99,tdy(k)+1);sv();mark();snd("fanfare");
    const left=MAXD-tdy(k),pv=/[?&]preview/.test(location.search);
    g("opsD").innerHTML=G.steps.map(()=>`<i class="dn"></i>`).join("");
    g("opsV").innerHTML=`<svg viewBox="0 0 ${W} ${H}">${face(P,{bg:"#fff3d6",bg2:"#ffd98a"})}<text x="320" y="64" text-anchor="middle" font-size="44">${"⭐".repeat(st)}</text></svg>`;
    say(`<b>${k==="op"?"수술이":"치료가"} 잘 끝났어요!</b><br>${P.n}: "아림 선생님, 고맙습니다!"<br><span class="opswhy">${C.why}</span>`);
    const T=g("opsT");T.className="optray col";T.innerHTML=(left>0||pv?`<button class="hbtn" id="opsN" style="background:var(--oc)">다음 환자 만나기</button>`:"")+`<button class="hbtn gray" id="opsE">나가기</button>`;
    window.ARIM_OV.hold(1200);const n=g("opsN");if(n)n.onclick=()=>start(k);g("opsE").onclick=close;
    try{window.DEX&&DEX.add(C.dz,NMK[k],C.why,C.e);}catch(e){}}
  const mark=()=>{const N=ld();document.querySelectorAll("[data-ops]").forEach(b=>b.classList.toggle("fresh",!LST[b.dataset.ops].some(c=>N.s[c.id])));};setTimeout(mark,600);
  window.OPS={open:open,start:start,dex:()=>OPS.map(c=>({n:c.dz,k:NMK.op,e:c.e,w:c.why})).concat(DTS.map(c=>({n:c.dz,k:NMK.dt,e:c.e,w:c.why}))),
    _t:()=>G&&{L:G.L,i:G.i,n:G.steps.length,s:cur(),tool:G.tool,miss:G.miss,id:G.C.id},ids:k=>LST[k].map(c=>c.id),isNew:k=>!LST[k].some(c=>ld().s[c.id])};
})();
