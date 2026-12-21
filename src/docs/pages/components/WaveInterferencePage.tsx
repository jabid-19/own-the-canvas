import { useState } from "react";
import { PageShell } from "../../components/PageShell";
import { GoodFor } from "../../components/GoodFor";
import { PropsTable } from "../../components/PropsTable";
import { PlaygroundShell, PSel, PSlider, PColor, PToggle, PDivider, PLiveLabel } from "../../components/PlaygroundControls";
import { WaveInterference, PRESETS as WAVE_PRESETS } from "../../../components/WaveInterference";

const PROPS = [
  { name: "maxSources",      type: "number",  default: "6",        description: "Maximum number of wave sources that can be placed." },
  { name: "wavelength",      type: "number",  default: "80",       description: "Wave wavelength in pixels." },
  { name: "speed",           type: "number",  default: "1",        description: "Wave propagation speed multiplier." },
  { name: "colorHigh",       type: "string",  default: '"#88ccff"', description: "Color at constructive interference peaks." },
  { name: "colorLow",        type: "string",  default: '"#001133"', description: "Color at destructive interference troughs." },
  { name: "backgroundColor", type: "string",  default: '"#111111"', description: "Canvas background color." },
  { name: "showSources",     type: "boolean", default: "true",     description: "Show circular markers at wave source positions." },
  { name: "resolution",      type: "number",  default: "0.4",      description: "Render resolution fraction — lower is faster." },
  { name: "animated",        type: "boolean", default: "true",     description: "Enable animation loop." },
  { name: "decay",           type: "number",  default: "0.003",    description: "Amplitude decay rate with distance from source." },
  { name: "interactive",     type: "boolean", default: "true",      description: "Click empty water to add a source, click a source to remove it, drag to move it; the hovering cursor stirs ripples." },
  { name: "preset",          type: "string",  default: "—",        description: '"default" | "ripple" | "plasma" | "neon" | "cosmic" | "monochrome"' },
];

function WaveInterferencePlayground({ onReset }: { onReset?: () => void }) {
  const [preset, setPreset] = useState("default");
  const [wavelength, setWavelength] = useState(80);
  const [speed, setSpeed] = useState(1);
  const [decay, setDecay] = useState(0.003);
  const [resolution, setResolution] = useState(0.4);
  const [colorHigh, setColorHigh] = useState("#88ccff");
  const [colorLow, setColorLow] = useState("#001133");
  const [showSources, setShowSources] = useState(false);
  const [animated, setAnimated] = useState(true);

  function handlePreset(p: string) {
    setPreset(p);
    const v = WAVE_PRESETS[p as keyof typeof WAVE_PRESETS] ?? {};
    if (v.colorHigh) setColorHigh(v.colorHigh);
    if (v.colorLow) setColorLow(v.colorLow);
    if (v.wavelength) setWavelength(v.wavelength);
    if (v.decay !== undefined) setDecay(v.decay);
  }

  const code = [
    `import { WaveInterference } from 'own-the-canvas';`,
    ``,
    `<WaveInterference`,
    `  preset="${preset}"`,
    `  wavelength={${wavelength}}`,
    `  speed={${speed}}`,
    `  decay={${decay}}`,
    `  resolution={${resolution}}`,
    `  colorHigh="${colorHigh}"`,
    `  colorLow="${colorLow}"`,
    showSources ? `  showSources` : null,
    !animated ? `  animated={false}` : null,
    `  width="100%"`,
    `  height="100%"`,
    `/>`,
  ].filter(Boolean).join("\n");

  const effect = (
    <WaveInterference
      preset={preset}
      wavelength={wavelength}
      speed={speed}
      decay={decay}
      resolution={resolution}
      colorHigh={colorHigh}
      colorLow={colorLow}
      showSources={showSources}
      animated={animated}
      width="100%"
      height="100%"
    />
  );

  const preview = (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      {effect}
      <PLiveLabel text="Click to add a source · drag to move · hover to stir" />
    </div>
  );

  const controls = (
    <>
      <div>
        <PSel label="Preset" value={preset} options={["default", "ripple", "plasma", "neon", "cosmic", "monochrome"]} onChange={handlePreset} />
        <PDivider />
        <PColor label="High color" value={colorHigh} onChange={setColorHigh} />
        <PColor label="Low color" value={colorLow} onChange={setColorLow} />
        <PDivider />
        <PToggle label="Show sources" value={showSources} onChange={setShowSources} />
        <PToggle label="Animated" value={animated} onChange={setAnimated} />
      </div>
      <div>
        <PSlider label="Wavelength" value={wavelength} min={20} max={200} step={5} onChange={setWavelength} />
        <PSlider label="Speed" value={speed} min={0.1} max={5} step={0.1} onChange={setSpeed} />
        <PSlider label="Decay" value={decay} min={0} max={0.01} step={0.0005} onChange={setDecay} />
        <PSlider label="Resolution" value={resolution} min={0.1} max={1} step={0.05} onChange={setResolution} />
      </div>
    </>
  );

  return <PlaygroundShell scenes="WaveInterference" effect={effect} preview={preview} controls={controls} code={code} onReset={onReset} />;
}

export function WaveInterferencePage() {
  const [resetKey, setResetKey] = useState(0);
  return (
    <PageShell
      eyebrow="Component"
      title="WaveInterference"
      lead="Wave interference as a lit water surface. Each source sends out ripples, and where they meet the summed surface is shaded with light and a glossy glint, so bright fringes and calm nodal lines read crisply. Click to add a source, click one to remove it, drag to move it, and your cursor stirs its own ripples."
    >
      <WaveInterferencePlayground key={resetKey} onReset={() => setResetKey((k) => k + 1)} />

      <GoodFor name="WaveInterference" />

      <section className="page-section" aria-labelledby="usage-h">
        <h2 className="page-h2" id="usage-h">Usage</h2>
        <p className="page-p">Click on the canvas to place wave sources — interference patterns form automatically. Click an existing source marker to remove it. Adjust wavelength and speed to change fringe density and animation pace.</p>
      </section>

      <section aria-labelledby="props-h">
        <h2 className="page-h2" id="props-h">Props</h2>
        <PropsTable props={PROPS} />
      </section>
    </PageShell>
  );
}
