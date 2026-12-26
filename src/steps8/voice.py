"""Steps8 voice: Madhur, then +3 semitones with formants kept (young, lively male like the reference). Word times come from edge-tts."""
import asyncio, json, subprocess, sys, edge_tts
# (text, rate, pitch Hz, pause after in s)
L=[
("समझो, आप प्रॉपर्टी डीलर हैं। और इन्क्वायरी हर तरफ़ से आ रही है।",22,4,.15),
("कॉल, वॉट्सऐप, पोर्टल, पर्ची। किसे जवाब देना बाक़ी है, याद ही नहीं!",20,8,.3),
("अब ये आठ काम ऑटोमेशन पर छोड़ दीजिए।",20,6,.35),
("एक। लीड लिस्ट।",16,8,.15),
("विज्ञापन, पोर्टल, वेबसाइट। सारी लीड एक ही लिस्ट में।",22,2,.25),
("दो। तुरंत जवाब।",16,8,.15),
("आप साइट पर हों, तब भी वॉट्सऐप पर जवाब उसी समय चला जाता है।",24,4,.25),
("तीन। सही सवाल।",16,8,.15),
("बजट कितना? कौन सा एरिया? कितने बी एच के? सब चैट में पूछ लेता है।",24,6,.25),
("चार। मैचिंग प्रॉपर्टी।",16,8,.15),
("आपकी लिस्ट से वही मकान चुनता है, जो ज़रूरत से मिलते हैं। फ़ोटो के साथ भेज देता है।",26,2,.25),
("पाँच। विज़िट बुकिंग।",16,8,.15),
("ख़ाली टाइम दिखाता है, ग्राहक चुनता है, और विज़िट पक्की!",24,6,.25),
("छह। रिमाइंडर।",16,8,.15),
("विज़िट से पहले मैसेज जाता है, पता और समय, दोनों के साथ।",24,4,.25),
("सात। फ़ॉलो अप।",16,8,.15),
("लीड कुछ दिन से चुप है? एक हल्का सा मैसेज ख़ुद चला जाता है।",24,6,.25),
("आठ। सुबह की रिपोर्ट।",16,8,.15),
("कितनी नई लीड, कितनी विज़िट, आज किसे कॉल करना है। सब चाय से पहले, आपके फ़ोन पर!",26,4,.35),
("आठ काम सिस्टम के, असली मुलाक़ात आपकी!",18,10,.9),
("क्या आपकी भी यही प्रॉब्लम है? क्या आपको ये सेटअप चाहिए?",20,8,.25),
("तो कैप्शन में दिया फ़ॉर्म भर दीजिए।",20,4,.95),
("लीडपायलट एजेंसी।",10,4,1.7)]
P="/root/my-reel/public/steps8"; SHIFT=1.18
FX=f"rubberband=pitch={SHIFT}:formant=preserved:pitchq=quality:window=short,equalizer=f=3200:t=q:w=1.1:g=3,highshelf=f=6500:g=2,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2"
async def one(i):
    t,r,p,g=L[i]
    for k in range(8):
        try:
            c=edge_tts.Communicate(t,"hi-IN-MadhurNeural",rate=f"+{r}%",pitch=f"+{p}Hz",boundary="WordBoundary"); ws=[]; b=b""
            async for x in c.stream():
                if x["type"]=="audio": b+=x["data"]
                elif x["type"]=="WordBoundary": ws.append([x["text"],round(x["offset"]/1e7,3),round((x["offset"]+x["duration"])/1e7,3)])
            if b and ws: break
        except Exception as e: print(i,k,type(e).__name__); await asyncio.sleep(4+k*2)
    else: raise SystemExit(f"voice line {i} failed")
    open(f"{P}/r{i}.mp3","wb").write(b); end=ws[-1][2]
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{P}/r{i}.mp3","-t",str(end+.18),"-af",FX+f",afade=t=out:st={end+.1}:d=0.08","-ar","48000","-ac","1",f"{P}/full{i}.wav"],check=True)
    return {"t":t,"w":ws,"end":end,"gap":g}
async def main():
    old=json.load(open("/root/my-reel/src/steps8/voice-full.json")) if len(sys.argv)>1 else [None]*len(L)
    todo=[int(a) for a in sys.argv[1:]] or range(len(L)); 
    for i in todo: old[i]=await one(i)
    json.dump(old,open("/root/my-reel/src/steps8/voice-full.json","w"),ensure_ascii=False)
    print("total",sum(x["end"]+x["gap"] for x in old)); [print(i,x["end"],[w[0] for w in x["w"]]) for i,x in enumerate(old)]
asyncio.run(main())
