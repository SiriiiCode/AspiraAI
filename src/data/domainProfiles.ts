import type { Domain } from "./questions";

export type DomainProfile = {
  title: string;
  subtitle: string;
  theme: {
    from: string;
    via: string;
    to: string;
    accent: string;
    matrix?: boolean;
  };
  explanation: string;
  strengths: string[];
  hiddenSuperpower: string;
  futureSimulation: string;
  salary: {
    india: string;
    global: string;
    note: string;
  };
  roles: string[];
  companies: string[];
  resources: {
    name: string;
    type: string;
    url: string;
  }[];
  timeRequired: {
    foundation: string;
    jobReady: string;
    portfolio: string;
  };
  projects: string[];
  tools: string[];
  lifestyle: string;
  roadmap: string[];
};

export const domainProfiles: Record<Domain, DomainProfile> = {
  "AI/ML": {
    title: "AI/ML",
    subtitle: "neural networks, intelligent systems, future-facing products",
    theme: {
      from: "from-cyan-400",
      via: "via-blue-500",
      to: "to-violet-500",
      accent: "#67e8f9"
    },
    explanation:
      "You seem energized by patterns, experiments, and the feeling of teaching computers to do something that once felt impossible.",
    strengths: ["Pattern recognition", "Abstract thinking", "Curiosity-driven learning", "Patient experimentation"],
    hiddenSuperpower: "You can sit with uncertainty long enough for the signal to appear.",
    futureSimulation:
      "It is 2029. You are prototyping an AI feature that helps thousands of people learn faster, decide better, or create something they could not build alone.",
    salary: {
      india: "Entry: Rs 6-14 LPA | Mid: Rs 18-35 LPA | Senior: Rs 45 LPA+",
      global: "Entry: $90k-$140k | Mid: $150k-$230k | Senior: $250k+",
      note: "Ranges are indicative and vary heavily by city, company, skills, and portfolio strength."
    },
    roles: ["ML Engineer", "AI Engineer", "LLM App Developer", "Computer Vision Engineer", "Applied Scientist"],
    companies: ["Google", "Microsoft", "OpenAI-style AI labs", "NVIDIA", "Adobe", "Zoho", "Freshworks", "AI startups"],
    resources: [
      { name: "Machine Learning Specialization", type: "Course", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
      { name: "fast.ai Practical Deep Learning", type: "Course", url: "https://course.fast.ai/" },
      { name: "Hugging Face Learn", type: "Hands-on", url: "https://huggingface.co/learn" },
      { name: "Kaggle Learn", type: "Practice", url: "https://www.kaggle.com/learn" }
    ],
    timeRequired: {
      foundation: "3-4 months for Python, math basics, and data handling",
      jobReady: "9-15 months with consistent projects and model deployment",
      portfolio: "4-6 strong projects: prediction app, LLM assistant, CV demo, deployed API"
    },
    projects: ["AI resume screener", "Campus chatbot with RAG", "Fake news detector", "Image classifier", "LLM study planner"],
    tools: ["Python", "NumPy", "Pandas", "PyTorch", "scikit-learn", "Hugging Face", "LangChain", "Docker"],
    lifestyle:
      "Research-heavy, experiment-driven, and fast-changing. Great if you enjoy learning continuously and building with uncertainty.",
    roadmap: ["Python foundations", "Math for ML", "Data preprocessing", "Model training", "LLM projects", "MLOps basics"]
  },
  Cybersecurity: {
    title: "Cybersecurity",
    subtitle: "ethical hacking, defense, privacy, threat intelligence",
    theme: {
      from: "from-emerald-300",
      via: "via-green-500",
      to: "to-lime-300",
      accent: "#86efac",
      matrix: true
    },
    explanation:
      "You are wired to question assumptions, trace weak points, and protect systems before problems become disasters.",
    strengths: ["Adversarial thinking", "Persistence", "Calm investigation", "System awareness"],
    hiddenSuperpower: "You notice the tiny mismatch everyone else scrolls past.",
    futureSimulation:
      "It is 2029. A suspicious alert hits at 2:14 PM, and your investigation prevents a serious breach before users ever feel it.",
    salary: {
      india: "Entry: Rs 5-12 LPA | Mid: Rs 15-32 LPA | Senior: Rs 40 LPA+",
      global: "Entry: $80k-$125k | Mid: $130k-$200k | Senior: $220k+",
      note: "Security salaries jump quickly with certifications, real lab work, and incident-response experience."
    },
    roles: ["Security Analyst", "Penetration Tester", "SOC Analyst", "Cloud Security Engineer", "Application Security Engineer"],
    companies: ["Palo Alto Networks", "CrowdStrike", "Microsoft", "Amazon", "TCS Cybersecurity", "Wipro", "Fintechs", "Security startups"],
    resources: [
      { name: "TryHackMe", type: "Labs", url: "https://tryhackme.com/" },
      { name: "PortSwigger Web Security Academy", type: "Practice", url: "https://portswigger.net/web-security" },
      { name: "OverTheWire", type: "Wargames", url: "https://overthewire.org/wargames/" },
      { name: "OWASP Top 10", type: "Reference", url: "https://owasp.org/www-project-top-ten/" }
    ],
    timeRequired: {
      foundation: "2-4 months for networking, Linux, web basics, and security concepts",
      jobReady: "8-14 months with labs, CTFs, reports, and security projects",
      portfolio: "Writeups, vulnerability reports, home lab, SIEM dashboard, secure app audit"
    },
    projects: ["Password manager audit", "Mini SOC dashboard", "Web app vulnerability report", "Phishing detector", "Cloud security checklist"],
    tools: ["Linux", "Wireshark", "Burp Suite", "Nmap", "Metasploit", "Splunk", "Python", "AWS Security"],
    lifestyle:
      "Investigation-heavy and mission-critical. Great if you like puzzles, responsibility, and staying calm under pressure.",
    roadmap: ["Networking basics", "Linux fluency", "Web security", "Cryptography basics", "CTF practice", "Cloud security"]
  },
  "Data Science": {
    title: "Data Science",
    subtitle: "insights, analytics, storytelling, decision intelligence",
    theme: {
      from: "from-sky-300",
      via: "via-teal-400",
      to: "to-amber-300",
      accent: "#2dd4bf"
    },
    explanation:
      "You enjoy turning messy information into meaning, then using that meaning to help people make smarter moves.",
    strengths: ["Analytical clarity", "Storytelling with evidence", "Curious questioning", "Business intuition"],
    hiddenSuperpower: "You can make numbers feel human without making them less precise.",
    futureSimulation:
      "It is 2029. Your dashboard changes a product decision because you found the real story hiding under the obvious metric.",
    salary: {
      india: "Entry: Rs 5-11 LPA | Mid: Rs 14-28 LPA | Senior: Rs 35 LPA+",
      global: "Entry: $75k-$120k | Mid: $125k-$190k | Senior: $210k+",
      note: "Strong SQL, statistics, business thinking, and storytelling can matter as much as model knowledge."
    },
    roles: ["Data Analyst", "Data Scientist", "Product Analyst", "Business Intelligence Engineer", "Analytics Engineer"],
    companies: ["Amazon", "Flipkart", "Swiggy", "Razorpay", "Google", "Deloitte", "Mu Sigma", "Product startups"],
    resources: [
      { name: "Kaggle Learn", type: "Practice", url: "https://www.kaggle.com/learn" },
      { name: "Mode SQL Tutorial", type: "Tutorial", url: "https://mode.com/sql-tutorial/" },
      { name: "StatQuest", type: "YouTube", url: "https://www.youtube.com/@statquest" },
      { name: "Storytelling with Data", type: "Book/site", url: "https://www.storytellingwithdata.com/" }
    ],
    timeRequired: {
      foundation: "2-3 months for SQL, statistics, spreadsheets, and Python basics",
      jobReady: "6-10 months with dashboards, case studies, and end-to-end analysis",
      portfolio: "3-5 polished case studies with business questions, visuals, and recommendations"
    },
    projects: ["Netflix trend analysis", "Student placement dashboard", "E-commerce funnel analysis", "IPL stats story", "A/B test simulator"],
    tools: ["SQL", "Python", "Pandas", "Excel", "Power BI", "Tableau", "dbt", "Jupyter"],
    lifestyle:
      "Decision-focused and collaborative. Great if you enjoy finding the story behind metrics and explaining it clearly.",
    roadmap: ["Statistics", "SQL", "Python data stack", "Visualization", "Experimentation", "Machine learning basics"]
  },
  "Web Development": {
    title: "Web Development",
    subtitle: "interfaces, products, creative engineering, fast shipping",
    theme: {
      from: "from-fuchsia-400",
      via: "via-rose-400",
      to: "to-cyan-300",
      accent: "#f0abfc"
    },
    explanation:
      "You like making ideas tangible. Web development gives you the dopamine of turning a blank screen into something real and useful.",
    strengths: ["Product thinking", "Fast iteration", "Creative logic", "User empathy"],
    hiddenSuperpower: "You can bridge imagination and implementation without losing either.",
    futureSimulation:
      "It is 2029. You are launching a polished product used across phones, laptops, and teams, and the experience feels effortless.",
    salary: {
      india: "Entry: Rs 4-10 LPA | Mid: Rs 12-28 LPA | Senior: Rs 35 LPA+",
      global: "Entry: $70k-$120k | Mid: $125k-$190k | Senior: $210k+",
      note: "Portfolio quality, product sense, and frontend depth can strongly affect compensation."
    },
    roles: ["Frontend Developer", "Full-stack Developer", "Next.js Developer", "Product Engineer", "Creative Developer"],
    companies: ["Vercel-style startups", "Shopify", "Atlassian", "Zoho", "Freshworks", "BrowserStack", "SaaS startups"],
    resources: [
      { name: "MDN Web Docs", type: "Reference", url: "https://developer.mozilla.org/" },
      { name: "React Docs", type: "Docs", url: "https://react.dev/" },
      { name: "Next.js Learn", type: "Course", url: "https://nextjs.org/learn" },
      { name: "Frontend Mentor", type: "Practice", url: "https://www.frontendmentor.io/" }
    ],
    timeRequired: {
      foundation: "2-3 months for HTML, CSS, JavaScript, and Git",
      jobReady: "6-12 months with React, Next.js, APIs, databases, and deployment",
      portfolio: "4-6 production-style apps with auth, data, performance, and responsive UI"
    },
    projects: ["AI study planner", "Expense tracker", "Portfolio CMS", "Realtime chat app", "Hackathon landing + dashboard"],
    tools: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma", "Vercel"],
    lifestyle:
      "Builder-heavy and visible. Great if you like turning ideas into usable products quickly and improving them through feedback.",
    roadmap: ["HTML/CSS mastery", "TypeScript", "React and Next.js", "APIs", "Databases", "Performance and accessibility"]
  },
  "UI/UX": {
    title: "UI/UX",
    subtitle: "design systems, human behavior, product emotion",
    theme: {
      from: "from-pink-400",
      via: "via-orange-300",
      to: "to-violet-400",
      accent: "#fb7185"
    },
    explanation:
      "You notice how things feel, not just how they function. UI/UX lets you turn empathy into interfaces people trust.",
    strengths: ["Visual thinking", "Empathy", "Communication", "Taste and clarity"],
    hiddenSuperpower: "You can sense where people will hesitate before they even click.",
    futureSimulation:
      "It is 2029. Your product redesign removes friction for millions of users, and the team finally understands why the old flow felt wrong.",
    salary: {
      india: "Entry: Rs 4-9 LPA | Mid: Rs 12-25 LPA | Senior: Rs 30 LPA+",
      global: "Entry: $65k-$110k | Mid: $115k-$175k | Senior: $190k+",
      note: "Strong portfolios with clear design reasoning usually matter more than certificates alone."
    },
    roles: ["UI Designer", "UX Designer", "Product Designer", "UX Researcher", "Design Systems Designer"],
    companies: ["Figma-style design teams", "Adobe", "CRED", "Swiggy", "Razorpay", "Microsoft", "SaaS startups"],
    resources: [
      { name: "Figma Learn", type: "Course", url: "https://www.figma.com/resource-library/" },
      { name: "Nielsen Norman Group", type: "Research", url: "https://www.nngroup.com/articles/" },
      { name: "Laws of UX", type: "Reference", url: "https://lawsofux.com/" },
      { name: "Mobbin", type: "Inspiration", url: "https://mobbin.com/" }
    ],
    timeRequired: {
      foundation: "2-3 months for visual design, UX principles, and Figma",
      jobReady: "6-10 months with case studies, research, prototypes, and usability testing",
      portfolio: "3-4 deep case studies showing problem, process, tradeoffs, and final UI"
    },
    projects: ["College app redesign", "Fintech onboarding flow", "Mental health app prototype", "Design system kit", "Usability test report"],
    tools: ["Figma", "FigJam", "Maze", "Notion", "Framer", "Principle", "Miro", "Accessibility checkers"],
    lifestyle:
      "Human-centered and critique-driven. Great if you enjoy psychology, aesthetics, communication, and product thinking.",
    roadmap: ["Design principles", "User research", "Wireframing", "Figma systems", "Prototyping", "UX writing and testing"]
  },
  DevOps: {
    title: "DevOps",
    subtitle: "cloud, automation, infrastructure, reliable systems",
    theme: {
      from: "from-blue-300",
      via: "via-indigo-400",
      to: "to-emerald-300",
      accent: "#93c5fd"
    },
    explanation:
      "You are drawn to the architecture behind the magic: the pipelines, cloud systems, and reliability work that keeps products alive.",
    strengths: ["Systems thinking", "Reliability mindset", "Automation instinct", "Pressure-ready focus"],
    hiddenSuperpower: "You can make complex machinery feel calm, observable, and controlled.",
    futureSimulation:
      "It is 2029. Your infrastructure handles a sudden traffic spike smoothly while everyone else is still refreshing dashboards.",
    salary: {
      india: "Entry: Rs 5-12 LPA | Mid: Rs 16-34 LPA | Senior: Rs 45 LPA+",
      global: "Entry: $85k-$130k | Mid: $135k-$210k | Senior: $230k+",
      note: "Cloud, Kubernetes, reliability experience, and production ownership can raise salary quickly."
    },
    roles: ["DevOps Engineer", "Cloud Engineer", "Site Reliability Engineer", "Platform Engineer", "Infrastructure Engineer"],
    companies: ["AWS", "Microsoft Azure", "Google Cloud", "Netflix-style platform teams", "Zoho", "Freshworks", "Fintechs"],
    resources: [
      { name: "Kubernetes Docs", type: "Docs", url: "https://kubernetes.io/docs/home/" },
      { name: "Docker Curriculum", type: "Tutorial", url: "https://docker-curriculum.com/" },
      { name: "AWS Skill Builder", type: "Course", url: "https://skillbuilder.aws/" },
      { name: "Roadmap.sh DevOps", type: "Roadmap", url: "https://roadmap.sh/devops" }
    ],
    timeRequired: {
      foundation: "3-4 months for Linux, networking, Git, cloud basics, and scripting",
      jobReady: "8-14 months with CI/CD, Docker, cloud deployments, monitoring, and incidents",
      portfolio: "Deploy 3-4 apps with pipelines, observability, containers, and infrastructure notes"
    },
    projects: ["CI/CD pipeline", "Dockerized full-stack app", "Cloud cost monitor", "Kubernetes deployment", "Incident response playbook"],
    tools: ["Linux", "Docker", "Kubernetes", "GitHub Actions", "AWS", "Terraform", "Prometheus", "Grafana"],
    lifestyle:
      "Infrastructure-focused and responsibility-heavy. Great if you like automation, reliability, and systems that scale.",
    roadmap: ["Linux and networking", "Git and CI/CD", "Docker", "Cloud fundamentals", "Kubernetes", "Monitoring and incident response"]
  }
};
