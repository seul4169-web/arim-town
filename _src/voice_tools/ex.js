const fs=require('fs'),d='/home/claude/arim-town/_src/';const cut=(f,a,b)=>{const s=fs.readFileSync(d+f,'utf8');return s.slice(s.indexOf('/*'+a+'*/'),s.indexOf('/*'+b+'*/'));};
const TK=eval(cut('hosp_talk.js','TK-BEGIN','TK-END')+';TK'),LIFE=eval(cut('town_study.js','LIFE-BEGIN','LIFE-END')+';LIFE');
const A=new Set(),P=new Set();
TK.re.concat(TK.ask,TK.when,TK.bye,Object.values(TK.sy).map(s=>[s[3]])).forEach(x=>A.add(x[0]));
const both=[].concat(...Object.values(TK.hi),TK.ans,TK.thx,Object.keys(TK.lead).map(x=>[x]),Object.values(TK.sy)).map(x=>x[0]);both.forEach(t=>{P.add(t+'|m');P.add(t+'|p');});
LIFE.forEach(x=>{P.add(x[2]+'|'+x[4]+'|s');A.add(x[5]);});
const Q={};[...P].forEach(x=>{const [t,v,s]=x.split('|');Q[t+'|'+v]=Q[t+'|'+v]||(s?1:0);});
fs.writeFileSync('/tmp/kk/talk.json',JSON.stringify({A:[...A],P:Q}));console.log(A.size,Object.keys(Q).length,LIFE.length);
