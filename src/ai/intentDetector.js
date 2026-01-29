function normalize(text) {
  return text
    .toLowerCase()
    .replace(/students/g, "student")
    .replace(/girls/g, "girl")
    .replace(/women/g, "woman")
    .trim();
}

export function detectIntent(inputText, userProfile) {
  const text = normalize(inputText || "");
  let intents = new Set();

  if (text.includes("student") || text.includes("education")) {
    intents.add("education");
  }

  if (text.includes("woman") || userProfile?.gender === "female") {
    intents.add("women");
  }

  if (text.includes("senior")) intents.add("senior");
  if (text.includes("farmer")) intents.add("farmer");
  if (text.includes("health")) intents.add("health");

  return Array.from(intents);
}
