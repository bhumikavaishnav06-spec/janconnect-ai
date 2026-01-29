import { detectIntent } from "./intentDetector";
import { recommendSchemes } from "./schemeRecommender";

export function runAI(inputText = "") {
  const userProfile = JSON.parse(localStorage.getItem("userProfile"));

  const intents = detectIntent(inputText, userProfile);
  const schemes = recommendSchemes(intents);

  return { intents, schemes };
}
