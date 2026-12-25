// Caption words as people read them: the voice gets "A M D" / "n eight n", the screen shows "AMD" / "n8n". Timing of the spoken words is kept.
export type CapWord = { text: string; weight: number };
export const capWords = (text: string, pause = 0): CapWord[] => {
  const w = text.split(/\s+/).filter(Boolean), wt = (x: string) => x.length + 2 + (pause && /[.,:?!]$/.test(x) ? pause : 0), out: CapWord[] = [];
  for (let i = 0; i < w.length;) {
    let j = i, s = "";
    if (/^n$/i.test(w[i]) && /^eight$/i.test(w[i + 1] || "") && /^n\b/i.test(w[i + 2] || "")) { j = i + 3; s = "n8n" + w[i + 2].slice(1); }
    else {
      while (j < w.length && /^[A-Z]$/.test(w[j])) j++; // run of single capital letters, the last may carry punctuation or 's
      if (j > i && /^[A-Z]s?(['’]s)?[.,:;?!]*$/.test(w[j] || "") && w[j].length > 1) j++;
      if (j - i < 2) j = i + 1;
      s = w.slice(i, j).join("");
    }
    out.push({ text: s, weight: w.slice(i, j).reduce((a, x) => a + wt(x), 0) }); i = j;
  }
  return out;
};
