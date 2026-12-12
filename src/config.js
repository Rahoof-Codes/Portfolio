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
  title: "ClientOS — CRM",
  desc: "A private full-stack Client Management System built with React, Tailwind CSS 4.0, and Supabase. Features role-based access for Admin and Staff, dual client types (Monthly & One-Time), payment tracking, outstanding balance counter, and CSV export.",
  tech: ["React", "Tailwind CSS 4", "Supabase", "PostgreSQL"],
  live: "https://client-management-system-kohl-six.vercel.app",
  code: "https://github.com/Rahoof-Codes/Client-Management-System",
  image: "images/crm.jpg",
  character: "🗂️",
},
         {
  num: "02",
  title: "Ai-Chatbot",
  desc: "A Fully functioning ai-chatbot built with gpt-120b model by open router.ai",
  tech: ["Next.js","React", "Tailwind CSS 4", "firebase", "gpt-120b"],
  live: "https://ai-chatbotin.vercel.app",
  code: "https://github.com/Rahoof-Codes/Chatbot",
  image: "images/cbot.jpg",
  character: "🤖",
},
    {
      num: "03",
      title: "Modern-Mart Textile",
      desc: "Serverless e-commerce site for a textile shop — clean UI, product catalog, and instant WhatsApp order redirection. Fully responsive & mobile-first.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      live: "https://modern-martin.vercel.app/",
      code: "https://github.com/Rahoof-Codes/Modern-Mart",
      image: "images/mart.jpg",
      character: "🧑‍💼",
    },
    {
      num: "04",
      title: "Tea Hub Billing App",
      desc: "A fast, mobile-first Point-of-Sale (POS) and billing web app designed to streamline daily transactions, track inventory, and manage revenue using a lightweight serverless backend.[ Username:admin ; Password:admin1234 ].",
      tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
      live: "https://rahoof-codes.github.io/tea-hub-billing-app/",
      code: "https://github.com/Rahoof-Codes/tea-hub-billing-app",
      image: "images/bill.jpg",
      character: "🧾",
    },
    {
      num: "05",
      title: "EMPIRE CONSTRUCTION",
      desc: "A front-end website template designed for a construction business, Empire Construction.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      live: "https://empire-construction-ten.vercel.app/",
      code: "https://github.com/Rahoof-Codes/empire-construction",
      image: "images/construct.jpg",
      character: "👷",
    },
   
    {
  num: "06",
  title: "LexDesk",
  desc: "⚖️ A full-stack advocate management suite to manage cases, hearings, billing & legal documents. Built with React, Node.js & PostgreSQL — deployed live.",
  tech: ["React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Prisma"],
  live: "https://lexdesk-cyan.vercel.app",
  code: "https://github.com/Rahoof-Codes/lexdesk",
  image: "images/lexdesk.jpg",
  character: "👨‍⚖️",
},
  ],
  

  // ---------- What I'm Building (WIP) ----------
  wip: {
    name: "J.A.R.V.I.S",
    tagline: "My own Tony Stark AI. Private. Local. Real.",
    description: "A personal AI assistant that runs offline on my machine for full privacy — no ChatGPT, no data leaks. On mobile, it hits my own cloud server so I control everything end to end.",
    status: "In Progress",
    progress: 60, // percentage
    features: [
      { icon: "🧠", title: "Local LLM Brain",     desc: "Gemma 4 - E 4B (~9.6GB). Runs on my own CPU/GPU — thinks offline, zero cloud dependency." },
      { icon: "🎙️", title: "Real Voice I/O",      desc: "Faster-Whisper for speech-to-text. Piper TTS speaks back. Feels like a real assistant." },
      { icon: "📱", title: "Tiny Mobile App",     desc: "Under 50MB APK. Just UI + voice capture. Sends to my VPS — no fat model on your phone." },
      { icon: "🔒", title: "Self-Hosted & Secure", desc: "My own VPS + GPU server. Auth-protected API. No subscriptions, no data sold. Ever." },
    ],
    tech: ["Ollama", "Gemma 4 - E 4B", "Faster-Whisper", "Piper TTS", "Python", "REST API", "React Native", "VPS / GPU"],
    github: "https://github.com/Rahoof-Codes",
  },
};
