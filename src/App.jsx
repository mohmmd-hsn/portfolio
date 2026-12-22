import React, { useEffect, useRef, useState } from "react";

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || "mohmmdhsn7@gmail.com";
const TELEGRAM_ID = "mohmmd_hsn";
const DISPLAY_NAME = "mohmmd_hsn";
const ACCENTS = ["blue", "violet", "cyan"];
const fileUrl = key => (/^(https:\/\/|\/(?!\/))/.test(key) ? key : null);

function fromApi(p, i) {
  return {
    id: p.id,
    number: String(i + 1).padStart(2, "0"),
    category: p.category || "PROJECT",
    title: p.title,
    description: p.description,
    details: p.details || p.description,
    tags: p.tags || [],
    accent: ACCENTS[i % ACCENTS.length],
    image: p.image_key ? fileUrl(p.image_key) : null,
    download: p.download_key ? fileUrl(p.download_key) : null,
    downloadName: p.download_name,
    status: p.download_key ? "AVAILABLE" : "DOWNLOAD NOT AVAILABLE YET"
  };
}

const projects = [
  {
    id: "work-hours",
    number: "01",
    category: "PRODUCTIVITY SYSTEM",
    title: "Work Hours & Task Management",
    description: "A web-based workspace for organizing working hours, tracking tasks, and keeping team activity structured.",
    tags: ["Java", "JavaScript", "JSON", "Web App"],
    accent: "blue",
    status: "DEMO PACKAGE COMING SOON",
    details: "A practical management system designed to make daily work tracking clearer. The project focuses on task organization, work-hour records, and role-aware access."
  },
  {
    id: "equipment",
    number: "02",
    category: "ASSET MANAGEMENT",
    title: "Equipment & Laptop Management",
    description: "A centralized system for tracking equipment, laptop assignments, and handover records.",
    tags: ["Java", "JavaScript", "JSON", "Management"],
    accent: "violet",
    status: "DEMO PACKAGE COMING SOON",
    details: "A lightweight equipment-management application that helps keep device information and handover history organized in one place."
  },
  {
    id: "school",
    number: "03",
    category: "EDUCATION TECHNOLOGY",
    title: "School Management Platform",
    description: "A growing platform concept that brings multiple school workflows together in one place.",
    tags: ["System Design", "Web", "Java"],
    accent: "cyan",
    status: "IN DEVELOPMENT",
    details: "A broader platform concept for connecting independent school tools through a unified interface. More details will be added as the project develops."
  }
];

function ProjectPreview({ accent, image }) {
  if (image) return <img className="project-media" src={image} alt="" loading="lazy" />;
  return (
    <div className={`project-preview ${accent}`} aria-hidden="true">
      <div className="preview-top">
        <span className="preview-dot" /><span className="preview-dot" /><span className="preview-dot" />
        <span className="preview-label">WORKSPACE / OVERVIEW</span>
        <span className="preview-avatar">VC</span>
      </div>
      <div className="preview-body">
        <div className="preview-sidebar"><i /><i /><i /><i /></div>
        <div className="preview-main">
          <div className="preview-heading" />
          <div className="preview-subheading" />
          <div className="preview-stats">
            <div><b /><small /></div><div><b /><small /></div><div><b /><small /></div>
          </div>
          <div className="preview-chart"><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="preview-lines"><i /><i /><i /></div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <ProjectPreview accent={project.accent} image={project.image} />
      <div className="project-content">
        <div className="project-meta"><span>{project.category}</span><span>{project.number}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <button className="text-button" onClick={() => onOpen(project)}>Explore project <span>↗</span></button>
      </div>
    </article>
  );
}

function App() {
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [items, setItems] = useState(projects);
  const closeRef = useRef(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${import.meta.env.BASE_URL}projects.json`, { signal: ctrl.signal, cache: "no-cache" })
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(list => Array.isArray(list) && list.length && setItems(list.map(fromApi)))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    if (!selected && !menuOpen) return;
    const onKey = e => {
      if (e.key !== "Escape") return;
      setSelected(null);
      setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, menuOpen]);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; };
  }, [selected]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">V</span>
          <span>VIBE<span className="brand-muted">CODER</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="main-nav">☰</button>
        <nav id="main-nav" className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#contact" onClick={closeMenu} className="nav-contact">Let's talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-pulse" /> INDEPENDENT BUILDER · SOFTWARE & DIGITAL SOLUTIONS</div>
            <h1>Turning ideas<br />into <span className="gradient-text">digital reality.</span></h1>
            <p className="hero-description">I'm <b style={{color:"#eaf0ff"}}>{DISPLAY_NAME}</b>, a Vibe Coder who enjoys turning ideas into practical software, useful web applications, and technology-driven solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-quiet" href="#about">A little about me <span>↓</span></a>
            </div>
            <div className="hero-footnote"><span className="mini-line" /> BUILDING · TESTING · IMPROVING</div>
          </div>
          <div className="hero-art" role="img" aria-label="Abstract digital interface illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-glass">
              <div className="glass-top"><span>CREATIVE WORKSPACE</span><span className="live-indicator">● ONLINE</span></div>
              <div className="code-lines"><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="glass-bottom"><span>IDEA → BUILD → IMPROVE</span><b>✳</b></div>
            </div>
            <div className="floating-chip chip-one">⌘ &nbsp; BUILD</div>
            <div className="floating-chip chip-two">✦ &nbsp; CREATE</div>
            <div className="hero-grid" />
          </div>
        </section>

        <section className="intro-strip section-wrap">
          <div><span className="strip-label">MY APPROACH</span><strong>Curiosity first. <em>Solutions always.</em></strong></div>
          <p>I believe good software should solve real problems, feel intuitive, and keep getting better.</p>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <div className="section-heading">
            <div><div className="eyebrow">SELECTED WORK</div><h2>Featured <span className="gradient-text">projects.</span></h2></div>
            <p>A selection of systems and applications<br className="desktop-break" /> I've been building.</p>
          </div>
          <div className="project-grid">
            {items.map(project => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-index">About</div>
          <div className="about-copy">
            <div className="eyebrow">A PRACTICAL MINDSET</div>
            <h2>From an idea<br />to something <span className="gradient-text">useful.</span></h2>
            <p>I'm interested in building software that makes everyday work simpler. I enjoy exploring how applications, systems, and infrastructure come together to create reliable digital tools.</p>
            <p>This portfolio is a growing collection of my experiments, practical projects, and things I've learned along the way.</p>
          </div>
          <div className="about-stamp"><span>THINK</span><b>✳</b><span>MAKE</span><b>✳</b><span>REFINE</span></div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <div className="section-heading">
            <div><div className="eyebrow">TOOLS & TECHNOLOGIES</div><h2>Things I <span className="gradient-text">work with.</span></h2></div>
          </div>
          <div className="skill-list">
            {["Java", "JavaScript", "HTML & CSS", "React", "JSON", "Git & GitHub", "Web Application Development", "System Administration"].map(skill =>
              <div className="skill-item" key={skill}><span>{skill}</span><span className="skill-arrow">↗</span></div>
            )}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="eyebrow">HAVE A PROJECT IN MIND?</div>
          <h2>Let's make something<br /><span className="gradient-text">meaningful.</span></h2>
          <p>Have a question or want to connect? Feel free to get in touch.</p>
          <div className="hero-actions" style={{justifyContent:"center",flexWrap:"wrap"}}>
            <a className="button button-primary" href={`mailto:${CONTACT_EMAIL}`}>Email me <span>↗</span></a>
            <a className="button button-quiet" href={`https://t.me/${TELEGRAM_ID}`} target="_blank" rel="noopener noreferrer">Telegram @{TELEGRAM_ID} <span>↗</span></a>
          </div>
          <p className="contact-note">{CONTACT_EMAIL} · @{TELEGRAM_ID}</p>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">V</span><span>VIBE<span className="brand-muted">CODER</span></span></a>
        <span>DESIGNED TO BUILD · {DISPLAY_NAME} · © {new Date().getFullYear()}</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={e => e.stopPropagation()}>
            <button ref={closeRef} className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <div className="eyebrow">{selected.category} · PROJECT {selected.number}</div>
            <h2>{selected.title}</h2>
            <ProjectPreview accent={selected.accent} image={selected.image} />
            <p>{selected.details}</p>
            <div className="tags">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            {selected.download
              ? <a className="button button-primary download-link" href={selected.download} download={selected.downloadName || true}>Download {selected.downloadName || "project file"} <span>↓</span></a>
              : <div className="download-placeholder"><span>↓</span><div><b>{selected.status}</b><small>A downloadable package will be added here.</small></div></div>}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
