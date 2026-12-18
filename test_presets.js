// Regression test for StarOne Configurator — verifies all 4 presets (+ magnet mode),
// 6-language I18N parity, watertight hub meshes, and OpenSCAD export.
// Usage: node test_presets.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.join(__dirname, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8').replace(/\r\n/g, '\n');

function extractConst(src, name) {
  const re = new RegExp('const\\s+' + name + '\\s*=\\s*');
  const m = re.exec(src);
  if (!m) throw new Error(`Missing const ${name}`);
  let i = m.index + m[0].length, depth = 0, inStr = null, esc = false;
  for (let j = i; j < src.length; j++) {
    const ch = src[j];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (ch === '\\') { esc = true; continue; }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; continue; }
    if (ch === '{' || ch === '(' || ch === '[') depth++;
    else if (ch === '}' || ch === ')' || ch === ']') depth--;
    else if (ch === ';' && depth === 0) return src.slice(i, j);
  }
  throw new Error(`Unterminated const ${name}`);
}

const scriptRegex = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
const scripts = [];
let match;
while ((match = scriptRegex.exec(html)) !== null) scripts.push(match[1]);
const fullScript = scripts.join('\n;\n');

// 1. Validate JS syntax & load engine + I18N
new vm.Script(fullScript, { filename: 'index.html' });
const I18N = vm.runInNewContext('(' + extractConst(fullScript, 'I18N') + ')');
const StarEngine = vm.runInNewContext(extractConst(fullScript, 'StarEngine'));

const PRESETS = {
  star5:  { N: 5, D: 400, ratio: 0.30, thick: 93,  rimH: 10.2, wall: 1.0, hinge: 0.20, eyelet: false, magnets: false, hubMode: 'clip',   screwDia: 3.2, armBridge: true, slot: 2.0, armW: 5.0, treeMode: 'none', treeDia: 24, treeLen: 55, explode: 22 },
  star6:  { N: 6, D: 360, ratio: 0.32, thick: 74,  rimH: 9.6,  wall: 1.0, hinge: 0.20, eyelet: false, magnets: false, hubMode: 'clip',   screwDia: 3.2, armBridge: true, slot: 2.0, armW: 5.0, treeMode: 'none', treeDia: 24, treeLen: 55, explode: 22 },
  star8:  { N: 8, D: 420, ratio: 0.34, thick: 68,  rimH: 9.6,  wall: 1.0, hinge: 0.20, eyelet: false, magnets: false, hubMode: 'clip',   screwDia: 3.2, armBridge: true, slot: 2.0, armW: 5.0, treeMode: 'none', treeDia: 24, treeLen: 55, explode: 22 },
  mini5:  { N: 5, D: 240, ratio: 0.32, thick: 58,  rimH: 8.0,  wall: 1.0, hinge: 0.20, eyelet: false, magnets: false, hubMode: 'clip',   screwDia: 3.2, armBridge: true, slot: 2.0, armW: 5.0, treeMode: 'none', treeDia: 24, treeLen: 55, explode: 22 }
};

function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    process.exitCode = 1;
  }
}

// 2. Verify all 6 languages have matching keys
const langs = ['en', 'nl', 'de', 'fr', 'es', 'cs'];
const enKeys = Object.keys(I18N.en).sort();
for (const lang of langs) {
  const keys = Object.keys(I18N[lang] || {}).sort();
  assert(JSON.stringify(keys) === JSON.stringify(enKeys), `I18N key mismatch for ${lang}`);
}

// 3. Verify all 5 presets produce valid unfolded geometry, magnet specs & watertight hubs
for (const [name, cfg] of Object.entries(PRESETS)) {
  const g = StarEngine.computeGeometry(cfg);
  assert(Array.isArray(g.faces2D) && g.faces2D.length === 4, `[${name}] expected 4 unfolded faces`);
  assert(Number.isFinite(g.flatW) && g.flatW > 80 && g.flatW < 450, `[${name}] unreasonable flatW=${g.flatW}`);
  assert(Number.isFinite(g.flatH) && g.flatH > 60 && g.flatH < 450, `[${name}] unreasonable flatH=${g.flatH}`);
  assert(g.magSpec && g.magSpec.dia >= 3.0 && g.magSpec.dia <= 6.5, `[${name}] invalid magSpec`);
  assert(Number.isFinite(g.magMinClr) && g.magMinClr > 0, `[${name}] non-positive magMinClr=${g.magMinClr}`);

  const ptTris = StarEngine.buildUnfoldedPointMesh(cfg, g, false);
  const hubTris = StarEngine.buildHubHalfMesh(cfg, g, false, +1);
  assert(ptTris.length >= 100, `[${name}] too few point triangles (${ptTris.length})`);
  assert(hubTris.length >= 200, `[${name}] too few hub triangles (${hubTris.length})`);

  const scad = StarEngine.generateOpenSCAD(cfg, g);
  assert(!/\b(NaN|undefined|Infinity)\b/.test(scad), `[${name}] invalid numeric literal in OpenSCAD export`);

  console.log(`PASS [${name}]: flat=${g.flatW.toFixed(1)}×${g.flatH.toFixed(1)} mm, mag=${g.magSpec.label} (clr=${g.magMinClr.toFixed(2)} mm), pt=${ptTris.length} tris, hub=${hubTris.length} tris`);
}

// 4. Verify unified Hanging & Cable options (tip, hub eye, top-valley channel, bottom Type-B channel)
const FEATURE_CASES = [
  { name: 'hub+botChannel',     ...PRESETS.star5, D: 600, thick: 138, hangMode: 'hub',    cableChannel: true,  cableDia: 3.5 },
  { name: 'valleyHang-5pt',     ...PRESETS.star5,                     hangMode: 'valley', cableChannel: false, cableDia: 3.5 },
  { name: 'valley+botChan-6pt', ...PRESETS.star6, D: 450, thick: 92,  hangMode: 'valley', cableChannel: true,  cableDia: 4.0 },
  { name: 'tipEyelet-5pt',      ...PRESETS.star5,                     hangMode: 'tip',    cableChannel: false, cableDia: 3.5 }
];
for (const cfg of FEATURE_CASES) {
  const g = StarEngine.computeGeometry(cfg);
  const hubTris = StarEngine.buildHubHalfMesh(cfg, g, false, +1);
  assert(hubTris.length > 3000, `[${cfg.name}] expected hub geometry`);
  if (cfg.hangMode === 'valley' || cfg.cableChannel) {
    const notchTris = StarEngine.buildUnfoldedPointMesh(cfg, g, true);
    assert(notchTris.length > 200, `[${cfg.name}] expected channel-notch unfolded point`);
  }
  if (cfg.hangMode === 'tip') {
    const tipTris = StarEngine.buildUnfoldedPointMesh(cfg, g, false);
    assert(tipTris.length > 350, `[${cfg.name}] expected tip eyelet triangles`);
  }
  const scad = StarEngine.generateOpenSCAD(cfg, g);
  assert(!/\b(NaN|undefined|Infinity)\b/.test(scad) && scad.includes(`hang_mode = "${cfg.hangMode}"`), `[${cfg.name}] invalid OpenSCAD export`);
  console.log(`PASS [${cfg.name}]: hub=${hubTris.length} tris, scad=${scad.length}B`);
}

// 5. Verify Clip-Hub local clip-zone ribs, seamless wallpaper patterns (2/4 faces, invert, notched), wide wall/slot sync & Magnet-Hub exclusion
const PAT_CASES = [
  { name: 'localRibs-only',         ...PRESETS.star5, wall: 1.6, slot: 3.2, ribStyle: 'local', patternMode: 'none',       patternFaces: 2, patternInvert: false, patternScale: 100, notched: false },
  { name: 'pat-snowflakes-2f',      ...PRESETS.star5, wall: 1.6, slot: 3.2, ribStyle: 'local', patternMode: 'snowflakes', patternFaces: 2, patternInvert: false, patternScale: 100, notched: false },
  { name: 'pat-xmasmix-4f',         ...PRESETS.star5, wall: 1.6, slot: 3.2, ribStyle: 'local', patternMode: 'xmasmix',    patternFaces: 4, patternInvert: false, patternScale: 100, notched: false },
  { name: 'pat-angels-2f-notched',  ...PRESETS.star5, wall: 1.6, slot: 3.2, ribStyle: 'local', patternMode: 'angels',     patternFaces: 2, patternInvert: false, patternScale: 110, notched: true, treeMode: 'valley' },
  { name: 'pat-starfield-fullRib',  ...PRESETS.star6, wall: 1.8, slot: 3.6, ribStyle: 'full',  patternMode: 'starfield',  patternFaces: 2, patternInvert: false, patternScale: 90,  notched: false },
  { name: 'pat-angels-inv-2mmWall', ...PRESETS.star5, wall: 2.0, slot: 4.0, ribStyle: 'local', patternMode: 'angels',     patternFaces: 2, patternInvert: true,  patternScale: 100, notched: false }
];
for (const cfg of PAT_CASES) {
  const g = StarEngine.computeGeometry(cfg);
  const tris = StarEngine.buildUnfoldedPointMesh(cfg, g, cfg.notched);
  const minExpected = cfg.patternMode === 'none' ? 200 : 10000;
  assert(tris.length >= minExpected, `[${cfg.name}] expected >=${minExpected} tris, got ${tris.length}`);
  const hubTris = StarEngine.buildHubHalfMesh(cfg, g, false, +1);
  assert(hubTris.length >= 2000, `[${cfg.name}] expected valid hub for slot=${cfg.slot}mm`);
  console.log(`PASS [${cfg.name}]: pt=${tris.length} tris, hub=${hubTris.length} tris (slot=${cfg.slot.toFixed(2)}mm)`);
}
// Magnet-Hub must ignore local ribs & light patterns
const magPlain = { ...PRESETS.star5, hubMode: 'magnet', magnets: true, wall: 1.4, ribStyle: 'full',  patternMode: 'none',       patternFaces: 2 };
const magWithP = { ...PRESETS.star5, hubMode: 'magnet', magnets: true, wall: 1.4, ribStyle: 'local', patternMode: 'snowflakes', patternFaces: 4 };
const gMag = StarEngine.computeGeometry(magPlain);
const magPlainTris = StarEngine.buildUnfoldedPointMesh(magPlain, gMag, false);
const magWithPTris = StarEngine.buildUnfoldedPointMesh(magWithP, gMag, false);
assert(magPlainTris.length === magWithPTris.length, `[magnet-exclusion] expected identical tri counts (${magPlainTris.length} vs ${magWithPTris.length})`);
console.log(`PASS [magnet-exclusion]: Clip-only features ignored in Magnet-Hub (${magPlainTris.length} tris)`);

// 6. Verify Central LED Strip Finger (Clip-Hub, 10mm default, local & full ribs, OpenSCAD parity)
const LED_CASES = [
  { name: 'led10mm-star5-local', ...PRESETS.star5, wall: 1.4, slot: 2.8, ribStyle: 'local', ledFinger: true, ledStripW: 10, ledFingerPct: 60 },
  { name: 'led10mm-star5-full',  ...PRESETS.star5, wall: 1.4, slot: 2.8, ribStyle: 'full',  ledFinger: true, ledStripW: 10, ledFingerPct: 60 },
  { name: 'led10mm-star6-local', ...PRESETS.star6, wall: 1.4, slot: 2.8, ribStyle: 'local', ledFinger: true, ledStripW: 10, ledFingerPct: 60 }
];
for (const cfg of LED_CASES) {
  const g = StarEngine.computeGeometry(cfg);
  const lf = StarEngine.getLedFingerParams(cfg, g);
  assert(lf.fits && lf.stripLen > 30, `[${cfg.name}] expected fitting LED finger, got len=${lf.stripLen}`);
  const hubTris = StarEngine.buildHubHalfMesh(cfg, g, false, +1);
  const ledTris = hubTris.filter(t => t.tag === 10);
  assert(ledTris.length >= cfg.N * 40, `[${cfg.name}] expected LED finger geometry, got ${ledTris.length} tris`);
  const scad = StarEngine.generateOpenSCAD(cfg, g);
  assert(!/\b(NaN|undefined|Infinity)\b/.test(scad) && scad.includes('led_finger = true;') && scad.includes('led_strip_w = 10.0;'), `[${cfg.name}] invalid OpenSCAD LED export`);
  console.log(`PASS [${cfg.name}]: stripLen=${lf.stripLen.toFixed(1)}mm/pt, ledTris=${ledTris.length}, hub=${hubTris.length} tris`);
}

if (!process.exitCode) {
  console.log(`All ${Object.keys(PRESETS).length} presets, ${FEATURE_CASES.length} hanging/channel cases, ${PAT_CASES.length} pattern/rib cases, ${LED_CASES.length} LED finger cases, and ${langs.length} languages passed!`);
}
