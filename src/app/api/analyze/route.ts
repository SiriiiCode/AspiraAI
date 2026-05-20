import { NextResponse } from "next/server";
import { questions } from "@/data/questions";
import { scoreAnswers } from "@/utils/scoring";
import type { AiReport } from "@/types/aiReport";

type AnalyzeRequest = {
  answers?: string[];
};

const fallbackReport = (domain: string): AiReport => ({
  source: "local",
  mentorNote:
    "I can already see a strong direction from your answers. Add a Groq API key to unlock a fully generated mentor-style analysis.",
  whyThisFits: [
    `Your response pattern points toward ${domain} as the strongest fit.`,
    "Your top traits align with the way this domain solves problems.",
    "Your preferred work style matches the projects and learning rhythm of this path."
  ],
  watchOutFor: [
    "Do not chase hype alone. Build small proof-of-skill projects.",
    "Avoid collecting tutorials without shipping portfolio work.",
    "Compare your energy after building, debugging, researching, and presenting."
  ],
  next30Days: [
    "Pick one beginner-friendly project in this domain.",
    "Spend 45-60 minutes daily on foundations and practice.",
    "Publish one project note explaining what you built, broke, learned, and improved."
  ],
  projectChallenge: `Build one small ${domain} project and explain it like you are mentoring a junior student.`,
  confidenceNote:
    "This is a strong starting recommendation, not a life sentence. Your best path becomes clearer as you build real things."
});

const reportSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "source",
    "mentorNote",
    "whyThisFits",
    "watchOutFor",
    "next30Days",
    "projectChallenge",
    "confidenceNote"
  ],
  properties: {
    source: { type: "string", enum: ["groq", "openrouter", "gemini", "openai"] },
    mentorNote: { type: "string" },
    whyThisFits: {
      type: "array",
      minItems: 3,
      maxItems: 3,
      items: { type: "string" }
    },
    watchOutFor: {
      type: "array",
      minItems: 3,
      maxItems: 3,
      items: { type: "string" }
    },
    next30Days: {
      type: "array",
      minItems: 3,
      maxItems: 3,
      items: { type: "string" }
    },
    projectChallenge: { type: "string" },
    confidenceNote: { type: "string" }
  }
};

function getSelectedAnswers(answerIds: string[]) {
  return questions.flatMap((question) => {
    const selected = question.options.find((option) => answerIds.includes(option.id));

    if (!selected) {
      return [];
    }

    return {
      question: question.prompt,
      answer: selected.label,
      signal: selected.vibe
    };
  });
}

function extractOutputText(payload: unknown): string {
  if (!payload || typeof payload !== "object") {
    return "";
  }

  const response = payload as {
    output_text?: string;
    output?: Array<{
      content?: Array<{
        text?: string;
        type?: string;
      }>;
    }>;
  };

  if (response.output_text) {
    return response.output_text;
  }

  return (
    response.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text ?? "")
      .join("\n")
      .trim() ?? ""
  );
}

function extractGeminiText(payload: unknown): string {
  if (!payload || typeof payload !== "object") {
    return "";
  }

  const response = payload as {
    candidates?: Array<{
      content?: {
        parts?: Array<{
          text?: string;
        }>;
      };
    }>;
  };

  return (
    response.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("\n")
      .trim() ?? ""
  );
}

function extractOpenRouterText(payload: unknown): string {
  if (!payload || typeof payload !== "object") {
    return "";
  }

  const response = payload as {
    choices?: Array<{
      message?: {
        content?: string;
      };
    }>;
  };

  return response.choices?.[0]?.message?.content?.trim() ?? "";
}

function extractChatCompletionText(payload: unknown): string {
  if (!payload || typeof payload !== "object") {
    return "";
  }

  const response = payload as {
    choices?: Array<{
      message?: {
        content?: string;
      };
    }>;
  };

  return response.choices?.[0]?.message?.content?.trim() ?? "";
}

function parseJsonReport(text: string): AiReport {
  try {
    return JSON.parse(text) as AiReport;
  } catch {
    const fencedMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fencedMatch?.[1] ?? text.match(/\{[\s\S]*\}/)?.[0] ?? text;

    return JSON.parse(candidate) as AiReport;
  }
}

function createMentorPrompt(result: ReturnType<typeof scoreAnswers>, selectedAnswers: ReturnType<typeof getSelectedAnswers>) {
  return {
    app: "AspiraAI",
    task:
      "Generate a concise, emotionally intelligent AI mentor report for a computer science student choosing a tech specialization.",
    result: {
      recommendedDomain: result.domain,
      compatibility: result.compatibility,
      topTraits: result.topTraits,
      domainScores: result.domainScores,
      traitScores: result.traitScores
    },
    selectedAnswers,
    instructions: [
      "Keep the tone Gen-Z friendly, warm, cinematic, and practical.",
      "Do not overpromise salary or guarantee jobs.",
      "Make the advice feel personalized to the selected answers.",
      "Return only valid JSON that matches the schema.",
      "Set source to the provider name used for the response."
    ]
  };
}

async function callGemini(prompt: ReturnType<typeof createMentorPrompt>): Promise<AiReport | null> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return null;
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `You are Aspira, an AI career mentor for CS students. Generate the JSON report for this input:\n${JSON.stringify(
                  prompt
                )}`
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: reportSchema,
          temperature: 0.7,
          maxOutputTokens: 900
        }
      })
    }
  );

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  const outputText = extractGeminiText(payload);
  const report = parseJsonReport(outputText);

  return {
    ...report,
    source: "gemini"
  };
}

async function callOpenRouter(prompt: ReturnType<typeof createMentorPrompt>): Promise<AiReport | null> {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return null;
  }

  const preferredModel = process.env.OPENROUTER_MODEL || "openai/gpt-oss-20b:free";
  const fallbackModels = [
    "openai/gpt-oss-20b:free",
    "z-ai/glm-4.5-air:free",
    "deepseek/deepseek-v4-flash:free",
    "google/gemma-4-26b-a4b-it:free",
    "minimax/minimax-m2.5:free"
  ];
  const models = [preferredModel, ...fallbackModels.filter((model) => model !== preferredModel)];
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    "HTTP-Referer": process.env.OPENROUTER_SITE_URL || "http://localhost:3000",
    "X-Title": process.env.OPENROUTER_APP_NAME || "AspiraAI"
  };
  const messages = [
    {
      role: "system",
      content:
        "You are Aspira, an AI career mentor for CS students. Return only valid JSON. No markdown. No commentary outside JSON."
    },
    {
      role: "user",
      content: JSON.stringify(prompt)
    }
  ];

  for (const model of models) {
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        model,
        messages: [
          messages[0],
          {
            role: "user",
            content: `${JSON.stringify(prompt)}\n\nReturn exactly this JSON shape with source set to "openrouter": {"source":"openrouter","mentorNote":"string","whyThisFits":["string","string","string"],"watchOutFor":["string","string","string"],"next30Days":["string","string","string"],"projectChallenge":"string","confidenceNote":"string"}`
          }
        ],
        temperature: 0.7,
        max_tokens: 900
      })
    });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`OpenRouter model ${model} failed: ${response.status} ${errorText.slice(0, 300)}`);
        continue;
      }

      const payload = await response.json();
      const outputText = extractOpenRouterText(payload);
      const report = parseJsonReport(outputText);

      return {
        ...report,
        source: "openrouter"
      };
    } catch (error) {
      console.error(`OpenRouter model ${model} threw:`, error);
      continue;
    }
  }

  return null;
}

async function callGroq(prompt: ReturnType<typeof createMentorPrompt>): Promise<AiReport | null> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey || apiKey.includes("your_")) {
    return null;
  }

  const model = process.env.GROQ_MODEL || "llama-3.1-8b-instant";
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "system",
          content:
            "You are Aspira, an AI career mentor for CS students. Return only valid JSON. No markdown. No commentary outside JSON."
        },
        {
          role: "user",
          content: `${JSON.stringify(prompt)}\n\nReturn exactly this JSON shape with source set to "groq": {"source":"groq","mentorNote":"string","whyThisFits":["string","string","string"],"watchOutFor":["string","string","string"],"next30Days":["string","string","string"],"projectChallenge":"string","confidenceNote":"string"}`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 900
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Groq model ${model} failed: ${response.status} ${errorText.slice(0, 300)}`);
    return null;
  }

  const payload = await response.json();
  const outputText = extractChatCompletionText(payload);
  const report = parseJsonReport(outputText);

  return {
    ...report,
    source: "groq"
  };
}

async function callOpenAI(prompt: ReturnType<typeof createMentorPrompt>): Promise<AiReport | null> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  const model = process.env.OPENAI_MODEL || "gpt-5-mini";
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "developer",
          content:
            "You are Aspira, an AI career mentor for CS students. You combine emotional intelligence with practical career guidance."
        },
        {
          role: "user",
          content: JSON.stringify(prompt)
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: "aspira_ai_report",
          strict: true,
          schema: reportSchema
        }
      },
      max_output_tokens: 900
    })
  });

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  const outputText = extractOutputText(payload);
  const report = parseJsonReport(outputText);

  return {
    ...report,
    source: "openai"
  };
}

export async function POST(request: Request) {
  const body = (await request.json()) as AnalyzeRequest;
  const answers = Array.isArray(body.answers) ? body.answers : [];
  const result = scoreAnswers(answers);
  const selectedAnswers = getSelectedAnswers(answers);
  const prompt = createMentorPrompt(result, selectedAnswers);
  const provider = process.env.AI_PROVIDER || "groq";

  try {
    const aiReport =
      provider === "groq"
        ? await callGroq(prompt)
        : provider === "openai"
        ? await callOpenAI(prompt)
        : provider === "gemini"
          ? await callGemini(prompt)
          : await callOpenRouter(prompt);

    return NextResponse.json(aiReport ?? fallbackReport(result.domain));
  } catch {
    return NextResponse.json(fallbackReport(result.domain), { status: 200 });
  }
}
