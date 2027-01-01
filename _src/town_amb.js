/* ===== 2026-12: 병 도감 + 구급차 출동 ===== */
(function(){
  const g=id=>document.getElementById(id);
  const day=()=>{const n=new Date();return Math.floor((n.getTime()-n.getTimezoneOffset()*60000)/86400000);};
  const ld=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")||{};}catch(e){return {};}};
  const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
  const snd=n=>{try{window.SFX&&SFX(n);}catch(e){}};
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  window.PTS=window.PTS||{};

  /* ---------- 병 도감 ---------- */
  let DX=ld("arim-b2-dex");if(!DX.c)DX.c={};
  const MEDAL=[[3,"🌱","새싹 수집가"],[10,"🥉","동메달 꼬마 의사"],[20,"🥈","은메달 꼬마 의사"],[35,"🥇","금메달 꼬마 의사"],[60,"🏆","전설의 명의"],[85,"👑","도감 여왕"]];
  const EMOK=[["코피","🩸"],["화상","🔥"],["데","🔥"],["벌","🐝"],["동상","🥶"],["심장","❤️"],["뼈","🦴"],["골절","🦴"],["머리","🤕"],["뇌","🧠"],["베","🩹"],["찰과","🩹"],["상처","🩹"],["물림","🐕"],["눈","👁️"],["결막","👁️"],["다래끼","👁️"],["천식","🌬️"],["폐","🫁"],["기침","🫁"],["감기","🤧"],["독감","🤒"],["열","🤒"],["귀","👂"],["중이염","👂"],["코","👃"],["비염","👃"],["이","🦷"],["충치","🦷"],["잇몸","🦷"],["피부","🧴"],["두드러기","🧴"],["아토피","🧴"],["수두","🧴"],["알레르기","🤧"],["배","🤢"],["장","🤢"],["식중독","🤢"],["맹장","🤢"],["발목","🦶"],["손목","✋"],["목","😮"],["기도","😮"],["땀","💦"],["탈진","💦"],["수족구","✋"]];
  /* 병마다 그림을 하나씩 정해 둬요 */
  const DE={"수족구병":"✋","수두":"🔴","두드러기":"🍤","아토피 피부염":"🧴","농가진":"🍯","벌레 물림":"🦟","땀띠":"💦","중이염":"👂","외이도염":"🐳","귀지 막힘":"👂","편도염":"👅","감기":"🤧","독감":"🤒","폐렴":"🫁","천식":"🌬️","크룹":"🐶","부비동염":"👃","알레르기 비염":"🌼","충수염":"🤢","장염":"🚽","식중독":"🍱","변비":"💩","장중첩증":"👶","뼈 골절":"🦴","발목 염좌":"🦶","팔꿈치 빠짐":"💪","뇌진탕":"🧠","머리 혹":"🤕","유행성 결막염":"👁️","다래끼":"👀","알레르기 결막염":"🌸","근시":"👓","원시":"🔍","눈 피로":"📱","눈 이물":"⏳","충치":"🦷","잇몸염":"🪥","이 깨짐":"💥","앞니 흔들림":"🦷","젖니 갈이":"🌱","열성 경련":"🌡️","뇌전증":"⚡","편두통":"💫","아나필락시스":"🥜","열탈진":"🥵","저혈당":"🍭","사마귀":"🐸","물사마귀":"🫧","종기":"🌋","탈장":"🎈","볼거리":"🐹","무좀":"🍄","파고든 발톱":"🦶","티눈":"👞","가시 박힘":"🌵","머릿니":"🐜","요충":"🐛","성장통":"📏","손톱 밑 멍":"🚪","콧속에 낀 콩":"🫘","목에 걸린 가시":"🐟","입병":"👄","햇볕 화상":"🌞","차멀미":"🚗","빈혈":"🩸","사시":"👀"};
  const emoOf=n=>{if(DE[n])return DE[n];for(const [k,e] of EMOK)if(n.includes(k))return e;return "🩺";};
  const cnt=()=>Object.values(DX.c).filter(c=>c.q!==0).length;
  const medal=()=>{let m=null;MEDAL.forEach(x=>{if(cnt()>=x[0])m=x;});return m;};
  const nextM=()=>MEDAL.find(x=>cnt()<x[0]);
  const setPts=()=>{window.PTS.dex=cnt();};setPts();
  function toast(h){let t=g("dexToast");if(!t){t=document.createElement("div");t.id="dexToast";document.body.appendChild(t);}
    t.innerHTML=h;t.classList.remove("on");void t.offsetWidth;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),3600);}
  /* 다른 기기와 합친 기록이 저장돼 있을 수 있어서, 바꾸기 전에 늘 다시 읽어요 */
  const rl=()=>{const d=ld("arim-b2-dex");if(d.c)DX=d;};
  function add(name,cat,why,emo){name=String(name||"").replace(/\s+/g," ").trim();if(!name)return false;rl();
    const was=!!DX.c[name],before=medal();let gb0=0;try{gb0=gLeft();}catch(e){}
    const nc=!was&&window.READ&&READ.has(name)&&(why||"").length>8,c=DX.c[name]||{k:cat||"🏥 병원",w:why||"",e:emo||emoOf(name),t:day(),n:0};if(nc)c.q=0;c.n=(c.n||0)+1;if(!c.w&&why)c.w=why;DX.c[name]=c;sv("arim-b2-dex",DX);setPts();
    /* 2027-01: 설명을 읽고 뜻을 맞혀야 카드가 들어와요 */
    if(c.q===0){setTimeout(()=>readCard(name),1250);return !was;}
    if(!was){const m=medal();snd("stamp");let gb=0;try{gb=gLeft()>gb0?1:0;}catch(e){}
      toast(`<div class="dt1">📖 새 도감 카드!</div><div class="dt2"><span>${c.e}</span>${name}</div>`+(m&&m!==before?`<div class="dt3">${m[1]} ${m[2]} 메달을 받았어요!</div>`:"")+(gb?`<div class="dt3">🎁 선물 상자가 생겼어요! 도감에서 열어요</div>`:""));}
    else{snd("ok");toast(`<div class="dt1">📖 이미 모은 카드예요</div><div class="dt2"><span>${c.e}</span>${name} ×${c.n}</div><div class="dt3">${c.n===3?"🌟 세 번이나 고쳤어요! 박사님!":"한 번 더 고쳐 줬어요. 새 병을 만나면 새 카드가 나와요"}</div>`);}
    return !was;}
  /* 우리 몸 카드: 그 몸을 고쳐 주거나, 그 몸이 나오는 책을 끝까지 읽으면 열려요. [그림, 이름, 이야기, 병 이름들, 책 id들] */
  const BODY=[["🧠","뇌","온몸에 명령을 보내는 대장이에요. 잠자는 동안에도 낮에 배운 것을 정리해요.",["뇌진탕","편두통","뇌전증","열성 경련","머리 혹"],["sleep-brain"]],
   ["👀","눈","1분에 열다섯 번쯤 깜빡여서 눈물로 눈을 닦아 줘요.",["유행성 결막염","다래끼","근시","원시","눈 피로","눈 이물","사시","알레르기 결막염"],["blink-eye","stye-warm-towel","pink-eye-hands"]],
   ["👂","귀","소리를 들을 뿐 아니라 몸이 안 넘어지게 균형도 잡아 줘요.",["중이염","외이도염","귀지 막힘"],["sound-trip","ear-night"]],
   ["👃","코","들어오는 공기를 따뜻하고 촉촉하게 바꾸고 먼지를 걸러 줘요.",["감기","알레르기 비염","부비동염","콧속에 낀 콩","코피"],["cold","nosebleed-pinch"]],
   ["👅","목과 편도","편도는 입으로 들어온 균을 붙잡는 문지기예요.",["편도염","목에 걸린 가시","크룹"],["tonsil-red-dots","croup-night"]],
   ["🦷","이","젖니는 스무 개예요. 여섯 살쯤부터 하나씩 새 이로 바뀌어요.",["충치","젖니 갈이","이 깨짐","앞니 흔들림","잇몸염"],["tooth"]],
   ["🫁","폐","가슴 속 풍선 두 개예요. 숨을 쉴 때마다 산소를 받아들여요.",["폐렴","천식","독감"],["lung-balloon","inhaler-spacer"]],
   ["❤️","심장","내 주먹만 한 크기로 하루에 십만 번쯤 콩닥콩닥 뛰어요.",["심장이 멈춤(심정지)"],["heart"]],
   ["🩸","피","빨간 피 세포는 산소를 나르고, 혈소판은 다친 구멍을 막아요.",["빈혈","코피","손톱 밑 멍"],["platelet-patch","wbc","bruise-rainbow"]],
   ["🍎","위","먹은 음식을 주물럭주물럭 섞어서 죽처럼 만들어요.",["식중독","차멀미"],["apple"]],
   ["🐛","창자","쭉 펴면 어른 키보다 훨씬 길어요. 음식에서 영양을 쏙쏙 빨아들여요.",["장염","변비","장중첩증","충수염","요충","탈장"],["poop-hard","appendix-right"]],
   ["🏭","간","피를 깨끗하게 해 주는 청소 공장이에요. 조금 다쳐도 다시 자라요.",[],["liver-factory"]],
   ["🫘","콩팥","등 쪽에 두 개 있는 정수기예요. 피를 걸러서 오줌을 만들어요.",[],["kidney-filter"]],
   ["🦴","뼈","부러져도 스스로 다시 붙어요. 어린이 뼈는 어른보다 빨리 붙어요.",["뼈 골절","발목 염좌","팔꿈치 빠짐","성장통"],["bone","ankle-ice","elbow-pull"]],
   ["🖐️","피부","우리 몸에서 가장 넓은 옷이에요. 땀을 내서 몸을 식혀 줘요.",["아토피 피부염","두드러기","땀띠","농가진","벌레 물림","사마귀","물사마귀","종기","무좀","햇볕 화상"],["sweat-aircon","burn-cool-water","wart-pool"]],
   ["🛡️","백혈구","몸에 들어온 균과 싸우는 군대예요. 예방주사로 미리 연습해요.",["수두","수족구병","볼거리"],["wbc","vac"]]];
  /* ---------- 📖 읽고 받기 · 🧠 기억 퀴즈 · 🔬 탐구 카드 (town_read.js) ---------- */
  const QD=3,dayN=k=>{const v=DX[k]||0;return Math.floor(v/100)===day()?v%100:0;},bump=k=>{DX[k]=day()*100+Math.min(99,dayN(k)+1);};
  const redo=()=>{const d=g("dexOv");if(d&&d.classList.contains("on"))open();};
  const prize=(b0,m0)=>{const m=medal();let b1=0;try{b1=gLeft();}catch(e){}return [m&&m!==m0?`${m[1]} ${m[2]} 메달을 받았어요!`:"",b1>b0?"🎁 선물 상자가 생겼어요! 도감에서 열어요":""].filter(Boolean).join("<br>");};
  const gl0=()=>{try{return gLeft();}catch(e){return 0;}};
  const starT=["","⭐ 설명을 이해했어요!","⭐⭐ 아직도 기억하고 있어요!","🏆 금색 카드가 됐어요!"];
  /* 처음 받는 카드, 아직 별이 없는 예전 카드 */
  function readCard(name,rc){rl();const c=DX.c[name];if(!c)return;const nb=READ.base(name),old=c.q;
    READ.gate({n:nb,e:DE[name]||c.e||emoOf(name),k:c.k||"🏥 병원",w:READ.def(nb)+" "+(c.w||""),ask:r=>READ.ask(nb,r),recall:rc&&c.q>=1,rev:c.q===2?1:0,
      done:first=>{const b0=gl0(),m0=medal();rl();const x=DX.c[name];let q=x.q||0;if(!(q>=1))q=1;else if(first)q=Math.min(3,q+1);x.q=q;x.lq=day();if(rc)bump("rq");sv("arim-b2-dex",DX);setPts();
        return {q:q,h:old===0?"📖 새 도감 카드를 받았어요!":first||old==null?starT[q]:"끝까지 찾아냈어요!",sub:prize(b0,m0)||(old>=1&&!first?"다음에 한 번에 맞히면 별이 늘어요":"내일부터 기억 퀴즈로 별을 모아요")};},
      skip:redo,after:redo});}
  const kGot=()=>Object.keys(DX.k||{}).length;
  const kNew=()=>READ.KO.filter(i=>!(DX.k||{})[READ.KN[i][2]]);
  function kCard(i,rc){const x=READ.KN[i],n=x[2],old=((DX.k||{})[n]||{}).q;
    READ.gate({n:n,e:x[1],k:READ.KC[x[0]],w:x[3],ask:READ.kask(x),recall:rc,
      done:first=>{const b0=gl0(),m0=medal();rl();const K=DX.k=DX.k||{},c=K[n]=K[n]||{t:day(),q:0};if(!c.q){c.q=1;bump("kd");}else{if(first)c.q=Math.min(3,c.q+1);bump("rq");}c.lq=day();sv("arim-b2-dex",DX);
        return {q:c.q,h:old?(first?starT[c.q]:"끝까지 찾아냈어요!"):"🔬 새 탐구 카드를 받았어요!",sub:prize(b0,m0)};},skip:redo,after:redo});}
  const kLeft=()=>Math.max(0,Math.min(QD-dayN("kd"),kNew().length));
  /* 오늘 만난 카드는 내일부터 물어봐요. 별이 없는 카드 → 별이 적은 카드 → 오래된 카드 차례 */
  const rcList=()=>{const T=day(),L=[];Object.keys(DX.c).forEach(n=>{const c=DX.c[n];if(c.q===0||c.q>=3||c.lq===T||c.t===T||!READ.has(n)||!(c.w||"").length)return;L.push([c.q||0,c.lq||c.t||0,()=>readCard(n,1)]);});
    READ.KN.forEach((x,i)=>{const c=(DX.k||{})[x[2]];if(!c||c.q>=3||c.lq===T)return;L.push([c.q,c.lq||0,()=>kCard(i,1)]);});return shuf(L).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);};
  const rcLeft=()=>Math.max(0,Math.min(QD-dayN("rq"),rcList().length));
  const gold=()=>Object.values(DX.c).concat(Object.values(DX.k||{})).filter(c=>c.q>=3).length;
  const bk1=n=>String(n||"").split("(")[0].trim();
  function dexAll(){const H=window.HOSPDEX||{dz:[],baby:[]},U=[],S={};
    const put=(n,k,e,w,h)=>{if(S[n])return;S[n]=1;const c=DX.c[n];U.push({n:n,k:k,e:DE[n]||(c&&c.e)||e||emoOf(n),w:(c&&c.w)||w,c:c&&c.q!==0?c:null,pd:!!(c&&c.q===0),h:h});};
    H.dz.forEach(x=>put(x.n,x.k,"",x.w,`${x.k}에서 만날 수 있어요. 진단 회의실에도 와요.`));
    H.baby.forEach(x=>put(x.n,x.k,"👶",x.w,`${x.k}에서 만날 수 있어요.`));
    AC.forEach(x=>put(x.dz,"🚑 구급 출동",x.e,x.end,"🚑 119 구급차로 출동하면 만날 수 있어요."));
    if(window.OPS)OPS.dex().forEach(x=>put(x.n,x.k,x.e,x.w,x.k.includes("수술")?"🏥 대학병원 3층 수술실에서 만날 수 있어요.":"🏥 대학병원 2층 어린이 치과에서 만날 수 있어요."));
    Object.keys(DX.c).forEach(n=>put(n,"✨ 특별 카드",DX.c[n].e,DX.c[n].w,""));return U;}
  function bodyAll(){let br={};try{br=(JSON.parse(localStorage.getItem("arim-meta")||"{}")||{}).br||{};}catch(e){}
    return BODY.map(b=>{const got=b[3].some(n=>DX.c[n]&&DX.c[n].q!==0)||b[4].some(i=>br[i]);return {n:b[1],k:"🫀 우리 몸",e:b[0],w:b[2],c:got?{n:0}:null,h:b[3].length?`'${b[1]}'에 생긴 병을 고쳐 주거나, ${b[1]} 이야기책을 끝까지 읽으면 열려요.`:`${b[1]} 이야기책을 끝까지 읽으면 열려요.`};});}
  function toolAll(){const H=window.HOSPDEX;return (H&&H.tools?H.tools():[]).map(x=>({n:x.n,k:"🧰 의사 도구",e:x.e,img:x.img,w:x.w,c:x.got?{n:0}:null,h:`${x.at} 진료실에서 이 도구를 누르고 문제를 맞히면 열려요.`}));}
  function kAll(){const K=DX.k||{};return READ.KN.map((x,i)=>({n:x[2],k:READ.KC[x[0]],e:x[1],w:x[3].replace(/\|/g," "),c:K[x[2]]?Object.assign({n:0},K[x[2]]):null,h:"🔬 날마다 새 탐구 카드가 3장씩 와요. 읽고 뜻을 맞히면 열려요."}));}
  let dtab="d";
  function open(){
    let ov=g("dexOv");if(!ov){ov=document.createElement("div");ov.id="dexOv";ov.className="dexov";document.body.appendChild(ov);}
    DX=ld("arim-b2-dex");if(!DX.c)DX.c={};
    const T={d:["🩺","병",dexAll()],t:["🧰","도구",toolAll()],k:["🔬","탐구",kAll()],b:["🫀","우리 몸",bodyAll()]},L=T[dtab][2],m=medal(),nx=nextM(),got=a=>a.filter(x=>x.c).length;
    const gb=gLeft(),gnx=gNext(),grp={},kl=kLeft(),rc=rcLeft();L.forEach((x,i)=>{x.i=i;(grp[x.k]=grp[x.k]||[]).push(x);});
    const pic=x=>x.img?`<img src="${x.img}" alt="">`:x.e;
    ov.innerHTML=`<div class="dexbox"><button class="dexx" id="dexX">✕</button><h2>📖 아림이의 도감</h2>
      <div class="dextabs">${Object.keys(T).map(k=>`<button class="${k===dtab?"on":""}" data-t="${k}">${T[k][0]} ${T[k][1]}<small>${got(T[k][2])} / ${T[k][2].length}</small></button>`).join("")}</div>
      <div class="dexuse two"><button id="dxK" class="${kl?"on":""}">📬<b>${kl?`새 카드 ${kl}장`:"새 탐구 카드"}</b><small>${kl?"읽고 받아요!":kNew().length?"내일 또 와요":"다 모았어요!"}</small></button><button id="dxR" class="${rc?"on":""}">🧠<b>${rc?`기억 퀴즈 ${rc}개`:"기억 퀴즈"}</b><small>${rc?"별을 모아요!":"내일 또 해요"}</small></button></div>
      <div class="dexuse"><button id="dxGift" class="${gb?"on":""}">🎁<b>${gb?`선물 상자 ${gb}개`:"선물 상자"}</b><small>${gb?"눌러서 열어요!":gnx?`카드 ${gnx}장 더 모으면 열려요`:"다 모았어요!"}</small></button><button id="dxDoll">🧸<b>인형 병원</b><small>내 카드로 고쳐 줘요</small></button></div>
      ${dtab==="d"?`<div class="dexmed">${MEDAL.map(x=>`<span class="${cnt()>=x[0]?"got":""}" title="${x[2]}">${x[1]}<small>${x[0]}장</small></span>`).join("")}</div>
      <div class="dexsum">${m?`${m[1]} ${m[2]}`:"카드를 모아 메달을 받아요"}${nx?`<br><small>${nx[1]} 메달까지 ${nx[0]-cnt()}장 남았어요</small>`:"<br><small>모든 메달을 다 모았어요!</small>"}</div>`:""}
      <div class="dextip">❔ 카드를 누르면 어디에서 만날 수 있는지 알려 줘요</div>
      ${Object.keys(grp).map(k=>{const a=grp[k],n=got(a);return `<div class="dexk">${k} <small>${n} / ${a.length}</small>${n===a.length?" 🏅 다 모았어요!":""}</div><div class="dexgrid">${a.map(x=>x.pd?`<button class="dexc pd" data-i="${x.i}"><span>📖</span><b>${x.n}</b><em>읽고 받기</em></button>`:x.c?`<button class="dexc${x.c.q>=3?" gold":""}" data-i="${x.i}"><span>${pic(x)}</span><b>${x.n}</b>${x.c.n>1?`<i>×${x.c.n}</i>`:""}${x.c.q>=1?`<em>${"⭐".repeat(x.c.q)}</em>`:""}</button>`:`<button class="dexc no" data-i="${x.i}"><span class="sil">${pic(x)}</span><b>???</b></button>`).join("")}</div>`;}).join("")}
      <div class="dexpop" id="dexPop"></div></div>`;
    ov.classList.add("on");snd("pop");
    g("dexX").onclick=()=>ov.classList.remove("on");
    g("dxK").onclick=()=>{const L=kNew().slice(0,kLeft());if(!L.length){snd("no");return;}L.forEach(i=>kCard(i));};
    g("dxR").onclick=()=>{const L=rcList().slice(0,rcLeft());if(!L.length){snd("no");return;}L.forEach(x=>x[2]());};
    g("dxGift").onclick=()=>{if(gLeft()>0)gift();else snd("no");};g("dxDoll").onclick=()=>{ov.classList.remove("on");dollOpen();};
    ov.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{dtab=b.dataset.t;ov.scrollTop=0;open();});
    const P=g("dexPop");P.onclick=()=>P.classList.remove("on");
    ov.querySelectorAll(".dexc").forEach(b=>b.onclick=()=>{const x=L[+b.dataset.i];snd("tick");if(x.pd){readCard(x.n);return;}
      P.innerHTML=x.c?`<div class="dexcard"><div class="dce">${pic(x)}</div><div class="dcn">${x.n}</div><div class="dck">${x.k}</div>${x.w?`<p>${x.w}</p>`:""}${x.c.n?`<small>${x.c.n}번 만났어요</small>`:""}<div class="dcx">닫기</div></div>`
        :`<div class="dexcard lock"><div class="dce sil">${pic(x)}</div><div class="dcn">아직 못 만난 카드</div><p>${x.h}</p><div class="dcx">닫기</div></div>`;P.classList.add("on");});
  }
  /* ---------- 🎁 선물 상자: 카드 4장마다 하나, 셋 중 하나를 골라요 ---------- */
  const GIFT=[];["of","hat","sp"].forEach(k=>{const n={of:[5,11],hat:[6,12],sp:[1,6]}[k];for(let i=n[0];i<=n[1];i++)GIFT.push([k,i]);});
  const GEV=4,gGot=()=>Object.keys(DX.gift||{}).length;
  /* 금색 카드는 한 장으로 더 쳐요 */
  const total=()=>[dexAll(),toolAll(),bodyAll()].reduce((a,L)=>a+L.filter(x=>x.c).length,0)+kGot()+gold();
  function gLeft(){if(!window.HOSPDEX)return 0;const t=total();if(DX.base==null){DX.base=Math.max(0,Math.floor(t/GEV)-5)*GEV;sv("arim-b2-dex",DX);}
    return Math.max(0,Math.min(GIFT.length-gGot(),Math.floor((t-DX.base)/GEV)-gGot()));}
  const gNext=()=>gGot()>=GIFT.length?0:GEV-((total()-(DX.base||0))%GEV);
  const back=()=>{const o=g("ambOv");if(o)o.classList.remove("on");const d=g("dexOv");if(d&&d.classList.contains("on"))open();};
  function gift(){rl();
    if(gLeft()<1)return;const o=ov(),lf=gLeft();o.classList.add("on");
    o.innerHTML=`<div class="ambbox"><button class="dexx" data-x>✕</button><h2 style="color:#7c6ee6">선물 상자를 열어요!</h2><button class="gbox" id="gBox">🎁</button><p class="ambsmall">상자를 톡톡톡 세 번 두드려요<br>남은 상자 <b>${lf}</b>개</p></div>`;hold(400);
    o.querySelector("[data-x]").onclick=back;let n=0;
    g("gBox").onclick=()=>{n++;snd("pop");const b=g("gBox");b.classList.remove("jig");void b.offsetWidth;b.classList.add("jig");if(n===3){g("gBox").onclick=null;setTimeout(pickGift,450);}};}
  function pickGift(){
    const o=ov(),L=shuf(GIFT.filter(x=>!(DX.gift||{})[x[0]+x[1]])).slice(0,3),nm=x=>AVA.AV[x[0]][x[1]];snd("fanfare");
    o.innerHTML=`<div class="ambbox"><h2 style="color:#7c6ee6">마음에 드는 것 하나를 골라요!</h2><div class="gpick">${L.map((x,i)=>`<button data-g="${i}"><svg viewBox="-2 -8 62 94">${AVA.draw({[x[0]]:x[1]},x[0]==="sp"&&x[1]===6?2.6:undefined)}</svg><b>${nm(x)}</b></button>`).join("")}</div><p class="ambsmall">안 고른 것은 다음 상자에서 또 나올 수 있어요</p></div>`;hold(1300);
    o.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const x=L[+b.dataset.g];rl();(DX.gift=DX.gift||{})[x[0]+x[1]]=day();sv("arim-b2-dex",DX);snd("fanfare");{const d=g("dexOv");if(d&&d.classList.contains("on"))open();}
      o.innerHTML=`<div class="ambbox"><h2 style="color:#7c6ee6">${nm(x)}<br>아림이 것이 됐어요!</h2><svg viewBox="-2 -8 62 94" style="width:210px">${AVA.draw({[x[0]]:x[1]})}</svg><div class="ambbtns"><button class="hbtn" id="gWear">👗 바로 입을래요</button><button class="hbtn gray" id="gKeep">옷장에 둘래요</button></div><p class="ambsmall">🎁 남은 상자 <b>${gLeft()}</b>개</p></div>`;hold(900);
      const end=back;
      g("gWear").onclick=()=>{AVA.wear(x[0],x[1]);snd("ok");end();};g("gKeep").onclick=()=>{snd("pop");end();};});}

  /* ---------- 🧸 인형 병원: 내가 모은 카드의 병으로 인형 환자가 와요 ---------- */
  const DOLLS=["🐰","🐻","🐱","🐶","🦊","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐧","🐹","🦄","🐤"],DKIND=["토끼","곰","고양이","강아지","여우","판다","코알라","호랑이","사자","송아지","돼지","개구리","펭귄","햄스터","유니콘","병아리"];
  const DNM=["몽실이","솜이","콩이","별이","달콩이","보리","구름이","딸기","초코","모카","꼬미","루루","토리","하늘이","방울이","젤리","두부","쿠키","무지개","봄이"];
  const DMAX=3,dollN=()=>{const v=DX.dd||0;return Math.floor(v/100)===day()?v%100:0;},setDP=()=>{window.PTS.doll=DX.dt||0;};setDP();
  const face=(i,cls)=>`<span class="dface ${cls||""}">${DOLLS[i]}</span>`;
  const deco=h=>h>=6?"👑":h>=3?"🎀":"";
  let dc=null;
  function dollOpen(){
    DX=ld("arim-b2-dex");if(!DX.c)DX.c={};const o=ov();o.classList.add("on");snd("pop");const F=DX.doll||{},left=DMAX-dollN(),H=window.HOSPDEX,pool=H?H.dz.filter(x=>DX.c[x.n]).length:0;
    o.innerHTML=`<div class="ambbox"><button class="dexx" data-x>✕</button><h2 style="color:#d9577f">🧸 아림이의 인형 병원</h2>
      <div class="dshelf">${DOLLS.map((d,i)=>F[i]?`<button class="dfr" data-f="${i}"><i>${deco(F[i].h)}</i>${face(i)}<b>${F[i].n}</b><small>${"💗".repeat(Math.min(3,F[i].h))}</small></button>`:`<div class="dfr no">${face(i,"sil")}<b>???</b></div>`).join("")}</div>
      <div class="ambsay" id="dSay">${Object.keys(F).length?"친구를 누르면 말을 해요":"고쳐 준 인형은 친구가 되어 여기 살아요"}</div>
      ${pool<3?`<div class="ambwhy">병원에서 병 카드를 3장 모으면 인형 환자가 찾아와요! (지금 ${pool}장)</div>`:left>0?`<button class="hbtn" id="dGo" style="background:#ef7fa6">🔔 다음 인형 환자, 들어오세요!</button><p class="ambsmall">오늘 ${left}명 더 볼 수 있어요</p>`:`<div class="ambwhy">🌙 오늘 진료는 끝났어요. 인형들이 코 자고 있어요. 내일 또 만나요!</div>`}</div>`;
    o.querySelector("[data-x]").onclick=()=>o.classList.remove("on");
    o.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const x=F[b.dataset.f],k=b.dataset.f;snd("tick");b.classList.remove("jig");void b.offsetWidth;b.classList.add("jig");
      g("dSay").innerHTML=`<b>${x.n}</b>: "${shuf([`${x.z} 고쳐 줘서 고마워요!`,"아림 선생님이 최고예요!","오늘은 하나도 안 아파요!","또 놀러 올게요!"])[0]}"`;});
    const go=g("dGo");if(go)go.onclick=dollNext;}
  function dollNext(){
    const H=window.HOSPDEX,F=DX.doll||{},q=H.doll(H.dz.filter(x=>DX.c[x.n]).map(x=>x.n),DX.du||{});
    if(!q){g("dSay").textContent="카드를 조금 더 모으면 인형 환자가 와요!";return;}
    const nw=DOLLS.map((d,i)=>i).filter(i=>!F[i]),mn=Math.min(...DOLLS.map((d,i)=>F[i]?F[i].h:99)),i=nw.length?shuf(nw)[0]:shuf(DOLLS.map((d,j)=>j).filter(j=>F[j].h===mn))[0];
    dc={q:q,i:i,nw:!F[i],nm:F[i]?F[i].n:DKIND[i]+" 인형",w:0};dollQ(0);}
  function dollQ(st){
    const o=ov(),q=dc.q,L=st?q.tx:q.opts,me=dc;
    o.innerHTML=`<div class="ambbox"><button class="dexx" data-x>✕</button><div class="dbed"><img src="hosp3d/bed.webp" alt="">${face(dc.i,"big")}<i class="dsick">${st?"🩹":"🤒"}</i></div>
      <div class="ambcall" style="background:#fff3f7;border-color:#f5b3c9"><small>${dc.nm}</small>"${q.s}"${q.clues.map(c=>`<div class="dclue">🔎 ${c}</div>`).join("")}</div>
      <div class="ambq">${st?`${q.n}! 어떻게 고쳐 줄까?`:"내 카드 중에 어떤 병일까?"}</div><div id="ambO" class="${st?"ambopts":"dcards"}"><div class="ambwait">단서를 끝까지 읽어 봐요… 📖</div></div><div class="msg" id="dMsg"></div></div>`;
    o.querySelector("[data-x]").onclick=()=>{dc=null;dollOpen();};
    setTimeout(()=>{if(dc!==me)return;const box=g("ambO");if(!box)return;
      box.innerHTML=L.map((x,i)=>st?`<button class="opt" data-i="${i}">${x.t}</button>`:`<button class="dexc" data-i="${i}"><span>${(DX.c[x.n]&&DE[x.n])||emoOf(x.n)}</span><b>${x.n}</b></button>`).join("");
      box.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const x=L[+b.dataset.i];if(b.disabled)return;
        if(x.ok){snd("ok");box.querySelectorAll("button").forEach(z=>z.disabled=true);b.classList.add("right");setTimeout(()=>{if(dc===me)st?dollHug():dollQ(1);},700);}
        else{snd("no");dc.w++;b.disabled=true;b.classList.add("wrong");g("dMsg").textContent=x.tip;}});},1600);}
  function dollHug(){
    const o=ov(),N=6;let n=0;
    const dr=()=>{o.innerHTML=`<div class="ambbox"><div class="ambq">치료가 끝났어요! 인형을 토닥토닥 해 줘요</div><button class="dhug" id="dHug">${face(dc.i,"big")}<i class="dsick">🩹</i></button><div class="dhearts">${Array.from({length:N},(_,i)=>`<span class="${i<n?"on":""}">💗</span>`).join("")}</div></div>`;
      if(n)g("dHug").classList.add("jig");g("dHug").onclick=()=>{n++;snd("pop");if(n>=N){dr();g("dHug").onclick=null;setTimeout(()=>dc&&(dc.nw?dollName():dollEnd(dc.nm)),500);}else dr();};};dr();}
  function dollName(){
    const o=ov(),F=DX.doll||{},us=Object.values(F).map(x=>x.n),L=shuf(DNM.filter(x=>!us.includes(x))).slice(0,3);
    o.innerHTML=`<div class="ambbox">${face(dc.i,"big")}<div class="ambq">${DKIND[dc.i]} 인형이 친구가 되고 싶대요!<br>이름을 골라 줄까요?</div><div class="ambopts">${L.map(x=>`<button class="opt" data-n="${x}">${x}</button>`).join("")}</div></div>`;hold(1300);snd("fanfare");
    o.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>dollEnd(b.dataset.n));}
  function dollEnd(nm){
    rl();const o=ov(),q=dc.q,F=DX.doll=DX.doll||{},x=F[dc.i]=F[dc.i]||{n:nm,h:0,z:""},b0=deco(x.h);x.h++;x.z=q.n;(DX.du=DX.du||{})[q.n]=(DX.du[q.n]||0)+1;DX.dd=day()*100+dollN()+1;DX.dt=(DX.dt||0)+1;sv("arim-b2-dex",DX);setDP();snd("fanfare");
    const d1=deco(x.h);
    o.innerHTML=`<div class="ambbox"><div class="dbig">${face(dc.i,"big")}<i class="dcrown">${d1}</i></div><h2 style="color:#d9577f">${x.n}: "다 나았어요!"</h2><p class="ambend">${q.why}</p><div class="ambrew"><span>⭐ +1</span>${dc.nw?`<span>🧸 새 친구 ${x.n}</span>`:""}${d1!==b0?`<span>${d1} 선물을 달았어요!</span>`:""}</div>
      <div class="ambbtns">${dollN()<DMAX?`<button class="hbtn" id="dAg" style="background:#ef7fa6">🔔 다음 환자</button>`:""}<button class="hbtn gray" id="dBk">인형 친구들 보기</button></div></div>`;hold(900);
    dc=null;const a=g("dAg");if(a)a.onclick=dollNext2;g("dBk").onclick=dollOpen;}
  const dollNext2=()=>{dollOpen();const b=g("dGo");if(b)b.click();};
  window.DOLL={open:dollOpen};
  window.DEX={add:add,open:open,todo:()=>{rl();return kLeft()+rcLeft()+Object.values(DX.c).filter(c=>c.q===0).length;},count:cnt,has:k=>!!((DX.gift||{})[k]),boxes:gLeft};

  /* ---------- 구급차 출동 ---------- */
  const PL={park:["🛝","놀이터",300,450],home:["🏠","우리 동네 집",990,660],school:["🏫","공부방 운동장",360,790],forest:["🌲","숲속 산책길",1590,560],sled:["🛷","눈썰매장",1180,110],mart:["🛒","마트",560,540],pool:["🏊","수영장",1330,780]};
  const PLAZA=[836,570],E119=[1452,385],HOSP=[836,452];
  const AC=[
  {id:"knee",p:"park",who:"엄마",call:"놀이터에서 아이가 넘어져 무릎이 까졌어요. 피가 조금 나요.",dz:"무릎 까짐(찰과상)",e:"🩹",
   s:[{q:"상처에 흙이 묻어 있어요. 먼저 무엇을 할까요?",o:["깨끗한 물로 흙을 씻어요","흙 위에 밴드를 바로 붙여요","손가락으로 흙을 문질러요"],w:"흙이 남으면 균이 들어가요. 먼저 깨끗한 물로 씻어요."},
      {q:"씻은 다음에는 어떻게 할까요?",o:["깨끗한 거즈로 덮어 줘요","상처를 그냥 활짝 열어 둬요","딱지를 손톱으로 떼어요"],w:"깨끗한 거즈나 밴드로 덮으면 균이 못 들어가요."}],
   end:"까진 상처는 씻고 덮어 주면 며칠 뒤 새살이 돋아요."},
  {id:"nose",p:"home",who:"아빠",call:"집에서 동생과 놀다가 부딪혀서 코피가 나요.",dz:"코피",e:"🩸",
   s:[{q:"코피가 날 때 고개는 어떻게 할까요?",o:["고개를 살짝 앞으로 숙여요","고개를 뒤로 쭉 젖혀요","누워서 천장을 봐요"],w:"뒤로 젖히면 피가 목으로 넘어가요. 앞으로 살짝 숙여요."},
      {q:"코의 어디를 잡을까요?",o:["콧방울을 꾹 잡아요","콧등 뼈를 톡톡 쳐요","귓불을 꾹 잡아요"],w:"말랑한 콧방울을 10분쯤 꾹 잡고 있으면 피가 멈춰요."}],
   end:"코피는 앞으로 숙이고 콧방울을 꾹 잡으면 대부분 멈춰요."},
  {id:"burn",p:"home",who:"할머니",call:"집에서 뜨거운 국물이 손에 쏟아졌어요. 손이 빨개요.",dz:"화상(데임)",e:"🔥",
   s:[{q:"데인 손은 어떻게 할까요?",o:["시원한 물에 오래 식혀요","얼음을 맨손에 꽉 대요","된장을 바르고 문질러요"],w:"시원한 흐르는 물에 15분쯤 식혀요. 얼음을 바로 대면 피부가 더 다쳐요."},
      {q:"물집이 동그랗게 생겼어요. 물집은 어떻게 할까요?",o:["터뜨리지 않고 그대로 둬요","바늘로 톡 터뜨려요","손톱으로 껍질을 벗겨요"],w:"물집은 상처를 지켜 주는 덮개예요. 터뜨리면 균이 들어가요."}],
   end:"데었을 때는 시원한 물로 오래 식히는 것이 제일 먼저예요."},
  {id:"ankle",p:"school",who:"선생님",call:"공부방 운동장에서 줄넘기하다가 발목을 삐끗했어요. 부어올랐어요.",dz:"발목 삠",e:"🦶",
   s:[{q:"아픈 발목은 어떻게 할까요?",o:["움직이지 않고 쉬게 해요","아파도 계속 뛰어 봐요","발목을 빙빙 돌려 봐요"],w:"삔 발목은 쉬게 해야 더 다치지 않아요."},
      {q:"붓기를 줄이려면 무엇을 할까요?",o:["수건에 싼 얼음을 대요","뜨거운 물에 담가요","발목을 꽉 주물러요"],w:"차갑게 하고 다리를 높이 올려 두면 붓기가 빠져요."}],
   end:"삔 곳은 쉬고, 차갑게 하고, 높이 올려 두면 좋아져요."},
  {id:"bee",p:"forest",who:"이모",call:"숲속 산책길에서 벌에 쏘였어요. 팔이 따끔하고 부었어요.",dz:"벌 쏘임",e:"🐝",
   s:[{q:"벌침이 피부에 꽂혀 있어요. 침은 어떻게 뺄까요?",o:["카드로 살살 밀어 빼요","손가락으로 꽉 집어요","입으로 쭉 빨아요"],w:"손으로 집으면 침 속 독이 더 들어가요. 납작한 카드로 밀어서 빼요."},
      {q:"쏘인 뒤 꼭 살펴볼 것은 무엇일까요?",o:["숨쉬기가 힘든지 봐요","벌이 몇 마리인지 세요","팔 색깔을 사진 찍어요"],w:"숨이 차거나 온몸이 부으면 아주 위험해요. 바로 병원에 가야 해요."}],
   end:"벌침은 밀어서 빼고, 숨쉬기가 힘들면 바로 119를 불러요."},
  {id:"frost",p:"sled",who:"삼촌",call:"눈썰매장에서 오래 놀았더니 손가락이 하얗고 아무 느낌이 없대요.",dz:"동상",e:"🥶",
   s:[{q:"먼저 어디로 갈까요?",o:["따뜻한 실내로 들어가요","눈밭에 더 앉아 있어요","찬바람 부는 언덕에 가요"],w:"추운 곳에서 벗어나는 것이 먼저예요."},
      {q:"언 손가락은 어떻게 녹일까요?",o:["미지근한 물에 천천히 녹여요","눈으로 박박 문질러요","뜨거운 난로에 바짝 대요"],w:"언 피부는 문지르면 다쳐요. 미지근한 물로 천천히 녹여요."}],
   end:"추운 날엔 장갑을 끼고, 손이 차가워지면 자주 따뜻한 곳에서 쉬어요."},
  {id:"cpr",p:"park",who:"지나가던 아저씨",old:1,call:"놀이터 옆 벤치에서 할아버지가 쓰러지셨어요. 불러도 대답이 없어요.",dz:"심장이 멈춤(심정지)",e:"❤️",
   s:[{q:"숨을 쉬지 않아요. 무엇을 할까요?",o:["가슴 한가운데를 세게 눌러요","물을 입에 부어 드려요","깨어날 때까지 기다려요"],w:"심장이 멈추면 가슴을 세게, 빠르게 눌러 피를 돌게 해요. 이것을 심폐소생술이라고 해요."},
      {q:"옆 사람에게 무엇을 가져오라고 할까요?",o:["심장 충격기(AED)","따뜻한 담요와 베개","시원한 음료수 한 병"],w:"심장 충격기는 멈춘 심장이 다시 뛰도록 도와줘요. 역이나 학교에 있어요."}],
   end:"쓰러진 사람을 보면 어른을 부르고 119에 전화해요. 아림이도 할 수 있어요!"},
  {id:"choke",p:"mart",who:"마트 직원",call:"마트에서 떡을 먹던 아이가 목에 걸렸어요. 말도 기침도 못 해요.",dz:"목에 걸림(기도 막힘)",e:"😮",
   s:[{q:"말도 기침도 못 해요. 어떻게 할까요?",o:["뒤에서 배를 위로 당겨요","물을 많이 마시게 해요","등을 대고 눕혀 재워요"],w:"뒤에서 껴안고 배꼽 위를 위로 쑥쑥 당기면 막힌 것이 튀어나와요. 하임리히법이라고 해요."},
      {q:"다음부터는 어떻게 먹으면 좋을까요?",o:["작게 잘라 꼭꼭 씹어요","크게 한입에 삼켜요","뛰면서 빨리 먹어요"],w:"작게 잘라 천천히 씹으면 목에 걸리지 않아요."}],
   end:"음식은 앉아서 작게, 꼭꼭 씹어 먹어요."},
  {id:"arm",p:"pool",who:"수영 선생님",call:"수영장 바닥에서 미끄러져 넘어졌어요. 팔이 이상하게 휘었어요.",dz:"팔뼈 부러짐(골절)",e:"🦴",
   s:[{q:"팔이 휘었어요. 어떻게 할까요?",o:["움직이지 않게 고정해요","쭉 잡아당겨 펴 봐요","팔을 휘휘 흔들어 봐요"],w:"부러진 뼈는 움직이면 더 다쳐요. 판자나 잡지로 받쳐 고정해요."},
      {q:"병원에서 뼈를 보려면 무엇을 할까요?",o:["엑스레이 사진을 찍어요","청진기로 소리를 들어요","체온계로 열을 재요"],w:"엑스레이로 찍으면 뼈가 어디가 부러졌는지 보여요."}],
   end:"수영장 바닥은 미끄러우니 천천히 걸어요."},
  {id:"head",p:"school",who:"선생님",call:"공부방 운동장 철봉에서 떨어져 머리에 혹이 났어요.",dz:"머리 부딪힘(혹)",e:"🤕",
   s:[{q:"혹에는 무엇을 대 줄까요?",o:["수건에 싼 차가운 찜질","뜨끈한 손난로 핫팩","꾹 누르는 손가락"],w:"차갑게 해 주면 혹이 덜 부어요."},
      {q:"집에 가서 꼭 지켜볼 것은 무엇일까요?",o:["토하거나 자꾸 졸린지 봐요","혹이 몇 cm인지 재요","머리카락이 빠지는지 봐요"],w:"머리를 부딪친 뒤 토하거나 자꾸 잠들면 머리 안이 다쳤을 수 있어 바로 병원에 가요."}],
   end:"철봉이나 높은 곳에서는 손을 꽉 잡고 놀아요."},
  {id:"cut",p:"mart",who:"요리 선생님",call:"마트 요리 교실에서 칼에 손가락을 베였어요. 피가 나요.",dz:"손가락 베임",e:"🩹",
   s:[{q:"피가 나요. 어떻게 할까요?",o:["깨끗한 거즈로 꾹 눌러요","피를 쭉쭉 짜내요","상처를 입으로 빨아요"],w:"깨끗한 거즈로 꾹 누르고 있으면 피가 멈춰요."},
      {q:"누르는 동안 다친 손은 어디에 둘까요?",o:["가슴보다 높이 들어요","바닥에 축 늘어뜨려요","등 뒤로 숨겨요"],w:"다친 손을 심장보다 높이 들면 피가 덜 나요."}],
   end:"칼은 어른과 함께, 칼날이 내 쪽을 향하지 않게 써요."},
  {id:"dog",p:"forest",who:"할아버지",call:"숲속 산책길에서 산책하던 강아지에게 손을 물렸어요.",dz:"동물에게 물림",e:"🐕",
   s:[{q:"물린 상처는 어떻게 할까요?",o:["비누 물로 깨끗이 씻어요","그대로 두고 계속 놀아요","상처를 꽉 묶어 둬요"],w:"동물 입에는 균이 많아요. 비누와 흐르는 물로 오래 씻어요."},
      {q:"씻은 다음에는 어떻게 할까요?",o:["병원에 가서 보여 줘요","강아지를 혼내 줘요","상처를 혼자 꿰매요"],w:"물린 상처는 의사 선생님이 살펴보고 주사가 필요한지 정해요."}],
   end:"모르는 강아지는 주인에게 먼저 물어보고 만져요."},
  {id:"eye",p:"school",who:"친구 엄마",call:"공부방 운동장 모래밭에서 놀다가 눈에 모래가 들어갔어요.",dz:"눈에 들어간 모래",e:"👁️",
   s:[{q:"눈에 모래가 들어갔어요. 어떻게 할까요?",o:["깨끗한 물로 눈을 씻어요","손으로 눈을 박박 비벼요","눈을 꾹 감고 눌러요"],w:"비비면 모래가 눈을 긁어요. 깨끗한 물을 흘려 씻어 내요."},
      {q:"씻어도 계속 아프고 빨개요. 어떻게 할까요?",o:["안과에 가서 보여 줘요","안경을 쓰고 참아요","눈약을 아무거나 넣어요"],w:"계속 아프면 눈에 상처가 났을 수 있어요. 안과 선생님께 보여요."}],
   end:"모래놀이 뒤에는 손을 씻고 눈을 만지지 않아요."},
  {id:"asth",p:"sled",who:"아빠",call:"눈썰매장 찬바람 속에서 뛰다가 숨이 쌕쌕거리고 힘들어요. 천식이 있대요.",dz:"천식 발작",e:"🌬️",
   s:[{q:"어떤 자세가 숨쉬기 편할까요?",o:["허리를 펴고 앉아 쉬어요","바닥에 엎드려 누워요","숨을 참고 계속 뛰어요"],w:"허리를 펴고 앉으면 폐가 넓게 펴져서 숨쉬기 편해요."},
      {q:"천식이 있는 친구가 늘 가지고 다니는 것은?",o:["숨 쉬는 흡입기 약","작은 손거울","반짝이 스티커"],w:"흡입기 약을 들이마시면 좁아진 숨길이 넓어져요."}],
   end:"찬바람이 불 땐 목도리로 코와 입을 덮으면 숨길이 덜 놀라요."},
  /* 2026-12-24 도감 늘리기: 새 출동 12가지 */
  {id:"door",p:"home",who:"엄마",call:"집에서 방문을 닫다가 손가락이 문틈에 끼었어요. 손톱 밑이 까매졌어요.",dz:"문틈에 낀 손가락",e:"🚪",
   s:[{q:"낀 손가락은 먼저 어떻게 할까요?",o:["수건에 싼 얼음을 대요","손가락을 세게 주물러요","따뜻한 물에 담가요"],w:"차갑게 해 주면 덜 붓고 덜 아파요."},
      {q:"손은 어디에 두면 좋을까요?",o:["가슴보다 높이 들어요","바닥 쪽으로 늘어뜨려요","주머니에 꼭 넣어요"],w:"손을 높이 들면 피가 덜 몰려서 욱신거림이 줄어요."}],
   end:"문을 닫을 때는 손이 있는지 먼저 봐요."},
  {id:"hypo",p:"sled",who:"썰매장 아저씨",call:"눈썰매장에서 옷이 다 젖은 아이가 덜덜 떨어요. 입술이 파래요.",dz:"저체온증",e:"🧊",
   s:[{q:"젖은 옷은 어떻게 할까요?",o:["마른 옷으로 갈아입혀요","젖은 채로 뛰게 해요","젖은 옷 위에 눈을 덮어요"],w:"젖은 옷은 몸의 열을 빼앗아요. 벗기고 마른 옷과 담요로 감싸요."},
      {q:"정신이 또렷해요. 무엇을 마시게 할까요?",o:["따뜻하고 달콤한 물","얼음을 띄운 주스","차가운 아이스크림"],w:"따뜻하고 달콤한 물은 몸을 데우고 힘을 줘요."}],
   end:"눈놀이를 하다 옷이 젖으면 바로 갈아입어요."},
  {id:"toothout",p:"park",who:"형",call:"놀이터에서 부딪혀 초등학생 형의 앞니가 쏙 빠졌어요.",dz:"빠진 앞니",e:"🦷",
   s:[{q:"빠진 간니는 어디에 담아 갈까요?",o:["차가운 우유에 담아요","휴지에 꽁꽁 싸요","주머니에 그냥 넣어요"],w:"우유에 담으면 이의 뿌리가 마르지 않아서 다시 심을 수 있어요."},
      {q:"이를 집을 때는 어디를 잡을까요?",o:["하얀 머리 쪽을 잡아요","뿌리 쪽을 꽉 잡아요","뿌리를 박박 닦아요"],w:"뿌리를 만지면 다시 붙기 어려워요. 하얀 쪽을 살살 잡아요."}],
   end:"빠진 간니는 우유에 담아 빨리 치과로 가요. 30분이 중요해요."},
  {id:"candy",p:"home",who:"할머니",call:"집에서 아이가 할머니 약을 사탕인 줄 알고 먹었어요.",dz:"약을 잘못 먹음",e:"💊",
   s:[{q:"무엇을 꼭 챙겨 갈까요?",o:["아이가 먹은 약병","아이가 좋아하는 인형","할머니의 돋보기"],w:"어떤 약을 몇 알 먹었는지 알아야 바르게 치료할 수 있어요."},
      {q:"삼킨 약은 어떻게 할까요?",o:["그대로 두고 119를 불러요","손가락을 넣어 토하게 해요","소금물을 많이 먹여요"],w:"억지로 토하면 목이 다치거나 숨길로 넘어갈 수 있어요."}],
   end:"약은 사탕이 아니에요. 어른이 줄 때만 먹어요."},
  {id:"shock",p:"home",who:"아빠",call:"집에서 콘센트에 젓가락을 넣었다가 찌릿! 하고 넘어졌어요.",dz:"감전",e:"⚡",
   s:[{q:"다친 사람을 만지기 전에 무엇을 할까요?",o:["전기를 먼저 꺼요","손을 얼른 잡아당겨요","물을 뿌려 식혀요"],w:"전기가 흐르는 사람을 만지면 나도 감전돼요. 전기부터 꺼요."},
      {q:"겉으로 멀쩡해 보여요. 어떻게 할까요?",o:["그래도 병원에 가 봐요","바로 뛰어놀게 해요","며칠 지나고 생각해요"],w:"전기는 몸속을 지나가서 심장이 놀랄 수 있어요. 꼭 검사를 받아요."}],
   end:"콘센트에는 아무것도 넣지 않고, 젖은 손으로 만지지 않아요."},
  {id:"smoke",p:"mart",who:"마트 직원",call:"마트 창고에서 불이 나 연기를 마신 사람이 기침을 해요.",dz:"연기를 마심",e:"🌫️",
   s:[{q:"연기 속에서는 어떻게 나올까요?",o:["몸을 낮추고 기어 나와요","똑바로 서서 천천히 걸어요","책상 밑에 숨어 기다려요"],w:"연기는 위로 올라가요. 아래쪽에 숨 쉴 공기가 남아 있어요."},
      {q:"밖으로 나온 뒤에 무엇을 해 줄까요?",o:["산소마스크를 씌워 줘요","따뜻한 국을 먹여요","이불을 얼굴까지 덮어요"],w:"연기를 마시면 몸에 산소가 모자라요. 산소를 마시게 해 줘요."}],
   end:"불이 나면 젖은 수건으로 코와 입을 막고 낮게 기어 나와요."},
  {id:"drown",p:"pool",who:"안전 요원",call:"수영장 깊은 곳에서 아이가 허우적거려요!",dz:"물에 빠짐",e:"🌊",
   s:[{q:"물에 빠진 사람을 보면 무엇을 할까요?",o:["튜브를 던져 줘요","혼자 뛰어들어요","손뼉을 치며 응원해요"],w:"뛰어들면 나도 위험해요. 어른을 부르고 튜브나 긴 막대를 줘요."},
      {q:"물에서 나온 아이가 추워해요. 무엇을 할까요?",o:["물기를 닦고 담요로 감싸요","다시 물에 들어가게 해요","찬 바람을 쐬어 말려요"],w:"젖은 몸은 금방 차가워져요. 닦고 감싸서 따뜻하게 해요."}],
   end:"물놀이는 어른이 보이는 곳에서, 구명조끼를 입고 해요."},
  {id:"nutsw",p:"school",who:"선생님",call:"공부방 운동장에서 땅콩 과자를 먹은 아이가 입술이 붓고 숨차해요.",dz:"심한 알레르기",e:"🥜",
   s:[{q:"아이 가방에 주사 펜이 있어요. 어디에 놓을까요?",o:["허벅지 바깥쪽","손가락 끝","배꼽 한가운데"],w:"허벅지는 근육이 커서 약이 빨리 퍼져요. 어른이나 구급대원이 놓아요."},
      {q:"구급차가 올 때까지 어떻게 할까요?",o:["눕혀서 다리를 올려 줘요","일어나서 걷게 해요","땅콩을 조금 더 먹여요"],w:"다리를 올리면 피가 심장과 머리로 잘 가요."}],
   end:"친구에게 음식을 나눠 줄 때는 알레르기가 있는지 먼저 물어봐요."},
  {id:"seize",p:"mart",who:"마트 손님",call:"마트에서 아이가 갑자기 쓰러져 온몸을 떨고 있어요.",dz:"경련",e:"🧠",
   s:[{q:"떨고 있는 아이를 어떻게 할까요?",o:["옆으로 살살 눕혀요","팔다리를 꽉 눌러요","입에 숟가락을 넣어요"],w:"옆으로 눕히면 침이 숨길을 막지 않아요. 꽉 누르거나 입에 넣지 않아요."},
      {q:"구급대원에게 꼭 알려 줄 것은?",o:["몇 분 동안 떨었는지","무슨 색 옷을 입었는지","무엇을 사러 왔는지"],w:"떤 시간이 길면 더 위험해요. 시계를 보고 알려 줘요."}],
   end:"떨림이 멈출 때까지 주변의 딱딱한 물건을 치워 줘요."},
  {id:"nail",p:"forest",who:"등산객",call:"숲속 산책길에서 큰 못을 밟았어요. 못이 신발에 박혀 있어요.",dz:"못에 찔림",e:"🦶",
   s:[{q:"깊이 박힌 못은 어떻게 할까요?",o:["빼지 않고 그대로 고정해요","손으로 휙 잡아 뽑아요","발로 더 꾹 밟아 봐요"],w:"박힌 못이 피를 막고 있어요. 뽑으면 피가 많이 나요. 병원에서 빼요."},
      {q:"녹슨 못에 찔리면 어떤 주사가 필요할까요?",o:["파상풍 주사","독감 주사","수두 주사"],w:"흙이나 녹슨 못에는 파상풍균이 있을 수 있어요."}],
   end:"깊이 박힌 것은 함부로 빼지 않고 병원에 가요."},
  {id:"chest",p:"forest",who:"삼촌",call:"숲속 산책길에서 밤송이 위에 넘어져 손에 가시가 잔뜩 박혔어요.",dz:"밤송이 가시",e:"🌰",
   s:[{q:"작은 가시는 무엇으로 뺄까요?",o:["깨끗한 핀셋","흙 묻은 손톱","나뭇가지 끝"],w:"소독한 핀셋으로 박힌 방향 그대로 빼요."},
      {q:"가시를 다 뺀 다음에는 무엇을 할까요?",o:["비누와 물로 씻어요","바로 장갑을 껴요","입으로 후후 불어요"],w:"작은 구멍으로 균이 들어갈 수 있어서 깨끗이 씻어요."}],
   end:"밤을 주울 때는 두꺼운 장갑과 운동화를 신어요."},
  {id:"heat",p:"school",who:"선생님",call:"공부방 운동장에서 오래 뛰던 아이가 얼굴이 빨갛고 어지럽대요.",dz:"더위 먹음",e:"🥵",
   s:[{q:"먼저 어디로 옮길까요?",o:["시원한 그늘로 옮겨요","운동장 가운데 세워 둬요","이불 속에 눕혀요"],w:"몸이 너무 뜨거워졌어요. 시원한 곳에서 열을 식혀요."},
      {q:"정신이 또렷해요. 무엇을 마시게 할까요?",o:["물을 조금씩 자주","뜨거운 차를 한 컵","아무것도 안 줘요"],w:"땀으로 빠져나간 물을 조금씩 채워 줘요."}],
   end:"더운 날에는 물을 자주 마시고 그늘에서 쉬어요."}
  ];
  const DAYMAX=3;
  let A=ld("arim-b2-amb");if(!A.seen)A.seen={};
  const today=()=>{const v=A.d||0;return Math.floor(v/100)===day()?v%100:0;};
  const setAP=()=>{window.PTS.amb=(A.tot||0)*2;};setAP();
  let cur=null;
  const kidHair=["#2b2220","#5a3a22","#8a5a33"],kidTop=["#8ec5ff","#ffcf6b","#b79cf0","#7fd1b9","#ff9ec0"];
  const NAMES=["서아","도윤","하린","지호","유나","시우","다인","준우","소율","건우"];
  /* 화면이 바뀐 바로 뒤의 손가락 두드림은 무시해요(아이가 톡톡톡 이어 누르면 다음 화면이 그냥 지나가던 문제) */
  let holdT=0;const hold=ms=>{holdT=Date.now()+(ms||900);const o=g("ambOv");if(o){o.classList.add("hold");setTimeout(()=>{if(Date.now()>=holdT-20)o.classList.remove("hold");},ms||900);}};
  function ov(){let o=g("ambOv");if(!o){o=document.createElement("div");o.id="ambOv";o.className="ambov";document.body.appendChild(o);
    o.addEventListener("click",e=>{if(Date.now()<holdT){e.stopPropagation();e.preventDefault();}},true);}return o;}
  function close(){const o=g("ambOv");if(o)o.classList.remove("on");cur=null;if(window.AMB_onClose)AMB_onClose();}
  function pickCase(){/* 가장 적게 본 상황부터 (기기 합치기에 안전하게 횟수로 세요) */const m=Math.min(...AC.map(c=>A.seen[c.id]||0));const pool=AC.filter(c=>(A.seen[c.id]||0)===m);return pool[Math.floor(Math.random()*pool.length)];}
  function start(){
    const o=ov();o.classList.add("on");
    if(today()>=DAYMAX){o.innerHTML=`<div class="ambbox"><button class="dexx" data-x>✕</button><div class="ambbig">🚑💤</div><h2>오늘 출동은 다 했어요!</h2><p>구급대원도 쉬어야 해요.<br>내일 또 출동해요. (하루 ${DAYMAX}번)</p><button class="hbtn" data-x>알겠어요</button></div>`;o.querySelectorAll("[data-x]").forEach(b=>b.onclick=close);return;}
    const c=pickCase();cur={c:c,st:0,wrong:0,name:NAMES[Math.floor(Math.random()*NAMES.length)],fig:{skin:"#ffe0c7",hc:c.old?"#d8d8dc":kidHair[Math.floor(Math.random()*3)],shirt:kidTop[Math.floor(Math.random()*5)],hs:Math.floor(Math.random()*5),sad:1}};
    snd("pop");callStep();
  }
  function callStep(){const c=cur.c,o=ov();
    o.innerHTML=`<div class="ambbox"><button class="dexx" data-x>✕</button>
      <div class="ambphone"><span class="ring">📞</span><b>따르릉! 119입니다.</b></div>
      <div class="ambcall"><small>${c.who}의 전화</small>"${c.call}"</div>
      <div class="ambq">🚑 어디로 출동할까요?</div><div class="ambopts" id="ambO"><div class="ambwait">전화를 끝까지 잘 들어 봐요… 👂</div></div></div>`;
    o.querySelector("[data-x]").onclick=close;
    const others=shuf(Object.keys(PL).filter(k=>k!==c.p)).slice(0,2),opts=shuf([c.p,...others]);
    setTimeout(()=>{if(!cur||cur.c!==c)return;const box=g("ambO");if(!box)return;
      box.innerHTML=opts.map(k=>`<button class="opt" data-p="${k}">${PL[k][0]} ${PL[k][1]}</button>`).join("");
      box.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{if(b.dataset.p===c.p){snd("ok");drive([E119,PLAZA,[PL[c.p][2],PL[c.p][3]]],c.p,sceneStep);}
        else{snd("no");cur.wrong++;b.classList.add("wrong");b.disabled=true;b.textContent="❌ 다시 들어 봐요";}});},2200);
  }
  function mapSvg(){const m=g("mapsvg");if(m){const vb=m.getAttribute("viewBox");let h=m.innerHTML.replace(/id="me"/g,'id="me_x"');return `<svg viewBox="${vb}" class="ambmap">${h}<g id="ambL"></g></svg>`;}
    return `<svg viewBox="0 0 1672 941" class="ambmap"><rect width="1672" height="941" fill="#e9eef3"/><g id="ambL"></g></svg>`;}
  function drive(path,dest,then,toHosp){const o=ov();
    o.innerHTML=`<div class="ambbox wide"><div class="ambhead">${toHosp?"🏥 병원으로 이송 중!":"🚨 삐뽀삐뽀! "+PL[dest][1]+"(으)로 출동 중"}</div><div class="ambmapw">${mapSvg()}</div></div>`;
    const L=g("ambL"),end=path[path.length-1];
    L.innerHTML=`<g transform="translate(${end[0]},${end[1]})"><circle r="46" fill="#ff5a5a" opacity=".22" class="ambpulse"/><text y="-30" font-size="70" text-anchor="middle">${toHosp?"🏥":PL[dest][0]}</text><rect x="-90" y="-8" width="180" height="40" rx="20" fill="#fff" stroke="#e8504f" stroke-width="4"/><text y="22" font-size="27" text-anchor="middle" font-family="Jua,sans-serif" fill="#c0392b">${toHosp?"대학병원":PL[dest][1]}</text></g>
      <polyline points="${path.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#e8504f" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round" opacity=".8"/>
      <g id="ambCar"><g id="ambFlip"><circle cx="-18" cy="-62" r="12" fill="#ff3b3b" class="ambsiren"/><circle cx="18" cy="-62" r="12" fill="#3b8bff" class="ambsiren b"/><image href="emo/1f691.webp" x="-60" y="-104" width="120" height="120"/></g></g>`;
    const seg=[];let tot=0;for(let i=1;i<path.length;i++){const d=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);seg.push(d);tot+=d;}
    const dur=3200,t0=performance.now(),car=g("ambCar"),fl=g("ambFlip");snd("tick");
    const step=now=>{if(!cur)return;let f=Math.min(1,(now-t0)/dur);f=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;let d=f*tot,i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++;}
      const a=path[i],b=path[i+1],k=seg[i]?Math.min(1,d/seg[i]):1,x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k;
      car.setAttribute("transform",`translate(${x},${y})`);fl.setAttribute("transform",b[0]>a[0]?"scale(-1,1)":"");
      if(f<1)requestAnimationFrame(step);else setTimeout(()=>{if(cur)then();},500);};
    requestAnimationFrame(step);}
  function figSvg(){const f=cur.fig;return window.FIG?FIG.wrap(f,[-30,-6,60,90],`<text x="0" y="60" font-size="60" text-anchor="middle">🧒</text>`):"";}
  function sceneStep(){const c=cur.c,s=c.s[cur.st],o=ov();
    o.innerHTML=`<div class="ambbox"><button class="dexx" data-x>✕</button>
      <div class="ambscene"><div class="ambplace">${PL[c.p][0]} ${PL[c.p][1]}</div><svg viewBox="-34 -8 68 96" class="ambpt">${figSvg()}</svg><div class="ambbag">🧰 구급 가방</div></div>
      <div class="ambsay">${c.old?"할아버지":cur.name}${c.old?"":" 친구"} · ${c.dz.split("(")[0]}</div>
      <div class="ambstep">응급 처치 ${cur.st+1} / ${c.s.length}</div>
      <div class="ambq">${s.q}</div><div class="ambopts" id="ambO"><div class="ambwait">문제를 끝까지 읽어 봐요… 📖</div></div><div id="ambW"></div></div>`;
    o.querySelector("[data-x]").onclick=close;
    const idx=shuf([0,1,2]);
    setTimeout(()=>{if(!cur||cur.c!==c)return;const box=g("ambO");if(!box)return;
      box.innerHTML=idx.map(i=>`<button class="opt" data-i="${i}">${s.o[i]}</button>`).join("");
      box.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{
        if(b.dataset.i==="0"){snd("ok");box.querySelectorAll("button").forEach(x=>x.disabled=true);b.classList.add("right");
          g("ambW").innerHTML=`<div class="ambwhy">💡 ${s.w}</div><button class="hbtn" id="ambN">${cur.st+1<c.s.length?"다음 처치 ▶":"🚑 병원으로 이송!"}</button>`;
          g("ambN").onclick=()=>{cur.st++;if(cur.st<c.s.length)sceneStep();else drive([[PL[c.p][2],PL[c.p][3]],PLAZA,HOSP],c.p,finish,1);};}
        else{snd("no");cur.wrong++;b.classList.add("wrong");b.disabled=true;}});},1600);
  }
  function finish(){const c=cur.c,o=ov();
    A=ld("arim-b2-amb");if(!A.seen)A.seen={};A.seen[c.id]=(A.seen[c.id]||0)+1;A.tot=(A.tot||0)+1;A.d=day()*100+today()+1;sv("arim-b2-amb",A);setAP();
    const isNew=add(c.dz,"🚑 구급 출동",c.end,c.e);snd("fanfare");
    o.innerHTML=`<div class="ambbox"><div class="ambbig">🚑✨🏥</div><h2>환자를 병원에 잘 데려왔어요!</h2>
      <p class="ambend">${c.end}</p>
      <div class="ambrew"><span>⭐ +2</span>${isNew?`<span>📖 새 카드: ${c.e} ${c.dz}</span>`:""}</div>
      <p class="ambsmall">${cur.wrong?"잘 생각해서 끝까지 해냈어요! 👏":"한 번도 안 틀렸어요! 진짜 구급대원 같아요! 🌟"}<br>오늘 출동 ${today()} / ${DAYMAX}</p>
      <div class="ambbtns">${today()<DAYMAX?`<button class="hbtn" id="ambAg">🚨 또 출동!</button>`:""}<button class="hbtn gray" data-x>마칠래요</button></div></div>`;
    o.querySelector("[data-x]").onclick=close;const ag=g("ambAg");if(ag)ag.onclick=start;
  }
  window.ARIM_OV={hold:hold,ov:ov};
  window.AMB={start:start,left:()=>DAYMAX-today()};
  /* 119 건물에 출동 버튼 */
  function hook(){const pe=g("pe");if(!pe||g("ambGo"))return;const m=pe.querySelector("main");if(!m)return;
    const d=document.createElement("div");d.className="ambgo";d.innerHTML=`<button id="ambGo"><span class="s">🚨</span><b>구급차 출동!</b><small id="ambLeft"></small></button>`;m.insertBefore(d,m.firstChild);
    g("ambGo").onclick=start;const up=()=>{const l=g("ambLeft");if(l)l.textContent=AMB.left()>0?`오늘 ${AMB.left()}번 더 출동할 수 있어요`:"오늘 출동 끝! 내일 또 만나요";};up();window.AMB_onClose=up;}
  hook();setTimeout(hook,500);
})();
