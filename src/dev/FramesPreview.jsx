import { Thumbnail } from '@remotion/player';
import { COMPOSITIONS } from '../remotion/registry';

// DEV-ONLY: renders exact frames of a composition so they can be screenshotted
// and inspected. /__frames?comp=voice&variant=wide&frames=30,90,180
const FramesPreview = () => {
  const params = new URLSearchParams(window.location.search);
  const comp = COMPOSITIONS[params.get('comp')];
  if (!comp) return <pre>Unknown comp. Options: {Object.keys(COMPOSITIONS).join(', ')}</pre>;
  const variant = params.get('variant') || Object.keys(comp.variants)[0];
  const [w, h] = comp.variants[variant];
  const frames = (params.get('frames') || '0').split(',').map(Number);
  return (
    <div style={{ background: '#000', display: 'flex', flexDirection: 'column' }}>
      {frames.map((f) => (
        <div key={f} data-frame={f} style={{ width: w, height: h, flexShrink: 0 }}>
          <Thumbnail
            component={comp.component}
            compositionWidth={w}
            compositionHeight={h}
            frameToDisplay={f}
            durationInFrames={comp.durationInFrames}
            fps={comp.fps}
            style={{ width: w, height: h }}
          />
        </div>
      ))}
    </div>
  );
};

export default FramesPreview;
