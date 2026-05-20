export type Trait =
  | "logic"
  | "creativity"
  | "curiosity"
  | "persistence"
  | "visualThinking"
  | "systemsThinking"
  | "analytics"
  | "communication";

export type Domain =
  | "AI/ML"
  | "Cybersecurity"
  | "Data Science"
  | "Web Development"
  | "UI/UX"
  | "DevOps";

export type ScoreMap<T extends string> = Partial<Record<T, number>>;

export type QuestionOption = {
  id: string;
  label: string;
  vibe: string;
  traits: ScoreMap<Trait>;
  domains: ScoreMap<Domain>;
};

export type Question = {
  id: string;
  prompt: string;
  whisper: string;
  options: QuestionOption[];
};

export const traits: Trait[] = [
  "logic",
  "creativity",
  "curiosity",
  "persistence",
  "visualThinking",
  "systemsThinking",
  "analytics",
  "communication"
];

export const domains: Domain[] = [
  "AI/ML",
  "Cybersecurity",
  "Data Science",
  "Web Development",
  "UI/UX",
  "DevOps"
];

export const questions: Question[] = [
  {
    id: "spark",
    prompt: "What sounds more exciting on a random Tuesday night?",
    whisper: "No pressure. Pick the thing your brain would secretly open 18 tabs about.",
    options: [
      {
        id: "teach-machines",
        label: "Teaching a machine to recognize patterns",
        vibe: "curious mind, future energy",
        traits: { logic: 2, curiosity: 3, analytics: 2 },
        domains: { "AI/ML": 5, "Data Science": 2 }
      },
      {
        id: "break-secure",
        label: "Finding how a system could be hacked",
        vibe: "detective mode activated",
        traits: { logic: 3, persistence: 2, systemsThinking: 3 },
        domains: { Cybersecurity: 5, DevOps: 1 }
      },
      {
        id: "make-beautiful",
        label: "Designing something people instantly understand",
        vibe: "taste, empathy, clarity",
        traits: { creativity: 3, visualThinking: 3, communication: 2 },
        domains: { "UI/UX": 5, "Web Development": 2 }
      },
      {
        id: "ship-product",
        label: "Building a polished app people can actually use",
        vibe: "maker brain, instant dopamine",
        traits: { creativity: 2, logic: 2, communication: 1 },
        domains: { "Web Development": 5, "UI/UX": 1 }
      }
    ]
  },
  {
    id: "problems",
    prompt: "What type of problems do you enjoy solving?",
    whisper: "Imagine your brain is caffeinated, happy, and mildly unstoppable.",
    options: [
      {
        id: "messy-data",
        label: "Messy clues that need a story",
        vibe: "turn chaos into insight",
        traits: { analytics: 3, logic: 2, curiosity: 2 },
        domains: { "Data Science": 5, "AI/ML": 2 }
      },
      {
        id: "invisible-systems",
        label: "Invisible systems that must stay reliable",
        vibe: "calm under pressure",
        traits: { systemsThinking: 3, persistence: 2, logic: 2 },
        domains: { DevOps: 5, Cybersecurity: 2 }
      },
      {
        id: "human-confusion",
        label: "Human confusion that needs a better interface",
        vibe: "empathy with pixels",
        traits: { visualThinking: 3, communication: 3, creativity: 2 },
        domains: { "UI/UX": 5, "Web Development": 2 }
      },
      {
        id: "deep-puzzles",
        label: "Deep puzzles where the answer slowly clicks",
        vibe: "patient pattern hunter",
        traits: { persistence: 3, logic: 3, curiosity: 2 },
        domains: { "AI/ML": 3, Cybersecurity: 3, "Data Science": 2 }
      }
    ]
  },
  {
    id: "lifestyle",
    prompt: "What kind of life do you imagine for yourself?",
    whisper: "The career should fit the human. Revolutionary concept, apparently.",
    options: [
      {
        id: "research-frontier",
        label: "Working on futuristic ideas before they become normal",
        vibe: "frontier explorer",
        traits: { curiosity: 3, persistence: 2, logic: 2 },
        domains: { "AI/ML": 5, "Data Science": 1 }
      },
      {
        id: "creative-independence",
        label: "Creative independence, beautiful work, visible impact",
        vibe: "portfolio aura",
        traits: { creativity: 3, visualThinking: 2, communication: 2 },
        domains: { "UI/UX": 4, "Web Development": 3 }
      },
      {
        id: "mission-critical",
        label: "Being the person teams trust when stakes are high",
        vibe: "quiet power",
        traits: { persistence: 3, systemsThinking: 3, logic: 1 },
        domains: { Cybersecurity: 3, DevOps: 4 }
      },
      {
        id: "strategy-data",
        label: "Helping people make smarter decisions with evidence",
        vibe: "signal over noise",
        traits: { analytics: 3, communication: 2, logic: 2 },
        domains: { "Data Science": 5, "AI/ML": 1 }
      }
    ]
  },
  {
    id: "rabbit-hole",
    prompt: "Which YouTube rabbit hole traps you the most?",
    whisper: "This is science. Very cinematic science.",
    options: [
      {
        id: "ai-demos",
        label: "AI demos, future tools, robots learning weird things",
        vibe: "future shock, in a good way",
        traits: { curiosity: 3, logic: 1, analytics: 1 },
        domains: { "AI/ML": 5 }
      },
      {
        id: "crime-hacks",
        label: "Digital heists, scams, privacy, ethical hacking",
        vibe: "threat radar online",
        traits: { systemsThinking: 2, persistence: 2, logic: 2 },
        domains: { Cybersecurity: 5 }
      },
      {
        id: "startup-builds",
        label: "People building apps, SaaS ideas, product makeovers",
        vibe: "ship it energy",
        traits: { creativity: 2, communication: 2, visualThinking: 1 },
        domains: { "Web Development": 4, "UI/UX": 2 }
      },
      {
        id: "charts-money",
        label: "Charts, trends, economics, sports stats, rankings",
        vibe: "numbers with lore",
        traits: { analytics: 3, curiosity: 2, logic: 1 },
        domains: { "Data Science": 5 }
      }
    ]
  },
  {
    id: "drain",
    prompt: "What drains you the fastest?",
    whisper: "Knowing your anti-vibe is underrated career intelligence.",
    options: [
      {
        id: "vague-feedback",
        label: "Vague feedback with no clear reason",
        vibe: "needs signal",
        traits: { logic: 2, analytics: 2 },
        domains: { "Data Science": 2, DevOps: 1 }
      },
      {
        id: "repetitive-ui",
        label: "Pixel-perfect repetition with no meaning",
        vibe: "needs purpose",
        traits: { creativity: 2, curiosity: 2 },
        domains: { "AI/ML": 2, Cybersecurity: 1 }
      },
      {
        id: "unreliable-chaos",
        label: "Chaotic systems nobody documented",
        vibe: "wants architecture",
        traits: { systemsThinking: 3, persistence: 1 },
        domains: { DevOps: 3, Cybersecurity: 2 }
      },
      {
        id: "solo-cave",
        label: "Working alone forever with no human context",
        vibe: "needs people in the loop",
        traits: { communication: 3, visualThinking: 1 },
        domains: { "UI/UX": 3, "Web Development": 2 }
      }
    ]
  },
  {
    id: "superpower",
    prompt: "Your friends would probably say your hidden superpower is...",
    whisper: "Pick the one that feels annoyingly accurate.",
    options: [
      {
        id: "spot-patterns",
        label: "Spotting patterns before others notice them",
        vibe: "pattern radar",
        traits: { analytics: 3, curiosity: 2 },
        domains: { "AI/ML": 3, "Data Science": 4 }
      },
      {
        id: "explain-clearly",
        label: "Explaining confusing stuff without making people feel dumb",
        vibe: "mentor aura",
        traits: { communication: 3, creativity: 1, visualThinking: 1 },
        domains: { "UI/UX": 3, "Web Development": 2, "Data Science": 1 }
      },
      {
        id: "never-drop",
        label: "Not dropping a problem until it finally cracks",
        vibe: "locked in",
        traits: { persistence: 3, logic: 2 },
        domains: { Cybersecurity: 3, "AI/ML": 2, DevOps: 2 }
      },
      {
        id: "connect-parts",
        label: "Understanding how all the moving parts connect",
        vibe: "systems brain",
        traits: { systemsThinking: 3, logic: 2 },
        domains: { DevOps: 4, Cybersecurity: 2, "Web Development": 1 }
      }
    ]
  },
  {
    id: "team-role",
    prompt: "In a group project, which role do you naturally become?",
    whisper: "Not the official role. The role your nervous system chooses.",
    options: [
      {
        id: "idea-prototyper",
        label: "The one who turns vague ideas into a working prototype",
        vibe: "build first, refine fast",
        traits: { creativity: 2, logic: 2, communication: 1 },
        domains: { "Web Development": 4, "UI/UX": 2, "AI/ML": 1 }
      },
      {
        id: "risk-checker",
        label: "The one who asks, 'Wait, what could go wrong?'",
        vibe: "protective strategist",
        traits: { systemsThinking: 3, logic: 2, persistence: 1 },
        domains: { Cybersecurity: 4, DevOps: 2 }
      },
      {
        id: "data-decider",
        label: "The one who wants evidence before choosing a direction",
        vibe: "receipts only",
        traits: { analytics: 3, logic: 2, communication: 1 },
        domains: { "Data Science": 5, "AI/ML": 1 }
      },
      {
        id: "experience-polisher",
        label: "The one who notices the flow feels confusing",
        vibe: "human radar",
        traits: { visualThinking: 3, communication: 2, creativity: 2 },
        domains: { "UI/UX": 5, "Web Development": 1 }
      }
    ]
  },
  {
    id: "feedback-style",
    prompt: "Which feedback would make you feel most alive?",
    whisper: "Imagine someone says this after using your work.",
    options: [
      {
        id: "it-predicted",
        label: "This predicted exactly what I needed",
        vibe: "intelligence unlocked",
        traits: { analytics: 2, curiosity: 2, logic: 1 },
        domains: { "AI/ML": 4, "Data Science": 2 }
      },
      {
        id: "it-feels-easy",
        label: "This feels so easy I did not need instructions",
        vibe: "invisible design win",
        traits: { visualThinking: 3, communication: 2, creativity: 1 },
        domains: { "UI/UX": 4, "Web Development": 2 }
      },
      {
        id: "it-never-breaks",
        label: "This thing is fast, stable, and never breaks",
        vibe: "reliability flex",
        traits: { systemsThinking: 3, persistence: 2, logic: 1 },
        domains: { DevOps: 5, "Web Development": 1 }
      },
      {
        id: "it-stopped-attack",
        label: "This caught a threat before it became a problem",
        vibe: "guardian mode",
        traits: { persistence: 2, systemsThinking: 2, logic: 2 },
        domains: { Cybersecurity: 5 }
      }
    ]
  },
  {
    id: "learning-mode",
    prompt: "How do you prefer learning something difficult?",
    whisper: "The answer says a lot about your future workflow.",
    options: [
      {
        id: "math-first",
        label: "Understand the theory, then build from first principles",
        vibe: "deep roots",
        traits: { logic: 3, curiosity: 2, persistence: 2 },
        domains: { "AI/ML": 3, "Data Science": 2, Cybersecurity: 1 }
      },
      {
        id: "project-first",
        label: "Build a project, break it, then learn what I need",
        vibe: "chaotic but effective",
        traits: { creativity: 2, persistence: 2, logic: 1 },
        domains: { "Web Development": 4, DevOps: 2 }
      },
      {
        id: "case-study",
        label: "Study real examples and reverse-engineer why they work",
        vibe: "pattern collector",
        traits: { visualThinking: 2, analytics: 2, communication: 1 },
        domains: { "UI/UX": 3, "Data Science": 2 }
      },
      {
        id: "lab-practice",
        label: "Practice in labs until the instincts become automatic",
        vibe: "training arc",
        traits: { persistence: 3, systemsThinking: 2, logic: 1 },
        domains: { Cybersecurity: 3, DevOps: 3 }
      }
    ]
  },
  {
    id: "dream-impact",
    prompt: "What impact do you secretly want your work to have?",
    whisper: "Be honest. Main character mode is allowed.",
    options: [
      {
        id: "amplify-people",
        label: "Help people think, create, or learn faster",
        vibe: "human potential",
        traits: { curiosity: 2, communication: 2, creativity: 1 },
        domains: { "AI/ML": 4, "Web Development": 1, "UI/UX": 1 }
      },
      {
        id: "make-safe",
        label: "Protect people, money, privacy, and trust",
        vibe: "digital shield",
        traits: { persistence: 2, systemsThinking: 2, logic: 2 },
        domains: { Cybersecurity: 5, DevOps: 1 }
      },
      {
        id: "make-decisions",
        label: "Help teams stop guessing and make smarter decisions",
        vibe: "clarity dealer",
        traits: { analytics: 3, communication: 2, logic: 1 },
        domains: { "Data Science": 5 }
      },
      {
        id: "make-products",
        label: "Create products that people love opening every day",
        vibe: "product glow",
        traits: { creativity: 2, visualThinking: 2, communication: 2 },
        domains: { "Web Development": 3, "UI/UX": 3 }
      }
    ]
  },
  {
    id: "work-rhythm",
    prompt: "Which work rhythm sounds most like you?",
    whisper: "Every domain has a different tempo.",
    options: [
      {
        id: "experiments",
        label: "Long experiments, small breakthroughs, big satisfaction",
        vibe: "slow-burn genius",
        traits: { persistence: 3, curiosity: 2, analytics: 1 },
        domains: { "AI/ML": 4, "Data Science": 2 }
      },
      {
        id: "sprints",
        label: "Fast cycles where I can see the product improving",
        vibe: "visible progress",
        traits: { creativity: 2, communication: 1, logic: 1 },
        domains: { "Web Development": 4, "UI/UX": 2 }
      },
      {
        id: "incidents",
        label: "High-focus moments where calm thinking matters",
        vibe: "pressure compatible",
        traits: { persistence: 2, systemsThinking: 3, logic: 1 },
        domains: { DevOps: 3, Cybersecurity: 3 }
      },
      {
        id: "research-critique",
        label: "Research, critique, iterate, then make it elegant",
        vibe: "taste plus empathy",
        traits: { visualThinking: 3, communication: 2, creativity: 2 },
        domains: { "UI/UX": 5 }
      }
    ]
  },
  {
    id: "favorite-output",
    prompt: "At the end of a project, what would you be proudest to show?",
    whisper: "Your portfolio is basically your personality with a deploy button.",
    options: [
      {
        id: "model-demo",
        label: "A smart model demo that feels almost magical",
        vibe: "future artifact",
        traits: { logic: 2, curiosity: 3, analytics: 1 },
        domains: { "AI/ML": 5 }
      },
      {
        id: "security-report",
        label: "A clean security report with proof and fixes",
        vibe: "professional investigator",
        traits: { logic: 2, persistence: 3, communication: 1 },
        domains: { Cybersecurity: 5 }
      },
      {
        id: "insight-dashboard",
        label: "A dashboard that explains what is really happening",
        vibe: "data storyteller",
        traits: { analytics: 3, communication: 2, visualThinking: 1 },
        domains: { "Data Science": 5 }
      },
      {
        id: "complete-product",
        label: "A complete app with slick UI and real users",
        vibe: "launch energy",
        traits: { creativity: 2, logic: 2, visualThinking: 1 },
        domains: { "Web Development": 4, "UI/UX": 2 }
      }
    ]
  },
  {
    id: "annoying-bug",
    prompt: "A bug refuses to die. What is your instinct?",
    whisper: "This one quietly exposes your debugging soul.",
    options: [
      {
        id: "trace-logs",
        label: "Trace logs and system behavior until the pattern appears",
        vibe: "observability brain",
        traits: { systemsThinking: 3, persistence: 2, logic: 1 },
        domains: { DevOps: 4, Cybersecurity: 1 }
      },
      {
        id: "minimal-repro",
        label: "Create a tiny reproduction and isolate the cause",
        vibe: "clean logic",
        traits: { logic: 3, persistence: 2 },
        domains: { "Web Development": 3, "AI/ML": 1, Cybersecurity: 1 }
      },
      {
        id: "ask-user",
        label: "Watch how the user hits the problem in real life",
        vibe: "context hunter",
        traits: { communication: 3, visualThinking: 2, curiosity: 1 },
        domains: { "UI/UX": 4, "Web Development": 1 }
      },
      {
        id: "inspect-data",
        label: "Check if the data itself is messy or misleading",
        vibe: "data skeptic",
        traits: { analytics: 3, logic: 2, curiosity: 1 },
        domains: { "Data Science": 4, "AI/ML": 2 }
      }
    ]
  },
  {
    id: "environment",
    prompt: "Which environment would keep you motivated for months?",
    whisper: "Skill fit matters. Environment fit matters too.",
    options: [
      {
        id: "research-lab",
        label: "A lab-like team exploring new models and experiments",
        vibe: "frontier mode",
        traits: { curiosity: 3, persistence: 2, logic: 1 },
        domains: { "AI/ML": 5 }
      },
      {
        id: "product-studio",
        label: "A product studio where design and engineering move fast",
        vibe: "creative shipping",
        traits: { creativity: 2, communication: 2, visualThinking: 2 },
        domains: { "Web Development": 3, "UI/UX": 3 }
      },
      {
        id: "data-strategy",
        label: "A strategy team using data to decide what happens next",
        vibe: "boardroom brain",
        traits: { analytics: 3, communication: 2, logic: 1 },
        domains: { "Data Science": 5 }
      },
      {
        id: "platform-defense",
        label: "A platform team keeping systems secure and scalable",
        vibe: "infrastructure guardian",
        traits: { systemsThinking: 3, persistence: 2, logic: 1 },
        domains: { DevOps: 3, Cybersecurity: 3 }
      }
    ]
  },
  {
    id: "tool-aesthetic",
    prompt: "Which tool aesthetic pulls you in first?",
    whisper: "Tiny preference, surprisingly useful signal.",
    options: [
      {
        id: "notebooks",
        label: "Python notebooks, charts, predictions, experiments",
        vibe: "lab desk energy",
        traits: { analytics: 2, curiosity: 2, logic: 1 },
        domains: { "Data Science": 3, "AI/ML": 3 }
      },
      {
        id: "terminal",
        label: "Terminal windows, servers, deploys, monitoring graphs",
        vibe: "control room energy",
        traits: { systemsThinking: 3, persistence: 1 },
        domains: { DevOps: 5 }
      },
      {
        id: "proxy",
        label: "Network requests, payloads, hidden endpoints, auth flows",
        vibe: "digital detective",
        traits: { logic: 2, systemsThinking: 2, persistence: 1 },
        domains: { Cybersecurity: 5 }
      },
      {
        id: "canvas",
        label: "Canvases, components, colors, motion, prototypes",
        vibe: "visual composer",
        traits: { visualThinking: 3, creativity: 2, communication: 1 },
        domains: { "UI/UX": 4, "Web Development": 2 }
      }
    ]
  }
];
