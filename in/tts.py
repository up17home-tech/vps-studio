import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
LINES = [
 ("hook",  "Looking for a three BHK in Gurgaon under one and a half crore? Stop scrolling."),
 ("loc",   "This one is in Sector sixty five, five minutes from Golf Course Extension Road."),
 ("feat",  "Park facing, a huge balcony, and it's ready to move in."),
 ("urg",   "Only two units are left at this price."),
 ("cta",   "Comment VISIT, and I'll book your site visit this weekend."),
]
VOICE = "bm_george"; SR = 24000; GAP = 0.14; LEAD = 0.2; SPEED = 1.08
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
def synth(t):
    s, sr = k.create(t, voice=VOICE, speed=SPEED, lang="en-gb"); return s.astype(np.float32)
out, segs, t = [np.zeros(int(LEAD*SR), np.float32)], [], LEAD
for key, text in LINES:
    a = synth(text); idx = np.where(np.abs(a) > 0.008)[0]
    a = a[max(0, idx[0]-int(0.01*SR)): idx[-1]+int(0.06*SR)]; dur = len(a)/SR
    toks = text.split(); b = []
    for i in range(1, len(toks)):
        pe = len(synth(" ".join(toks[:i])))/SR; ss = dur - len(synth(" ".join(toks[i:])))/SR
        b.append(0.5*(pe+ss))
    b.append(dur); ends = np.maximum.accumulate(np.clip(np.array(b), 0.05, dur))
    words, prev = [], 0.0
    for i, w in enumerate(toks):
        words.append({"w": w, "s": t+prev, "e": t+float(ends[i])}); prev = float(ends[i])
    segs.append({"key": key, "text": text, "s": t, "e": t+dur, "words": words})
    out += [a, np.zeros(int(GAP*SR), np.float32)]; t += dur + GAP
out.append(np.zeros(int(0.5*SR), np.float32))
audio = np.concatenate(out)
sf.write("out/broker_vo.wav", audio, SR)
json.dump({"segs": segs, "dur": len(audio)/SR}, open("out/broker_vo.json", "w"), indent=1)
print("dur", len(audio)/SR)
