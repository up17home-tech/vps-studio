# Lively voice: Madhur, one file per clause with its own speed and pitch (hook, "free", problem, call to action are the highest)
import asyncio, json, edge_tts, os, subprocess, re, hashlib, numpy as np
H=("+28%","+52Hz"); M=("+26%","+38Hz"); Q=("+24%","+28Hz"); X=("+26%","+62Hz")   # high, normal, calm set-up, peak
L=[
[("समझो, रात के ग्यारह बजे हैं।",H,.12),("ग्राहक का मैसेज आया, पर दुकान बंद है!",X,0)],
[("जवाब गया सुबह दस बजे,",M,.12),("तब तक बहुत देर हो चुकी थी!",X,0)],
[("मैसेज का रिप्लाई कौन देगा?",M,.1),("अपॉइंटमेंट कौन लिखेगा?",H,.1),("और फ़ॉलो अप कौन करेगा?",X,0)],
[("जवाब नहीं मिला,",Q,.1),("तो ग्राहक सीधा अगली दुकान पर चला जाता है!",H,0)],
[("बस, यहीं पर काम आता है ऑटोमेशन!",H,.16),("चार सर्विस, एक ही सिस्टम!",X,0)],
[("पहली, लीड कैप्चर और सी आर एम!",H,.14),("फ़ॉर्म, ऐड और वॉट्सऐप की हर इंक्वायरी, एक ही लिस्ट में!",M,0)],
[("दूसरी, तुरंत जवाब!",H,.14),("वॉट्सऐप हो या मैसेंजर, रात को भी!",M,0)],
[("तीसरी, बुकिंग!",H,.14),("अपॉइंटमेंट हो या साइट विज़िट, टाइम फ़िक्स, और रिमाइंडर भी!",M,0)],
[("चौथी, रोज़ का काम!",H,.14),("इनवॉइस, ऑर्डर और रिव्यू, सब अपने आप!",M,0)],
[("और आपके लिए एक ही स्क्रीन!",H,.14),("आज कितनी इंक्वायरी, कितनी बुकिंग।",M,0)],
[("कोई ग्राहक रह गया?",H,.12),("बस एक क्लिक, और फ़ॉलो अप चला जाता है!",M,0)],
[("क्या आपकी भी यही प्रॉब्लम है?",H,.2),("क्या आपको ये सेटअप चाहिए?",X,0)],
[("तो कैप्शन में दिया फ़ॉर्म भर दीजिए!",X,0)]]
P="/root/my-reel/public/services4"; C="/root/my-reel/projects/rs/services4/tts"; os.makedirs(C,exist_ok=True)
async def tts(t,rate,pitch):
    k=f"{C}/{hashlib.md5((t+rate+pitch).encode()).hexdigest()[:12]}"
    if os.path.exists(k+".json"): return k
    for n in range(9):
        try:
            ws=[]; b=b""
            async for x in edge_tts.Communicate(t,"hi-IN-MadhurNeural",rate=rate,pitch=pitch,boundary="WordBoundary").stream():
                if x["type"]=="audio": b+=x["data"]
                elif x["type"]=="WordBoundary": ws.append([x["text"],round(x["offset"]/1e7,3),round((x["offset"]+x["duration"])/1e7,3)])
            open(k+".mp3","wb").write(b); json.dump(ws,open(k+".json","w"),ensure_ascii=False); return k
        except Exception as e: await asyncio.sleep(min(20,3+2*n))
    raise SystemExit("voice failed: "+t)
async def main():
    for f in os.listdir(P):
        if re.fullmatch(r"v\d+(_\d+)?\.(wav|mp3)",f): os.remove(f"{P}/{f}")
    out=[]
    for i,s in enumerate(L):
        cs=[]
        for j,(t,(r,p),g) in enumerate(s):
            k=await tts(t,r,p); f=f"v{i}_{j}.wav"; subprocess.run(["ffmpeg","-v","error","-y","-i",k+".mp3","-ar","48000","-ac","1",f"{P}/{f}"],check=True,stdin=subprocess.DEVNULL)
            y=np.frombuffer(open(f"{P}/{f}","rb").read()[78:],np.int16)/32768; n=1600; e=np.array([np.sqrt((y[a:a+n]**2).mean()) for a in range(0,len(y),n)])   # 30 per second
            h=480; q=np.array([np.sqrt((y[a:a+h]**2).mean()) for a in range(0,len(y),h)]); on=np.where(q>q.max()*.03)[0]
            cs.append(dict(f=f,w=json.load(open(k+".json")),on=round(max(0,on[0]*.01-.03),3),off=round(on[-1]*.01+.06,3),gap=g,env="".join(str(int(min(9,x/np.percentile(e,92)*8))) for x in e)))
        out.append(cs); print(i,round(sum(c["off"]-c["on"]+c["gap"] for c in cs),2)," | ".join(" ".join(f"{w[0]}@{w[1]}" for w in c["w"]) for c in cs),flush=True)
    json.dump(out,open("/root/my-reel/src/services4/voice.json","w"),ensure_ascii=False)
    print("speech",round(sum(c["off"]-c["on"]+c["gap"] for s in out for c in s),1),"s",sum(len(c["w"]) for s in out for c in s),"words")
asyncio.run(main())
