// small entry with only this design, for quick test frames
import { Composition, registerRoot } from "remotion"; import { WED_REEL_FRAMES, WedReel } from "./WedReel";
registerRoot(() => <Composition id="WedReel" component={WedReel} durationInFrames={WED_REEL_FRAMES} fps={30} width={1080} height={1920} />);
