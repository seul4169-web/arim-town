/* 🌍 외국인 환자와 진짜 대화하기 (2027-01): 인사 → 무엇을 도와줄지 묻기 → 증상 듣고 이해하기 → 언제부터인지 묻기 → 살펴보기 → 배웅
   환자 목소리는 _m(남자)·_p(여자), 아림이 목소리는 기본 음성 */
/*TK-BEGIN*/
const TK={
 hi:{am:[["Good morning, doctor.","좋은 아침이에요, 선생님."]],pm:[["Good afternoon, doctor.","안녕하세요, 선생님. (낮 인사)"]],ev:[["Good evening, doctor.","안녕하세요, 선생님. (저녁 인사)"]],any:[["Hello, doctor.","안녕하세요, 선생님."],["Hi. Can I come in?","안녕하세요. 들어가도 돼요?"]]},
 re:[["Hello! Please come in.","안녕하세요! 들어오세요."],["Hi! Please have a seat.","안녕하세요! 여기 앉으세요."],["Nice to meet you. Please sit down.","반가워요. 앉으세요."]],
 reX:[["See you tomorrow!","내일 만나요!","벌써 헤어지는 인사를 하면 안 돼요"],["Good night!","잘 자요!","잘 때 하는 인사예요"],["Happy birthday!","생일 축하해요!","생일에 하는 말이에요"],["You're welcome.","천만에요.","고맙다고 할 때 대답하는 말이에요"]],
 ask:[["How can I help you today?","오늘 무엇을 도와드릴까요?",""],["How are you feeling today?","오늘 몸이 어떠세요?","Not so good."],["What's the matter?","무슨 일이 있으세요?","I don't feel well."]],
 askX:[["What's your favorite color?","무슨 색을 좋아해요?","색깔은 나중에 물어봐도 돼요"],["Do you like pizza?","피자 좋아해요?","먼저 어디가 불편한지 알아봐요"],["What time is it?","몇 시예요?","시계를 묻는 말이에요"],["Where is my book?","내 책이 어디 있어요?","책을 찾을 때 하는 말이에요"]],
 lead:{"Not so good.":"별로 좋지 않아요.","I don't feel well.":"몸이 안 좋아요."},
 sy:{
  tooth:["My tooth hurts.","이가 아파요.","🦷","Open your mouth, please.","입을 벌려 보세요."],
  ear:["My ear hurts.","귀가 아파요.","👂","Let me look in your ear.","귓속을 볼게요."],
  tummy:["My stomach hurts.","배가 아파요.","🤢","Let me feel your tummy.","배를 만져 볼게요."],
  fever:["I think I have a fever.","열이 나는 것 같아요.","🌡️","Let me check your temperature.","열을 재 볼게요."],
  cough:["I can't stop coughing.","기침이 멈추지 않아요.","😷","Take a deep breath.","숨을 깊게 쉬어 보세요."],
  throat:["I have a sore throat.","목이 따끔따끔해요.","🗣️","Can you say ah?","아~ 해 보세요."],
  knee:["I fell down and hurt my knee.","넘어져서 무릎을 다쳤어요.","🦵","Let me clean your knee.","무릎을 닦아 줄게요."],
  eye:["My eyes are itchy.","눈이 가려워요.","👁️","Look at the light, please.","불빛을 보세요."],
  bee:["A bee stung me.","벌에 쏘였어요.","🐝","Let me put some ice on it.","얼음을 대 줄게요."],
  nose:["I have a runny nose.","콧물이 계속 나요.","🤧","Let me look at your nose.","코를 살펴볼게요."],
  arm:["I hurt my arm.","팔을 다쳤어요.","💪","Can you move your arm?","팔을 움직일 수 있어요?"],
  skin:["I have a rash.","두드러기가 났어요.","🔴","Please don't scratch it.","긁지 마세요."],
  head:["I have a headache.","머리가 아파요.","🤕","Did you sleep well?","잠은 잘 잤어요?"],
  foot:["My foot hurts when I walk.","걸을 때 발이 아파요.","🦶","Please take off your shoe.","신발을 벗어 보세요."]},
 room:{dent:["tooth"],ent:["ear","nose","throat"],eye:["eye"],derm:["skin","bee"],alg:["nose","skin","eye"],os:["arm","knee","foot"],gs:["tummy"],neu:["head"],pul:["cough"],ped:["fever","tummy","cough","throat","nose"],er:["bee","knee","fever","arm"]},
 when:[["Oh, no. When did it start?","저런, 언제부터 그랬어요?"],["I'm sorry to hear that. Since when?","속상했겠어요. 언제부터예요?"]],
 whenX:[["That's great! Good job!","정말 잘됐네요! 잘했어요!","아픈 사람에게 잘됐다고 하면 속상해요"],["Wow, I'm so happy!","와, 정말 기뻐요!","아픈 사람 마음을 먼저 알아줘요"],["Let's play together!","같이 놀아요!","지금은 아파서 놀 수 없어요"],["Goodbye, see you later.","잘 가요, 또 만나요.","아직 치료가 안 끝났어요"]],
 ans:[["It started this morning.","오늘 아침부터요.","🌅"],["It started last night.","어젯밤부터요.","🌙"],["It started yesterday.","어제부터요.","📅"],["It started two days ago.","이틀 전부터요.","2️⃣"],["It started just now.","방금 전부터요.","⏱️"]],
 thx:[["Thank you, doctor!","고맙습니다, 선생님!"],["I feel better now. Thank you!","이제 좀 나아졌어요. 고맙습니다!"],["Thank you so much for your help.","도와주셔서 정말 고맙습니다."]],
 bye:[["You're welcome. Take care!","천만에요. 몸조심하세요!"],["No problem. Get well soon!","별말씀을요. 얼른 나으세요!"],["My pleasure. Feel better soon!","도와드려서 기뻐요. 얼른 나으세요!"]],
 byeX:[["Nice to meet you. Sit down.","반가워요. 앉으세요.","처음 만났을 때 하는 말이에요"],["Good morning!","좋은 아침이에요!","헤어질 때 하는 말이 아니에요"],["I'm sorry. I'm hungry.","미안해요. 배고파요.","고맙다는 말에 어울리지 않아요"],["What's the matter?","무슨 일이 있으세요?","이미 다 물어봤어요"]]};
/*TK-END*/
let tk=null,tkLast=[];
const tkV=()=>tk.g==="m"?"m":"p",tkBox=()=>tk.room?$("obox"):$("engbox");
function tkNew(room,id){
  const H=new Date().getHours(),hi=pick(Math.random()<.5?TK.hi.any:H<12?TK.hi.am:H<18?TK.hi.pm:TK.hi.ev);
  const A=(room&&TK.room[id])||Object.keys(TK.sy);let L=A.filter(k=>!tkLast.includes(k));if(!L.length)L=A;const k=pick(L);tkLast=[k].concat(tkLast).slice(0,8);
  tk={room:room,id:id,g:pick(["m","f"]),hi:hi,k:k,s:TK.sy[k],an:pick(TK.ans),i:0,log:[],busy:1};
  eg={tk:1,room:room,id:id};
  if(room)$("scn").querySelector("#spt").innerHTML=patG((EPOS[id]||[186,142])[0],(EPOS[id]||[186,142])[1],{shirt:tk.g==="m"?"#5aa9e6":"#f08aa6",g:tk.g,big:1,blond:1},false);
  tkPut("p",hi[0],hi[1]);tkStep();tkSay([[hi[0],1]]);}
const tkPut=(w,t,k,hide)=>tk.log.push({w:w,t:t,k:k,hide:hide||0});
/* 말이 끝날 때까지 기다렸다가 다음으로 가요 */
async function tkSay(L){const me=tk;me.busy=1;tkDraw();
  for(const x of L){if(tk!==me)return;try{await Promise.race([window.enSay(x[0],{v:x[1]?tkV():""}),new Promise(r=>setTimeout(r,7000))]);}catch(e){}await new Promise(r=>setTimeout(r,350));}
  if(tk!==me)return;me.busy=0;tkDraw();}
const tkO=(ok,X,n)=>shuffle([{t:ok[0],k:ok[1],ok:1}].concat(shuffle(X).slice(0,n||2).map(x=>({t:x[0],k:x[1],tip:x[2]}))));
function tkStep(){const s=tk.s,i=tk.i,oth=()=>Object.keys(TK.sy).filter(k=>k!==tk.k);
  if(i===0){tk.q="환자가 인사했어요. 뭐라고 대답할까요?";tk.ok=pick(TK.re);tk.o=tkO(tk.ok,TK.reX);}
  else if(i===1){tk.q="이제 무엇이 불편한지 물어봐요.";tk.ok=pick(TK.ask);tk.o=tkO(tk.ok,TK.askX);}
  else if(i===2){tk.q="👂 환자가 뭐라고 했을까요?";tk.ok=null;tk.o=shuffle([{h:s[2]+" "+s[1],ok:1}].concat(shuffle(oth()).slice(0,2).map(k=>({h:TK.sy[k][2]+" "+TK.sy[k][1],tip:"다시 잘 들어 봐요 🔊"}))));}
  else if(i===3){tk.q="마음을 알아주고, 언제부터인지 물어봐요.";tk.ok=pick(TK.when);tk.o=tkO(tk.ok,TK.whenX);}
  else if(i===4){tk.q="👂 언제부터 아팠대요?";tk.ok=null;tk.o=shuffle([{h:tk.an[2]+" "+tk.an[1],ok:1}].concat(shuffle(TK.ans.filter(a=>a!==tk.an)).slice(0,2).map(a=>({h:a[2]+" "+a[1],tip:"다시 잘 들어 봐요 🔊"}))));}
  else if(i===5){tk.q=`"${s[1]}" 그러면 어떻게 살펴볼까요?`;tk.ok=[s[3],s[4]];tk.o=tkO(tk.ok,oth().map(k=>[TK.sy[k][3],TK.sy[k][4],"환자가 아프다고 한 곳이 아니에요"]));}
  else if(i===6){tk.q="환자가 고맙다고 해요. 뭐라고 배웅할까요?";tk.ok=pick(TK.bye);tk.o=tkO(tk.ok,TK.byeX);}
  else tk.end=1;}
function tkDraw(){if(!tk||!eg||!eg.tk)return;const N=7,box=tkBox(),f=tk.g==="m"?"👨":"👩";
  const L=tk.log.map((m,i)=>`<div class="tkm ${m.w}"><i>${m.w==="p"?f:"👩‍⚕️"}</i><button data-act="eg-tksay" data-i="${i}"><b>${m.t}</b>${m.hide?"":`<small>${m.k}</small>`}<em>🔊</em></button></div>`).join("");
  let h=`<div class="qhead"><h3>🌍 외국인 환자와 이야기해요</h3><span class="tkd">${Array.from({length:N},(_,i)=>`<i class="${i<tk.i?"on":""}"></i>`).join("")}</span></div><div class="tklog">${L}</div>`;
  if(tk.end)h+=`<div class="result"><b>${tk.pr=tk.pr||pick(PRAISES)}</b><br>영어로 처음부터 끝까지 이야기했어요! 대화를 통째로 들으면서 따라 말해 봐요.</div><div class="tkbtn"><button class="btn" data-act="eg-tkall">🔊 대화 모두 듣기</button><button class="btn" data-act="${tk.room?"eg-room":"eg-next"}">${tk.room?"다음 환자 🚪":"다음 →"}</button></div>`;
  else h+=`<p class="oq">${tk.q}</p><div class="opts tkopts${tk.busy?" wait":""}">${tk.o.map((o,i)=>`<button class="opt${o.bad?" wrong":""}" data-act="eg-tk" data-k="${i}">${o.h||`<b>${o.t}</b><small>${o.k}</small>`}</button>`).join("")}</div><div class="msg" id="egmsg">${tk.tip||""}</div>`;
  box.innerHTML=h;const l=box.querySelector(".tklog");if(l)l.scrollTop=l.scrollHeight;
  if(!tk.room)$("enginfo").textContent="🔤 영어 별 ⭐ "+(st.eng||0)+" · 말풍선을 누르면 다시 들려요";}
function tkAct(b){const a=b.dataset.act;if(!tk)return;
  if(a==="eg-tksay"){if(tk.busy)return;const m=tk.log[+b.dataset.i];tkSay([[m.t,m.w==="p"]]);return;}
  if(a==="eg-tkall"){if(!tk.busy)tkSay(tk.log.map(m=>[m.t,m.w==="p"]));return;}
  if(tk.busy||tk.end)return;const o=tk.o[+b.dataset.k];if(!o||o.bad)return;
  if(!o.ok){o.bad=1;tk.tip="🤔 "+o.tip;const last=tk.log[tk.log.length-1];if(o.h)tkSay([[last.t,1]]);else tkDraw();return;}
  tk.tip="";const i=tk.i,S=[];
  if(tk.ok){tkPut("a",tk.ok[0],tk.ok[1]);S.push([tk.ok[0],0]);}
  else{tk.log[tk.log.length-1].hide=0;}
  tk.i++;const me=tk,put=(t,k,hide)=>{S.push([t,1]);return ()=>tkPut("p",t,k,hide);};let after=[];
  if(i===1){if(tk.ok[2])after.push(put(tk.ok[2],TK.lead[tk.ok[2]]));after.push(put(tk.s[0],tk.s[1],1));}
  if(i===3)after.push(put(tk.an[0],tk.an[1],1));
  if(i===5){const t=pick(TK.thx);after.push(put(t[0],t[1]));}
  tkStep();
  if(tk.end){st.eng=(st.eng||0)+1;save();refresh();if(tk.room)$("scn").querySelector("#spt").innerHTML=patG((EPOS[tk.id]||[186,142])[0],(EPOS[tk.id]||[186,142])[1],{shirt:tk.g==="m"?"#5aa9e6":"#f08aa6",g:tk.g,big:1,blond:1},true);}
  /* 아림이 말이 끝난 다음에 환자가 대답해요 */
  (async()=>{const n=tk.ok&&S[0]&&!S[0][1]?1:0,q=tk.q,oo=tk.o;
    if(i%2===0||after.length===0||true){const hold=after.length;if(hold){tk.q="…";tk.o=[];}
      if(S.length&&!S[0][1])await tkSay([S[0]]);if(tk!==me)return;
      const P=S.filter(x=>x[1]);for(let j=0;j<after.length;j++){after[j]();if(j===after.length-1){tk.q=q;tk.o=oo;}await tkSay([P[j]]);if(tk!==me)return;}
      tkDraw();}})();}
let egTurn=0;
const engNew0=engNew;
engNew=function(room,id){if(room||egTurn++%3===0){tkNew(room,id);return;}tk=null;engNew0(room,id);};
const engAct0=engAct;
engAct=function(b){const a=b.dataset.act;if(a==="eg-tk"||a==="eg-tksay"||a==="eg-tkall"){tkAct(b);return;}if(a==="eg-room"||a==="eg-next")tk=null;engAct0(b);};
