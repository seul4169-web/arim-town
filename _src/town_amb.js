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
  const MEDAL=[[3,"🌱","새싹 수집가"],[10,"🥉","동메달 꼬마 의사"],[20,"🥈","은메달 꼬마 의사"],[35,"🥇","금메달 꼬마 의사"],[60,"🏆","전설의 명의"]];
  const EMOK=[["코피","🩸"],["화상","🔥"],["데","🔥"],["벌","🐝"],["동상","🥶"],["심장","❤️"],["뼈","🦴"],["골절","🦴"],["머리","🤕"],["뇌","🧠"],["베","🩹"],["찰과","🩹"],["상처","🩹"],["물림","🐕"],["눈","👁️"],["결막","👁️"],["다래끼","👁️"],["천식","🌬️"],["폐","🫁"],["기침","🫁"],["감기","🤧"],["독감","🤒"],["열","🤒"],["귀","👂"],["중이염","👂"],["코","👃"],["비염","👃"],["이","🦷"],["충치","🦷"],["잇몸","🦷"],["피부","🧴"],["두드러기","🧴"],["아토피","🧴"],["수두","🧴"],["알레르기","🤧"],["배","🤢"],["장","🤢"],["식중독","🤢"],["맹장","🤢"],["발목","🦶"],["손목","✋"],["목","😮"],["기도","😮"],["땀","💦"],["탈진","💦"],["수족구","✋"]];
  const emoOf=n=>{for(const [k,e] of EMOK)if(n.includes(k))return e;return "🩺";};
  const cnt=()=>Object.keys(DX.c).length;
  const medal=()=>{let m=null;MEDAL.forEach(x=>{if(cnt()>=x[0])m=x;});return m;};
  const nextM=()=>MEDAL.find(x=>cnt()<x[0]);
  const setPts=()=>{window.PTS.dex=cnt();};setPts();
  function toast(h){let t=g("dexToast");if(!t){t=document.createElement("div");t.id="dexToast";document.body.appendChild(t);}
    t.innerHTML=h;t.classList.remove("on");void t.offsetWidth;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),3600);}
  function add(name,cat,why,emo){name=String(name||"").replace(/\s+/g," ").trim();if(!name)return false;
    const was=!!DX.c[name],before=medal();
    const c=DX.c[name]||{k:cat||"🏥 병원",w:why||"",e:emo||emoOf(name),t:day(),n:0};c.n=(c.n||0)+1;if(!c.w&&why)c.w=why;DX.c[name]=c;sv("arim-b2-dex",DX);setPts();
    if(!was){const m=medal();snd("stamp");
      toast(`<div class="dt1">📖 새 도감 카드!</div><div class="dt2"><span>${c.e}</span>${name}</div>`+(m&&m!==before?`<div class="dt3">${m[1]} ${m[2]} 메달을 받았어요!</div>`:""));}
    return !was;}
  function open(){
    let ov=g("dexOv");if(!ov){ov=document.createElement("div");ov.id="dexOv";ov.className="dexov";document.body.appendChild(ov);}
    DX=ld("arim-b2-dex");if(!DX.c)DX.c={};
    const L=Object.entries(DX.c).sort((a,b)=>(a[1].k>b[1].k?1:a[1].k<b[1].k?-1:(a[1].t||0)-(b[1].t||0))),m=medal(),nx=nextM();
    const grp={};L.forEach(([n,c])=>{(grp[c.k]=grp[c.k]||[]).push([n,c]);});
    ov.innerHTML=`<div class="dexbox"><button class="dexx" id="dexX">✕</button><h2>📖 아림이의 병 도감</h2>
      <div class="dexmed">${MEDAL.map(x=>`<span class="${cnt()>=x[0]?"got":""}" title="${x[2]}">${x[1]}<small>${x[0]}장</small></span>`).join("")}</div>
      <div class="dexsum">모은 카드 <b>${cnt()}</b>장 ${m?`· ${m[1]} ${m[2]}`:""}${nx?`<br><small>${nx[1]} 메달까지 ${nx[0]-cnt()}장 남았어요</small>`:"<br><small>모든 메달을 다 모았어요!</small>"}</div>
      ${L.length?Object.keys(grp).map(k=>`<div class="dexk">${k}</div><div class="dexgrid">${grp[k].map(([n,c])=>`<button class="dexc" data-n="${n.replace(/"/g,"&quot;")}"><span>${c.e}</span><b>${n}</b>${c.n>1?`<i>×${c.n}</i>`:""}</button>`).join("")}</div>`).join("")
        :`<div class="dexnone">아직 카드가 없어요.<br>🏥 병원에서 환자를 고쳐 주거나<br>🚑 119 구급차로 출동하면 카드가 생겨요!</div>`}
      <div class="dexinfo" id="dexInfo"></div></div>`;
    ov.classList.add("on");snd("pop");
    g("dexX").onclick=()=>ov.classList.remove("on");
    ov.querySelectorAll(".dexc").forEach(b=>b.onclick=()=>{const n=b.dataset.n,c=DX.c[n];snd("tick");
      ov.querySelectorAll(".dexc").forEach(x=>x.classList.toggle("sel",x===b));
      g("dexInfo").innerHTML=`<div class="dexcard"><div class="dce">${c.e}</div><div class="dcn">${n}</div><div class="dck">${c.k}</div>${c.w?`<p>${c.w}</p>`:""}<small>${c.n}번 만났어요</small></div>`;
      g("dexInfo").scrollIntoView({behavior:"smooth",block:"nearest"});});
  }
  window.DEX={add:add,open:open,count:cnt};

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
   end:"찬바람이 불 땐 목도리로 코와 입을 덮으면 숨길이 덜 놀라요."}
  ];
  const DAYMAX=3;
  let A=ld("arim-b2-amb");if(!A.seen)A.seen={};
  const today=()=>{const v=A.d||0;return Math.floor(v/100)===day()?v%100:0;};
  const setAP=()=>{window.PTS.amb=(A.tot||0)*2;};setAP();
  let cur=null;
  const kidHair=["#2b2220","#5a3a22","#8a5a33"],kidTop=["#8ec5ff","#ffcf6b","#b79cf0","#7fd1b9","#ff9ec0"];
  const NAMES=["서아","도윤","하린","지호","유나","시우","다인","준우","소율","건우"];
  function ov(){let o=g("ambOv");if(!o){o=document.createElement("div");o.id="ambOv";o.className="ambov";document.body.appendChild(o);}return o;}
  function close(){const o=g("ambOv");if(o)o.classList.remove("on");cur=null;if(window.AMB_onClose)AMB_onClose();}
  function pickCase(){let pool=AC.filter(c=>!A.seen[c.id]);if(!pool.length){A.seen={};pool=AC.slice();}return pool[Math.floor(Math.random()*pool.length)];}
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
    A=ld("arim-b2-amb");if(!A.seen)A.seen={};A.seen[c.id]=1;A.tot=(A.tot||0)+1;A.d=day()*100+today()+1;sv("arim-b2-amb",A);setAP();
    const isNew=add(c.dz,"🚑 구급 출동",c.end,c.e);snd("fanfare");
    o.innerHTML=`<div class="ambbox"><div class="ambbig">🚑✨🏥</div><h2>환자를 병원에 잘 데려왔어요!</h2>
      <p class="ambend">${c.end}</p>
      <div class="ambrew"><span>⭐ +2</span>${isNew?`<span>📖 새 카드: ${c.e} ${c.dz}</span>`:""}</div>
      <p class="ambsmall">${cur.wrong?"잘 생각해서 끝까지 해냈어요! 👏":"한 번도 안 틀렸어요! 진짜 구급대원 같아요! 🌟"}<br>오늘 출동 ${today()} / ${DAYMAX}</p>
      <div class="ambbtns">${today()<DAYMAX?`<button class="hbtn" id="ambAg">🚨 또 출동!</button>`:""}<button class="hbtn gray" data-x>마칠래요</button></div></div>`;
    o.querySelector("[data-x]").onclick=close;const ag=g("ambAg");if(ag)ag.onclick=start;
  }
  window.AMB={start:start,left:()=>DAYMAX-today()};
  /* 119 건물에 출동 버튼 */
  function hook(){const pe=g("pe");if(!pe||g("ambGo"))return;const m=pe.querySelector("main");if(!m)return;
    const d=document.createElement("div");d.className="ambgo";d.innerHTML=`<button id="ambGo"><span class="s">🚨</span><b>구급차 출동!</b><small id="ambLeft"></small></button>`;m.insertBefore(d,m.firstChild);
    g("ambGo").onclick=start;const up=()=>{const l=g("ambLeft");if(l)l.textContent=AMB.left()>0?`오늘 ${AMB.left()}번 더 출동할 수 있어요`:"오늘 출동 끝! 내일 또 만나요";};up();window.AMB_onClose=up;}
  hook();setTimeout(hook,500);
})();
