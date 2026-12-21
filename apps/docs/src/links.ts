import {
  homepage,
  repository,
  version,
} from "../../../packages/scribble-elements/package.json";

export { homepage as website, version };
export const github = (
  import.meta.env.VITE_GITHUB_URL?.trim() || repository.url
)
  .replace(/^git\+/, "")
  .replace(/\/$/, "")
  .replace(/\.git$/, "");
