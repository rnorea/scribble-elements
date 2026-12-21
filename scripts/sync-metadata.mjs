import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const { homepage, repository, version, name } = JSON.parse(
  read("packages/scribble-elements/package.json"),
);
const clone = repository.url.replace(/^git\+/, "");
const github = clone.replace(/\.git$/, "");
const playground = new URL("playground", homepage).href;

function update(path, replacements) {
  const original = read(path);
  let text = original;
  for (const [pattern, replacement] of replacements) {
    if (!pattern.test(text))
      throw new Error("Missing metadata in " + path + ": " + pattern);
    text = text.replace(pattern, replacement);
  }
  if (text !== original) writeFileSync(new URL(path, root), text);
}

update("README.md", [
  [/alt="Version v[^"]+"/, 'alt="Version v' + version + '"'],
  [
    /badge\/version-v[^"]+-505050/,
    "badge/version-v" + version.replaceAll("-", "--") + "-505050",
  ],
  [/href="[^"]+">Website</, 'href="' + homepage + '">Website<'],
  [/href="[^"]+">Playground</, 'href="' + playground + '">Playground<'],
  [
    /\[Scribble Elements\]\(https:[^)]+\)/,
    "[Scribble Elements](" + github + ")",
  ],
  [/^git clone \S+/m, "git clone " + clone],
  [
    /npm install \/path\/to\/\S+\.tgz/,
    "npm install /path/to/" + name + "-" + version + ".tgz",
  ],
]);
update("apps/docs/index.html", [
  [
    /property="og:url" content="[^"]+"/,
    'property="og:url" content="' + homepage + '"',
  ],
]);
