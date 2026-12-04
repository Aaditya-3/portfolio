import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Database,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Network,
  ShieldCheck,
  Sun,
  Workflow,
  X,
} from "lucide-react";

const EMAIL = "aaditya.kothari.dev@gmail.com";
const GITHUB = "https://github.com/Aaditya-3";
const LINKEDIN = "";

const projects = [
  {
    number: "01",
    name: "HookGuard",
    category: "BACKEND ENGINEERING",
    description:
      "A reliable webhook delivery platform built to handle asynchronous processing, failures, retries, and high-throughput event delivery.",
    icon: Workflow,
    visual: "hookguard",
    metric: "1,000+",
    metricLabel: "EVENTS / MINUTE",
    stack: ["Node.js", "PostgreSQL", "RabbitMQ", "Redis", "Docker"],
    highlights: [
      "Designed a distributed delivery pipeline with PostgreSQL persistence, the transactional outbox pattern, and RabbitMQ workers.",
      "Added idempotency keys, exponential-backoff retries, dead-letter queues, and Redis rate limiting.",
      "Tested recovery across 200+ simulated worker crashes and network failures.",
      "Built a Jepsen-inspired history checker for 10,000+ concurrent operations.",
    ],
    repo: "https://github.com/Aaditya-3/HookGuard",
  },
  {
    number: "02",
    name: "Tensor Apex",
    category: "AI / AGENT EVALUATION",
    description:
      "A policy-aware multi-agent evaluation environment for testing agent compliance across stateful and adversarial workflows.",
    icon: BrainCircuit,
    visual: "tensor",
    metric: "54",
    metricLabel: "EVALUATION SCENARIOS",
    stack: ["Python", "FastAPI", "OpenEnv", "Gradio", "Docker", "pytest"],
    highlights: [
      "Built a 54-scenario benchmark with seeded variations, hidden fraud signals, clarification turns, and adversarial inputs.",
      "Implemented multi-axis grading for compliance, SLA handling, fraud detection, grounding, and action cost.",
      "Measured baseline scores of 0.91, 0.698, and 0.507 on easy, medium, and hard tiers.",
      "Created session-scoped FastAPI endpoints and an automated pytest suite with GitHub Actions.",
    ],
    repo: "https://github.com/Aaditya-3/Tensor-Apex",
  },
  {
    number: "03",
    name: "FairFlow AI",
    category: "FULL-STACK / MACHINE LEARNING",
    description:
      "A fairness auditing platform that evaluates model decisions across hiring, lending, and healthcare applications.",
    icon: ShieldCheck,
    visual: "fairflow",
    metric: "0.6585 → 0.6923",
    metricLabel: "DISPARATE IMPACT AFTER MITIGATION",
    stack: ["FastAPI", "React", "PostgreSQL", "C++ / WASM", "SHAP", "Fairlearn"],
    highlights: [
      "Implemented disparate-impact, statistical-parity, equal-opportunity, and average-odds metrics.",
      "Audited 347 hiring, 1,184 loan, and 892 triage records.",
      "Moved metric prechecks and selected identifier hashing into a browser-side C++ / WebAssembly module.",
      "Integrated SHAP explanations, counterfactual checks, and privacy-aware PDF reports.",
    ],
    repo: "https://github.com/Aaditya-3/FairFlow-AI",
  },
  {
    number: "04",
    name: "Mnemos",
    category: "AI / MEMORY SYSTEMS",
    description:
      "An AI chat system combining persistent profile state, relational conversation history, and semantic memory retrieval.",
    icon: Database,
    visual: "mnemos",
    metric: "0.057 ms",
    metricLabel: "MEDIAN LOCAL EMBEDDING TIME",
    stack: ["FastAPI", "React", "Groq", "Qdrant", "SQLite", "Celery", "Redis"],
    highlights: [
      "Combined deterministic profile state, relational SQL chat history, and Qdrant semantic vectors.",
      "Ranked memories using semantic similarity, importance, and recency under a prompt-token budget.",
      "Moved memory decay, compression, and re-embedding to background Celery / Redis workers.",
      "Implemented SSE streaming, tool routing, JWT refresh-token rotation, and Prometheus metrics.",
    ],
    repo: "https://github.com/Aaditya-3/Mnemos",
  },
];

const skillGroups = [
  {
    title: "LANGUAGES",
    icon: Code2,
    skills: ["C++", "Python", "C", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "FRONTEND",
    icon: Layers3,
    skills: ["React", "Vite", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "BACKEND & SYSTEMS",
    icon: Network,
    skills: ["Node.js", "Express", "FastAPI", "Distributed Systems", "JWT", "SSE"],
  },
  {
    title: "DATA & MESSAGING",
    icon: Database,
    skills: ["PostgreSQL", "Redis", "RabbitMQ", "Qdrant", "Pandas", "NumPy"],
  },
  {
    title: "TOOLS & RELIABILITY",
    icon: Workflow,
    skills: ["Docker", "Git", "GitHub Actions", "Linux", "k6", "pytest"],
  },
  {
    title: "AI / ML",
    icon: BrainCircuit,
    skills: ["LangGraph", "scikit-learn", "SHAP", "Fairlearn", "OpenTelemetry", "C++ / WASM"],
  },
];

const achievements = [
  {
    title: "Google Solution Challenge 2026",
    tag: "TOP 106 GLOBALLY",
    detail: "Selected from 6,700+ prototype submissions among 85,000+ registrations.",
  },
  {
    title: "Amazon ML Summer School 2026",
    tag: "TOP 3,000",
    detail: "Shortlisted among 3,000 participants out of 130,000+ applicants across India.",
  },
  {
    title: "Meta PyTorch OpenEnv Hackathon",
    tag: "FINALIST",
    detail: "Ranked in the top 800 and advanced to the on-campus Grand Finale.",
  },
  {
    title: "Codeforces",
    tag: "SPECIALIST · 1522 PEAK",
    detail: "Earned Specialist rank through competitive programming.",
  },
  {
    title: "CodeChef Starters 224",
    tag: "GLOBAL RANK 148",
    detail: "Secured global rank 148 and earned CodeChef 3-Star.",
  },
  {
    title: "LeetCode",
    tag: "1,200+ SOLVED",
    detail: "Solved more than 1,200 data structures and algorithms problems.",
  },
];

const navLinks = [
  ["WORK", "#work"],
  ["ABOUT", "#about"],
  ["CONTACT", "#contact"],
];

function SectionEyebrow({ number, children }) {
  return (
    <div className="section-eyebrow">
      <span>{number}</span>
      <i />
      <span>{children}</span>
    </div>
  );
}

function SectionHeading({ number, eyebrow, title, accent }) {
  return (
    <div className="section-heading reveal">
      <SectionEyebrow number={number}>{eyebrow}</SectionEyebrow>
      <h2>
        {title} <em>{accent}</em>
      </h2>
    </div>
  );
}

function ProjectArtwork({ project }) {
  const Icon = project.icon;

  return (
    <div className={`project-artwork artwork-${project.visual}`} aria-hidden="true">
      <div className="artwork-grid" />
      <div className="artwork-ring ring-one" />
      <div className="artwork-ring ring-two" />
      <div className="artwork-ring ring-three" />
      <div className="artwork-core">
        <Icon size={42} strokeWidth={1.25} />
      </div>
      <span className="artwork-index">{project.number}</span>
      <span className="artwork-caption">SYSTEM STUDY / {project.category}</span>
      <span className="artwork-spark">✳</span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card reveal delay-${index + 1}`}>
      <div className="project-meta">
        <span>SELECTED WORK / {project.number}</span>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.name} on GitHub`}
        >
          <ArrowUpRight size={18} />
        </a>
      </div>

      <ProjectArtwork project={project} />

      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3>
          {project.name}
          <span>.</span>
        </h3>
        <p className="project-description">{project.description}</p>

        <div className="project-stack" aria-label="Technology stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-card-bottom">
          <div className="project-metric">
            <strong>{project.metric}</strong>
            <span>{project.metricLabel}</span>
          </div>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            SOURCE CODE <ArrowUpRight size={16} />
          </a>
        </div>

        <details className="project-details">
          <summary>
            <span>ENGINEERING NOTES</span>
            <span className="details-plus">+</span>
          </summary>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("aaditya-theme") || "light";
    } catch {
      return "light";
    }
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("aaditya-theme", theme);
    } catch {
      // The selected theme remains active for this session.
    }
  }, [theme]);

  useEffect(() => {
    const updateProgress = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const value = max > 0 ? (window.scrollY / max) * 100 : 0;

      root.style.setProperty("--scroll-progress", `${value}%`);
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="scroll-progress" />

      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Aaditya Kothari home"
        >
          <span className="brand-mark">AK</span>
          <span className="brand-name">Aaditya Kothari</span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map(([label, href]) => (
            <a href={href} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <button
            className="theme-toggle mobile-theme-toggle"
            onClick={toggleTheme}
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            <span>{theme === "light" ? "DARK" : "LIGHT"}</span>
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle desktop-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            <span>{theme === "light" ? "DARK" : "LIGHT"}</span>
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-topline page-wrap">
            <span>INDEPENDENT / 2026</span>
            <span>SOFTWARE ENGINEERING · APPLIED AI</span>
          </div>

          <div className="hero-main page-wrap">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="status-dot" />
                INFORMATION TECHNOLOGY · IIIT LUCKNOW
              </p>

              <h1>
                Build less
                <br />
                <span>ordinary.</span>
              </h1>

              <div className="hero-lower">
                <p className="hero-description">
                  I’m Aaditya — a software engineer in the making, interested in
                  backend systems, distributed architecture, and applied AI. I
                  like turning complex ideas into useful, dependable products.
                </p>

                <a
                  className="round-link"
                  href="#work"
                  aria-label="Explore selected work"
                >
                  <ArrowDownRight size={24} />
                </a>
              </div>
            </div>

            <div
              className="hero-visual"
              aria-label="Animated Aaditya monogram surrounded by orbiting paths"
            >
              <div className="orbit orbit-blue" />
              <div className="orbit orbit-lime" />
              <div className="orbit orbit-short" />
              <div className="orbit-node node-blue" />
              <div className="orbit-node node-lime" />

              <div className="hero-monogram">
                <span>AK</span>
                <i>✳</i>
              </div>

              <span className="visual-coordinate coordinate-top">26°50′ N</span>
              <span className="visual-coordinate coordinate-bottom">80°56′ E</span>
              <span className="visual-caption">THINK / BUILD / IMPROVE</span>
            </div>
          </div>

          <div className="hero-foot page-wrap">
            <a href="#point-of-view" className="scroll-cue">
              <span>SCROLL TO EXPLORE</span>
              <i />
            </a>

            <div className="hero-disciplines">
              <span>DESIGN</span>
              <b>✳</b>
              <span>CODE</span>
              <b>✳</b>
              <span>SYSTEMS</span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                className="ticker-group"
                key={index}
                aria-hidden={index === 1}
              >
                <span>BACKEND SYSTEMS</span>
                <b>✳</b>
                <span>CREATIVE TECHNOLOGY</span>
                <b>✳</b>
                <span>FULL-STACK CRAFT</span>
                <b>✳</b>
                <span>APPLIED AI</span>
                <b>✳</b>
                <span>PRODUCT THINKING</span>
                <b>✳</b>
              </div>
            ))}
          </div>
        </div>

        <section className="point-section page-wrap" id="point-of-view">
          <SectionEyebrow number="01">POINT OF VIEW</SectionEyebrow>

          <div className="point-layout">
            <h2 className="point-title reveal">
              Good work lives
              <br />
              between <em>thinking</em>
              <br />
              and making.
            </h2>

            <div className="point-copy reveal delay-2">
              <p className="point-lead">
                I work across the seam between ideas and implementation.
              </p>

              <p>
                That means zooming out to find the right question, then going
                deep enough to make the answer real — with clean architecture,
                careful experiments, and attention to the details users
                actually feel.
              </p>

              <a className="text-link" href="#about">
                A LITTLE MORE ABOUT ME <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="point-foot">
            <span>CURIOUS BY DEFAULT</span>
            <span>PRECISE BY DESIGN</span>
            <span>ALWAYS IN PROGRESS</span>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="page-wrap">
            <div className="section-intro-row">
              <SectionHeading
                number="02"
                eyebrow="SELECTED WORK / 2025—2026"
                title="Made to"
                accent="matter."
              />

              <p className="section-intro-copy reveal delay-2">
                Four projects. Different problems. One common idea: build
                thoughtfully, measure what matters, and make the result
                dependable.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  index={index}
                />
              ))}
            </div>

            <div className="work-footer reveal">
              <span>FOUR BUILDS. ZERO SHORTCUTS.</span>
              <a
                className="text-link"
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
              >
                MORE ON GITHUB <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="page-wrap about-layout">
            <div className="about-main">
              <SectionHeading
                number="03"
                eyebrow="A LITTLE ABOUT ME"
                title="Curiosity is"
                accent="the constant."
              />

              <h3 className="about-statement reveal">
                I enjoy the engineering
                <br />
                behind the <em>experience.</em>
              </h3>

              <div className="about-text reveal delay-2">
                <p>
                  I’m an Information Technology undergraduate at the Indian
                  Institute of Information Technology, Lucknow. My interests
                  revolve around backend engineering, distributed systems, and
                  applied AI.
                </p>

                <p>
                  From asynchronous delivery and agent evaluation to fairness
                  auditing and persistent AI memory, I enjoy projects where
                  architecture, experimentation, and measurable results come
                  together.
                </p>
              </div>

              <div className="about-signoff reveal">
                <span>STAY CURIOUS.</span>
                <span>KEEP BUILDING. ✳</span>
              </div>
            </div>

            <aside className="education-card reveal delay-2">
              <div className="education-heading">
                <GraduationCap size={20} />
                <span>EDUCATION / BACKGROUND</span>
              </div>

              <div className="education-entry">
                <span className="education-date">AUG 2024 — JUN 2028</span>
                <h3>Indian Institute of Information Technology, Lucknow</h3>
                <p>Bachelor of Technology · Information Technology</p>

                <div className="education-score">
                  <span>CGPA</span>
                  <strong>9.36 / 10</strong>
                </div>
              </div>

              <div className="education-rule" />

              <div className="education-entry">
                <span className="education-date">MAY 2023 — MAY 2024</span>
                <h3>Vrindavan Public School</h3>
                <p>Senior Secondary Education · CBSE · Ajmer</p>

                <div className="education-score">
                  <span>CLASS XII</span>
                  <strong>92.0%</strong>
                </div>
              </div>

              <div className="education-card-foot">
                <span>ALWAYS LEARNING. ALWAYS ITERATING.</span>
                <ArrowUpRight size={17} />
              </div>
            </aside>
          </div>
        </section>

        <section className="skills-section page-wrap" id="skills">
          <div className="section-intro-row">
            <SectionHeading
              number="04"
              eyebrow="THE TOOLKIT"
              title="The right tool"
              accent="for the job."
            />

            <p className="section-intro-copy reveal delay-2">
              Technologies and tools I’ve used across projects, engineering
              experiments, and coursework.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <div
                  className={`skill-group reveal delay-${(index % 3) + 1}`}
                  key={group.title}
                >
                  <div className="skill-group-top">
                    <span>0{index + 1}</span>
                    <Icon size={20} strokeWidth={1.5} />
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-pills">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="recognition-section">
          <div className="page-wrap">
            <div className="section-intro-row recognition-heading">
              <SectionHeading
                number="05"
                eyebrow="MILESTONES & RECOGNITION"
                title="A few things"
                accent="worth noting."
              />

              <p className="section-intro-copy reveal delay-2">
                A few markers along the way — and plenty more to learn.
              </p>
            </div>

            <div className="recognition-list">
              {achievements.map((item, index) => (
                <article
                  className={`recognition-row reveal delay-${(index % 3) + 1}`}
                  key={item.title}
                >
                  <span className="recognition-number">0{index + 1}</span>

                  <div className="recognition-copy">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>

                  <span className="recognition-tag">{item.tag}</span>
                  <ArrowUpRight className="recognition-arrow" size={18} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section page-wrap" id="contact">
          <div className="contact-panel reveal">
            <div className="contact-orbit contact-orbit-one" />
            <div className="contact-orbit contact-orbit-two" />

            <div className="contact-topline">
              <span>06 / THE NEXT CHAPTER</span>
              <span>GOOD IDEAS START SOMEWHERE.</span>
            </div>

            <div className="contact-content">
              <div className="contact-copy">
                <p>HAVE SOMETHING INTERESTING IN MIND?</p>

                <h2>
                  Let’s build
                  <br />
                  <em>what’s next.</em>
                </h2>

                <span>
                  Have an interesting problem, a collaboration idea, or want to
                  talk about engineering? My inbox is open.
                </span>
              </div>

              <a
                className="contact-circle"
                href={`mailto:${EMAIL}`}
                aria-label="Send me an email"
              >
                <span>
                  SAY
                  <br />
                  HELLO
                </span>
                <ArrowUpRight size={25} />
              </a>
            </div>

            <div className="contact-bottom">
              <button className="copy-email" onClick={copyEmail}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "EMAIL COPIED" : EMAIL}
              </button>

              <span>LET’S MAKE SOMETHING USEFUL ✳</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">AK</span>
          <span className="brand-name">Aaditya Kothari</span>
        </a>

        <span className="footer-note">
          MADE WITH CURIOSITY. © {new Date().getFullYear()}
        </span>

        <div className="footer-socials">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>

          {LINKEDIN && (
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          )}

          <a href={`mailto:${EMAIL}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </footer>

      <div className="copyright page-wrap">
        <span>© {new Date().getFullYear()} AADITYA KOTHARI</span>
        <span>DESIGNED TO BE EXPLORED ✳</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </div>
  );
}

export default App;