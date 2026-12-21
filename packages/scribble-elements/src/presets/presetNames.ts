export function presetNames<Name extends string>(
  presets: Record<Name, unknown>,
) {
  const names = Object.keys(presets) as Name[];
  return Object.freeze(
    Object.fromEntries(names.map((name) => [name, name])),
  ) as {
    readonly [Key in Name]: Key;
  };
}
