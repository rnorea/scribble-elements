import fs from "node:fs";
import ts from "typescript";
import { resolve, relative, dirname } from "node:path";

const root = resolve("packages/scribble-elements");
const entry = resolve(root, "src/index.ts");
const readText = file => fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").replaceAll("\r\n", "\n");
const local = file => relative(root, file).replaceAll("\\", "/");
const files = new Map();
const guides = new Map();
const reference = readText(root + "/reference.md");
function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

for (const file of fs.readdirSync(root + "/guides").filter(f => f.endsWith(".md"))) {
  const path = resolve(root, "guides", file);
  const md = readText(path);
  const name = file.slice(0, -3);
  guides.set(name, md);
  if (!md.startsWith("# " + name + "\n")) fail(file + ": expected heading # " + name);
  if (!reference.includes("](./guides/" + file + ")")) fail("reference.md: missing link to " + file);
  for (const [, link] of md.matchAll(/\]\((\.\.?\/[^)#]+)/g)) {
    if (!fs.existsSync(resolve(dirname(path), link))) fail(file + ": broken link " + link);
  }
  const examples = [...md.matchAll(/^```tsx\n([\s\S]*?)^```/gm)];
  if (!examples.length) fail(file + ": missing TSX example");
  for (const [index, match] of examples.entries()) {
    const padding = "\n".repeat(md.slice(0, match.index).split("\n").length);
    files.set(path + "." + index + ".tsx", padding + match[1]);
  }
}

const options = {
  strict: true, skipLibCheck: true, noEmit: true,
  module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX,
  paths: { "scribble-elements": [entry] },
};
const host = ts.createCompilerHost(options);
const read = host.readFile;
host.readFile = path => files.get(resolve(path)) ?? read(path);
const program = ts.createProgram([entry, ...files.keys()], options, host);
const errors = ts.getPreEmitDiagnostics(program);
if (errors.length) fail(ts.formatDiagnostics(errors, host));

const checker = program.getTypeChecker();
const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(entry));
const symbols = new Map(checker.getExportsOfModule(moduleSymbol).map(s =>
  [s.name, s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s]
));
const shared = checker.getDeclaredTypeOfSymbol(symbols.get("SketchOptions"));
const api = { shared: {}, components: {} };
function describe(prop, owner) {
  const type = checker.getTypeOfPropertyOfType(owner, prop.name);
  const optional = Boolean(prop.flags & ts.SymbolFlags.Optional);
  const text = checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation);
  const description = ts.displayPartsToString(prop.getDocumentationComment(checker));
  return { type: optional ? text.replace(/ \| undefined$/, "") : text,
    required: !optional, ...(description && { description }) };
}
for (const prop of shared.getProperties()) api.shared[prop.name] = describe(prop, shared);

for (const [name, symbol] of symbols) {
  if (!/^[A-Z]/.test(name) || !symbol.valueDeclaration) continue;
  const signature = checker.getTypeOfSymbol(symbol).getCallSignatures()[0];
  if (!signature) continue;
  const source = local(symbol.valueDeclaration.getSourceFile().fileName);
  const md = guides.get(name);
  if (!md) { fail(name + ": missing guides/" + name + ".md for " + source); continue; }
  if (!md.includes("](../" + source + ")")) fail(name + ".md: expected implementation link to " + source);
  const props = signature.parameters[0] && checker.getTypeOfSymbol(signature.parameters[0]);
  const component = { source, guide: "guides/" + name + ".md", own: {}, shared: [] };
  api.components[name] = component;
  const words = new Set(md.replace(/^```[^]*?^```/gm, "").match(/[\w-]+/g));
  for (const prop of props?.getProperties() ?? []) {
    const declarations = prop.getDeclarations() ?? [];
    const inherited = shared.getProperty(prop.name);
    if (inherited && declarations.some(d => inherited.getDeclarations()?.includes(d))) {
      component.shared.push(prop.name);
    } else if (declarations.some(d => local(d.getSourceFile().fileName).startsWith("src/"))) {
      const info = describe(prop, props);
      component.own[prop.name] = info;
      if (!info.description && !words.has(prop.name)) {
        fail(name + ".md: document " + prop.name + " in guide prose or add JSDoc in " + source);
      }
    }
  }
}
for (const name of guides.keys()) {
  if (!api.components[name]) fail(name + ".md: no matching component export in src/index.ts");
}

// Notes supplement source JSDoc. Qualified keys take precedence over reusable notes.
const notes = JSON.parse(readText(root + "/guides/props.json"));
const unused = new Set(Object.keys(notes));
function addNotes(owner, props) {
  for (const [name, prop] of Object.entries(props)) {
    const key = Object.hasOwn(notes, owner + "." + name) ? owner + "." + name : name;
    if (!Object.hasOwn(notes, key)) continue;
    unused.delete(key);
    const note = notes[key];
    if (!prop.description) prop.description = note.description;
    if (Object.hasOwn(note, "default")) prop.default = note.default;
  }
}
addNotes("SketchOptions", api.shared);
for (const [name, info] of Object.entries(api.components)) addNotes(name, info.own);
for (const key of unused) fail("guides/props.json: no matching prop for " + key);

const output = root + "/api.json";
const previous = fs.existsSync(output) ? JSON.parse(readText(output)) : {};
if (process.exitCode) process.exit(process.exitCode);
if (process.argv.includes("--write")) {
  fs.writeFileSync(output, JSON.stringify(api, null, 2) + "\n");
} else {
  function compare(label, before = {}, after = {}) {
    for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
      if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
        fail(label + "." + key + " changed. Review the guide and run npm run docs:generate.");
      }
    }
  }
  compare("SketchOptions", previous.shared, api.shared);
  for (const [name, info] of Object.entries(api.components)) {
    const old = previous.components?.[name];
    compare(name, old?.own, info.own);
    compare(name, { ...old, own: null }, { ...info, own: null });
  }
  for (const name of Object.keys(previous.components ?? {})) {
    if (!api.components[name]) fail(name + " removed. Run npm run docs:generate.");
  }
}
if (!process.exitCode) console.log(guides.size + " guides and " + files.size + " examples checked");
