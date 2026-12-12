import React, { useState, useEffect, useRef } from 'react';
import { CONFIG } from './config';

/* ── Utilities ── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useCountUp(target, active, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, active, duration]);
  return value;
}

function TypeWriter({ text, delay = 45 }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, delay);
    return () => clearInterval(timer);
  }, [text, delay]);
  return (
    <span className="typewriter">
      {displayed}
      {!done && <span className="type-cursor">|</span>}
    </span>
  );
}

const MARQUEE_TECH = [
  'React', 'JavaScript', 'Node.js', 'AI / LLMs', 'Cybersecurity', 'TryHackMe',
  'HTML5', 'CSS3', 'Tailwind', 'Supabase', 'PostgreSQL', 'Linux', 'Git', 'Vercel', 'Java', 'Express', 'Prisma',
];

/* ══════════════════════════════
   STAR FIELD — Canvas Background
══════════════════════════════ */
function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.8,
    }));

    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        const alpha = 0.15 + 0.85 * ((Math.sin(t * 0.001 * s.speed + s.phase) + 1) / 2);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 210, 255, ${alpha * 0.45})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="star-field-canvas" aria-hidden="true" />;
}

/* ══════════════════════════════
   SCROLL PROGRESS BAR
══════════════════════════════ */
function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="scroll-progress-top" style={{ width: `${progress}%` }} aria-hidden="true" />;
}

/* ══════════════════════════════
   PAGE LOADER
══════════════════════════════ */
function PageLoader() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1100);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className={`page-loader${loaded ? ' done' : ''}`} aria-hidden={loaded}>
      <div className="loader-inner">
        <div className="loader-logo">AR<span>.</span></div>
        <div className="loader-bar"><div className="loader-bar-fill" /></div>
      </div>
    </div>
  );
}

/* ══════════════════════════════
   TECH MARQUEE
══════════════════════════════ */
function TechMarquee() {
  const items = [...MARQUEE_TECH, ...MARQUEE_TECH];
  return (
    <div className="tech-marquee" aria-hidden="true">
      <div className="tech-marquee-track">
        {items.map((t, i) => (
          <span key={i} className="tech-marquee-item">
            {t}<span className="marquee-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════
   PARTICLE FIELD
══════════════════════════════ */
function ParticleField() {
  const particles = useRef(
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 1.5 + Math.random() * 3,
      delay: `${Math.random() * 5}s`,
      duration: `${4 + Math.random() * 6}s`,
    }))
  ).current;

  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map(p => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

/* ══════════════════════════════
   STAT COUNTER
══════════════════════════════ */
function StatCounter({ value, label, active }) {
  const count = useCountUp(value, active);
  return (
    <div className="about-stat">
      <span className="stat-n">{count}+</span>
      <span className="stat-l" dangerouslySetInnerHTML={{ __html: label }} />
    </div>
  );
}

/* ══════════════════════════════
   NAVBAR — HUD Style
══════════════════════════════ */
function Navbar({ darkMode, toggleTheme }) {
  const links = ['Home', 'About', 'Skills', 'Projects', 'Upcoming', 'Contact'];
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = ['home', 'about', 'skills', 'projects', 'upcoming', 'contact'];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 110) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          AR<span className="logo-dot">.</span>
        </a>
        <div className="nav-links">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className={active === l.toLowerCase() ? 'active' : ''}>
              {l}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button onClick={toggleTheme} className="theme-toggle-btn" title="Toggle Theme" aria-label="Toggle Theme">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <a href={`mailto:${CONFIG.contact.email}`} className="nav-cta">Hire Me</a>
          <button
            className={`nav-hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-nav-overlay${menuOpen ? ' open' : ''}`} onClick={closeMenu} aria-hidden="true" />
      <div className={`mobile-nav-drawer${menuOpen ? ' open' : ''}`}>
        <div className="mobile-nav-header">
          <span className="mobile-nav-title">// Menu</span>
          <button className="mobile-nav-close" onClick={closeMenu} aria-label="Close menu">×</button>
        </div>
        <div className="mobile-nav-links">
          {links.map((l, i) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className={active === l.toLowerCase() ? 'active' : ''}
              style={{ animationDelay: `${i * 0.06}s` }}
              onClick={closeMenu}
            >
              <span className="mobile-nav-num">0{i + 1}</span>
              {l}
            </a>
          ))}
        </div>
        <a href={`mailto:${CONFIG.contact.email}`} className="btn btn-primary mobile-nav-cta" onClick={closeMenu}>
          Hire Me ↗
        </a>
      </div>
    </>
  );
}

/* ══════════════════════════════
   HERO — Cinematic Futuristic
══════════════════════════════ */
function Hero() {
  const { name, title, heroDesc, badge, contact } = CONFIG;
  const first = name.split(' ')[0];
  const last = name.split(' ')[1];

  return (
    <section id="home" className="hero">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-noise" />
      <div className="hero-grid-overlay" aria-hidden="true" />
      <ParticleField />
      <div className="hero-shapes">
        <div className="shape shape-1" />
        <div className="shape shape-2" />
        <div className="shape shape-3" />
      </div>

      <div className="hero-inner">
        {/* Avatar LEFT with orbital rings */}
        <div className="hero-left fade-up delay-2">
          <div className="avatar-frame">
            <div className="avatar-glow" />
            <div className="avatar-orbit avatar-orbit-1" />
            <div className="avatar-orbit avatar-orbit-2" />
            <div className="avatar-orbit avatar-orbit-3" />
            <div className="avatar-cyber-grid" />
            <div className="avatar-bracket tl" />
            <div className="avatar-bracket tr" />
            <div className="avatar-bracket bl" />
            <div className="avatar-bracket br" />
            <div className="avatar-img-wrap">
              <img src={CONFIG.photo} alt={name} className="avatar-img" />
            </div>
            <div className="chip chip-1">🤖 AI Full Stack</div>
            <div className="chip chip-2">🛡️ Cybersecurity</div>
            <div className="chip chip-3">⚛️ React &amp; Node</div>
          </div>
          <div className="hero-available-tag">
            <span className="available-dot" />
            Available for Work
          </div>
        </div>

        {/* Text RIGHT with glitch name */}
        <div className="hero-right">
          <div className="badge fade-up delay-1">
            <span className="badge-dot" /> {badge}
          </div>

          <h1 className="hero-name fade-up delay-2">
            <span className="name-first">{first}</span>
            <span className="name-last neon-text glitch-text" data-text={last}>{last}</span>
          </h1>

          <div className="hero-role fade-up delay-3">
            <span className="role-bar" />
            <span><TypeWriter text={title} /></span>
          </div>

          <p className="hero-desc fade-up delay-4">{heroDesc}</p>

          <div className="hero-btns fade-up delay-5">
            <a href="#projects" className="btn btn-primary">View Projects ↗</a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>

          <div className="hero-stats-row fade-up delay-5" style={{ animationDelay: '0.74s' }}>
            <div className="hero-stat-item">
              <span className="hero-stat-num">6+</span>
              <span className="hero-stat-label">Projects Built</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-num">3+</span>
              <span className="hero-stat-label">Happy Clients</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-num">2yr</span>
              <span className="hero-stat-label">Learning</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>scroll</span>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   ABOUT — Holographic Glass
══════════════════════════════ */
function About() {
  const [ref, visible] = useReveal();
  const { name, photo2, tagline, bio } = CONFIG;

  return (
    <section id="about" ref={ref} className={`section about-section${visible ? ' revealed' : ''}`}>
      <div className="section-eyebrow">
        <span className="eyebrow-num">01</span>
        <span className="eyebrow-line" />
        <span className="eyebrow-label">About Me</span>
      </div>

      <div className="about-grid">
        {/* Text LEFT */}
        <div className="about-text-col">
          <h2 className="section-title">Who am I?</h2>
          <p className="about-tagline">{tagline}</p>
          {bio.map((line, i) => (
            <p key={i} className="about-body" dangerouslySetInnerHTML={{ __html: line }} />
          ))}
          <div className="about-detail-grid">
            <div className="detail-pill"><span>📍</span> Tamil Nadu, India</div>
            <div className="detail-pill"><span>🎓</span> BCA Student</div>
            <div className="detail-pill"><span>🤖</span> AI Full Stack Developer</div>
            <div className="detail-pill"><span>🛡️</span> Cybersecurity</div>
            <div className="detail-pill"><span>💼</span> Open to Freelance</div>
          </div>
          <div className="about-btns">
            <a href="#contact" className="btn btn-primary">Hire Me ↗</a>
            <a href="#projects" className="btn btn-outline">My Work</a>
          </div>
        </div>

        {/* Photo RIGHT with floating stats */}
        <div className="about-photo-col">
          <div className="about-photo-wrap">
            <img src={photo2} alt={name} />
            <div className="about-photo-accent" />
            <div className="about-dot-grid" aria-hidden="true" />
          </div>
          <div className="about-stat-row about-stat-floating">
            <StatCounter value={2} label={"Years<br />Learning"} active={visible} />
            <StatCounter value={5} label={"Projects<br />Built"} active={visible} />
            <StatCounter value={3} label={"Happy<br />Clients"} active={visible} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   ASK J.A.R.V.I.S CHATBOT
══════════════════════════════ */
const JARVIS_QA = [
  {
    question: "Who is Abdul Rahoof?",
    answer: "Abdul Rahoof is an AI Full Stack Developer, Cybersecurity enthusiast, and BCA student from Tamil Nadu. He specializes in React, Node.js, AI integrations, and security fundamentals (TryHackMe: RootAccess.)."
  },
  {
    question: "Is Abdul open for freelance work?",
    answer: "Yes! Abdul is currently open to freelancing & collaboration. You can hire him to build intelligent web apps, POS systems, or custom client portals. Contact him at rahoof.codes@gmail.com."
  },
  {
    question: "What is his biggest upcoming project?",
    answer: "Abdul's upcoming flagship is the Multi-Agent AI Research Platform — an autonomous 4-agent LangGraph pipeline featuring AWS Bedrock Guardrails, 3-tier memory (Redis + pgvector), and PyRIT red-teaming."
  },
  {
    question: "Show me his top project.",
    answer: "His featured project is 'ClientOS — Enterprise CRM', a full-stack Client Management System built with React, Supabase, and Tailwind CSS 4.0, plus completed projects like J.A.R.V.I.S (Private Voice AI) and Solo Levelling — Fitness Quest System."
  }
];

const JarvisChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'jarvis', text: "// SYSTEM ONLINE — I am J.A.R.V.I.S, Abdul's virtual assistant. How can I help you?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: textToSend }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = "I am J.A.R.V.I.S, Abdul's assistant. Try asking me about his skills, projects, education, or freelance availability!";
      const query = textToSend.toLowerCase();

      if (query.includes('who') || query.includes('abdul') || query.includes('rahoof')) {
        reply = "Abdul Rahoof is an AI Full Stack Developer, Cybersecurity enthusiast, and BCA student from Tamil Nadu. He builds intelligent, secure web apps with React, Tailwind CSS, and Node.js.";
      } else if (query.includes('cyber') || query.includes('security') || query.includes('tryhackme') || query.includes('thm') || query.includes('hack')) {
        reply = "Abdul is actively practicing Cybersecurity and CTF challenges on TryHackMe under the ID 'RootAccess.' (tryhackme.com/p/RootAccess.), focusing on web app security, networking, and Linux.";
      } else if (query.includes('hire') || query.includes('freelance') || query.includes('work') || query.includes('open')) {
        reply = "Yes, Abdul is open to freelancing, internships, and collaborations! You can contact him directly at rahoof.codes@gmail.com.";
      } else if (query.includes('skills') || query.includes('know') || query.includes('languages') || query.includes('tech')) {
        reply = "Abdul's core skills span AI Full Stack Development (React, Next.js, Node.js, AI/LLM APIs, PostgreSQL) and Cybersecurity (TryHackMe, Web Security, Linux, Networking).";
      } else if (query.includes('solo') || query.includes('leveling') || query.includes('levelling') || query.includes('fitness')) {
        reply = "Abdul built the 'Solo Levelling — Fitness Quest System', a gamified workout app where daily quests (push-ups, sit-ups, squats, running) level up your Hunter stats and rank!";
      } else if (query.includes('project') || query.includes('built') || query.includes('work')) {
        reply = "Abdul has built ClientOS (Enterprise CRM), J.A.R.V.I.S (Completed Private Voice AI), Solo Levelling (Fitness Quest System), Tea Hub POS Billing, Modern-Mart Textile, and Empire Construction!";
      } else if (query.includes('study') || query.includes('college') || query.includes('bca') || query.includes('education')) {
        reply = "Abdul is pursuing a Bachelor of Computer Applications (BCA) at Government Arts and Science College in Oddanchathram, Tamil Nadu.";
      } else if (query.includes('jarvis')) {
        reply = "J.A.R.V.I.S is Abdul's completed self-hosted offline AI assistant running Gemma 4 (4B) locally with Faster-Whisper & Piper TTS, with zero cloud dependency!";
      }

      setMessages(prev => [...prev, { sender: 'jarvis', text: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleChipClick = (question, answer) => {
    setMessages(prev => [...prev, { sender: 'user', text: question }]);
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'jarvis', text: answer }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="jarvis-chatbot">
      <button className="jarvis-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Chat with Jarvis">
        {isOpen ? '✕' : '⬡'}
      </button>

      <div className={`jarvis-chat-window ${isOpen ? 'open' : ''}`}>
        <div className="jarvis-chat-header">
          <div className="jarvis-header-info">
            <div className="jarvis-avatar">
              ⬡
              <div className="jarvis-avatar-dot" />
            </div>
            <div className="jarvis-header-text">
              <h5>J.A.R.V.I.S</h5>
              <span>System • Online</span>
            </div>
          </div>
          <button className="jarvis-close-btn" onClick={() => setIsOpen(false)}>×</button>
        </div>

        <div className="jarvis-chat-messages">
          {messages.map((m, idx) => (
            <div key={idx} className={`jarvis-msg ${m.sender}`}>
              {m.text}
            </div>
          ))}
          {isTyping && (
            <div className="jarvis-msg jarvis" style={{ display: 'flex', gap: '4px', padding: '12px 16px' }}>
              <span className="dot" style={{ animation: 'pulse-dot 1.2s infinite', animationDelay: '0s' }}>•</span>
              <span className="dot" style={{ animation: 'pulse-dot 1.2s infinite', animationDelay: '0.2s' }}>•</span>
              <span className="dot" style={{ animation: 'pulse-dot 1.2s infinite', animationDelay: '0.4s' }}>•</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="jarvis-chat-chips">
          {JARVIS_QA.map((qa, idx) => (
            <button key={idx} className="jarvis-chip" onClick={() => handleChipClick(qa.question, qa.answer)}>
              {qa.question}
            </button>
          ))}
        </div>

        <form className="jarvis-chat-input-area" onSubmit={(e) => { e.preventDefault(); handleSend(input); }}>
          <input
            type="text"
            placeholder="Enter query..."
            className="jarvis-chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
          />
          <button type="submit" className="jarvis-send-btn" disabled={isTyping}>
            ➜
          </button>
        </form>
      </div>
    </div>
  );
};

/* ══════════════════════════════
   SCROLL TO TOP
══════════════════════════════ */
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;

      if (totalHeight > 0) {
        setScrollProgress((scrolled / totalHeight) * 100);
      }

      if (scrolled > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div className={`scroll-to-top-wrap ${visible ? 'visible' : ''}`}>
      <svg className="scroll-progress-svg">
        <circle className="scroll-progress-bg" cx="24" cy="24" r={radius} />
        <circle
          className="scroll-progress-bar"
          cx="24"
          cy="24"
          r={radius}
          style={{ strokeDasharray: circumference, strokeDashoffset }}
        />
      </svg>
      <button className="scroll-to-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
        ↑
      </button>
    </div>
  );
};

/* ══════════════════════════════
   SKILLS — Glass Neon Cards
══════════════════════════════ */
const SKILL_LEVELS = {
  "AI Full Stack Development": { pct: 84, label: "Proficient" },
  "Cybersecurity":             { pct: 74, label: "Intermediate" },
  "Backend & Tools":           { pct: 78, label: "Comfortable" },
  "Currently Exploring":       { pct: 60, label: "Learning" },
};

function Skills() {
  const [ref, visible] = useReveal();
  const { skills } = CONFIG;

  return (
    <section id="skills" ref={ref} className={`section skills-section${visible ? ' revealed' : ''}`}>
      <div className="section-eyebrow">
        <span className="eyebrow-num">02</span>
        <span className="eyebrow-line" />
        <span className="eyebrow-label">Skills & Tools</span>
      </div>
      <h2 className="section-title">What I Know</h2>

      <div className="skills-grid">
        {skills.map((group, i) => {
          const lvl = SKILL_LEVELS[group.title] || { pct: 70, label: "Proficient" };
          return (
            <div key={group.title}
              className={`skill-card${group.highlight ? ' skill-highlight' : ''} skill-card-${i}`}
              style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="skill-card-top">
                <span className="skill-icon">{group.icon}</span>
                <h4>{group.title}</h4>
              </div>

              {/* Level bar */}
              <div className="skill-level-bar">
                <div className="skill-level-label">
                  <span>{lvl.label}</span>
                  <span className="skill-level-pct">{lvl.pct}%</span>
                </div>
                <div className="skill-level-track">
                  <div
                    className="skill-level-fill"
                    style={{ '--level': `${lvl.pct}%` }}
                    aria-valuenow={lvl.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    role="progressbar"
                  />
                </div>
              </div>

              <div className="tags">
                {group.tags.map(tag => (
                  <span key={tag} className={`tag${group.learning ? ' learning' : ''}`}>{tag}</span>
                ))}
              </div>
              <div className="skill-card-glow" aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ══════════════════════════════
   PROJECT CARD — Redesigned Showcase
══════════════════════════════ */
function getProjectMeta(proj) {
  const title = proj.title.toLowerCase();
  const desc = proj.desc.toLowerCase();
  const techStr = proj.tech.join(' ').toLowerCase();

  const isFullStack = proj.category
    ? proj.category === 'fullstack'
    : techStr.includes('supabase') ||
      techStr.includes('node.js') ||
      techStr.includes('next.js') ||
      techStr.includes('firebase') ||
      techStr.includes('postgresql');
  const isAI = proj.category
    ? proj.category === 'ai'
    : title.includes('ai') ||
      title.includes('j.a.r.v.i.s') ||
      desc.includes('gemma') ||
      techStr.includes('ollama');
  const isTool = proj.category
    ? proj.category === 'tools'
    : title.includes('billing') ||
      title.includes('pos') ||
      title.includes('crm') ||
      title.includes('system') ||
      techStr.includes('localstorage');
  const isFrontend = proj.category
    ? proj.category === 'frontend'
    : !isFullStack && !isTool && !isAI;

  let badge = proj.categoryLabel || 'Web App';
  if (!proj.categoryLabel) {
    if (isAI && isFullStack) badge = 'AI • Full Stack';
    else if (isAI) badge = 'AI Project';
    else if (isFullStack && isTool) badge = 'Full Stack • SaaS';
    else if (isFullStack) badge = 'Full Stack';
    else if (isTool) badge = 'POS & Tools';
    else if (isFrontend) badge = 'Frontend UI';
  }

  let domain = '';
  if (proj.live) {
    try {
      domain = new URL(proj.live).hostname.replace(/^www\./, '');
    } catch {
      domain = proj.live;
    }
  } else if (proj.code) {
    try {
      domain = new URL(proj.code).pathname.replace(/^\//, '');
    } catch {
      domain = '';
    }
  }

  return { isFullStack, isAI, isTool, isFrontend, badge, domain };
}

function ProjectIconLink({ href, label, type }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" title={label} aria-label={label}>
      {type === 'live' ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      )}
    </a>
  );
}

function ProjectCardBody({ proj, meta, featured, onInspect }) {
  const visibleTech = featured ? proj.tech : proj.tech.slice(0, 4);
  const hiddenCount = featured ? 0 : Math.max(0, proj.tech.length - visibleTech.length);

  return (
    <>
      <div className="project-card-header">
        <div className="project-badge-row">
          <span className={`project-num${featured ? ' featured' : ''}`}>
            {featured ? '★ Featured' : `#${proj.num}`}
          </span>
          {proj.completed && (
            <span className="project-completed-pill">✓ Completed</span>
          )}
          {proj.live && (
            <span className="project-status">
              <span className="project-status-dot" aria-hidden="true" />
              Live
            </span>
          )}
        </div>
        <div className="project-links-row">
          {proj.live && <ProjectIconLink href={proj.live} label="Live demo" type="live" />}
          {proj.code && <ProjectIconLink href={proj.code} label="View source" type="code" />}
        </div>
      </div>

      <h3 className="project-title">{proj.title}</h3>
      <p className={`project-desc${featured ? '' : ' project-desc-clamped'}`}>{proj.desc}</p>

      <div className="tech-stack">
        {visibleTech.map(t => <span key={t} className="tech-tag">{t}</span>)}
        {hiddenCount > 0 && <span className="tech-tag tech-tag-more">+{hiddenCount}</span>}
      </div>

      <div className="project-ctas">
        {proj.live && (
          <a href={proj.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            {proj.liveLabel || 'Live Demo'}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7" /><path d="M7 7h10v10" />
            </svg>
          </a>
        )}
        {proj.code && (
          <a href={proj.code} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Code</a>
        )}
        <button type="button" className="btn btn-ghost btn-sm project-inspect-btn" onClick={() => onInspect(proj)}>
          Details
        </button>
      </div>
    </>
  );
}

function ProjectCard({ proj, index, featured = false, onInspect }) {
  const [active, setActive] = useState(false);
  const touchTimer = useRef(null);
  const meta = getProjectMeta(proj);

  function handleTouchStart() { setActive(true); }
  function handleTouchEnd() { touchTimer.current = setTimeout(() => setActive(false), 900); }

  function handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${px}px`);
    card.style.setProperty('--mouse-y', `${py}px`);
    if (featured) return;
    const x = px / rect.width - 0.5;
    const y = py / rect.height - 0.5;
    card.style.setProperty('--tilt-x', `${y * -5}deg`);
    card.style.setProperty('--tilt-y', `${x * 5}deg`);
  }

  function handleMouseLeave(e) {
    setActive(false);
    const card = e.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  }

  const cardClass = `project-card${featured ? ' project-card-featured' : ''}${active ? ' is-active' : ''}`;

  return (
    <article
      className={cardClass}
      style={{ animationDelay: `${index * 0.08}s` }}
      onMouseEnter={() => setActive(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="project-card-inner">
        <div className="project-spotlight" aria-hidden="true" />
        <span className="project-hud-bracket tl" aria-hidden="true" />
        <span className="project-hud-bracket tr" aria-hidden="true" />
        <span className="project-hud-bracket bl" aria-hidden="true" />
        <span className="project-hud-bracket br" aria-hidden="true" />

        {proj.image && (
          <div className="project-preview-shell" onClick={() => onInspect(proj)} role="button" tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onInspect(proj); } }}
            aria-label={`Inspect ${proj.title} details`}>
            <div className="project-browser-chrome">
              <div className="browser-dots" aria-hidden="true">
                <span /><span /><span />
              </div>
              <span className="browser-url">{meta.domain || `project-${proj.num}.app`}</span>
              <span className="project-category-pill">{meta.badge}</span>
            </div>
            <div className="project-banner-wrap">
              <img
                src={proj.image}
                alt={`${proj.title} preview`}
                className="project-banner"
                loading={featured ? 'eager' : 'lazy'}
                onError={e => { e.currentTarget.closest('.project-preview-shell').style.display = 'none'; }}
              />
              <div className="project-banner-overlay" />
              <div className="project-banner-meta">
                <span className="project-tech-count">{proj.tech.length} stack</span>
                {proj.character && (
                  <span className="project-emblem-badge" aria-hidden="true">{proj.character}</span>
                )}
              </div>
            </div>
          </div>
        )}

        {featured ? (
          <div className="project-content">
            <div className="project-card-body">
              <ProjectCardBody proj={proj} meta={meta} featured onInspect={onInspect} />
            </div>
          </div>
        ) : (
          <div className="project-card-body">
            <ProjectCardBody proj={proj} meta={meta} featured={false} onInspect={onInspect} />
          </div>
        )}
      </div>
    </article>
  );
}

function ProjectModal({ proj, onClose }) {
  useEffect(() => {
    if (!proj) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [proj, onClose]);

  if (!proj) return null;
  const meta = getProjectMeta(proj);

  return (
    <div className="project-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div className="project-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="project-modal-topbar">
          <div className="browser-dots" aria-hidden="true"><span /><span /><span /></div>
          <span className="browser-url">{meta.domain || proj.title}</span>
          <button type="button" className="project-modal-close" onClick={onClose} aria-label="Close project details">×</button>
        </div>

        {proj.image && (
          <div className="project-modal-media">
            <img src={proj.image} alt={`${proj.title} preview`} />
          </div>
        )}

        <div className="project-modal-body">
          <div className="project-modal-badges">
            <span className="project-num">Project {proj.num}</span>
            <span className="project-category-pill">{meta.badge}</span>
            {proj.completed && (
              <span className="project-completed-pill">✓ Completed</span>
            )}
            {proj.live && (
              <span className="project-status">
                <span className="project-status-dot" aria-hidden="true" /> Live
              </span>
            )}
          </div>

          <h3 id="project-modal-title" className="project-modal-title">
            {proj.character && <span aria-hidden="true">{proj.character} </span>}
            {proj.title}
          </h3>
          <p className="project-modal-desc">{proj.desc}</p>

          {proj.highlights && proj.highlights.length > 0 && (
            <div className="project-modal-highlights">
              <div className="project-modal-tech-label">Key Highlights</div>
              <ul className="project-modal-highlights-list">
                {proj.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-modal-tech-label">Tech Stack</div>
          <div className="tech-stack project-modal-tech">
            {proj.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
          </div>

          <div className="project-modal-actions">
            {proj.live && (
              <a href={proj.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                {proj.liveLabel || 'Open Live Demo'} ↗
              </a>
            )}
            {proj.code && (
              <a href={proj.code} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                View Source on GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════
   PROJECTS
══════════════════════════════ */
function Projects() {
  const [ref, visible] = useReveal();
  const { projects } = CONFIG;
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterOptions = [
    { id: 'all', label: 'All', count: projects.length },
    { id: 'fullstack', label: 'Full Stack', count: projects.filter(p => getProjectMeta(p).isFullStack).length },
    { id: 'ai', label: 'AI', count: projects.filter(p => getProjectMeta(p).isAI).length },
    { id: 'frontend', label: 'Frontend', count: projects.filter(p => getProjectMeta(p).isFrontend).length },
    { id: 'tools', label: 'Tools & POS', count: projects.filter(p => getProjectMeta(p).isTool).length },
  ];

  const filteredProjects = projects.filter(proj => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      proj.title.toLowerCase().includes(q) ||
      proj.desc.toLowerCase().includes(q) ||
      proj.tech.some(t => t.toLowerCase().includes(q));

    if (!matchesSearch) return false;
    if (filter === 'all') return true;

    const meta = getProjectMeta(proj);
    if (filter === 'fullstack') return meta.isFullStack;
    if (filter === 'ai') return meta.isAI;
    if (filter === 'frontend') return meta.isFrontend;
    if (filter === 'tools') return meta.isTool;
    return true;
  });

  const isFiltered = filter !== 'all' || search.trim() !== '';

  return (
    <section id="projects" ref={ref} className={`section projects-section${visible ? ' revealed' : ''}`}>
      <div className="section-eyebrow">
        <span className="eyebrow-num">03</span>
        <span className="eyebrow-line" />
        <span className="eyebrow-label">Projects</span>
      </div>

      <div className="projects-top-header">
        <div>
          <h2 className="section-title">What I've Built</h2>
          <p className="projects-subtitle">
            Production web applications, AI-powered interfaces, and practical business tools built from concept to deployment.
          </p>
        </div>
        <div className="projects-telemetry-pill">
          <span className="project-status-dot" aria-hidden="true" />
          <span><strong>{projects.length}</strong> Shipped Projects</span>
        </div>
      </div>

      <div className="projects-toolbar">
        <div className="projects-filter-pills" role="tablist" aria-label="Filter projects by category">
          {filterOptions.map(opt => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={filter === opt.id}
              className={`filter-pill ${filter === opt.id ? 'active' : ''}`}
              onClick={() => setFilter(opt.id)}
            >
              <span>{opt.label}</span>
              <span className="filter-pill-count">{opt.count}</span>
            </button>
          ))}
        </div>

        <div className="projects-search-box">
          <svg className="projects-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search projects or tech..."
            className="projects-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search projects"
          />
          {search && (
            <button
              type="button"
              className="projects-search-clear"
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="projects-meta-bar">
        <p className="projects-results-meta">
          Showing <strong>{filteredProjects.length}</strong> of {projects.length} projects
        </p>
        {isFiltered && (
          <button
            type="button"
            className="projects-reset-link"
            onClick={() => { setSearch(''); setFilter('all'); }}
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="project-grid">
        {filteredProjects.map((proj, i) => (
          <ProjectCard
            key={proj.num}
            proj={proj}
            index={i}
            featured={i === 0 && !isFiltered}
            onInspect={setSelectedProject}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="projects-empty-state">
          <span className="projects-empty-icon" aria-hidden="true">🔎</span>
          <p className="projects-empty-title">No matching projects found</p>
          <p className="projects-empty-desc">Try a different keyword, stack tag, or reset your active category filter.</p>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => { setSearch(''); setFilter('all'); }}>
            Reset Filters
          </button>
        </div>
      )}

      <ProjectModal proj={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

/* ══════════════════════════════
   EDUCATION
══════════════════════════════ */
function Education() {
  const [ref, visible] = useReveal();
  const { college, degree, focus } = CONFIG.education;

  return (
    <section ref={ref} className={`section edu-section${visible ? ' revealed' : ''}`}>
      <div className="section-eyebrow">
        <span className="eyebrow-num">04</span>
        <span className="eyebrow-line" />
        <span className="eyebrow-label">Education</span>
      </div>
      <h2 className="section-title">My Background</h2>

      <div className="edu-card">
        <div className="edu-icon">🎓</div>
        <div className="edu-body">
          <h4>{college}</h4>
          <p className="edu-degree">{degree}</p>
          <p className="edu-focus">{focus}</p>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   CONTACT — Terminal Console
══════════════════════════════ */
function Contact({ onCopyEmail }) {
  const [ref, visible] = useReveal();
  const { contact } = CONFIG;

  const handleCardClick = (e, isEmail) => {
    if (isEmail) {
      e.preventDefault();
      onCopyEmail();
    }
  };

  const cards = [
    { icon: '✉', label: 'EMAIL (CLICK TO COPY)', value: contact.email, href: `mailto:${contact.email}`, isEmail: true },
    { icon: '⌥', label: 'GITHUB', value: contact.githubUsername, href: contact.github },
    { icon: 'in', label: 'LINKEDIN', value: contact.linkedinName, href: contact.linkedin },
    { icon: '🛡️', label: 'TRYHACKME', value: contact.tryhackmeId, href: contact.tryhackme },
  ];

  return (
    <section id="contact" ref={ref} className={`section contact-section${visible ? ' revealed' : ''}`}>
      <div className="contact-mesh" aria-hidden="true" />
      <div className="section-eyebrow">
        <span className="eyebrow-num">06</span>
        <span className="eyebrow-line" />
        <span className="eyebrow-label">Get in Touch</span>
      </div>

      <div className="contact-inner">
        <div className="contact-left">
          <div className="contact-availability-badge">
            <span className="available-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 10px rgba(0,240,255,0.5)', animation: 'pulse-dot 1.4s ease infinite', display: 'inline-block' }} />
            Available for new projects
          </div>
          <h2 className="section-title contact-title">Let's Work<br />Together.</h2>
          <p className="contact-desc">Have a project idea or just want to say hello? I'm always open to conversations and new opportunities.</p>
          <a href={`mailto:${contact.email}`} className="btn btn-primary contact-btn" onClick={(e) => handleCardClick(e, true)}>
            Send Me a Message ↗
          </a>
        </div>

        <div className="contact-right">
          {cards.map((c, i) => (
            <a key={i} href={c.href} target={c.href.startsWith('http') ? '_blank' : '_self'}
              onClick={(e) => handleCardClick(e, c.isEmail)}
              rel="noopener noreferrer" className="contact-card">
              <div className="contact-card-icon">{c.icon}</div>
              <div>
                <div className="contact-card-label">{c.label}</div>
                <div className="contact-card-value">{c.value}</div>
              </div>
              <span className="contact-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   FOOTER — Minimal HUD
══════════════════════════════ */
function Footer() {
  const { name, contact } = CONFIG;
  return (
    <footer>
      <div className="footer-inner">
        <span className="footer-logo">AR<span>.</span></span>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <p>Designed & Built by <strong>{name}</strong> · {new Date().getFullYear()}</p>
          <div className="footer-made-with">
            Made with <span>♥</span> in Tamil Nadu
          </div>
        </div>
        <div className="footer-links">
          <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={contact.tryhackme} target="_blank" rel="noopener noreferrer">TryHackMe</a>
          <a href={`mailto:${contact.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════
   UPCOMING PROJECTS — Enhanced
══════════════════════════════ */
function UpcomingProjects() {
  const [ref, visible] = useReveal();
  const { wip } = CONFIG;

  return (
    <section id="upcoming" ref={ref} className={`section upcoming-section${visible ? ' revealed' : ''}`}>
      <div className="section-eyebrow">
        <span className="eyebrow-num">05</span>
        <span className="eyebrow-line" />
        <span className="eyebrow-label">Upcoming Projects</span>
      </div>
      <h2 className="section-title">What's Coming Next</h2>

      {/* JARVIS full-width hero card */}
      <div className="upcoming-jarvis-card">

        {/* BG image */}
        <div className="ujc-bg">
          <img src={wip.image || "images/ai-research-platform.jpg"} alt={wip.name} className="ujc-bg-img" />
          <div className="ujc-overlay" />
          <div className="ujc-scanlines" />
          <div className="ujc-glow-orb" />
        </div>

        {/* Content */}
        <div className="ujc-content">

          {/* Left */}
          <div className="ujc-left">
            <div className="ujc-badges">
              <span className="ujc-status-badge">
                <span className="ujc-pulse" /> {wip.status}
              </span>
              <span className="ujc-pct-badge">{wip.progress}% Done</span>
            </div>

            <h2 className="ujc-name">{wip.name}</h2>
            <p className="ujc-tagline">{wip.tagline}</p>
            <p className="ujc-desc">{wip.description}</p>

            <div className="ujc-tech-list">
              {wip.tech.map(t => <span key={t} className="ujc-tech-tag">{t}</span>)}
            </div>

            <a href={wip.github} target="_blank" rel="noopener noreferrer" className="ujc-btn">
              Follow on GitHub ↗
            </a>
          </div>

          {/* Right */}
          <div className="ujc-right">
            {/* Progress card */}
            <div className="ujc-glass-card">
              <div className="ujc-progress-header">
                <span className="ujc-progress-label">Build Progress</span>
                <span className="ujc-progress-pct">{wip.progress}%</span>
              </div>
              <div className="ujc-track">
                <div className="ujc-bar" style={{ width: `${wip.progress}%` }} />
              </div>
              <div className="ujc-steps">
                {(wip.steps || ['Architecture', 'Guardrails', '3-Tier Memory', 'Red-Teaming', 'Cloud Deploy']).map((s, idx) => (
                  <div key={s} className={`ujc-step${idx * 20 < wip.progress ? ' done' : ''}`}>
                    <div className="ujc-step-dot" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature cards */}
            <div className="ujc-features">
              {wip.features.map((f, i) => (
                <div key={i} className="ujc-feature">
                  <span className="ujc-feature-icon">{f.icon}</span>
                  <div>
                    <div className="ujc-feature-title">{f.title}</div>
                    <div className="ujc-feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   APP — Main Entry
══════════════════════════════ */
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme_explicit');
    return saved !== 'light'; // default to dark (space theme)
  });
  const [copyStatus, setCopyStatus] = useState(false);

  useEffect(() => {
    if (!darkMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('portfolio_theme_explicit', next ? 'dark' : 'light');
      return next;
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONFIG.contact.email).then(() => {
      setCopyStatus(true);
      setTimeout(() => setCopyStatus(false), 2000);
    });
  };

  return (
    <React.Fragment>
      <StarField />
      <PageLoader />
      <ScrollProgressBar />
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <Hero />
      <TechMarquee />
      <About />
      <Skills />
      <Projects />
      <Education />
      <UpcomingProjects />
      <Contact onCopyEmail={handleCopyEmail} />
      <Footer />

      <JarvisChatbot />
      <ScrollToTop />

      <div className={`copy-tooltip ${copyStatus ? 'visible' : ''}`}>
        <span>✉️ Email copied to clipboard!</span>
      </div>
    </React.Fragment>
  );
}

export default App;
