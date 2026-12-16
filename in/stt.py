import json, sys
from faster_whisper import WhisperModel
m = WhisperModel("small.en", device="cpu", compute_type="int8")
import soundfile as sf, numpy as np
a, sr = sf.read(sys.argv[1], dtype="float32")
if a.ndim > 1: a = a.mean(1)
assert sr == 16000, sr
segs, info = m.transcribe(a, word_timestamps=True, vad_filter=False)
words = [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for s in segs for w in s.words]
json.dump(words, open(sys.argv[2], "w"))
print(len(words), " ".join(w[0] for w in words))
