"""Shorten pauses inside each line to 0.24 s (the reference runs on without long stops) and move the word times with them. v{i}.wav + voice.json are rewritten from the untouched full{i}.wav / voice-full.json."""
import json,os,shutil,wave,numpy as np
P="/root/my-reel/public/steps8/"; H="/root/my-reel/src/steps8/"; KEEP=.24
if not os.path.exists(H+"voice-full.json"):
    shutil.copy(H+"voice.json",H+"voice-full.json"); [shutil.copy(P+f"v{i}.wav",P+f"full{i}.wav") for i in range(23)]
V=json.load(open(H+"voice-full.json")); tot=0
for i,l in enumerate(V):
    r=wave.open(P+f"full{i}.wav"); sr=r.getframerate(); y=np.frombuffer(r.readframes(r.getnframes()),np.int16).astype(np.float32)
    env=np.array([np.sqrt(np.mean(y[a:a+480]**2)) for a in range(0,len(y)-480,480)]); th=env.max()*.035; cuts=[]; k=0   # 10 ms steps
    while k<len(env):
        if env[k]<th:
            e=k
            while e<len(env) and env[e]<th: e+=1
            a,b=k/100,e/100
            if a<.02: cuts.append((0,max(0,b-.03)))
            elif e<len(env) and b-a>KEEP+.04: cuts.append((a+KEEP/2,b-KEEP/2))
            k=e
        else: k+=1
    out=[]; p=0
    for a,b in cuts:
        s=y[int(p*sr):int(a*sr)].copy(); n=min(240,len(s)); 
        if n: s[-n:]*=np.linspace(1,0,n)
        out.append(s); p=b
    s=y[int(p*sr):].copy(); s[:240]*=np.linspace(0,1,240); out.append(s); z=np.concatenate(out)
    m=lambda t: round(max(0,t-sum(min(max(t-a,0),b-a) for a,b in cuts)),3)
    l["w"]=[[w,m(a),m(b)] for w,a,b in l["w"]]; nz=np.where(np.abs(z)>250)[0][-1]/sr; l["end"]=round(min(nz+.03,len(z)/sr),3); tot+=l["end"]+l["gap"]
    w=wave.open(P+f"v{i}.wav","w"); w.setparams((1,2,sr,0,"NONE","")); w.writeframes(z.astype(np.int16).tobytes()); w.close(); print(i,len(cuts),l["end"],end=" | ")
json.dump(V,open(H+"voice.json","w"),ensure_ascii=False); print("\ntotal",tot,"wps",sum(len(l["w"]) for l in V)/sum(l["end"] for l in V))
