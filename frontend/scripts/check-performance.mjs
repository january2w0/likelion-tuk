import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { setImmediate } from "node:timers/promises";
import ts from "typescript";
import { isFullPage } from "@notionhq/client";

const projectImageSource = readFileSync(new URL('../src/lib/project-image.ts', import.meta.url), 'utf8');
const projectImageCode = ts.transpile(projectImageSource, { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS });
const imageExports = {};
runInNewContext(projectImageCode, { exports: imageExports, URL });
const knownPaths = [...projectImageSource.matchAll(/"(\/33bf[^\"]+\.(?:png|webp))":/g)].map(match => match[1]);
assert.equal(knownPaths.length, 26);
for (const pathname of knownPaths) {
  const original = `https://prod-files-secure.s3.us-west-2.amazonaws.com${pathname}`;
  const local = imageExports.getProjectImage(`${original}?X-Amz-Signature=first`);
  assert.equal(local, imageExports.getProjectImage(`${original}?X-Amz-Signature=renewed`));
  assert.ok(existsSync(new URL(`../public${local}`, import.meta.url)), `Missing asset: ${local}`);
  const replacement = original.replace(/\/[^/]+\.(?:png|webp)$/, '/replacement.png');
  assert.equal(imageExports.getProjectImage(replacement), replacement, 'New uploads must not show the old local image');
  const otherHost = original.replace('prod-files-secure.s3.us-west-2.amazonaws.com', 'example.com');
  assert.equal(imageExports.getProjectImage(otherHost), otherHost);
}
for (const value of ['/images/local.webp', 'invalid-url', 'https://example.com/photo.png']) {
  assert.equal(imageExports.getProjectImage(value), value);
}
console.log(`Project images: ${knownPaths.length} assets, stable signatures, replacement/host/local fallbacks passed.`);

// Run: pnpm check:performance. Exercise the source without a browser or Notion calls.
const read = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");
const hero = read("components/home/hero-effect.tsx");
const fontSetup = hero.slice(hero.indexOf('    if (document.fonts.status'), hero.indexOf('    render(performance.now());'));
assert.ok(fontSetup.includes("document.fonts.ready"));
for (const [status, disposed, expected] of [["loaded", false, 0], ["loading", false, 1], ["loading", true, 0]]) {
  let rebuilds = 0;
  runInNewContext(fontSetup, {
    document: { fonts: { status, ready: Promise.resolve() } },
    disposed,
    applySize: () => rebuilds++,
  });
  await Promise.resolve();
  assert.equal(rebuilds, expected, `Font state ${status}, disposed ${disposed}`);
}

// Connection opacity must match the original Euclidean-distance rule, including its boundary.
const ambient = read("components/ui/ambient-particles.tsx");
const connection = ambient.slice(ambient.indexOf("          const distanceX"), ambient.indexOf("          context.stroke()") + "          context.stroke()".length);
assert.ok(connection.includes("Math.hypot"));
const drawConnection = new Function("particle", "neighbor", "context", "Math", `const connectionColor = "cyan"; for (let once = 0; once < 1; once++) { ${connection} }`);
const coordinates = [-88 - 1e-10, -88, 0, 88 - 1e-10, 88, 88 + 1e-10, ...Array.from({ length: 80 }, (_, index) => index * 23 - 900)];
let distanceCalls = 0;
const measuredMath = Object.create(Math);
measuredMath.hypot = (...values) => { distanceCalls++; return Math.hypot(...values); };
for (const x of coordinates) {
  for (const y of coordinates) {
    let opacity = null;
    const context = { beginPath() {}, moveTo() {}, lineTo() {}, stroke() { opacity = this.globalAlpha; } };
    drawConnection({ x: 0, y: 0 }, { x, y }, context, measuredMath);
    const distance = Math.hypot(x, y);
    assert.equal(opacity, distance <= 88 ? (1 - distance / 88) * 0.055 : null);
  }
}
assert.ok(distanceCalls < coordinates.length ** 2 / 4, "Far connections should skip distance calculations");

// A pending mentor request must not delay the independent body request.
const notion = read("lib/notion.ts");
const sessionSource = notion.slice(notion.indexOf("export const getSessionById ="), notion.indexOf("export async function hasConfirmedSessionApplication"));
assert.ok(sessionSource.includes("getPageMarkdown"));
const sessionCode = ts.transpile(sessionSource.replace("export const", "const"), { target: ts.ScriptTarget.ES2022 });
const mentor = Promise.withResolvers();
const calls = [];
let memberId = "mentor";
let missing = false;
const getSession = runInNewContext(`${sessionCode}\ngetSessionById`, {
  cache: (fn) => fn,
  notion: { pages: { retrieve: async ({ page_id: id }) => {
    calls.push(id);
    if (id === "mentor") return mentor.promise;
    return missing ? { object: "page", id } : { object: "page", id, url: `https://notion.so/${id}`, properties: {} };
  } } },
  isFullPage,
  getRelationId: () => memberId,
  getTitle: (page) => page.name,
  getPageMarkdown: async () => { calls.push("markdown"); return "# Body"; },
  sessionFromPage: (page, names) => ({ id: page.id, mentor: names.get(memberId) ?? "" }),
});
const pending = getSession("session");
await setImmediate();
assert.deepEqual(calls, ["session", "mentor", "markdown"]);
mentor.resolve({ object: "page", url: "https://notion.so/mentor", properties: {}, name: "Author" });
assert.deepEqual({ ...await pending }, { id: "session", mentor: "Author", markdown: "# Body" });
memberId = "";
assert.deepEqual({ ...await getSession("session") }, { id: "session", mentor: "", markdown: "# Body" });
missing = true;
calls.length = 0;
assert.equal(await getSession("missing"), null);
assert.deepEqual(calls, ["missing"]);
console.log(`Performance checks passed: font lifecycle, identical connection opacity (${distanceCalls}/${coordinates.length ** 2} distance calls), parallel session reads.`);
