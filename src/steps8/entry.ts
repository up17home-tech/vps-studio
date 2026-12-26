import React from "react";
import { Composition, registerRoot } from "remotion";
import { Steps8, STEPS8_FRAMES } from "./Steps8";
// Small entry for fast stills of this video only
registerRoot(() => React.createElement(Composition, { id: "Steps8", component: Steps8, durationInFrames: STEPS8_FRAMES, fps: 30, width: 1080, height: 1920 }));
