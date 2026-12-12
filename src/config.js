// ============================================================
//  config.js — Edit YOUR info here. Don't touch app.js!
// ============================================================

export const CONFIG = {

  // ---------- Personal Info ----------
  name: "Abdul Rahoof",
  title: "AI Full Stack Developer & Cybersecurity",
  tagline: "Building Intelligent & Secure Web Experiences.",
  bio: [
    "Hi, I'm Abdul Rahoof. I'm a second-year BCA student focused on AI full-stack development and cybersecurity. I spend my time building intelligent web applications with React, Java, and JavaScript, while sharpening my security skills on TryHackMe. A few real-world projects have been set up recently, like a bakery billing system and an online store. The main goal is to help local shops and schools go digital with modern, secure solutions. Right now, I'm open to freelance work to keep building those solutions. When I'm not coding, I'm usually reading self-improvement books."
  ],
  heroDesc: "I build intelligent, secure, and responsive web apps that solve real-world problems. AI Full Stack Developer & Cybersecurity learner from Tamil Nadu.",
  badge: "Open to Freelancing & Collaborations",
  photo: "images/rahoof.jpg",
  photo2: "images/about.jpg",

  // ---------- Contact ----------
  contact: {
    email: "rahoof.codes@gmail.com",
    github: "https://github.com/Rahoof-Codes",
    linkedin: "https://www.linkedin.com/in/abdul-rahoof-25a1983b6",
    githubUsername: "Rahoof-Codes",
    linkedinName: "Abdul Rahoof",
    tryhackme: "https://tryhackme.com/p/RootAccess.",
    tryhackmeId: "RootAccess.",
  },

  // ---------- Education ----------
  education: {
    college: "Government Arts and Science College, Oddanchathram",
    degree: "Bachelor of Computer Applications (BCA) — Currently Pursuing",
    focus: "AI Full-Stack Web Development, Cybersecurity & Practical Applications",
  },

  // ---------- Skills ----------
  skills: [
    {
      title: "AI Full Stack Development",
      icon: "🤖",
      tags: ["React.js", "Next.js", "Node.js", "JavaScript (ES6+)", "HTML5 & CSS3", "AI / LLM APIs"],
      highlight: false,
      learning: false,
    },
    {
      title: "Cybersecurity",
      icon: "🛡️",
      tags: ["TryHackMe (RootAccess.)", "Web App Security", "Network Fundamentals", "Linux", "CTF Challenges"],
      highlight: false,
      learning: false,
    },
    {
      title: "Backend & Tools",
      icon: "🛠️",
      tags: ["PostgreSQL", "Supabase", "Git & GitHub", "Vercel", "VS Code"],
      highlight: false,
      learning: false,
    },
    {
      title: "Currently Exploring",
      icon: "🚀",
      tags: ["Penetration Testing", "Local LLMs (Gemma / Ollama)", "Secure Architecture", "React Native"],
      highlight: true,
      learning: true,
    },
  ],

  // ---------- Projects ----------
  projects: [
    {
      num: "01",
      title: "ClientOS — Enterprise CRM",
      category: "fullstack",
      categoryLabel: "Full Stack",
      desc: "A private full-stack Client Management System built with React, Tailwind CSS 4.0, and Supabase. Features role-based access for Admin and Staff, dual client billing cycles (Monthly & One-Time), live revenue tracking, outstanding balance calculations, and CSV export.",
      tech: ["React", "Tailwind CSS 4", "Supabase", "PostgreSQL", "Auth"],
      live: "https://client-management-system-kohl-six.vercel.app",
      code: "https://github.com/Rahoof-Codes/Client-Management-System",
      image: "images/crm.jpg",
      character: "🗂️",
      highlights: [
        "Multi-role security with granular Admin vs Staff permissions",
        "Live financial ledger calculating outstanding balances in real-time",
        "One-click CSV export engine for accounting and client billing",
      ],
    },
    {
      num: "02",
      title: "J.A.R.V.I.S — Private Voice AI",
      category: "ai",
      categoryLabel: "AI & ML",
      desc: "A self-hosted, offline AI assistant running Gemma 4 (4B parameters) locally. Features low-latency voice I/O with Faster-Whisper & Piper TTS, an ultra-lightweight mobile interface under 50MB, and a fully auth-protected VPS backend. Zero cloud dependency, 100% privacy.",
      tech: ["Ollama", "Gemma 4", "Faster-Whisper", "Piper TTS", "Python", "React Native"],
      live: "",
      code: "https://github.com/Rahoof-Codes/JARVIS",
      image: "images/jarvis.jpg",
      character: "🤖",
      completed: true,
      highlights: [
        "100% on-device local execution with zero third-party telemetry",
        "Real-time voice synthesis and STT turnaround under 800ms",
        "Lightweight React Native mobile frontend (<50MB APK)",
      ],
    },
    {
      num: "03",
      title: "Modern-Mart Textile",
      category: "frontend",
      categoryLabel: "E-Commerce",
      desc: "Serverless e-commerce web platform for a textile brand — sleek, mobile-optimized catalog, dynamic inventory showcase, and seamless one-tap WhatsApp checkout and order redirection.",
      tech: ["HTML5", "CSS3", "JavaScript", "WhatsApp API", "Serverless"],
      live: "https://modern-martin.vercel.app/",
      code: "https://github.com/Rahoof-Codes/Modern-Mart",
      image: "images/mart.jpg",
      character: "🧑‍💼",
      highlights: [
        "Instant zero-friction checkout redirected straight to WhatsApp",
        "Lightweight, responsive mobile-first catalog UI",
        "Fluid catalog filtering by apparel category",
      ],
    },
    {
      num: "04",
      title: "Tea Hub Billing POS App",
      category: "tools",
      categoryLabel: "Tools & POS",
      desc: "A fast, offline-first Point-of-Sale (POS) and billing web app tailored to fast-paced food counters. Tracks daily transactions, item inventory, and real-time revenue analytics with zero external server latency. [ Username: admin ; Password: admin1234 ].",
      tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "POS"],
      live: "https://rahoof-codes.github.io/tea-hub-billing-app/",
      code: "https://github.com/Rahoof-Codes/tea-hub-billing-app",
      image: "images/bill.jpg",
      character: "🧾",
      highlights: [
        "Works seamlessly offline using browser LocalStorage caching",
        "Automatic receipt generation with tax and total calculation",
        "Pre-configured demo access: [admin / admin1234]",
      ],
    },
    {
      num: "05",
      title: "Empire Construction",
      category: "frontend",
      categoryLabel: "Frontend",
      desc: "Modern corporate website template designed for heavy construction, architecture, and infrastructure firms featuring project galleries, service breakdowns, and lead capture forms.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
      live: "https://empire-construction-ten.vercel.app/",
      code: "https://github.com/Rahoof-Codes/empire-construction",
      image: "images/construct.jpg",
      character: "👷",
      highlights: [
        "Polished commercial layout with responsive project showcase",
        "Optimized layout, swift page transitions, and contact pipeline",
      ],
    },
    {
      num: "06",
      title: "Solo Levelling — Fitness Quest System",
      category: "tools",
      categoryLabel: "Fitness & Tools",
      desc: "A gamified real-world fitness and training application inspired by the Solo Leveling Hunter Quest System. Users level up their physical stats (Strength, Agility, Stamina) by completing daily workout quests (Push-ups, Sit-ups, Squats, and Running) with real-time quest progress, streak tracking, and rank progression.",
      tech: ["React / React Native", "JavaScript", "Tailwind CSS", "Fitness Tracker", "Gamification"],
      live: "https://github.com/Rahoof-Codes/solo-levelling-system/releases",
      liveLabel: "Download App",
      code: "https://github.com/Rahoof-Codes/solo-levelling-system",
      image: "images/solo-fitness.jpg",
      character: "🏋️‍♂️",
      highlights: [
        "Daily Fitness Quest Engine: Tracks push-ups, squats, sit-ups, and running distance with streak records",
        "Hunter RPG Stat Progression: Converts physical workout milestones into Strength, Agility, and Stamina points",
        "Holographic Hunter HUD: Cyber-blue quest interface with real-time stamina metrics and workout timers",
      ],
    },
  ],

  // ---------- What I'm Building (WIP) ----------
  wip: {
    name: "Multi-Agent AI Research Platform",
    tagline: "4-Agent LangGraph Pipeline · AWS Bedrock Guardrails · PyRIT Red-Teaming",
    description: "A production-grade autonomous research platform where a 4-agent LangGraph pipeline (Search → Summarize → Write → Verify) processes any complex topic end-to-end. Every prompt and generated response passes through AWS Bedrock Guardrails, a TensorZero LLM gateway with GPT-4o/Groq fallback, and a three-tier memory architecture.",
    status: "Active Development",
    progress: 58,
    image: "images/ai-research-platform.jpg",
    steps: ["LangGraph", "Bedrock Guardrails", "3-Tier Memory", "PyRIT Red Team", "Cloud Deploy"],
    features: [
      { icon: "🤖", title: "4-Agent LangGraph Pipeline", desc: "Autonomous workflow: Search → Summarize → Write → Verify with structured Pydantic schema validation." },
      { icon: "🛡️", title: "AWS Bedrock Guardrails",    desc: "Real-time content moderation, PII redaction, prompt injection defense, and policy enforcement on AWS." },
      { icon: "🧱", title: "3-Tier Memory Architecture", desc: "Redis STM for session continuity, pgvector LTM for semantic recall, and semantic caching for fast responses." },
      { icon: "🔥", title: "PyRIT Red Team Suite",       desc: "Continuous automated adversarial stress testing against jailbreaks, XPIA, and crescendo injection vectors." },
    ],
    tech: ["LangGraph", "LangSmith", "AWS Bedrock", "TensorZero", "GPT-4o", "Groq", "Redis", "pgvector", "PyRIT", "Terraform", "GitHub Actions"],
    github: "https://github.com/Rahoof-Codes",
  },
};
