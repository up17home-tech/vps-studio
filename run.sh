#!/usr/bin/env bash
# Farm prep: English VO lines (in/lines.json) -> out/vo0.mp3.. + out/durs.json (edge-tts, free)
set -euo pipefail; mkdir -p out
pip install -q edge-tts >/dev/null 2>&1
python3 - <<'PY'
import asyncio, json, subprocess, edge_tts
lines = json.load(open("in/lines.json"))
async def one(i, t):
    for a in range(4):
        try: await edge_tts.Communicate(t, ""en-IN-PrabhatNeural", rate="+4%").save(f"out/r{i}.mp3"); return
        except Exception:
            if a == 3: raise
            await asyncio.sleep(3)
async def main(): await asyncio.gather(*[one(i, t) for i, t in enumerate(lines)])
asyncio.run(main())
d = []
for i in range(len(lines)):
    subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",f"out/r{i}.mp3","-af","silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-15:TP=-1.5:LRA=7","-ar","44100","-ac","1","-b:a","128k",f"out/vo{i}.mp3"],check=True)
    subprocess.run(["rm",f"out/r{i}.mp3"])
    d.append(round(float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"out/vo{i}.mp3"]).decode()),3))
json.dump(d, open("out/durs.json","w")); print(d)
PY
