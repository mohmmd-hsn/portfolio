import React, { useEffect, useRef, useState } from "react";

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || "mohmmdhsn7@gmail.com";
const TELEGRAM_ID = "mohmmd_hsn";
const DISPLAY_NAME = "mohmmd_hsn";
const toFa = v => String(v).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
const ACCENTS = ["blue", "violet", "cyan"];
const fileUrl = key => (/^(https:\/\/|\/(?!\/))/.test(key) ? key : null);

function fromApi(p, i) {
  return {
    id: p.id,
    number: toFa(String(i + 1).padStart(2, "0")),
    category: p.category || "پروژه",
    title: p.title,
    description: p.description,
    details: p.details || p.description,
    tags: p.tags || [],
    accent: ACCENTS[i % ACCENTS.length],
    image: p.image_key ? fileUrl(p.image_key) : null,
    download: p.download_key ? fileUrl(p.download_key) : null,
    downloadName: p.download_name,
    extras: (Array.isArray(p.extra_downloads) ? p.extra_downloads : []).map(e => ({ url: fileUrl(e.key || ""), name: e.name, label: e.label || e.name })).filter(e => e.url),
    status: p.download_key ? "آماده دانلود" : "دانلود هنوز آماده نیست"
  };
}

const projects = [
  { id: "p1", number: "۰۱", category: "برنامه وب", title: "نمونه پروژه", description: "پروژه‌ها از فایل projects.json خوانده می‌شوند.", tags: ["Web"], accent: "blue", status: "دانلود هنوز آماده نیست", details: "پروژه‌ها از فایل projects.json خوانده می‌شوند.", extras: [] }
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
        <button className="text-button" onClick={() => onOpen(project)}>مشاهده پروژه <span>↖</span></button>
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
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="باز و بسته کردن منو" aria-expanded={menuOpen} aria-controls="main-nav">☰</button>
        <nav id="main-nav" className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={closeMenu}>خانه</a>
          <a href="#projects" onClick={closeMenu}>پروژه‌ها</a>
          <a href="#about" onClick={closeMenu}>درباره من</a>
          <a href="#skills" onClick={closeMenu}>مهارت‌ها</a>
          <a href="#contact" onClick={closeMenu} className="nav-contact">ارتباط با من <span>↖</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-pulse" /> سازنده مستقل · نرم‌افزار و راهکارهای دیجیتال</div>
            <h1>ایده‌ها را به<br /><span className="gradient-text">واقعیت دیجیتال</span> تبدیل می‌کنم.</h1>
            <p className="hero-description">من <b style={{color:"#eaf0ff"}}><bdi>{DISPLAY_NAME}</bdi></b> هستم؛ یک Vibe Coder که دوست دارد ایده‌ها را به نرم‌افزارهای کاربردی، برنامه‌های وب مفید و راهکارهای فناورانه تبدیل کند.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">مشاهده کارهایم <span>↖</span></a>
              <a className="button button-quiet" href="#about">کمی درباره من <span>↓</span></a>
            </div>
            <div className="hero-footnote"><span className="mini-line" /> ساختن · آزمایش · بهتر کردن</div>
          </div>
          <div className="hero-art" role="img" aria-label="تصویر انتزاعی از یک رابط دیجیتال">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-glass">
              <div className="glass-top"><span>فضای خلاقانه</span><span className="live-indicator">● آنلاین</span></div>
              <div className="code-lines"><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="glass-bottom"><span>ایده ← ساخت ← بهبود</span><b>✳</b></div>
            </div>
            <div className="floating-chip chip-one">⌘ &nbsp; ساخت</div>
            <div className="floating-chip chip-two">✦ &nbsp; خلق</div>
            <div className="hero-grid" />
          </div>
        </section>

        <section className="intro-strip section-wrap">
          <div><span className="strip-label">رویکرد من</span><strong>اول کنجکاوی. <em>همیشه راه‌حل.</em></strong></div>
          <p>باور دارم نرم‌افزار خوب باید مشکل واقعی را حل کند، ساده و شهودی باشد و مدام بهتر شود.</p>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <div className="section-heading">
            <div><div className="eyebrow">نمونه کارها</div><h2>پروژه‌های <span className="gradient-text">منتخب.</span></h2></div>
            <p>مجموعه‌ای از سیستم‌ها و برنامه‌هایی<br className="desktop-break" /> که ساخته‌ام.</p>
          </div>
          <div className="project-grid">
            {items.map(project => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-index">درباره</div>
          <div className="about-copy">
            <div className="eyebrow">نگاه کاربردی</div>
            <h2>از یک جرقه در ذهن<br />تا یک <span className="gradient-text">برنامه کاربردی</span></h2>
            <p>من به دنیای فناوری، برنامه‌نویسی و خلق راهکارهای کاربردی علاقه‌مندم. همیشه برایم جذاب بوده که چطور می‌توان یک ایده ساده را به ابزاری تبدیل کرد که یک مشکل واقعی را حل کند.</p>
            <p>در مسیر یادگیری و توسعه مهارت‌هایم، روی حوزه‌های مختلفی از جمله طراحی و توسعه نرم‌افزار، برنامه‌نویسی، سیستم‌های دیجیتال و طراحی رابط کاربری کار کرده‌ام.</p>
            <p>تجربه ساخت ابزارهای مدیریتی، از جمله سیستم مدیریت لپ‌تاپ و تجهیزات و همچنین مدیریت ساعت کاری و وظایف، به من این فرصت را داده تا ایده‌هایم را از مرحله طراحی تا پیاده‌سازی دنبال کنم.</p>
            <p>برای من یادگیری فقط به دانستن محدود نمی‌شود؛ ترجیح می‌دهم تجربه کنم، بسازم، اشتباه کنم و هر بار راهکار بهتری پیدا کنم.</p>
            <p>هدف من ساختن چیزهایی است که صرفاً زیبا یا پیچیده نباشند، بلکه واقعاً کاربرد داشته باشند.</p>
          </div>
          <div className="about-stamp"><span>بیندیش</span><b>✳</b><span>بساز</span><b>✳</b><span>بهتر کن</span></div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <div className="section-heading">
            <div><div className="eyebrow">ابزارها و فناوری‌ها</div><h2>چیزهایی که <span className="gradient-text">با آن‌ها کار می‌کنم.</span></h2></div>
          </div>
          <div className="skill-list">
            {["Java", "JavaScript", "HTML و CSS", "React", "JSON", "Git و GitHub", "توسعه برنامه‌های وب", "مدیریت سیستم"].map(skill =>
              <div className="skill-item" key={skill}><span>{skill}</span><span className="skill-arrow">↗</span></div>
            )}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="eyebrow">پروژه‌ای در ذهن دارید؟</div>
          <h2>بیایید چیزی<br /><span className="gradient-text">ارزشمند بسازیم.</span></h2>
          <p>جهت درخواست و ارتباط با سازنده</p>
          <div className="hero-actions" style={{justifyContent:"center",flexWrap:"wrap"}}>
            <a className="button button-primary" href={`mailto:${CONTACT_EMAIL}`}>ایمیل بزنید <span>↖</span></a>
            <a className="button button-quiet" href={`https://t.me/${TELEGRAM_ID}`} target="_blank" rel="noopener noreferrer">تلگرام <bdi>@{TELEGRAM_ID}</bdi> <span>↖</span></a>
          </div>
          <p className="contact-note"><bdi>{CONTACT_EMAIL}</bdi> · <bdi>@{TELEGRAM_ID}</bdi></p>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">V</span><span>VIBE<span className="brand-muted">CODER</span></span></a>
        <span>ساخته‌شده برای ساختن · <bdi>{DISPLAY_NAME}</bdi> · © {new Date().toLocaleDateString("fa-IR", { year: "numeric" })}</span>
        <a href="#home">بازگشت به بالا ↑</a>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={e => e.stopPropagation()}>
            <button ref={closeRef} className="modal-close" onClick={() => setSelected(null)} aria-label="بستن">×</button>
            <div className="eyebrow">{selected.category} · پروژه {selected.number}</div>
            <h2>{selected.title}</h2>
            <ProjectPreview accent={selected.accent} image={selected.image} />
            <p>{selected.details}</p>
            <div className="tags">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            {selected.download
              ? <a className="button button-primary download-link" href={selected.download} download={selected.downloadName || true}>دانلود <bdi>{selected.downloadName || "فایل پروژه"}</bdi> <span>↓</span></a>
              : <div className="download-placeholder"><span>↓</span><div><b>{selected.status}</b><small>فایل قابل دانلود به‌زودی اینجا قرار می‌گیرد.</small></div></div>}
            {selected.extras.map(e => <a key={e.url} className="button button-quiet download-link" href={e.url} download={e.name || true}>دانلود <bdi>{e.label}</bdi> <span>↓</span></a>)}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
