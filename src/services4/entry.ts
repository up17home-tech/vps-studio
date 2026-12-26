import React from "react";
import { Composition, registerRoot } from "remotion";
import { Services4, SERVICES4_FRAMES } from "./Services4";
// Small entry for fast stills of this video only
registerRoot(() => React.createElement(Composition, { id: "Services4", component: Services4, durationInFrames: SERVICES4_FRAMES, fps: 30, width: 1080, height: 1920 }));
