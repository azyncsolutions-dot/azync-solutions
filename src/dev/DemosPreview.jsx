import { DEMOS } from '../components/demos';

// DEV-ONLY: /__demos?demo=voice&layout=wide&steps=0,2,6
// Renders a demo frozen at given steps, at the real card sizes, for screenshot checks.
const SIZES = { wide: [800, 440], narrow: [392, 440], mobile: [343, 420] };

const DemosPreview = () => {
  const params = new URLSearchParams(window.location.search);
  const Demo = DEMOS[params.get('demo')];
  if (!Demo) return <pre>Unknown demo. Options: {Object.keys(DEMOS).join(', ')}</pre>;
  const layout = params.get('layout') || 'narrow';
  const [w, h] = SIZES[layout];
  const steps = (params.get('steps') || '0').split(',').map(Number);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 16, background: '#EEF2F9' }}>
      {steps.map((s) => (
        <div key={s} data-step={s} style={{ width: w, height: h, borderRadius: 24, overflow: 'hidden', flexShrink: 0 }}>
          <Demo wide={layout === 'wide'} debugStep={s} />
        </div>
      ))}
    </div>
  );
};

export default DemosPreview;
