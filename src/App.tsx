import React, { useState, useEffect } from 'react';
import './App.css';
import {
  PROFILE_DATA,
  DOCUMENTATION_DATA,
  PROJECTS_DATA,
  CERTIFICATES_DATA,
  type ProjectItem,
  type CertificateItem,
} from './data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'documentation', label: 'Documentation' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificate', label: 'Certificate' },
  { id: 'contact', label: 'Contact' },
] as const;

const HERO_STARS = [
  { left: '8%', top: '18%', size: 3, dur: '3.6s', delay: '0s', tint: 'cyan' },
  { left: '16%', top: '72%', size: 2, dur: '4.8s', delay: '0.6s', tint: '' },
  { left: '22%', top: '34%', size: 3, dur: '4.2s', delay: '1.1s', tint: 'purple' },
  { left: '28%', top: '82%', size: 2, dur: '5.1s', delay: '0.3s', tint: 'cyan' },
  { left: '36%', top: '16%', size: 2, dur: '3.9s', delay: '1.4s', tint: '' },
  { left: '44%', top: '88%', size: 3, dur: '4.5s', delay: '0.8s', tint: 'purple' },
  { left: '54%', top: '12%', size: 2, dur: '3.7s', delay: '0.2s', tint: 'cyan' },
  { left: '63%', top: '78%', size: 3, dur: '4.9s', delay: '1.2s', tint: '' },
  { left: '72%', top: '22%', size: 3, dur: '4.1s', delay: '0.5s', tint: 'purple' },
  { left: '79%', top: '66%', size: 2, dur: '5.3s', delay: '1.6s', tint: 'cyan' },
  { left: '86%', top: '36%', size: 3, dur: '3.8s', delay: '0.9s', tint: '' },
  { left: '92%', top: '76%', size: 2, dur: '4.6s', delay: '0.4s', tint: 'purple' },
  { left: '12%', top: '52%', size: 2, dur: '5.0s', delay: '1.8s', tint: 'cyan' },
  { left: '89%', top: '15%', size: 2, dur: '4.3s', delay: '1.0s', tint: 'cyan' },
];

const SIMPLE_SKILL_GROUPS = [
  {
    title: 'Frontend',
    accent: 'cyan',
    items: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
  },
  {
    title: 'Backend',
    accent: 'indigo',
    items: ['Node.js', 'Python', 'MongoDB', 'REST APIs', 'MySQL'],
  },
  {
    title: 'Tools & Others',
    accent: 'purple',
    items: ['Git', 'Figma', 'Design Graphics', 'Editing'],
  },
] as const;

export function App() {
  const [activeNav, setActiveNav] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Modals
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  // Carousel indices (Projects & Certificate)
  const [projectSlide, setProjectSlide] = useState<number>(0);
  const [certSlide, setCertSlide] = useState<number>(0);

  const prevProject = () =>
    setProjectSlide((prev) => (prev === 0 ? PROJECTS_DATA.length - 1 : prev - 1));
  const nextProject = () =>
    setProjectSlide((prev) => (prev === PROJECTS_DATA.length - 1 ? 0 : prev + 1));

  const prevCert = () =>
    setCertSlide((prev) => (prev === 0 ? CERTIFICATES_DATA.length - 1 : prev - 1));
  const nextCert = () =>
    setCertSlide((prev) => (prev === CERTIFICATES_DATA.length - 1 ? 0 : prev + 1));

  // Contact Form State
  const [senderName, setSenderName] = useState<string>('');
  const [senderEmail, setSenderEmail] = useState<string>('');
  const [senderMessage, setSenderMessage] = useState<string>('');
  const [formSentMsg, setFormSentMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  // Navbar scroll shadow + active section tracking
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveNav(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-reveal animation via IntersectionObserver (matching video transitions)
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close modal with ESC
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock page scroll while any modal is open
  useEffect(() => {
    const isModalOpen = Boolean(selectedCert || selectedProject);
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    document.documentElement.style.overflow = isModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [selectedCert, selectedProject]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE_DATA.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const nameVal = senderName.trim() || 'Visitor';
    const emailVal = senderEmail.trim() || '-';
    const msgVal = senderMessage.trim() || 'Hello Muhammad Fadil Faqih!';

    setFormSentMsg(`Message from ${nameVal} is ready to be sent to ${PROFILE_DATA.email}.`);

    const subject = encodeURIComponent(`[Portfolio] Message from ${nameVal}`);
    const body = encodeURIComponent(
      `Name: ${nameVal}\nEmail: ${emailVal}\n\nMessage:\n${msgVal}`
    );
    window.open(`mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`, '_blank');

    setTimeout(() => {
      setSenderName('');
      setSenderEmail('');
      setSenderMessage('');
    }, 1000);
  };

  return (
    <div className="portfolio-page">
      {/* Floating Ambient Cyan & Purple Glow Orbs */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb orb-cyan" />
        <div className="ambient-orb orb-purple" />
        <div className="ambient-orb orb-mid" />
      </div>

      {/* ====================================================================
          STICKY FROSTED GLASS NAVBAR
          ==================================================================== */}
      <header className={`top-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
          >
            Fadil Faqih
          </a>

          <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link-btn ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* ====================================================================
          1. PROFILE SINGKAT (HERO SECTION WITH STARFIELD & BOUNCING MOUSE)
          ==================================================================== */}
      <section id="home" className="hero-section">
        <div className="hero-stars-layer" aria-hidden="true">
          {HERO_STARS.map((s, idx) => (
            <span
              key={idx}
              className={`hero-star ${s.tint}`}
              style={
                {
                  left: s.left,
                  top: s.top,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  '--dur': s.dur,
                  '--delay': s.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="hero-content">
          <div className="welcome-pill">
            <span className="wave-emoji">👋</span>
            <span>Welcome to my portfolio</span>
          </div>

          <h1 className="hero-name">Muhammad Fadil Faqih</h1>

          <p className="hero-subtitle">Web Developer</p>

          <p className="hero-desc">
            As a fresh graduate from Universitas Indraprasta, I am passionate about web and
            software development. I enjoy solving problems through clean code while focusing on
            detail and teamwork.
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-pill-cyan"
              onClick={() => scrollToSection('contact')}
            >
              <span>✉</span>
              <span>Contact Me</span>
            </button>
            <button
              type="button"
              className="btn-pill-purple-outline"
              onClick={() => scrollToSection('projects')}
            >
              <span>💼</span>
              <span>View My Work</span>
            </button>
          </div>

          <button
            type="button"
            className="scroll-mouse-btn"
            aria-label="Scroll to About Me"
            onClick={() => scrollToSection('about')}
          >
            <div className="mouse-outline">
              <div className="mouse-wheel" />
            </div>
          </button>
        </div>
      </section>

      {/* ====================================================================
          2. ABOUT ME
          ==================================================================== */}
      <section id="about" className="content-section reveal">
        <div className="section-heading-wrap">
          <h2 className="section-title">About Me</h2>
          <div className="section-underline" />
        </div>

        <div className="about-intro-row">
          <div className="about-photo-card">
            <img
              src="./profile-fadil.jpg"
              alt="Muhammad Fadil Faqih"
              className="about-photo-img"
            />
          </div>

          <div className="glass-card about-bio-card">
            <p className="about-bio-text">
              <span className="hl-cyan">Informatics Engineering</span> graduate from{' '}
              <span className="hl-purple">Universitas Indraprasta PGRI (UNINDRA)</span>, with
              hands-on experience building projects that range from simple websites to more complex
              applications. I enjoy combining technical skills with{' '}
              <span className="hl-cyan">creative problem-solving</span> to deliver solutions that
              are effective and engaging.
            </p>
            <p className="about-bio-text">
              I work well both in a <span className="hl-purple">team and independently</span>, and
              I adapt easily to new people from diverse backgrounds. I have also been actively
              involved in both academic and non-academic activities.
            </p>
          </div>
        </div>

        <div className="about-pillars-grid">
          <div className="glass-card pillar-card accent-cyan">
            <div className="icon-square cyan">
              <svg
                width="26"
                height="20"
                viewBox="0 0 28 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="7 7 2 12 7 17" />
                <line x1="16" y1="5" x2="12" y2="19" />
                <polyline points="21 7 26 12 21 17" />
              </svg>
            </div>
            <h3 className="pillar-title">Clean Code</h3>
            <p className="pillar-desc">
              Writing maintainable, scalable code that stands the test of time.
            </p>
          </div>

          <div className="glass-card pillar-card accent-indigo">
            <div className="icon-square indigo">🚀</div>
            <h3 className="pillar-title">Fast Learner</h3>
            <p className="pillar-desc">
              Always exploring new technologies and best practices.
            </p>
          </div>

          <div className="glass-card pillar-card accent-purple">
            <div className="icon-square purple">👥</div>
            <h3 className="pillar-title">Team Player</h3>
            <p className="pillar-desc">
              Collaborative approach to building great products together.
            </p>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. SKILLS & TECHNOLOGIES
          ==================================================================== */}
      <section id="skills" className="content-section reveal">
        <div className="section-heading-wrap">
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <div className="section-underline" />
        </div>

        <div className="skills-three-col">
          {SIMPLE_SKILL_GROUPS.map((group) => (
            <div key={group.title} className="glass-card skill-cat-card">
              <div className={`skill-cat-header accent-${group.accent}`}>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-cat-body">
                {group.items.map((item) => (
                  <span key={item} className={`skill-simple-tag accent-${group.accent}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          4. DOCUMENTATION (COSMIC GLASS PHOTO CARDS)
          ==================================================================== */}
      <section id="documentation" className="content-section reveal">
        <div className="section-heading-wrap">
          <h2 className="section-title">Documentation</h2>
          <div className="section-underline" />
          <p className="section-lead">
            Highlights from my internship and project experiences.
          </p>
        </div>

        <div className="doc-photo-grid">
          {DOCUMENTATION_DATA.map((doc, idx) => (
            <article
              key={doc.id}
              className={`glass-card doc-photo-card ${idx % 2 === 0 ? 'accent-cyan' : 'accent-purple'}`}
            >
              <div className="doc-photo-media">
                <img
                  src={doc.image}
                  alt={doc.caption}
                  className="doc-photo-img"
                  style={{ objectPosition: doc.imagePosition || 'center center' }}
                />
                <div className="doc-photo-overlay" />
                <span className={`doc-photo-pill ${idx % 2 === 0 ? 'cyan' : 'purple'}`}>
                  {doc.category}
                </span>
              </div>

              <div className="doc-photo-content">
                <div className="doc-photo-meta">{doc.date}</div>
                <h3 className="doc-photo-title">{doc.caption}</h3>
                <p className="doc-photo-desc">{doc.summary}</p>
                <div className="tags-row">
                  {doc.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ====================================================================
          5. PROJECT (FEATURED PROJECTS — HORIZONTAL CAROUSEL)
          ==================================================================== */}
      <section id="projects" className="content-section reveal">
        <div className="section-heading-wrap">
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-underline" />
        </div>

        <div className="carousel-shell">
          <button
            type="button"
            className="carousel-arrow carousel-arrow-side prev"
            aria-label="Previous project"
            onClick={prevProject}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${projectSlide * 100}%)` }}
            >
              {PROJECTS_DATA.map((prj, idx) => (
                <div key={prj.id} className="carousel-slide">
                  <article
                    className={`glass-card featured-project-card ${prj.previewImage ? 'has-preview' : ''}`}
                  >
                    <div className="project-card-body">
                      <div className="project-card-top">
                        <div className={`icon-square ${idx === 0 ? 'cyan' : 'purple'}`}>
                          {idx === 0 ? '📅' : '🌐'}
                        </div>
                        <span className="project-badge-pill">{prj.metrics}</span>
                      </div>

                      <h3 className="project-card-title">{prj.title}</h3>
                      <p className="project-card-sub">{prj.subtitle}</p>
                      <p className="project-card-desc">{prj.description}</p>

                      <ul className="project-highlights-list">
                        {prj.highlights.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>

                      <div className="tech-label-mini">Technologies &amp; Tools Used</div>
                      <div className="tags-row">
                        {prj.techStack.map((tech) => (
                          <span key={tech} className="tag-chip">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {prj.previewImage && (
                        <div className="project-action-row">
                          <button
                            type="button"
                            className="btn-pill-purple-outline"
                            onClick={() => setSelectedProject(prj)}
                          >
                            <span>🔍</span>
                            <span>View Website Preview</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {prj.previewImage && (
                      <div
                        className="project-preview-col"
                        title="Click to enlarge website preview"
                        onClick={() => setSelectedProject(prj)}
                      >
                        <div className="project-phone-frame">
                          <img
                            src={prj.previewImage}
                            alt={prj.previewCaption || prj.title}
                            className="project-phone-img"
                          />
                        </div>
                        <span className="project-preview-hint">
                          🔍 {prj.previewCaption || 'Click to zoom preview'}
                        </span>
                      </div>
                    )}
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-side next"
            aria-label="Next project"
            onClick={nextProject}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="carousel-controls-bar">
          <button
            type="button"
            className="carousel-arrow carousel-arrow-inline"
            aria-label="Previous project"
            onClick={prevProject}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="carousel-dots">
            {PROJECTS_DATA.map((prj, idx) => (
              <button
                key={prj.id}
                type="button"
                className={`carousel-dot ${projectSlide === idx ? 'active' : ''}`}
                aria-label={`Go to project ${idx + 1}`}
                onClick={() => setProjectSlide(idx)}
              />
            ))}
          </div>

          <span className="carousel-counter">
            0{projectSlide + 1} / 0{PROJECTS_DATA.length}
          </span>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-inline"
            aria-label="Next project"
            onClick={nextProject}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ====================================================================
          6. CERTIFICATE (VERIFIED CERTIFICATES — HORIZONTAL CAROUSEL)
          ==================================================================== */}
      <section id="certificate" className="content-section reveal">
        <div className="section-heading-wrap">
          <h2 className="section-title">Certificate</h2>
          <div className="section-underline" />
        </div>

        <div className="carousel-shell">
          <button
            type="button"
            className="carousel-arrow carousel-arrow-side prev"
            aria-label="Previous certificate"
            onClick={prevCert}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${certSlide * 100}%)` }}
            >
              {CERTIFICATES_DATA.map((cert) => (
                <div key={cert.id} className="carousel-slide">
                  <div className="glass-card cert-showcase-card">
                    {cert.previewImage && (
                      <div
                        className="cert-img-wrap"
                        title="Click to enlarge certificate"
                        onClick={() => setSelectedCert(cert)}
                      >
                        <img
                          src={cert.previewImage}
                          alt={cert.title}
                          className="cert-img-thumb"
                        />
                      </div>
                    )}

                    <div className="cert-info-col">
                      <span className="project-badge-pill" style={{ width: 'fit-content' }}>
                        {cert.badgeLabel || 'Verified Certificate'}
                      </span>
                      <h3 className="project-card-title" style={{ marginBottom: 0 }}>
                        {cert.title}
                      </h3>
                      <div className="cert-issuer-tag">
                        {cert.issuer} · {cert.date}
                      </div>
                      <p className="project-card-desc" style={{ marginBottom: '0.25rem' }}>
                        {cert.description}
                      </p>
                      <div className="tags-row" style={{ marginBottom: '0.75rem' }}>
                        {cert.skills.map((sk) => (
                          <span key={sk} className="tag-chip">
                            ✓ {sk}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn-pill-cyan"
                          onClick={() => setSelectedCert(cert)}
                        >
                          <span>Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-side next"
            aria-label="Next certificate"
            onClick={nextCert}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="carousel-controls-bar">
          <button
            type="button"
            className="carousel-arrow carousel-arrow-inline"
            aria-label="Previous certificate"
            onClick={prevCert}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="carousel-dots">
            {CERTIFICATES_DATA.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                className={`carousel-dot ${certSlide === idx ? 'active' : ''}`}
                aria-label={`Go to certificate ${idx + 1}`}
                onClick={() => setCertSlide(idx)}
              />
            ))}
          </div>

          <span className="carousel-counter">
            0{certSlide + 1} / 0{CERTIFICATES_DATA.length}
          </span>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-inline"
            aria-label="Next certificate"
            onClick={nextCert}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ====================================================================
          7. CONTACT & FOOTER (LET'S CONNECT!)
          ==================================================================== */}
      <section id="contact" className="content-section reveal">
        <div className="section-heading-wrap">
          <h2 className="section-title">Let&apos;s Connect!</h2>
          <div className="section-underline" />
          <p className="section-lead">
            Interested in discussing a web project, collaboration, or career opportunity? Feel
            free to reach out via email or social media below.
          </p>
        </div>

        <div className="contact-two-col">
          {/* Left Column: Email Me + Quick Info + LinkedIn & Instagram */}
          <div className="contact-left-stack">
            <div className="glass-card">
              <div className="email-card-header">
                <div className="icon-square cyan">✉</div>
                <div>
                  <div className="email-card-title">Email Me</div>
                  <div className="email-card-addr">{PROFILE_DATA.email}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <a href={`mailto:${PROFILE_DATA.email}`} className="btn-full-cyan" style={{ flex: 1 }}>
                  <span>✉</span>
                  <span>Get in Touch</span>
                </a>
                <button
                  type="button"
                  className="btn-pill-purple-outline"
                  style={{ borderRadius: '12px', padding: '0.75rem 1.1rem' }}
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="glass-card contact-work-card">
              <div>
                <h3 className="card-header-title" style={{ marginBottom: '0.45rem' }}>
                  Let&apos;s work together!
                </h3>
                <p className="feature-card-desc" style={{ marginBottom: '1rem' }}>
                  I&apos;m always interested in hearing about new projects and opportunities.
                  Whether you have a question or just want to say hi, feel free to reach out!
                </p>

                <div className="contact-info-rows">
                  <a
                    href="https://wa.me/6282111991056"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-info-link"
                  >
                    <span className="icon-square purple" style={{ width: '36px', height: '36px', fontSize: '0.95rem' }}>
                      📞
                    </span>
                    <span>+6282111991056</span>
                  </a>
                  <div className="contact-info-link" style={{ cursor: 'default' }}>
                    <span className="icon-square cyan" style={{ width: '36px', height: '36px', fontSize: '0.95rem' }}>
                      📍
                    </span>
                    <span>Jakarta, Indonesia</span>
                  </div>
                </div>
              </div>

              <div className="social-pills-row">
                <a
                  href={PROFILE_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link-pill"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5ZM6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56ZM8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE_DATA.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link-pill"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2ZM7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6ZM17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5ZM12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7ZM12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Simple Send Message Form */}
          <div className="glass-card contact-form-card">
            <form onSubmit={handleSendMessage} className="contact-form">
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Your name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="your.email@example.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group form-group-grow">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Your message..."
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  required
                />
              </div>

              {formSentMsg && <div className="form-status-msg">{formSentMsg}</div>}

              <button type="submit" className="btn-full-purple">
                <span>✈</span>
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom Footer */}
      <footer className="site-footer">
        © 2026 <span className="footer-accent-cyan">Muhammad Fadil Faqih</span> | Built with{' '}
        <span className="footer-accent-cyan">&lt;/&gt;</span> Passion and{' '}
        <span className="footer-accent-purple">✦</span> Purpose
      </footer>

      {/* ====================================================================
          MODAL: FULL PROJECT WEBSITE PREVIEW
          ==================================================================== */}
      {selectedProject && selectedProject.previewImage && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div
            className="modal-box modal-fit"
            style={{ maxWidth: '520px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-fit-header">
              <h3 className="modal-fit-title">{selectedProject.title}</h3>
              {selectedProject.previewCaption && (
                <div className="cert-issuer-tag">{selectedProject.previewCaption}</div>
              )}
            </div>
            <div className="modal-fit-media">
              <img
                src={selectedProject.previewImage}
                alt={selectedProject.title}
                className="modal-fit-img"
              />
            </div>
            <div className="modal-fit-footer">
              <button
                type="button"
                className="btn-pill-cyan"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: FULL CERTIFICATE ZOOM VIEW (FIT-TO-SCREEN, NO SCROLL)
          ==================================================================== */}
      {selectedCert && (
        <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div
            className="modal-box modal-fit"
            style={{ maxWidth: '880px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-fit-header">
              <h3 className="modal-fit-title">{selectedCert.title}</h3>
              <div className="cert-issuer-tag">{selectedCert.issuer}</div>
            </div>
            {selectedCert.previewImage && (
              <div className="modal-fit-media">
                <img
                  src={selectedCert.previewImage}
                  alt={selectedCert.title}
                  className="modal-fit-img"
                />
              </div>
            )}
            <div className="modal-fit-footer">
              <button
                type="button"
                className="btn-pill-cyan"
                onClick={() => setSelectedCert(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
