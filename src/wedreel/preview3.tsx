// small entry with only this design, for quick test frames
import { Composition, registerRoot } from "remotion"; import { WED_SAAT_FRAMES, WedSaat } from "./WedSaat";
registerRoot(() => <Composition id="WedSaat" component={WedSaat} durationInFrames={WED_SAAT_FRAMES} fps={30} width={1080} height={1920} />);
