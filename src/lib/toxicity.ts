// Mock toxicity prediction (simulates a backend ML model)
// In production, replace with axios.post("/predict", { text })

const toxicPatterns: Record<string, string[]> = {
  Insult: ["stupid", "idiot", "dumb", "loser", "moron", "ugly", "pathetic", "worthless"],
  Threat: ["kill", "die", "destroy", "hurt", "attack", "murder", "fight"],
  Obscene: ["damn", "hell", "crap", "cuss", "wtf", "crap"],
  "Hate Speech": ["hate", "racist", "sexist", "bigot", "discriminate"],
};

export interface PredictionResult {
  prediction: "Toxic" | "Non-Toxic";
  category: string;
  confidence: number;
}

export async function analyzeToxicity(text: string): Promise<PredictionResult> {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

  const lower = text.toLowerCase();
  let maxCategory = "None";
  let maxScore = 0;

  for (const [category, words] of Object.entries(toxicPatterns)) {
    const matches = words.filter((w) => lower.includes(w)).length;
    const score = Math.min(matches / 2, 1) * 0.6 + (matches > 0 ? 0.3 : 0);
    if (score > maxScore) {
      maxScore = score;
      maxCategory = category;
    }
  }

  const isToxic = maxScore > 0.2;
  const confidence = isToxic
    ? 0.65 + Math.random() * 0.3
    : 0.7 + Math.random() * 0.25;

  return {
    prediction: isToxic ? "Toxic" : "Non-Toxic",
    category: isToxic ? maxCategory : "None",
    confidence: Math.round(confidence * 100) / 100,
  };
}
