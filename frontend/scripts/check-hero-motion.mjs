import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, Script } from "node:vm";
import * as THREE from "three";

// Exercise the actual render-loop tracking code without mounting React/WebGL.
// Run: node scripts/check-hero-motion.mjs
const source = readFileSync(new URL("../src/components/home/hero-effect.tsx", import.meta.url), "utf8");
const scrollHandler = source.slice(source.indexOf("    const handleScroll ="), source.indexOf("    const render ="));
assert.ok(scrollHandler.includes("const handleScroll"), "Scroll handler must exist");
const scrollContext = createContext({ window: { scrollY: 0 }, reducedMotion: false, stageStartY: 0, lastScrollY: 0, currentMorph: 0, morphTarget: 0 });
new Script(scrollHandler).runInContext(scrollContext);
const scrollStep = new Script("handleScroll(); morphTarget");
for (const positions of [[0, 0.25, 0.5, 1], [0, 300, 600], [0, 80, 79, 40, 0, 0.25]]) {
  let previous = 0;
  for (const y of positions) {
    scrollContext.window.scrollY = y;
    assert.equal(scrollStep.runInContext(scrollContext), y > previous ? 1 : 0,
      "Downward movement gathers; upward movement releases before reaching the top");
    previous = y;
  }
}
scrollContext.reducedMotion = true;
scrollContext.morphTarget = 1;
scrollContext.window.scrollY = 0;
assert.equal(scrollStep.runInContext(scrollContext), 1, "Reduced motion keeps its static state");
console.log("Hero scroll: slow/fast entry, upward release, reset, and reduced motion passed.");
Object.assign(scrollContext, { reducedMotion: false, currentMorph: 0, lastScrollY: 0 });
scrollContext.window.scrollY = 2;
scrollStep.runInContext(scrollContext);
assert.equal(scrollContext.currentMorph, 0, "Entry triggers playback without mapping distance to progress");
scrollContext.currentMorph = 0.35;
for (const y of [180, 500, 480, 520, 0]) {
  scrollContext.window.scrollY = y;
  scrollStep.runInContext(scrollContext);
  assert.equal(scrollContext.currentMorph, 0.35, "Exit, reversal, and re-entry must preserve the current animation position");
}
assert.ok(!source.includes("lenis.stop()") && !source.includes("event.preventDefault()"), "Hero must not intercept scrolling");
assert.ok(source.includes("bottomGathered && morphTarget < 1"), "Bottom copy must leave as soon as particle return starts");
assert.ok(!source.includes("bottomGathered && currentMorph <="), "Bottom copy must not wait for particle return progress");
if (process.argv.includes("--scroll-only")) process.exit(0);
const setup = source.slice(source.indexOf("    const pointerWorld ="), source.indexOf("    const disposeSimulation ="));
const render = source.slice(source.indexOf("      if (pointerInitialized) {"), source.indexOf("      if (simulation) {"));
assert.ok(setup && render, "Pointer tracking blocks must exist");
const step = new Script(`{ ${render} };
  ({ x: pointerWorld.x, y: pointerWorld.y, strength: pointerStrength })`);

function simulate(fps) {
  const context = createContext({ THREE, elapsed: 0, frameSeconds: 1 / fps });
  new Script(`${setup}
    let pointerStrength = 0;
    let pointerTargetStrength = 0;
  `).runInContext(context);
  assert.equal(step.runInContext(context).strength, 0, "No hover before mouse input");
  new Script(`pointerInitialized = true;
    pointerWorld.set(0, 0, 0);
    pointerAnchorWorld.set(600, 200, 0);
    pointerTargetStrength = 1;
  `).runInContext(context);
  let state;
  let previousX = 0;
  for (let frame = 1; frame <= fps; frame++) {
    context.elapsed = frame / fps;
    state = step.runInContext(context);
    assert.ok(Number.isFinite(state.x) && Number.isFinite(state.y));
    assert.ok(state.x >= previousX && state.x < 614, "Follow must converge without overshooting");
    assert.ok(state.strength >= 0 && state.strength <= 1);
    previousX = state.x;
  }
  assert.ok(Math.abs(state.x - 600) < 30, "Pointer should settle within one second");
  assert.ok(state.strength > 0.99, "Hover should reach full strength");
  const settled = state;
  new Script("pointerTargetStrength = 0").runInContext(context);
  let previousStrength = state.strength;
  for (let frame = 1; frame <= fps * 2; frame++) {
    context.elapsed = 1 + frame / fps;
    state = step.runInContext(context);
    assert.ok(state.strength < previousStrength, "Exit should fade continuously");
    previousStrength = state.strength;
  }
  assert.ok(state.strength < 0.01, "Hover should clear after leaving");
  return settled;
}

const reference = simulate(60);
for (const fps of [30, 120, 144]) {
  const result = simulate(fps);
  assert.ok(Math.hypot(result.x - reference.x, result.y - reference.y) < 0.3, `${fps}Hz tracking drift`);
  assert.ok(Math.abs(result.strength - reference.strength) < 1e-9, `${fps}Hz fade drift`);
}
console.log("Hero motion: entry, convergence, exit, and 30/60/120/144Hz checks passed.");

// Check the shader's scalar appearance mapping, including the text-morph boundary.
const dimensions = source.slice(source.indexOf("    float sizeVariation ="), source.indexOf("    float projectedScale ="));
const alpha = source.match(/    float fieldAlpha =[^;]+;\s+float alphaResponse =[^;]+;/)?.[0];
assert.ok(dimensions && alpha, "Particle appearance mapping must exist");
assert.ok(!source.includes("renderedPointerInfluence\n      * (1.0 - textBlend)"), "Text particles must not mask the pointer response");
assert.ok(
  source.includes("vPointerTint = renderedPointerInfluence")
    && source.includes("vPointerTint * 0.72"),
  "Pointer color tint must apply to background and text particles",
);
const appearance = new Script(`{
  ${(dimensions + alpha).replace(/\bfloat\b/g, "let")}
  ({length: particleLength, width: particleWidth, alpha: alphaResponse});
}`);
const mix = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, value) => {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const energyMapping = source.slice(source.indexOf("    float ambientEnergy ="), source.indexOf("    float pointerLight ="));
assert.ok(energyMapping, "Ambient crest mapping must exist");
const crest = new Script(`{ ${energyMapping.replace(/\bfloat\b/g, "let")} ({ambientEnergy, energy}); }`);
const crestContext = createContext({mix, smoothstep, sqrt: Math.sqrt, pow: Math.pow, wave: 0, waveScale: 0.5, localActivity: 0.5, evolvingNoise: 0.5});
const ordinary = crest.runInContext(crestContext);
assert.ok(ordinary.energy > 0.25 && ordinary.energy < 0.26, "Ordinary ambient strength should stay near the dim end without disappearing");
crestContext.wave = 1;
crestContext.waveScale = 1;
crestContext.localActivity = 1;
const peak = crest.runInContext(crestContext);
assert.ok(peak.energy < peak.ambientEnergy, "Ambient peaks should also be restrained");
assert.ok(Math.abs(peak.energy - 0.765) < 1e-9, "Ambient peak energy should be reduced by 10 percent");
crestContext.wave = -1;
let previousEnergy = crest.runInContext(crestContext).energy;
let previousSlope = null;
for (let step = 1; step <= 100; step++) {
  crestContext.wave = step / 50 - 1;
  crestContext.waveScale = step / 100;
  const {energy} = crest.runInContext(crestContext);
  assert.ok(energy > 0 && energy <= 0.85, "Ambient strength should retain a nonzero floor and its existing ceiling");
  assert.ok(energy >= previousEnergy, "Ambient attenuation must not invert the wave");
  const slope = (energy - previousEnergy) * 100;
  assert.ok(slope > 0 && slope < 2.3, "Ambient response must not have flat bands or steep ramps");
  if (step === 50) assert.ok(slope > 1.6, "Midrange wave contrast should remain visible at the reduced ceiling");
  if (previousSlope !== null) assert.ok(Math.abs(slope - previousSlope) < 0.11, "Ambient slope must change gradually");
  previousSlope = slope;
  previousEnergy = energy;
}
const pointerMapping = source.slice(source.indexOf("    float ambientEnergy ="), source.indexOf("    energy = clamp(energy, 0.0, 1.0);"));
const pointerAppearance = new Script(`{ ${pointerMapping.replace(/\bfloat\b/g, "let")} ({ambientEnergy, energy, pointerEnergy}); }`);
const pointerContext = createContext({mix, smoothstep, sqrt: Math.sqrt, pow: Math.pow, wave: 0, waveScale: 0.65, localActivity: 0.6, evolvingNoise: 0.5, renderedPointerInfluence: 0, pointerVolume: {z: 1}});
const ambientOnly = pointerAppearance.runInContext(pointerContext);
assert.ok(Math.abs(ambientOnly.energy - ordinary.energy) < 1e-9, "Ambient appearance should follow the wave without local plateaus");
pointerContext.renderedPointerInfluence = 1;
const pointerActive = pointerAppearance.runInContext(pointerContext);
assert.ok(Math.abs(pointerActive.energy - pointerActive.pointerEnergy) < 1e-9, "Full pointer response should remain unchanged");
for (const seed of [0, 0.5, 1]) {
  const context = createContext({mix, smoothstep, pow: Math.pow, randomShapeSeed: seed, shapeSeed: seed, energy: 0, textBlend: 0, renderedPointerInfluence: 0});
  const quiet = appearance.runInContext(context);
  assert.ok(quiet.alpha > 0 && quiet.alpha < 0.07, "Quiet background troughs should retain only a faint trace");
  let previous = quiet;
  for (let step = 1; step <= 100; step++) {
    context.energy = step / 100;
    const current = appearance.runInContext(context);
    assert.ok(current.length >= previous.length && current.width >= previous.width && current.alpha >= previous.alpha, "Size and opacity must grow together");
    assert.ok(current.length >= current.width && current.alpha >= 0 && current.alpha <= 1, "Capsule dimensions and alpha must stay valid");
    previous = current;
  }
  assert.ok(quiet.length / quiet.width < 1.1, "Quiet particles should remain round dots");
  assert.ok(previous.length > quiet.length * 4, "Active particles should grow visibly");
  assert.ok(previous.length / previous.width >= 2.3 && previous.length / previous.width <= 2.7, "Active particles should be full capsules, not thin strokes");
  context.energy = 0.85;
  const ambientPeak = appearance.runInContext(context);
  context.renderedPointerInfluence = 1;
  const pointerPeak = appearance.runInContext(context);
  for (const dimension of ["length", "width"]) {
    assert.ok(Math.abs(ambientPeak[dimension] / pointerPeak[dimension] - 0.85 * 0.9 / 1.1) < 1e-9, "Ambient attenuation and the current 10 percent pointer enlargement must both be preserved");
  }
  const originalLength = mix(0.7, 3.78, Math.pow(0.85, 1.45)) * mix(0.82, 1.18, seed);
  assert.ok(Math.abs(pointerPeak.length - originalLength * 1.1) < 1e-9, "Pointer dimensions must retain their current 10 percent enlargement");
  for (const influence of [0.2, 0.5, 1]) {
    context.renderedPointerInfluence = influence;
    for (const energy of [0, 0.06, 0.15, 0.28, 0.5, 1]) {
      context.energy = energy;
      const hovered = appearance.runInContext(context);
      const originalAlpha = mix(0.24, 0.92, smoothstep(0.02, 0.88, energy));
      assert.ok(Math.abs(hovered.alpha - originalAlpha) < 1e-9, "Pointer region must retain its original opacity even in wave troughs");
    }
  }
  context.renderedPointerInfluence = 0;
  context.textBlend = 1;
  const restingText = appearance.runInContext(context);
  context.renderedPointerInfluence = 1;
  const activeText = appearance.runInContext(context);
  assert.ok(activeText.length > restingText.length && activeText.width > restingText.width, "Text particles should respond to the pointer");
  assert.ok(activeText.alpha >= restingText.alpha, "Text particles should brighten under the pointer");
  context.renderedPointerInfluence = 0;
  const brightText = appearance.runInContext(context);
  context.energy = 0;
  const quietText = appearance.runInContext(context);
  for (const property of ["length", "width", "alpha"]) {
    assert.ok(Math.abs(quietText[property] - brightText[property]) < 1e-9, "Background energy must not swell or fade the text");
  }
}
console.log("Particle appearance: coupled dimensions/opacity, range, and text-morph checks passed.");

// Run the real field setup: preserve smaller screens and the particle budget,
// and cover the inverse-rotated corners on large desktop canvases.
const fieldSetup = source.slice(source.indexOf('      const isMobile = width <= 768;'), source.indexOf('      const gpu = new GPUComputationRenderer'));
const fieldScript = new Script(`${fieldSetup}; ({ fieldWidth, fieldHeight, particleCount, fieldColumns, fieldRows })`);
for (const cores of [4, 18]) {
  for (const [width, viewportHeight] of [[390, 844], [768, 1024], [1280, 720], [1440, 900], [1614, 912], [1920, 1080], [2560, 1440], [3440, 1440], [3840, 2160], [1024, 1366]]) {
    const height = viewportHeight * 1.7;
    const constants = source.slice(source.indexOf('const HERO_REFERENCE_WIDTH ='), source.indexOf('type Simulation'));
    const context = createContext({ width, height, navigator: { hardwareConcurrency: cores } });
    new Script(constants).runInContext(context);
    const actual = fieldScript.runInContext(context);
    const originalSetup = fieldSetup
      .replace(/const fieldWidth = isMobile[\s\S]*?const capableDevice =/, `const fieldWidth = isMobile ? width * Math.cos(rotation) + height * Math.sin(rotation) : Math.max(width, HERO_REFERENCE_WIDTH);\nconst fieldHeight = isMobile ? height * Math.cos(rotation) + width * Math.sin(rotation) : HERO_REFERENCE_HEIGHT;\nconst capableDevice =`)
      .replace('Math.sqrt(desktopFieldWidth / HERO_REFERENCE_WIDTH)', 'Math.sqrt(fieldWidth / HERO_REFERENCE_WIDTH)');
    const baseline = new Script(`{ ${originalSetup}; ({ fieldWidth, fieldHeight, particleCount, fieldColumns, fieldRows }) }`).runInContext(context);
    assert.equal(actual.particleCount, baseline.particleCount, `${width}: particle count must not increase`);
    if (width <= 768 || (width <= 1614 && height <= 912 * 1.7)) {
      assert.deepEqual(actual, baseline, `${width}: smaller-screen placement must stay unchanged`);
    } else {
      const angle = Math.PI / 6;
      for (const x of [-width / 2, width / 2]) for (const y of [-height / 2, height / 2]) {
        const localX = x * Math.cos(angle) - y * Math.sin(angle);
        const localY = x * Math.sin(angle) + y * Math.cos(angle);
        assert.ok(Math.abs(localX) <= actual.fieldWidth / 2 + 1e-8, `${width}: horizontal corner coverage`);
        assert.ok(Math.abs(localY) <= actual.fieldHeight / 2 + 1e-8, `${width}: vertical corner coverage`);
      }
    }
  }
}
console.log('Hero field: large-screen coverage, unchanged smaller screens and particle budgets passed.');
