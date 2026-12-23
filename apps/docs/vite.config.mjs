import { defineConfig, transformWithEsbuild } from "vite";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
const guides = fileURLToPath(
  new URL("../../packages/scribble-elements/guides/", import.meta.url),
);
export default defineConfig({
  plugins: [
    {
      name: "scribble-guide-examples",
      enforce: "pre",
      async load(id) {
        const match = id.match(
          /\/packages\/scribble-elements\/guides\/(\w+\.md)\?demo(?:&|$)/,
        );
        if (!match) return;
        const file = resolve(guides, match[1]);
        this.addWatchFile(file);
        const markdown = await readFile(file, "utf8");
        const example = markdown.match(/^```tsx\s+([\s\S]*?)^```/m)?.[1];
        if (!example) this.error("Missing guide example in " + file);
        return transformWithEsbuild(example, file, {
          loader: "tsx",
          jsx: "automatic",
        });
      },
    },
  ],
});
