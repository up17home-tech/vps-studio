import React from "react";
import { Composition, registerRoot } from "remotion";
import { Agents4, AGENTS4_FRAMES } from "./Agents4";
// Small entry for fast stills of this video only
registerRoot(() => React.createElement(Composition, { id: "Agents4", component: Agents4, durationInFrames: AGENTS4_FRAMES, fps: 30, width: 1080, height: 1920 }));
