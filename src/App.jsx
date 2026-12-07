import { useState } from "react";
import { flushSync } from "react-dom";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import portrait from "./assets/a.jpg";
import resume from "./assets/AyazResume.pdf";
import eventImage from "./assets/EventBanner.png";
import musicImage from "./assets/MusicBanner.png";
import notesImage from "./assets/NotesBanner.png";
import weatherImage from "./assets/WeatherBanner.png";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "SalahTime", href: "#salahtime" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  {
    number: "01",
    title: "SalahTime",
    kind: "Mosque prayer display · In progress",
    description:
      "An in-progress 24/7 mosque display for Raspberry Pi Zero 2 W, bringing together a live clock, daily salah times, Azan and Jamat countdowns, Makrooh alerts, and the Hijri date. I’m building the Next.js/TypeScript kiosk UI with a Node.js/Express WebSocket backend and a DS3231 RTC for offline timekeeping.",
    visual: "salah-time",
    tags: ["Next.js", "TypeScript", "Node.js", "WebSocket", "Raspberry Pi"],
    status: "In progress",
  },
  {
    number: "02",
    title: "Royal Events",
    kind: "Event management platform",
    description:
      "A final-year project for planning events, venues, services, and bookings. Built with HTML, CSS, and JavaScript, with PHP and MySQL on the back end.",
    image: eventImage,
    imageAlt: "Royal Events event management website",
    tags: ["JavaScript", "PHP", "MySQL"],
    code: "https://github.com/Ayazpanar/RoyalEvent.git",
  },
  {
    number: "03",
    title: "A/P Music",
    kind: "Music discovery app",
    description:
      "A React music app connected to the Spotify API. Search for tracks, preview music, and organize songs into playlists.",
    image: musicImage,
    imageAlt: "A/P Music search results and playlist interface",
    tags: ["React", "JavaScript", "Spotify API"],
    demo: "https://ap-music-app.netlify.app/",
    code: "https://github.com/Ayazpanar/music-application.git",
  },
  {
    number: "04",
    title: "Sticky Thoughts",
    kind: "Notes app",
    description:
      "A lightweight notes app for creating, editing, and removing thoughts, with notes saved in the browser’s local storage.",
    image: notesImage,
    imageAlt: "Sticky Thoughts notes interface",
    tags: ["JavaScript", "Bootstrap", "Local storage"],
    demo: "https://aps-notes.netlify.app/",
    code: "https://github.com/Ayazpanar/notes.git",
  },
  {
    number: "05",
    title: "Weather, at a glance",
    kind: "Weather app",
    description:
      "A small React application that brings current weather information into a simple, focused city search.",
    image: weatherImage,
    imageAlt: "Weather app search screen",
    tags: ["React", "REST API", "CSS"],
    demo: "https://ap-weather-app.netlify.app/",
    code: "https://github.com/Ayazpanar/weather-app.git",
  },
];

const skillGroups = [
  {
    label: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Redux"],
  },
  {
    label: "UI & styling",
    skills: ["Tailwind CSS", "Sass", "Bootstrap", "Ant Design", "jQuery"],
  },
  {
    label: "Backend & data",
    skills: ["Node.js", "Express", "MongoDB", "MySQL", "REST APIs", "Contentstack SDK"],
  },
  {
    label: "Workflow",
    skills: ["Git", "GitHub", "Jest", "VS Code"],
  },
];

const education = [
  {
    qualification: "MSc — Computer Applications & IT",
    institution: "Hemchandracharya North Gujarat University, Patan",
    result: "CGPA 8.25",
  },
  {
    qualification: "BSc — Computer Applications & IT",
    institution: "Hemchandracharya North Gujarat University, Patan",
    result: "CGPA 7.80",
  },
  {
    qualification: "Higher Secondary Certificate",
    institution: "Aashish Vidhyalaya, Patan",
    result: "73%",
  },
  {
    qualification: "Secondary School Certificate",
    institution: "The New Era High School, Patan",
    result: "54%",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = window.localStorage.getItem("portfolio-theme");
      if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
      return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = (event) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const rootStyle = document.documentElement.style;
    const clearRevealOrigin = () => {
      rootStyle.removeProperty("--theme-reveal-x");
      rootStyle.removeProperty("--theme-reveal-y");
      rootStyle.removeProperty("--theme-reveal-radius");
    };

    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }

    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const originX = bounds.left + bounds.width / 2;
    const originY = bounds.top + bounds.height / 2;
    const farthestX = Math.max(originX, window.innerWidth - originX);
    const farthestY = Math.max(originY, window.innerHeight - originY);

    rootStyle.setProperty("--theme-reveal-x", `${originX}px`);
    rootStyle.setProperty("--theme-reveal-y", `${originY}px`);
    rootStyle.setProperty("--theme-reveal-radius", `${Math.hypot(farthestX, farthestY)}px`);

    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme));
      });
      transition.finished.then(clearRevealOrigin, clearRevealOrigin);
    } catch {
      clearRevealOrigin();
      setTheme(nextTheme);
    }
  };

  return (
    <div className={`site-shell theme-${theme}`}>
      <header className="site-header">
        <div className="header-inner page-width">
          <a className="wordmark" href="#top" aria-label="Ayaz Panar, home" onClick={closeMenu}>
            ayaz<span>.</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav
            className={`primary-navigation${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "light"}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <a className="nav-cta" href="mailto:ayazpanar0786@gmail.com" onClick={closeMenu}>
              Let&apos;s talk <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Frontend developer <span className="eyebrow-divider">/</span> India</p>
            <h1 id="hero-title">
              I build digital
              <span className="hero-title-accent">experiences<span className="period">.</span></span>
            </h1>
            <p className="hero-intro">
              I&apos;m Ayaz Panar — a frontend developer who cares about the details. I turn ideas into responsive, considered interfaces with React, Next.js, and a practical eye for how things work.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work <ArrowDownRight size={18} />
              </a>
              <a className="text-link" href={resume} download="Ayaz-Panar-Resume.pdf">
                Download résumé <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-footnote">
              <span>React · Next.js · TypeScript</span>
              <span className="hero-footnote-line" />
              <span>Building for the web</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <img src={portrait} alt="Ayaz Panar outdoors" />
              <div className="portrait-caption">
                <span className="caption-index">AP / 01</span>
                <span>Curious by nature.<br />Intentional by design.</span>
              </div>
            </div>
            <div className="orbit-note" aria-hidden="true">
              <span>Design minded</span>
              <span className="orbit-star">✳</span>
              <span>Code focused</span>
            </div>
            <span className="visual-coordinate" aria-hidden="true">23°50&apos; N&nbsp; 72°07&apos; E</span>
          </div>
          <a className="hero-scroll" href="#work" aria-label="Scroll to selected work">
            <span>Scroll to explore</span><ArrowDownRight size={17} />
          </a>
        </section>

        <div className="ticker" aria-label="Frontend development, interface craft, and thoughtful details">
          <div className="ticker-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span className="ticker-group" key={index}>
                <span>Frontend development</span><i>✳</i><span>Interface craft</span><i>✳</i><span>Thoughtful details</span><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="work-section page-width section-pad" id="work" aria-labelledby="work-title">
          <div className="section-heading work-heading">
            <div>
              <p className="eyebrow section-eyebrow"><span>01</span> Selected work</p>
              <h2 id="work-title">A few things<br /><em>made with care.</em></h2>
            </div>
            <p className="section-aside">Personal projects, small experiments, and the work that helped me grow as a developer.</p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-image-wrap${project.visual ? " salah-preview" : ""}`}>
                  {project.visual === "salah-time" ? (
                    <div className="salah-display" role="img" aria-label="SalahTime, a 24/7 mosque prayer display in progress">
                      <div className="salah-display-top"><span>PRAYER DISPLAY SYSTEM</span><span className="salah-display-live"><i /> IN DEVELOPMENT</span></div>
                      <div className="salah-display-main"><span>BUILT FOR CONTINUOUS USE</span><strong>Salah<span>Time</span></strong></div>
                      <div className="salah-display-bottom"><span>RASPBERRY PI ZERO 2 W</span><span>DS3231 · OFFLINE TIME</span></div>
                    </div>
                  ) : (
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                  )}
                  <span className="project-number">{project.number}</span>
                  {project.status && <span className="project-status">{project.status}</span>}
                  {project.demo && (
                    <a className="project-image-link" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>
                      <ArrowUpRight size={20} />
                    </a>
                  )}
                </div>
                <div className="project-meta">
                  <div>
                    <p className="project-kind">{project.kind}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-index">/{project.number}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-bottom">
                  <div className="tag-list" aria-label="Technologies">
                    {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-links">
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live <ArrowUpRight size={14} /></a>}
                    {project.code && <a href={project.code} target="_blank" rel="noreferrer">Code <Github size={14} /></a>}
                    {project.visual === "salah-time" && <a href="#salahtime">Case study <ArrowRight size={13} /></a>}
                    {project.status && <span className="project-progress"><i /> Currently building</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="case-study-section page-width section-pad" id="salahtime" aria-labelledby="salahtime-title">
          <div className="section-heading case-study-heading">
            <div>
              <p className="eyebrow section-eyebrow"><span>02</span> In-progress case study</p>
              <h2 id="salahtime-title">A useful screen for<br /><em>every prayer.</em></h2>
            </div>
            <p className="section-aside">SalahTime brings software, a small computer, and a real community use case together.</p>
          </div>

          <div className="case-study-panel">
            <article className="case-study-story">
              <span className="case-study-status"><i /> Currently building</span>
              <p className="case-study-kicker">The goal</p>
              <h3>A mosque display that stays clear, calm, and useful throughout the day.</h3>
              <p className="case-study-copy">SalahTime is a 24/7 prayer display for a Raspberry Pi Zero 2 W. The screen brings the daily schedule and the information people need at a glance into one focused interface.</p>
              <p className="case-study-kicker feature-kicker">Designed around</p>
              <div className="case-study-features">
                <div><span>01</span><strong>Daily salah times</strong></div>
                <div><span>02</span><strong>Azan &amp; Jamat countdowns</strong></div>
                <div><span>03</span><strong>Makrooh alerts</strong></div>
                <div><span>04</span><strong>Hijri date &amp; live clock</strong></div>
              </div>
            </article>

            <article className="case-study-build" aria-label="SalahTime current build details">
              <p className="case-study-kicker">Current build</p>
              <div className="case-study-flow">
                <div className="case-study-node"><span>01 / INTERFACE</span><strong>Next.js + TypeScript</strong><small>Kiosk display</small></div>
                <ArrowRight className="case-study-arrow" size={17} aria-hidden="true" />
                <div className="case-study-node"><span>02 / SERVICE</span><strong>Node.js + Express</strong><small>WebSocket updates</small></div>
                <ArrowRight className="case-study-arrow" size={17} aria-hidden="true" />
                <div className="case-study-node"><span>03 / DEVICE</span><strong>Pi Zero 2 W</strong><small>DS3231 offline clock</small></div>
              </div>
              <div className="case-study-milestone">
                <span className="milestone-mark"><ArrowUpRight size={16} /></span>
                <div>
                  <p>Next milestone</p>
                  <strong>Test the display on the Pi, including offline timekeeping and long-running behavior.</strong>
                </div>
              </div>
              <p className="case-study-footnote">Status: in progress · Hardware and software are being brought together.</p>
            </article>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-inner page-width">
            <div className="about-topline">
              <p className="eyebrow"><span>03</span> A little about me</p>
              <span className="about-mark" aria-hidden="true">AP<span>.</span></span>
            </div>
            <div className="about-content">
              <h2 id="about-title">Good interfaces make the complex feel <em>simple.</em></h2>
              <div className="about-detail">
                <p>I&apos;m a frontend developer with a foundation in Computer Applications &amp; IT and hands-on experience building for the web. I enjoy finding the clearest way through a problem, then sweating the small details that make a product feel natural to use.</p>
                <p>At Encora, I worked alongside a team on React and Next.js projects for Digital Voices and ASTM International. Away from client work, I keep learning by making useful things of my own.</p>
                <a className="about-link" href="#journey">More about my journey <ArrowRight size={17} /></a>
              </div>
            </div>
            <div className="about-stats" aria-label="Career highlights">
              <div><span className="stat-number">01</span><span className="stat-label">Internship<br />at Encora</span></div>
              <div><span className="stat-number">02</span><span className="stat-label">Client projects<br />contributed to</span></div>
              <div><span className="stat-number">05</span><span className="stat-label">Personal<br />projects</span></div>
              <div><span className="stat-number">01</span><span className="stat-label">Hardware project<br />in progress</span></div>
            </div>
          </div>
        </section>

        <section className="journey-section page-width section-pad" id="journey" aria-labelledby="journey-title">
          <div className="section-heading journey-heading">
            <div>
              <p className="eyebrow section-eyebrow"><span>04</span> Experience &amp; learning</p>
              <h2 id="journey-title">The path so far<span className="period">.</span></h2>
            </div>
            <p className="section-aside">A mix of production experience, academic foundations, and steady curiosity.</p>
          </div>

          <div className="journey-layout">
            <article className="experience-card timeline-card" aria-label="Professional journey timeline">
              <div className="timeline-heading">
                <div className="experience-icon"><Code2 size={20} /></div>
                <p className="eyebrow section-eyebrow"><span>01</span> Career timeline</p>
              </div>
              <ol className="journey-timeline">
                <li className="timeline-entry">
                  <span className="timeline-point">01</span>
                  <div className="timeline-entry-content">
                    <div className="timeline-meta"><span>JAN 2025 — JUN 2025</span><span>Ahmedabad, India</span></div>
                    <h3>Frontend Developer Intern</h3>
                    <p className="timeline-company">Encora Inc.</p>
                    <p>Contributed to responsive React and Next.js experiences, API integrations, and performance improvements in collaborative Agile teams.</p>
                    <div className="timeline-projects">
                      <div><strong>Digital Voices</strong><span>React · Redux · REST API</span></div>
                      <div><strong>ASTM International</strong><span>Next.js · TypeScript · Contentstack</span></div>
                    </div>
                  </div>
                </li>
                <li className="timeline-entry">
                  <span className="timeline-point timeline-point-current"><span /></span>
                  <div className="timeline-entry-content">
                    <div className="timeline-meta"><span>IN PROGRESS</span><span className="timeline-live"><i /> Current focus</span></div>
                    <h3>Independent builds</h3>
                    <p>Personal work spans event planning, music discovery, notes, and weather. I’m now bringing that experience to SalahTime, a mosque display that connects a web interface to dedicated hardware.</p>
                    <a className="timeline-link" href="#salahtime">Explore the SalahTime case study <ArrowRight size={15} /></a>
                  </div>
                </li>
              </ol>
            </article>

            <div className="journey-side">
              <section className="skills-card" aria-labelledby="skills-title">
                <p className="eyebrow section-eyebrow"><span>05</span> Tools I work with</p>
                <h3 id="skills-title">A flexible toolkit.</h3>
                <div className="skill-groups">
                  {skillGroups.map((group) => (
                    <div className="skill-group" key={group.label}>
                      <h4>{group.label}</h4>
                      <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="education-card" aria-labelledby="education-title">
                <div className="education-heading"><p className="eyebrow section-eyebrow"><span>06</span> Education</p><h3 id="education-title">Built on a strong foundation.</h3></div>
                <div className="education-list">
                  {education.map((item, index) => (
                    <article className="education-item" key={item.qualification}>
                      <span className="education-index">0{index + 1}</span>
                      <div><h4>{item.qualification}</h4><p>{item.institution}</p></div>
                      <span className="education-result">{item.result}</span>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>

        <section className="approach-section page-width section-pad" id="approach" aria-labelledby="approach-title">
          <div className="section-heading approach-heading">
            <div>
              <p className="eyebrow section-eyebrow"><span>07</span> How I build</p>
              <h2 id="approach-title">Thoughtful work,<br /><em>step by step.</em></h2>
            </div>
            <p className="section-aside">A practical process keeps the experience clear for people and the implementation grounded in real constraints.</p>
          </div>
          <div className="process-grid">
            <article className="process-card"><span className="process-number">01</span><p>Understand</p><h3>Start with the need.</h3><span>Clarify who the product serves, what they need to do, and where the real constraints are.</span></article>
            <article className="process-card"><span className="process-number">02</span><p>Shape</p><h3>Make the path clear.</h3><span>Organize content and interactions around the main task before adding visual polish.</span></article>
            <article className="process-card"><span className="process-number">03</span><p>Build</p><h3>Connect the pieces.</h3><span>Create responsive interfaces and bring together the APIs, data, and device behavior they depend on.</span></article>
            <article className="process-card"><span className="process-number">04</span><p>Refine</p><h3>Check the real world.</h3><span>Review edge cases, screen sizes, and the environments where the finished experience will run.</span></article>
          </div>
          <div className="approach-example"><span className="approach-example-label">Applied to SalahTime</span><p>Glanceable information, a display built for continuous use, and dependable timekeeping when the network is unavailable.</p><a href="#salahtime">See the project details <ArrowRight size={15} /></a></div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner page-width">
            <p className="eyebrow"><span>08</span> Have a good one in mind?</p>
            <div className="contact-main">
              <h2 id="contact-title">Let&apos;s make<br /><em>something matter.</em></h2>
              <a className="contact-button" href="mailto:ayazpanar0786@gmail.com" aria-label="Email Ayaz Panar">
                <ArrowUpRight size={32} />
              </a>
            </div>
            <div className="contact-bottom">
              <a className="contact-email" href="mailto:ayazpanar0786@gmail.com"><Mail size={17} /> ayazpanar0786@gmail.com</a>
              <div className="social-links">
                <a href="https://linkedin.com/in/ayazpanar" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
                <a href="https://github.com/ayazpanar" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
                <a href="https://wa.me/919909130787" target="_blank" rel="noreferrer"><Phone size={17} /> WhatsApp <ArrowUpRight size={13} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="wordmark footer-wordmark" href="#top">ayaz<span>.</span></a>
          <p>Designed &amp; built by Ayaz Panar</p>
          <a href="#top" className="back-to-top">Back to top <ArrowUpRight size={14} /></a>
          <span className="footer-year">© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
