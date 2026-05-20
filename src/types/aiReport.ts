export type AiReport = {
  source: "groq" | "openrouter" | "gemini" | "openai" | "local";
  mentorNote: string;
  whyThisFits: string[];
  watchOutFor: string[];
  next30Days: string[];
  projectChallenge: string;
  confidenceNote: string;
};
