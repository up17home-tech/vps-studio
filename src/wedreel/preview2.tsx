// small entry with only this design, for quick test frames
import { Composition, registerRoot } from "remotion"; import { WED_SONG_FRAMES, WedSong } from "./WedSong";
registerRoot(() => <Composition id="WedSong" component={WedSong} durationInFrames={WED_SONG_FRAMES} fps={30} width={1080} height={1920} />);
