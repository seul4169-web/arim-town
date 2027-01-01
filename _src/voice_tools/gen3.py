import sys,json,os,re,subprocess;sys.path.insert(0,'/tmp/kk');sys.argv=['x']
exec(open('/tmp/kk/gen2.py').read().split("OUT='/tmp")[0])
J=json.load(open('/tmp/kk/talk.json'));O='/tmp/kk/d';os.makedirs(O,exist_ok=True);P='/tmp/kk/res3.json';res=json.load(open(P)) if os.path.exists(P) else {}
VO={'':(1,0),'m':(6,5),'p':(3,0)}
jobs=[(t,'',0) for t in J['A']]+[(k.split('|')[0],k.split('|')[1],sl) for k,sl in J['P'].items()]
have=set(json.load(open('/tmp/kk/list.json')))
norm=lambda s:n(s.lower().replace("o'clock",'oclock').replace('okay','ok').replace('three','3').replace('six','6').replace('two','2').replace('yummy','yummy'))
for t,v,sl in jobs:
    for q in (['n','s'] if sl else ['n']):
        key=slug(t)+('_'+v if v else '')+('_s' if q=='s' else '')
        if key in res:continue
        hs=[];first=None;ok=False
        for vv in VO[v]:
            for sp in ((.9,.84,.96) if q=='n' else (.68,.74)):
                y=proc(syn(t.replace('Arim','Ahrim'),vv,sp)[0]);f='/tmp/kk/tt.wav';sf.write(f,y,24000);h=rec(f);hs.append(h)
                if first is None:first=y
                if norm(h)==norm(t):ok=True;break
            if ok:break
        sf.write(f'{O}/{key}.wav',y if ok else first,24000);res[key]='OK' if ok else [t]+hs;json.dump(res,open(P,'w'))
print('done',len(res),[v for v in res.values() if v!='OK'])
