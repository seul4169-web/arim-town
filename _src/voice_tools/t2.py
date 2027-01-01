import sys;sys.path.insert(0,'/tmp/kk')
import numpy as np,soundfile as sf,time,onnxruntime as o
from asr2 import rec
d='/tmp/asr/k/kokoro-en-v0_19/'
S=o.InferenceSession(d+'model.onnx');print([(i.name,i.shape,i.type) for i in S.get_inputs()])
V=np.fromfile(d+'voices.bin',dtype=np.float32).reshape(-1,510 if (1439*0+5755904//4//256)%510==0 else 511,1,256);print(V.shape)
tok={}
for l in open(d+'tokens.txt',encoding='utf8'):
    l=l.rstrip('\n');a,b=l.rsplit(' ',1);tok[a or ' ']=int(b)
from kokoro_onnx.tokenizer import Tokenizer
K=Tokenizer()
def syn(t,v,sp):
    ph=K.phonemize(t,'en-us');ids=[tok[c] for c in ph if c in tok]
    n=[i.name for i in S.get_inputs()]
    return S.run(None,{n[0]:np.array([[0]+ids+[0]],dtype=np.int64),n[1]:V[v][len(ids)].reshape(1,256),n[2]:np.array([sp],dtype=np.float32)})[0].reshape(-1),ph
if __name__=='__main__':
    for v in (1,3,0):
        for sp in (.85,.65):
            r=[];a=time.time()
            for w in ['cat.','snake.','bed.','sick.','cup.','thumb.','pin.','ball.','I feel hurt.','My tooth hurts.']:
                y,ph=syn(w,v,sp);sf.write('/tmp/kk/t.wav',y,24000);r.append(rec('/tmp/kk/t.wav'))
                if w=='snake.':h=480;e=[int(1000*np.sqrt((y[i:i+h]**2).mean())) for i in range(0,len(y),h)]
            print(v,sp,r,round(time.time()-a));print(e[:40])
