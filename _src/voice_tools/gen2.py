import sys;sys.path.insert(0,'/tmp/kk')
import json,re,os,numpy as np,soundfile as sf,time
from t2 import syn
from asr2 import rec,n
L=json.load(open('/tmp/kk/list.json'));slug=lambda t:re.sub('[^a-z0-9]+','-',t.lower()).strip('-')
SAY={"CT":"C T","MRI":"M R I","x-ray":"X-ray","hand x-ray":"hand X-ray"}
def proc(x,r=24000):
    i=np.where(abs(x)>.01)[0];a=max(0,i[0]-int(.04*r));b=min(len(x),i[-1]+int(.1*r));x=x[a:b].copy()
    k=int(.015*r);x[:k]*=np.linspace(0,1,k);k=int(.05*r);x[-k:]*=np.linspace(1,0,k)
    v=abs(x)[abs(x)>.03];x=x*min(.14/np.sqrt((v**2).mean()),.95/abs(x).max());return np.concatenate([np.zeros(int(.08*r)),x,np.zeros(int(.12*r))]).astype('float32')
HOM={'sun':['son'],'eye':['i'],'ten':['10'],'three':['3'],'six':['6'],'plum':['plumb'],'rain':['reign'],'red':['read'],'bee':['be','b'],'whale':['wail'],'donut':['doughnut'],'plane':['plain'],'rose':['rows'],'hi':[],'bear':['bare'],'nose':['knows'],'flower':['flour'],'pet':[],'cafe':['café'],'sleep':[],'CT':['ct','seat','ctt'],'A bee bit me.':[],'medal':['metal','meddle'],'hill':["he'll"],'jet':[],'peach':[]}
OUT='/tmp/kk/v';os.makedirs(OUT,exist_ok=True);P='/tmp/kk/res.json';res=json.load(open(P)) if os.path.exists(P) else {}
V=int(sys.argv[1]) if len(sys.argv)>1 else 1
for t in L:
    s=SAY.get(t,t);s=s if re.search('[.!?]$',s) else s+'.'
    for q,sps in (('n',(.85,.8,.92,.75)),('s',(.66,.62,.7,.58))):
        key=slug(t)+('_s' if q=='s' else '')
        if key in res:continue
        hs=[];best=None
        for sp in sps:
            y=proc(syn(s,V,sp)[0]);f=f'/tmp/kk/tmp{V}.wav';sf.write(f,y,24000);h=rec(f);hs.append(h)
            if best is None:best=y
            if n(h) in [n(t)]+[n(z) for z in HOM.get(t,[])]:best=y;hs=['OK'];break
        sf.write(f'{OUT}/{key}.wav',best,24000);res[key]=hs;json.dump(res,open(P,'w'))
print('done')
