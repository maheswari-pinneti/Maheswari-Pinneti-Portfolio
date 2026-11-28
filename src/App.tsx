import React, { useEffect, useState } from 'react';
import { ParticleCanvas } from './components/ParticleCanvas';
import { ProfileCard3D } from './components/ProfileCard3D';
import { SkillsFilter } from './components/SkillsFilter';
import { fetchProfileData, defaultProfileData } from './services/wpApi';
import { WordPressProfilePayload } from './types/portfolio';

export const App: React.FC = () => {
  const [profile, setProfile] = useState<WordPressProfilePayload>(defaultProfileData);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('maheswari_sidebar_collapsed') === 'true';
  });
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [isCardFlipped, setIsCardFlipped] = useState<boolean>(false);
  const [copiedToast, setCopiedToast] = useState<boolean>(false);
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingPct, setLoadingPct] = useState<number>(0);

  useEffect(() => {
    const duration = 3000;
    const start = performance.now();
    let animId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      setLoadingPct(Math.floor(progress * 100));

      if (progress < 1) {
        animId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsLoading(false);
          document.body.classList.add('app-loaded');
        }, 150);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const copyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('pinnetimaheswari17@gmail.com');
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  const getGreetingInfo = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return {
        emoji: '🌅',
        title: 'Good Morning!',
        tag: 'Welcome, Visitor',
        subtitle: 'Have an inspiring and productive day ahead'
      };
    } else if (hour >= 12 && hour < 17) {
      return {
        emoji: '☀️',
        title: 'Good Afternoon!',
        tag: 'Welcome, Explorer',
        subtitle: 'Welcome to my engineering portfolio'
      };
    } else if (hour >= 17 && hour < 22) {
      return {
        emoji: '🌇',
        title: 'Good Evening!',
        tag: 'Welcome, Colleague',
        subtitle: 'Thanks for visiting my portfolio tonight'
      };
    } else {
      return {
        emoji: '🌙',
        title: 'Good Night!',
        tag: 'Night Owl Mode',
        subtitle: 'Burning the midnight oil? Welcome!'
      };
    }
  };

  const greeting = getGreetingInfo();

  useEffect(() => {
    fetchProfileData().then(data => setProfile(data));
  }, []);

  useEffect(() => {
    if (isCollapsed) {
      document.body.classList.remove('sidebar-expanded');
      document.body.classList.add('sidebar-collapsed');
    } else {
      document.body.classList.remove('sidebar-collapsed');
      document.body.classList.add('sidebar-expanded');
    }
    localStorage.setItem('maheswari_sidebar_collapsed', String(isCollapsed));
  }, [isCollapsed]);

  const toggleSidebar = () => {
    if (window.innerWidth <= 1024) {
      setIsMobileOpen(!isMobileOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <>
      <ParticleCanvas />

      {/* 3-Second Precision Skeleton Screen Loader */}
      {isLoading && (
        <div id="skeleton-loader-screen" className="skeleton-screen" aria-label="Loading portfolio dossier...">
          <div className="skeleton-layout">
            <aside className="skeleton-sidebar">
              <div className="skeleton-sidebar-top">
                <div className="sk-box sk-avatar sk-shimmer" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  <div className="sk-line sk-shimmer" style={{ width: '75%', height: '13px' }} />
                  <div className="sk-line sk-shimmer" style={{ width: '50%', height: '10px' }} />
                </div>
              </div>
              <div className="sk-pill sk-shimmer" style={{ margin: '14px 4px', height: '30px' }} />
              <div className="sk-sidebar-nav">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <div key={i} className="sk-nav-item sk-shimmer" />
                ))}
              </div>
              <div className="skeleton-sidebar-footer">
                <div className="sk-circle sk-shimmer" />
                <div className="sk-circle sk-shimmer" />
                <div className="sk-circle sk-shimmer" />
              </div>
            </aside>

            <main className="skeleton-main">
              <div className="skeleton-header">
                <div className="sk-line sk-shimmer" style={{ width: '280px', height: '26px', borderRadius: '8px' }} />
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div className="sk-pill sk-shimmer" style={{ width: '90px', height: '32px' }} />
                  <div className="sk-pill sk-shimmer" style={{ width: '110px', height: '32px' }} />
                </div>
              </div>

              <div className="sk-shimmer" style={{ height: '58px', borderRadius: '14px', marginBottom: '24px', width: '100%' }} />

              <div className="skeleton-hero-grid">
                <div>
                  <div className="sk-pill sk-shimmer" style={{ width: '240px', height: '24px', marginBottom: '16px' }} />
                  <div className="sk-line sk-shimmer" style={{ width: '92%', height: '40px', marginBottom: '12px', borderRadius: '8px' }} />
                  <div className="sk-line sk-shimmer" style={{ width: '68%', height: '40px', marginBottom: '18px', borderRadius: '8px' }} />
                  <div className="sk-line sk-shimmer" style={{ width: '100%', height: '16px', marginBottom: '8px' }} />
                  <div className="sk-line sk-shimmer" style={{ width: '82%', height: '16px', marginBottom: '22px' }} />
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <div className="sk-pill sk-shimmer" style={{ width: '140px', height: '42px', borderRadius: '10px' }} />
                    <div className="sk-pill sk-shimmer" style={{ width: '120px', height: '42px', borderRadius: '10px' }} />
                  </div>
                </div>
                <div>
                  <div className="sk-shimmer" style={{ height: '320px', borderRadius: '22px' }} />
                </div>
              </div>

              <div className="skeleton-bento-grid">
                <div className="sk-shimmer" style={{ height: '100px', borderRadius: '14px' }} />
                <div className="sk-shimmer" style={{ height: '100px', borderRadius: '14px' }} />
                <div className="sk-shimmer" style={{ height: '100px', borderRadius: '14px' }} />
              </div>

              <div className="skeleton-timer-indicator">
                <div className="sk-timer-meta">
                  <span className="sk-timer-text">INITIALIZING ENGINEERING DOSSIER // 3.0s</span>
                  <span className="sk-timer-pct">{loadingPct}%</span>
                </div>
                <div className="sk-timer-track">
                  <div className="sk-timer-bar" style={{ width: `${loadingPct}%` }} />
                </div>
              </div>
            </main>
          </div>
        </div>
      )}

      {/* Backdrop for mobile drawer */}
      <div
        className={`sidebar-backdrop ${isMobileOpen ? 'active' : ''}`}
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Floating mobile toggle button */}
      <button
        className="mobile-sidebar-toggle"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label="Toggle Navigation Sidebar"
      >
        {isMobileOpen ? '✕' : '☰'}
      </button>

      {/* Collapsible Left Sidebar */}
      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <a href="#about" className="sidebar-brand">
            <div className="sidebar-avatar">MP</div>
            <div className="sidebar-brand-text">
              <span className="sidebar-brand-name">Maheswari P.</span>
              <span className="sidebar-brand-title">Full Stack Engineer</span>
            </div>
          </a>
          <button
            className="sidebar-toggle-btn"
            onClick={toggleSidebar}
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? '❯' : '❮'}
          </button>
        </div>

        <div className="sidebar-status-box">
          <span className="status-dot"></span>
          <span className="sidebar-status-text">{profile.status}</span>
        </div>

        <ul className="sidebar-nav">
          <li>
            <a href="#about" className="sidebar-link active" data-tooltip="About & 3D Card" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">👤</span>
              <span className="sidebar-link-label">About Profile</span>
            </a>
          </li>
          <li>
            <a href="#profile-dossier" className="sidebar-link" data-tooltip="Profile Dossier" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">📋</span>
              <span className="sidebar-link-label">Profile Dossier</span>
            </a>
          </li>
          <li>
            <a href="#pillars" className="sidebar-link" data-tooltip="Core Capabilities" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">🌐</span>
              <span className="sidebar-link-label">Capabilities</span>
            </a>
          </li>
          <li>
            <a href="#skills" className="sidebar-link" data-tooltip="Tech Stack & Skills" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">⚡</span>
              <span className="sidebar-link-label">Tech Stack</span>
            </a>
          </li>
          <li>
            <a href="#projects" className="sidebar-link" data-tooltip="GitHub Projects" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">💻</span>
              <span className="sidebar-link-label">GitHub Projects</span>
            </a>
          </li>
          <li>
            <a href="#experience" className="sidebar-link" data-tooltip="Career Journey" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">💼</span>
              <span className="sidebar-link-label">Experience</span>
            </a>
          </li>
          <li>
            <a href="#education" className="sidebar-link" data-tooltip="Education & Degrees" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">🎓</span>
              <span className="sidebar-link-label">Education</span>
            </a>
          </li>
          <li>
            <a href="#volunteering" className="sidebar-link" data-tooltip="Volunteering & Impact" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">🤝</span>
              <span className="sidebar-link-label">Volunteering</span>
            </a>
          </li>
          <li>
            <a href="#publications" className="sidebar-link" data-tooltip="Research Papers" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">📚</span>
              <span className="sidebar-link-label">Publications</span>
            </a>
          </li>
          <li>
            <a href="#certifications" className="sidebar-link" data-tooltip="Verified Certifications" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">📜</span>
              <span className="sidebar-link-label">Certifications</span>
            </a>
          </li>
          <li>
            <a href="#contact" className="sidebar-link" data-tooltip="Contact & Connect" onClick={() => setIsMobileOpen(false)}>
              <span className="sidebar-link-icon">📬</span>
              <span className="sidebar-link-label">Contact</span>
            </a>
          </li>
        </ul>

        <div className="sidebar-footer">
          <div className="sidebar-social-row">
            <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="sidebar-social-link" title="GitHub">🐙</a>
            <a href="https://linkedin.com/in/maheswari-pinneti" target="_blank" rel="noreferrer" className="sidebar-social-link" title="LinkedIn">💼</a>
            <a href="mailto:pinnetimaheswari17@gmail.com" className="sidebar-social-link" title="Email">✉️</a>
          </div>
        </div>
      </aside>

      <div className="app-container">
        {/* Dashboard Top Bar / Header */}
        <header className="dashboard-header">
          {/* Left: Brand & Clean Breadcrumbs */}
          <div className="dashboard-header-left">
            <a href="#about" className="brand" title="Maheswari Pinneti Profile">
              <span className="brand-badge">MP</span>
            </a>

            <nav className="dashboard-breadcrumb" aria-label="Breadcrumb Trail">
              <a href="#about" className="crumb-link" title="Dashboard Overview">
                <span>🏠</span>
                <span>Dashboard</span>
              </a>
              <span className="crumb-sep" aria-hidden="true">/</span>
              <a href="#profile-dossier" className="crumb-link" title="Engineering Profile Dossier">
                <span>Profile</span>
              </a>
              <span className="crumb-sep" aria-hidden="true">/</span>
              <span className="crumb-current">
                <span>Maheswari Pinneti</span>
                <span className="crumb-vtag">Full Stack & AI</span>
              </span>
            </nav>
          </div>

          {/* Right: Status Badge & Action Controls */}
          <div className="dashboard-header-right">
            <div className="status-badge" style={{ padding: '5px 12px', fontSize: '0.76rem' }}>
              <span className="status-dot"></span>
              <span>Open to Roles</span>
            </div>
            <button
              id="header-flip-btn"
              className="header-action-btn"
              title="Flip 3D Profile Card"
              onClick={() => setIsCardFlipped(!isCardFlipped)}
            >
              <span>🔄</span>
              <span className="header-btn-text">Flip 3D Card</span>
            </button>
            <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="header-action-btn" title="GitHub Profile">
              <span>🐙</span>
              <span className="header-btn-text">GitHub</span>
            </a>
            <a href="#contact" className="header-action-btn btn-header-cta">
              <span>✉️</span>
              <span>Get In Touch</span>
            </a>
          </div>
        </header>

        {/* Dedicated Profile Breadcrumb Bar with Dynamic Time-of-Day Greeting */}
        <nav className="profile-breadcrumb-bar" aria-label="Section Breadcrumb Navigation">
          <div className="breadcrumb-main">
            <ol className="breadcrumb-trail">
              <li className="breadcrumb-item">
                <a href="#about" className="breadcrumb-link">Dashboard</a>
              </li>
              <li className="breadcrumb-sep" aria-hidden="true">/</li>
              <li className="breadcrumb-item">
                <a href="#profile-dossier" className="breadcrumb-link">Engineering Profile</a>
              </li>
              <li className="breadcrumb-sep" aria-hidden="true">/</li>
              <li className="breadcrumb-item active" aria-current="page">
                <span>Maheswari Pinneti</span>
                <span className="bc-badge">React • Salesforce • AI/ML • Power BI</span>
              </li>
            </ol>
            <div className="breadcrumb-meta">
              <span className="bc-meta-item"><span className="bc-meta-dot"></span>Bengaluru, India</span>
              <span className="bc-meta-sep">•</span>
              <span className="bc-meta-item">B.Tech CSE (7.29 CGPA)</span>
              <span className="bc-meta-sep">•</span>
              <span className="bc-meta-item">2 Papers (99.9% Acc.)</span>
              <span className="bc-meta-sep">•</span>
              <span className="bc-meta-item">22+ Certs</span>
            </div>
          </div>

          {/* Dynamic Time-of-Day Greeting Badge */}
          <div className="dynamic-greeting-badge">
            <span className="greeting-emoji">{greeting.emoji}</span>
            <div className="greeting-content">
              <div className="greeting-title">
                <span>{greeting.title}</span>
                <span className="greeting-user-tag">{greeting.tag}</span>
              </div>
              <div className="greeting-subtitle">{greeting.subtitle}</div>
            </div>
          </div>
        </nav>

        {/* Hero with 3D Profile Card */}
        <section className="hero-section" id="about">
          <div className="hero-text">
            <div className="status-badge">
              <span className="status-dot"></span>
              <span>{profile.status}</span>
            </div>
            <h1 className="hero-title">
              Engineering <br />
              <span className="gradient-text">Web, Salesforce, AI & BI</span><br />
              Solutions.
            </h1>
            <p className="hero-subtitle">
              {profile.bio}
            </p>

            <div className="tech-badges-row">
              <span className="pill-tag">⚛️ React.js & TS</span>
              <span className="pill-tag">⚡ Salesforce LWC/Apex</span>
              <span className="pill-tag">🧠 AI/ML & LSTM</span>
              <span className="pill-tag">📊 Power BI & DAX</span>
              <span className="pill-tag">🌐 WordPress Pro</span>
              <span className="pill-tag">🛡️ Dynamic RBAC</span>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                <span>Explore GitHub Projects</span>
                <span>→</span>
              </a>
              <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="btn-secondary">
                GitHub Profile ↗
              </a>
            </div>
          </div>

          <ProfileCard3D profile={profile} isFlipped={isCardFlipped} onFlipChange={setIsCardFlipped} />
        </section>

        {/* Dedicated Profile Bio & Dossier Section */}
        <section id="profile-dossier" style={{ padding: '40px 0 60px 0' }}>
          <div className="section-header">
            <div className="section-eyebrow">Professional Profile</div>
            <h2 className="section-title">Engineering Dossier & Background</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              Multi-stack developer merging frontend precision with AI/ML predictive models and enterprise Power BI intelligence.
            </p>
          </div>

          {/* Bento SimpleKPI Dashboard Grid */}
          <div className="bento-kpi-grid">
            
            {/* Bento Card 1: Flagship Repositories (Span 6) */}
            <div className="bento-card bento-col-6" style={{ borderTop: '3px solid var(--accent-cyan)' }}>
              <div>
                <div className="kpi-header">
                  <span className="kpi-label">
                    <span>🐙</span>
                    <span>Open Source Codebase</span>
                  </span>
                  <span className="kpi-delta-badge delta-cyan">
                    <span>↑ 100% Verified</span>
                  </span>
                </div>
                <div className="kpi-body">
                  <div className="kpi-value" style={{ color: 'var(--accent-cyan)' }}>14+</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', textAlign: 'right' }}>
                    Public GitHub Repositories
                  </div>
                </div>
              </div>
              <div className="kpi-footer">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                  <span className="pill-tag" style={{ fontSize: '0.72rem', padding: '3px 8px' }}>📊 Power BI (2)</span>
                  <span className="pill-tag" style={{ fontSize: '0.72rem', padding: '3px 8px' }}>🧠 AI/ML & CV (4)</span>
                  <span className="pill-tag" style={{ fontSize: '0.72rem', padding: '3px 8px' }}>⚡ Salesforce CRM (1)</span>
                  <span className="pill-tag" style={{ fontSize: '0.72rem', padding: '3px 8px' }}>⚛️ React.js (5)</span>
                </div>
              </div>
            </div>

            {/* Bento Card 2: AI Forensics Research (Span 6) */}
            <div className="bento-card bento-col-6" style={{ borderTop: '3px solid var(--accent-emerald)' }}>
              <div>
                <div className="kpi-header">
                  <span className="kpi-label">
                    <span>🧠</span>
                    <span>AI Neural Forensics</span>
                  </span>
                  <span className="kpi-delta-badge delta-green">
                    <span>★ IARJSET Published</span>
                  </span>
                </div>
                <div className="kpi-body">
                  <div className="kpi-value" style={{ color: '#34d399' }}>99.9%</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', textAlign: 'right' }}>
                    Deepfake LSTM Accuracy
                  </div>
                </div>
              </div>
              <div className="kpi-footer">
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.5 }}>
                  Published peer-reviewed research in IARJSET capturing temporal video sequence artifacts to detect facial forgery.
                </p>
              </div>
            </div>

            {/* Bento Card 3: Enterprise Certifications (Span 4) */}
            <div className="bento-card bento-col-4" style={{ borderTop: '3px solid var(--accent-violet)' }}>
              <div>
                <div className="kpi-header">
                  <span className="kpi-label">
                    <span>📜</span>
                    <span>Industry Certs</span>
                  </span>
                  <span className="kpi-delta-badge delta-purple">
                    <span>22+ Verified</span>
                  </span>
                </div>
                <div className="kpi-body">
                  <div className="kpi-value" style={{ color: 'var(--accent-violet)' }}>22+</div>
                </div>
              </div>
              <div className="kpi-footer">
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  Salesforce Agentforce • Copado AI • Oracle OCI • Databricks GenAI
                </span>
              </div>
            </div>

            {/* Bento Card 4: Academic Foundation (Span 4) */}
            <div className="bento-card bento-col-4" style={{ borderTop: '3px solid #f59e0b' }}>
              <div>
                <div className="kpi-header">
                  <span className="kpi-label">
                    <span>🎓</span>
                    <span>B.Tech CSE</span>
                  </span>
                  <span className="kpi-delta-badge delta-amber">
                    <span>First Class</span>
                  </span>
                </div>
                <div className="kpi-body">
                  <div className="kpi-value" style={{ color: '#f59e0b' }}>7.29</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textAlign: 'right' }}>
                    CGPA (ANU, 2024)
                  </div>
                </div>
              </div>
              <div className="kpi-footer">
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  Acharya Nagarjuna University • 2 Yrs NSS Leadership
                </span>
              </div>
            </div>

            {/* Bento Card 5: Automation Impact (Span 4) */}
            <div className="bento-card bento-col-4" style={{ borderTop: '3px solid #60a5fa' }}>
              <div>
                <div className="kpi-header">
                  <span className="kpi-label">
                    <span>⚡</span>
                    <span>Automation Gains</span>
                  </span>
                  <span className="kpi-delta-badge delta-cyan">
                    <span>+25% Speed</span>
                  </span>
                </div>
                <div className="kpi-body">
                  <div className="kpi-value" style={{ color: '#60a5fa' }}>25%</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textAlign: 'right' }}>
                    Process Efficiency
                  </div>
                </div>
              </div>
              <div className="kpi-footer">
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  Automated CRM workflows & Power BI scheduled executive tracking
                </span>
              </div>
            </div>

          </div>

          {/* Narrative Bio Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-card-border)', borderRadius: '20px', padding: '32px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#fff', fontWeight: 700, marginBottom: '12px' }}>
                  Maheswari Pinneti — Engineering Across Disciplines
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '14px' }}>
                  I am a multi-domain developer based in Bengaluru, Karnataka, India, specializing in building modern web applications with <strong>React.js and TypeScript</strong>, designing custom <strong>Salesforce Lightning Web Components (LWC) and Apex</strong> architectures, training predictive <strong>Deep Learning & AI models (LSTM, CNN)</strong>, and constructing executive <strong>Power BI analytics dashboards</strong> with advanced DAX modeling.
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '14px' }}>
                  During my intentional career transition (Apr 2024 – Apr 2025), I dedicated over 12 months to rigorous technical upskilling, building production-grade projects, mastering state management, and integrating Hugging Face AI models into scalable web interfaces. I believe nonlinear journeys bring resilience, fresh perspectives, and deep purpose to problem-solving.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                  <span className="pill-tag">📍 Bengaluru, India</span>
                  <span className="pill-tag copyable-pill" onClick={copyEmail} title="Click to copy email address">✉️ pinnetimaheswari17@gmail.com 📋</span>
                  <span className="pill-tag">📱 +91 9704979858</span>
                  <span className="pill-tag">💼 9+ Months BI & Salesforce</span>
                  <span className="pill-tag">🤝 2 Yrs NSS Leadership</span>
                </div>
              </div>
              <div style={{ background: 'rgba(0, 0, 0, 0.3)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '22px', width: '100%', maxWidth: '320px' }}>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quick Profile Factsheet</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <li><strong>Degree:</strong> B.Tech in CSE (ANU, 2024)</li>
                  <li><strong>Current Role:</strong> Frontend & Web Dev at Stackly</li>
                  <li><strong>Key Cert:</strong> Salesforce Certified Agentforce</li>
                  <li><strong>Key Cert:</strong> Copado AI Certified</li>
                  <li><strong>Publications:</strong> 2 in IARJSET (99.9% Deepfake LSTM)</li>
                  <li><strong>Volunteering:</strong> NSS Volunteer (2022 – 2023)</li>
                  <li><strong>GitHub:</strong> github.com/maheswari-pinneti</li>
                </ul>
                <div style={{ marginTop: '16px' }}>
                  <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem', padding: '8px 14px' }}>
                    <span>Visit GitHub Profile</span> <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section id="pillars">
          <div className="section-header">
            <div className="section-eyebrow">Cross-Functional Domains</div>
            <h2 className="section-title">Core Engineering Capabilities</h2>
          </div>

          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-icon">⚛️</div>
              <h3>Frontend & React Architecture</h3>
              <p>Scalable web applications with React.js, TypeScript, Material UI, Redux Toolkit, and React Query client caching.</p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">⚡</div>
              <h3>Salesforce & CRM Engineering</h3>
              <p>Custom Lightning Web Components (LWC), Apex triggers, SOQL queries, and automated CRM business workflows.</p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">🧠</div>
              <h3>AI / Machine Learning & Vision</h3>
              <p>Deep learning models (LSTM, CNN) for facial forgery detection, medical X-ray classification, and GenAI chatbot systems.</p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">📊</div>
              <h3>Power BI & Business Analytics</h3>
              <p>Executive HR & Workforce intelligence dashboards with DAX measures, Star Schema modeling, and Power Query ETL.</p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">🌐</div>
              <h3>WordPress & Headless CMS</h3>
              <p>Bespoke themes, custom React Gutenberg blocks, and decoupled REST API architectures for high performance.</p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">🛡️</div>
              <h3>Enterprise RBAC Systems</h3>
              <p>Multi-tier Role-Based Access Control systems tailored for Admin, HR, Manager, Team Lead, and Employee roles.</p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <div className="section-header">
            <div className="section-eyebrow">Full Tech Stack</div>
            <h2 className="section-title">Interactive Skills Matrix</h2>
          </div>

          <SkillsFilter skills={profile.skills} />
        </section>

        {/* Featured Projects with GitHub Links & Category Filter */}
        <section id="projects">
          <div className="section-header">
            <div className="section-eyebrow">GitHub Codebase Showcase</div>
            <h2 className="section-title">All Featured Projects & Repositories</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              Direct source code repositories on <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>github.com/maheswari-pinneti</a>
            </p>
          </div>

          <div className="skills-tabs" style={{ marginBottom: '30px' }}>
            <button className={`project-tab-btn ${projectFilter === 'all' ? 'active' : ''}`} onClick={() => setProjectFilter('all')}>All Projects ({profile.projects.length})</button>
            <button className={`project-tab-btn ${projectFilter === 'powerbi' ? 'active' : ''}`} onClick={() => setProjectFilter('powerbi')}>📊 Power BI & Analytics</button>
            <button className={`project-tab-btn ${projectFilter === 'aiml' ? 'active' : ''}`} onClick={() => setProjectFilter('aiml')}>🧠 AI / ML & Vision</button>
            <button className={`project-tab-btn ${projectFilter === 'salesforce' ? 'active' : ''}`} onClick={() => setProjectFilter('salesforce')}>⚡ Salesforce & CRM</button>
            <button className={`project-tab-btn ${projectFilter === 'frontend' ? 'active' : ''}`} onClick={() => setProjectFilter('frontend')}>⚛️ Frontend & React</button>
            <button className={`project-tab-btn ${projectFilter === 'wordpress' ? 'active' : ''}`} onClick={() => setProjectFilter('wordpress')}>🌐 WordPress & Full Stack</button>
          </div>

          <div className="projects-grid">
            {profile.projects
              .filter(p => projectFilter === 'all' || p.category === projectFilter)
              .map(project => (
                <div key={project.id} className="project-card">
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontSize: '1.8rem' }}>{project.icon}</span>
                      <span className={`project-card-badge badge-${project.category}`}>
                        {project.category.toUpperCase()}
                      </span>
                    </div>
                    <h3 style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.35 }}>{project.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, marginTop: '8px' }}>
                      {project.description}
                    </p>
                  </div>
                  <div style={{ marginTop: '16px' }}>
                    <div className="project-tags">
                      {project.tags.map(t => (
                        <span key={t} className="pill-tag">{t}</span>
                      ))}
                    </div>
                    <div style={{ marginTop: '14px' }}>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-github"
                      >
                        <span>View Code on GitHub</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <div className="section-header">
            <div className="section-eyebrow">Career Journey</div>
            <h2 className="section-title">Professional Experience</h2>
          </div>

          <div className="timeline-container" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* 1. Stackly */}
            <div className="timeline-card">
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Frontend & Web Developer</h3>
                  <div className="timeline-company">Stackly — Bengaluru, India</div>
                </div>
                <div className="timeline-date">July 2026 – Present</div>
              </div>

              <div style={{ marginTop: '14px' }}>
                <strong style={{ color: '#fff', fontSize: '0.98rem' }}>AI Education & Certifications Platform (Oct 2026 – Present)</strong>
                <ul className="timeline-points">
                  <li>Developing responsive user interfaces and modular components using <strong>React.js</strong> and <strong>TypeScript</strong>.</li>
                  <li>Implementing user-facing workflows for curriculum delivery, interactive assessments, and automated certificate generation.</li>
                  <li>Integrating RESTful APIs for real-time progress synchronization, user profile management, and feedback loops.</li>
                </ul>
              </div>

              <div style={{ marginTop: '18px' }}>
                <strong style={{ color: '#fff', fontSize: '0.98rem' }}>Workforce Analytics & Management Application (July 2026 – Oct 2026)</strong>
                <ul className="timeline-points">
                  <li>Engineered 5 multi-tier role-based dashboards for <strong>Admin, HR, Manager, Team Lead, and Employee</strong> using <strong>React.js</strong> and <strong>Material UI (MUI)</strong>.</li>
                  <li>Orchestrated state management and server-state caching utilizing <strong>Redux Toolkit</strong> and <strong>React Query</strong>.</li>
                  <li>Collaborated with backend engineers to define REST endpoints, resolve integration hurdles, and ensure high responsiveness.</li>
                </ul>
              </div>
            </div>

            {/* 2. Trishana Technologies */}
            <div className="timeline-card">
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Power BI Specialist & Salesforce Developer</h3>
                  <div className="timeline-company">Trishana Technologies — Bangalore, India</div>
                </div>
                <div className="timeline-date">Nov 2025 – Jul 2026 · 9 mos</div>
              </div>

              <div style={{ marginTop: '14px' }}>
                <strong style={{ color: '#fff', fontSize: '0.98rem' }}>Power BI Specialist (Part-time | Apr 2026 – Jul 2026 · 4 mos)</strong>
                <ul className="timeline-points">
                  <li>Modeled relational databases and authored sophisticated SQL queries and DAX measures for executive reporting.</li>
                  <li>Delivered cross-department KPI visualizations, data modeling, and automated weekly performance tracking.</li>
                </ul>
                <div style={{ marginTop: '8px' }}>
                  <span className="pill-tag">Power BI</span>
                  <span className="pill-tag">DAX</span>
                  <span className="pill-tag">SQL</span>
                  <span className="pill-tag">Communication</span>
                </div>
              </div>

              <div style={{ marginTop: '18px' }}>
                <strong style={{ color: '#fff', fontSize: '0.98rem' }}>Salesforce LWC Developer (Apprenticeship | Nov 2025 – Apr 2026 · 6 mos)</strong>
                <ul className="timeline-points">
                  <li>Engineered dynamic custom <strong>Lightning Web Components (LWC)</strong> and Apex controllers for business process automation.</li>
                  <li>Crafted complex SOQL queries and automation flows to streamline CRM data pipelines and workflows.</li>
                </ul>
                <div style={{ marginTop: '8px' }}>
                  <span className="pill-tag">Salesforce</span>
                  <span className="pill-tag">LWC</span>
                  <span className="pill-tag">Apex</span>
                  <span className="pill-tag">SOQL</span>
                  <span className="pill-tag">Problem Solving</span>
                </div>
              </div>
            </div>

            {/* 3. Career Transition */}
            <div className="timeline-card" style={{ borderLeft: '3px solid var(--accent-violet)' }}>
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Career Transition & Intentional Tech Upskilling</h3>
                  <div className="timeline-company">Self-Directed Learning & Research</div>
                </div>
                <div className="timeline-date">Apr 2024 – Apr 2025 · 1 yr 1 mo</div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginTop: '10px' }}>
                Dedicated an intentional career break to realign goals and transition deeply into technology, focusing on frontend engineering, AI-powered applications, and digital innovation.
              </p>
              <ul className="timeline-points">
                <li><strong>Upskilling:</strong> Mastered modern development with <strong>React.js, TypeScript, Flask, Python</strong>, and AI models from <strong>Hugging Face</strong>.</li>
                <li><strong>AI Projects:</strong> Built and led open-ended AI applications including text summarizers and intelligent career coaching agents.</li>
                <li><strong>Growth:</strong> Strengthened resilience, adaptability, and continuous learning while actively collaborating in tech communities.</li>
              </ul>
              <div style={{ marginTop: '10px' }}>
                <span className="pill-tag">React.js</span>
                <span className="pill-tag">Python</span>
                <span className="pill-tag">Flask</span>
                <span className="pill-tag">Hugging Face</span>
              </div>
            </div>

            {/* 4. Programmers.io */}
            <div className="timeline-card">
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Data Analyst</h3>
                  <div className="timeline-company">Programmers.io</div>
                </div>
                <div className="timeline-date">Sep 2024 – Nov 2024 · 3 mos</div>
              </div>
              <ul className="timeline-points">
                <li>Built interactive <strong>Power BI dashboards</strong> and <strong>DAX measures</strong> for KPI tracking, reducing manual reporting effort substantially.</li>
                <li>Performed ETL data pipelines with <strong>Power Query</strong> and wrote SQL (joins, CTEs, window functions) for deep operational analysis.</li>
                <li>Validated data quality and published scheduled automated reports to <strong>Power BI Service</strong>.</li>
              </ul>
              <div style={{ marginTop: '10px' }}>
                <span className="pill-tag">Power BI</span>
                <span className="pill-tag">DAX</span>
                <span className="pill-tag">Power Query</span>
                <span className="pill-tag">SQL</span>
                <span className="pill-tag">Git</span>
              </div>
            </div>

            {/* 5. Ava */}
            <div className="timeline-card">
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Business Development Associate (BDA) Intern</h3>
                  <div className="timeline-company">Ava — Neraluru, Bangalore (On-site)</div>
                </div>
                <div className="timeline-date">Dec 2023 – Jan 2024 · 2 mos</div>
              </div>
              <ul className="timeline-points">
                <li>Supported business development by researching prospects, reaching out to potential clients, and maintaining lead records.</li>
                <li>Designed and implemented targeted process automations that improved business process efficiency by <strong>25%</strong>.</li>
                <li>Coordinated with cross-functional team members to track targets and synthesize progress reports.</li>
              </ul>
              <div style={{ marginTop: '10px' }}>
                <span className="pill-tag">Process Automation</span>
                <span className="pill-tag">Lead Generation</span>
                <span className="pill-tag">CRM Tracking</span>
                <span className="pill-tag">Communication</span>
              </div>
            </div>

            {/* 6. Coincent.ai */}
            <div className="timeline-card">
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Web Development Intern (HTML5 & CSS3)</h3>
                  <div className="timeline-company">Coincent.ai — Bengaluru, India (Remote)</div>
                </div>
                <div className="timeline-date">May 2023 – Aug 2023 · 4 mos</div>
              </div>
              <ul className="timeline-points">
                <li>Built a responsive <strong>Doctor Appointment Scheduling System</strong> with HTML5, CSS3, JavaScript, and database integration.</li>
                <li>Improved system efficiency and data processing speed by <strong>30%</strong> through optimized data handling and clean semantic DOM architecture.</li>
              </ul>
              <div style={{ marginTop: '10px' }}>
                <span className="pill-tag">HTML5</span>
                <span className="pill-tag">CSS3</span>
                <span className="pill-tag">JavaScript</span>
                <span className="pill-tag">Responsive UI</span>
              </div>
            </div>

            {/* 7. 1Stop.ai */}
            <div className="timeline-card">
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Artificial Intelligence Intern</h3>
                  <div className="timeline-company">1Stop.ai — Bengaluru, India (Remote)</div>
                </div>
                <div className="timeline-date">May 2023 – Jul 2023 · 3 mos</div>
              </div>
              <ul className="timeline-points">
                <li>Developed predictive AI classification models using <strong>TensorFlow</strong> and <strong>Python</strong> for pet face landmark recognition and text sentiment classification.</li>
                <li>Optimized data preprocessing workflows and feature extraction pipelines, boosting overall model analysis accuracy.</li>
              </ul>
              <div style={{ marginTop: '10px' }}>
                <span className="pill-tag">TensorFlow</span>
                <span className="pill-tag">Python</span>
                <span className="pill-tag">Computer Vision</span>
                <span className="pill-tag">Git</span>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Qualifications */}
        <section id="education">
          <div className="section-header">
            <div className="section-eyebrow">Academic Background</div>
            <h2 className="section-title">Education & Qualifications</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              Undergraduate engineering degree and foundational academic background.
            </p>
          </div>

          <div className="timeline-container">
            <div className="timeline-card" style={{ borderLeft: '3px solid var(--accent-blue)' }}>
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Bachelor of Technology (B.Tech) — Computer Science Engineering</h3>
                  <div className="timeline-company">Acharya Nagarjuna University (ANU), Guntur • Bapatla Women's Engineering College</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="timeline-date">Aug 2020 – Apr 2024</div>
                  <div style={{ color: '#34d399', fontWeight: 700, fontSize: '0.85rem', marginTop: '4px' }}>Grade: 7.29 CGPA</div>
                </div>
              </div>
              <ul className="timeline-points">
                <li>Comprehensive coursework covering Data Structures & Algorithms, Database Systems, Computer Networks, and OOPs.</li>
                <li>Participated in National Service Scheme (NSS) social services and community welfare initiatives.</li>
              </ul>
              <div style={{ marginTop: '10px' }}>
                <span className="pill-tag">Computer Science</span>
                <span className="pill-tag">Software Engineering</span>
                <span className="pill-tag">NSS Camp</span>
              </div>
              <div style={{ marginTop: '12px' }}>
                <a href="https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/846037072/" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
                  View Degree Record on LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="timeline-card" style={{ borderLeft: '3px solid var(--accent-violet)' }}>
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Pre-University Course (Intermediate) — MPC (Mathematics, Physics, Chemistry)</h3>
                  <div className="timeline-company">Vignan Girls Junior College • Board of Intermediate Education</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="timeline-date">Jun 2018 – Mar 2020</div>
                  <div style={{ color: '#c084fc', fontWeight: 700, fontSize: '0.85rem', marginTop: '4px' }}>Grade: 7.34 CGPA</div>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginTop: '8px' }}>
                Completed 2-year Pre-University Course (Intermediate) in the MPC stream with comprehensive foundation in Higher Mathematics, Classical & Modern Physics, and Organic/Inorganic Chemistry.
              </p>
              <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span className="pill-tag">Pre-University</span>
                <span className="pill-tag">MPC Stream</span>
                <span className="pill-tag">Mathematics</span>
                <span className="pill-tag">Physics</span>
                <span className="pill-tag">Chemistry</span>
              </div>
              <div style={{ marginTop: '12px' }}>
                <a href="https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/1024090649/" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
                  View Pre-University Record on LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="timeline-card" style={{ borderLeft: '3px solid var(--accent-emerald)' }}>
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">Secondary School Certificate (Class X - SSC)</h3>
                  <div className="timeline-company">SRINIVASA HIGH SCHOOL</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="timeline-date">Jun 2017 – Apr 2018</div>
                  <div style={{ color: '#34d399', fontWeight: 700, fontSize: '0.85rem', marginTop: '4px' }}>Grade: 8.5 CGPA</div>
                </div>
              </div>
              <div style={{ marginTop: '10px' }}>
                <span className="pill-tag">Sciences</span>
                <span className="pill-tag">Mathematics</span>
                <span className="pill-tag">General Studies</span>
              </div>
              <div style={{ marginTop: '12px' }}>
                <a href="https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/1024087892/" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
                  View School Record on LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Volunteering & Community Leadership */}
        <section id="volunteering">
          <div className="section-header">
            <div className="section-eyebrow">Community Leadership</div>
            <h2 className="section-title">Volunteering & Social Services</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              Grassroots community outreach, public health, educational mentoring, and eco-sustainability drives.
            </p>
          </div>

          <div className="timeline-container">
            <div className="timeline-card" style={{ borderLeft: '3px solid var(--accent-cyan)' }}>
              <div className="timeline-meta">
                <div>
                  <h3 className="timeline-role">National Service Scheme (NSS) Volunteer</h3>
                  <div className="timeline-company">Bapatla Women's Engineering College — Social Services</div>
                </div>
                <div className="timeline-date">Jan 2022 – Dec 2023 · 2 yrs</div>
              </div>
              <ul className="timeline-points">
                <li>Participated in community service initiatives to promote education, health, and environmental awareness in rural areas.</li>
                <li>Organized and conducted awareness drives on social issues such as sanitation, clean water, and women’s empowerment.</li>
                <li>Led tree-plantation drives and cleanliness campaigns to champion environmental sustainability.</li>
                <li>Assisted in organizing health check-up camps, working with local healthcare professionals to provide basic medical services.</li>
                <li>Conducted educational sessions for underprivileged children, focusing on literacy, numeracy, and personal hygiene.</li>
                <li>Collaborated with fellow volunteers and community members to execute large-scale cultural events, health rallies, and awareness programs.</li>
              </ul>
              <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span className="pill-tag">Community Outreach</span>
                <span className="pill-tag">Leadership</span>
                <span className="pill-tag">Teamwork</span>
                <span className="pill-tag">Public Health</span>
                <span className="pill-tag">Environmental Sustainability</span>
              </div>
              <div style={{ marginTop: '14px' }}>
                <a
                  href="https://www.linkedin.com/in/maheswari-pinneti/details/volunteer-experiences/edit/forms/473265049/"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}
                >
                  View Volunteer Record on LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Research Publications */}
        <section id="publications">
          <div className="section-header">
            <div className="section-eyebrow">Academic Research</div>
            <h2 className="section-title">Publications & Research Papers</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              Peer-reviewed research published in the International Advanced Research Journal in Science, Engineering and Technology (IARJSET).
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
            <div className="project-card" style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-card-border)', borderTop: '3px solid var(--accent-violet)', borderRadius: '18px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#c084fc', background: 'rgba(139, 92, 246, 0.15)', border: '1px solid rgba(139, 92, 246, 0.3)', padding: '3px 9px', borderRadius: '9999px', fontWeight: 700, textTransform: 'uppercase' }}>
                    IARJSET • Mar 2024
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#34d399', fontWeight: 700, background: 'rgba(16, 185, 129, 0.12)', padding: '3px 8px', borderRadius: '6px' }}>
                    99.9% Accuracy
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 800, marginBottom: '8px', lineHeight: 1.4 }}>
                  DEEP FAKE FACE DETECTION USING LSTM
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '16px' }}>
                  Developed an AI deep learning framework utilizing recurrent <strong>LSTM networks</strong> and OpenCV to detect synthetic facial manipulation across sequential video frames, capturing temporal artifacts and achieving <strong>99.9% accuracy</strong> in authenticity verification.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  <span className="pill-tag">LSTM Networks</span>
                  <span className="pill-tag">Deep Learning</span>
                  <span className="pill-tag">Computer Vision</span>
                  <span className="pill-tag">Synthetic Media Forensics</span>
                  <span className="pill-tag">Python</span>
                </div>
              </div>
              <div>
                <a href="https://iarjset.com/papers/deep-fake-face-detection-using-lstm/" target="_blank" rel="noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.88rem', padding: '10px 16px' }}>
                  <span>Read Full Research Paper</span> <span>↗</span>
                </a>
              </div>
            </div>

            <div className="project-card" style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-card-border)', borderTop: '3px solid var(--accent-cyan)', borderRadius: '18px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#38bdf8', background: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.3)', padding: '3px 9px', borderRadius: '9999px', fontWeight: 700, textTransform: 'uppercase' }}>
                    IARJSET • Jun 2024
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#60a5fa', fontWeight: 700, background: 'rgba(59, 130, 246, 0.12)', padding: '3px 8px', borderRadius: '6px' }}>
                    Game Architecture
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 800, marginBottom: '8px', lineHeight: 1.4 }}>
                  Computer - Driven Rock Paper Scissors
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '16px' }}>
                  Architected an interactive web-based gaming system allowing users to compete in real-time against an algorithmic computer opponent. Implemented probabilistic decision logic in JavaScript alongside responsive, accessible HTML5/CSS3 frontend architecture.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  <span className="pill-tag">JavaScript Logic</span>
                  <span className="pill-tag">Interactive Games</span>
                  <span className="pill-tag">DOM Manipulation</span>
                  <span className="pill-tag">Responsive UI</span>
                  <span className="pill-tag">Algorithms</span>
                </div>
              </div>
              <div>
                <a href="https://iarjset.com/papers/computer-driven-rock-paper-scissors/" target="_blank" rel="noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.88rem', padding: '10px 16px' }}>
                  <span>Read Full Research Paper</span> <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications">
          <div className="section-header">
            <div className="section-eyebrow">Verified Credentials</div>
            <h2 className="section-title">Licenses & Certifications</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              Accredited certifications across Salesforce, Agentic AI, Cloud, Deep Learning, and Web Engineering.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {profile.certifications && profile.certifications.length > 0 ? (
              profile.certifications.map((cert, idx) => (
                <div
                  key={cert.id || cert.title + idx}
                  className="cert-card"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--bg-card-border)',
                    borderRadius: '18px',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                        {cert.issuer}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', background: 'rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: '6px' }}>
                        {cert.date}
                      </span>
                    </div>
                    <h3 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px', lineHeight: 1.35 }}>
                      {cert.title}
                    </h3>
                    {cert.id && (
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                        Credential ID: {cert.id}
                      </div>
                    )}
                    {cert.skills && cert.skills.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '14px' }}>
                        {cert.skills.map((s, sIdx) => (
                          <span key={sIdx} className="pill-tag" style={{ fontSize: '0.7rem', padding: '2px 7px' }}>{s}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                    style={{ width: '100%', fontSize: '0.82rem', padding: '8px', justifyContent: 'center' }}
                  >
                    Verify Credential ↗
                  </a>
                </div>
              ))
            ) : null}
          </div>
        </section>

        {/* Footer */}
        <footer id="contact">
          <div className="contact-card">
            <h2>Let's Build Something Exceptional</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
              Open to Frontend, WordPress, Salesforce, AI/ML, and Power BI Analytics opportunities.
            </p>
            <div className="contact-links">
              <a href="mailto:pinnetimaheswari17@gmail.com" className="btn-primary">✉️ Email Me</a>
              <a href="https://linkedin.com/in/maheswari-pinneti" target="_blank" rel="noreferrer" className="btn-secondary">LinkedIn</a>
              <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="btn-secondary">GitHub</a>
            </div>
          </div>

          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>
            © 2026 Maheswari Pinneti. React 18 • TypeScript • Salesforce • AI/ML • Power BI • WordPress.
          </p>
        </footer>

        {/* Copy Toast Feedback */}
        <div className={`copy-toast ${copiedToast ? 'show' : ''}`}>
          <span>✓</span>
          <span>Email copied to clipboard!</span>
        </div>
      </div>
    </>
  );
};
