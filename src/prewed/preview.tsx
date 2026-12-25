// small entry with only this film, for quick test frames
import { Composition, registerRoot } from "remotion"; import { PREWED_FRAMES, PrewedFilm } from "./PrewedFilm";
registerRoot(() => <Composition id="PrewedFilm" component={PrewedFilm} durationInFrames={PREWED_FRAMES} fps={30} width={1080} height={1920} />);
