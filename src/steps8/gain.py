"""gain.json: music 17 dB under the voice, every sound effect 20-25 dB under it (loudest 0.1 s of the file against the voice level)."""
import json, subprocess, numpy as np
P="/root/my-reel/public/"; H="/root/my-reel/src/steps8/"
def load(f,ex=[]): return np.frombuffer(subprocess.run(["ffmpeg","-v","error"]+ex+["-i",P+f,"-ac","1","-ar","24000","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
def loud(y,q): n=2400; r=np.array([np.sqrt(np.mean(y[i:i+n]**2)) for i in range(0,max(1,len(y)-n+1),600)]); r=r[r>1e-4]; return 20*np.log10(np.percentile(r,q))
v=loud(np.concatenate([load(f"steps8/v{i}.wav") for i in range(23)]),70); g={"bgm":10**((v-17-loud(load("daily/bgm/output003.mp3",["-t","95"]),70))/20)}
UNDER=dict(whoosh=22,riser=23,bass_hit=20,shutter=22,sparkle=24,pop=22,blip=24,ding=24,click=22,typing=25,whip=23,swoosh=23,sub=20,thud=22)
F=dict(whoosh="steps8/sfx/whoosh",riser="steps8/sfx/riser",bass_hit="steps8/sfx/bass_hit",shutter="steps8/sfx/shutter",sparkle="steps8/sfx/sparkle",pop="sfx/tech/bubble",blip="sfx/tech/blip",ding="sfx/tech/ding",click="sfx/tech/mouse-click",typing="sfx/tech/typing-fast",whip="sfx/tech/whip",swoosh="sfx/tech/swoosh-tech",sub="sfx/tech/sub-drop",thud="sfx/re/ui-pop")
for k,u in UNDER.items(): g[k]=min(1,10**((v-u-loud(load(F[k]+".wav"),100))/20))
json.dump({k:round(float(x),4) for k,x in g.items()},open(H+"gain.json","w")); print("voice %.1f dB"%v,g)
