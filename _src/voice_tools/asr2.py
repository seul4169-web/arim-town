import sherpa_onnx,json,re,numpy as np,soundfile as sf,sys,os
m='/tmp/asr/'+[d for d in os.listdir('/tmp/asr') if d.startswith('sherpa') and os.path.isdir('/tmp/asr/'+d)][0]+'/base.en-'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=m+'encoder.int8.onnx',decoder=m+'decoder.int8.onnx',tokens=m+'tokens.txt',num_threads=2)
slug=lambda t:re.sub('[^a-z0-9]+','-',t.lower()).strip('-')
def rec(f):
    x,r=sf.read(f,dtype='float32');s=R.create_stream();s.accept_waveform(r,np.concatenate([np.zeros(r//3),x,np.zeros(r//2)]).astype('float32'));R.decode_stream(s);return s.result.text.strip()
n=lambda s:re.sub('[^a-z0-9]','',s.lower())
if __name__=='__main__':
    L=json.load(open('/tmp/kk/list.json'));bad=[]
    for q in 'ns':
        b=[]
        for t in L:
            h=rec(f'/tmp/kk/w/af_heart_{q}_{slug(t)}.wav')
            if n(h)!=n(t):b.append((t,h))
        print(q,len(L)-len(b),'/',len(L),b)
