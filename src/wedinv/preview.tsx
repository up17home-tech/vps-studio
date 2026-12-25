// small entry with only this design, for quick test frames
import { Composition, registerRoot } from "remotion"; import { WED_DEMO, WED_DEMO_EN, WED_FRAMES, WedInvite } from "./WedInvite";
const c = { component: WedInvite, durationInFrames: WED_FRAMES, fps: 30, width: 1080, height: 1920 };
registerRoot(() => <><Composition id="WedInvite" {...c} defaultProps={WED_DEMO} /><Composition id="WedInviteEN" {...c} defaultProps={WED_DEMO_EN} /></>);
