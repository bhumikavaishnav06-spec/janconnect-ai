import schemes from "../data/schemesData";

export function recommendSchemes(intents) {
  if (!intents || intents.length === 0) return [];

  return schemes.filter((scheme) =>
    scheme.tags.some(tag => intents.includes(tag))
  );
}
