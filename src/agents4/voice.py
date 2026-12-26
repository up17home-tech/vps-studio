import asyncio, json, subprocess, edge_tts, os
L=[
"रात के ग्यारह बजे एक ख़रीदार ने मैसेज किया। आपने सुबह देखा, तब तक वो किसी और से बात कर चुका था।",
"प्रॉपर्टी के काम में लीड तो आती है, पर कई बार जवाब देर से जाता है।",
"इसलिए चार ए आई असिस्टेंट, जो दिन रात आपकी टीम के साथ काम करें।",
"पहला, ऐड असिस्टेंट। फ़ेसबुक ऐड से आई हर लीड तुरंत आपकी लिस्ट में, नाम और नंबर के साथ।",
"दूसरा, चैट असिस्टेंट। रात को भी बजट, इलाक़ा और बी एच के पूछता है, और मिलते जुलते फ़्लैट दिखाता है।",
"तीसरा, विज़िट असिस्टेंट। साइट विज़िट का समय तय करता है, और एक दिन पहले रिमाइंडर भेजता है।",
"चौथा, रील असिस्टेंट। आपकी साइट की क्लिप से तैयार रील, जो हमारी टीम एडिट करके देती है।",
"और मालिक के लिए एक ही स्क्रीन, आज कितनी लीड आई, कितनी विज़िट बुक हुई।",
"विज़िट छूट गई? फ़ॉलो अप मैसेज अपने आप चला जाता है।",
"अपने प्रॉपर्टी बिज़नेस में लगवाना है? इस पेज पर मैसेज में सेटअप लिखकर भेजिए।",
"लीडपायलट एजेंसी।"]
P="/root/my-reel/public/agents4"
async def one(i,t):
    c=edge_tts.Communicate(t,"hi-IN-MadhurNeural",rate="+12%",boundary="WordBoundary"); ws=[]
    with open(f"{P}/v{i}.mp3","wb") as f:
        async for x in c.stream():
            if x["type"]=="audio": f.write(x["data"])
            elif x["type"]=="WordBoundary": ws.append([x["text"],round(x["offset"]/1e7,2),round((x["offset"]+x["duration"])/1e7,2)])
    return {"t":t,"w":ws,"end":ws[-1][2]}
async def main():
    o=[await one(i,t) for i,t in enumerate(L)]
    json.dump(o,open("voice.json","w"),ensure_ascii=False)
    print(sum(x["end"]+.3 for x in o)); [print(i,x["end"],[(k,w[0],w[1]) for k,w in enumerate(x["w"])]) for i,x in enumerate(o)]
asyncio.run(main())
