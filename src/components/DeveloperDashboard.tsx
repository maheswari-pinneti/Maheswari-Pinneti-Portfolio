import React, { useEffect, useState } from 'react';
import { WordPressProfilePayload } from '../types/portfolio';
import { LucideIcon } from './LucideIcon';
import { InteractiveTerminal } from './InteractiveTerminal';

interface DeveloperDashboardProps {
  profile: WordPressProfilePayload;
  onCopyEmail: (e: React.MouseEvent) => void;
  isTerminalOpen: boolean;
  onToggleTerminal: () => void;
  onOpenPalette: () => void;
}

interface GitHubUserSummary {
  public_repos: number;
  followers: number;
  html_url: string;
  bio: string | null;
}

export const DeveloperDashboard: React.FC<DeveloperDashboardProps> = ({
  profile,
  onCopyEmail,
  isTerminalOpen,
  onToggleTerminal,
  onOpenPalette
}) => {
  const [ghData, setGhData] = useState<GitHubUserSummary | null>(null);
  const [ghStatus, setGhStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/maheswari-pinneti')
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API unavailable');
        return res.json();
      })
      .then((data: GitHubUserSummary) => {
        if (active && typeof data.public_repos === 'number') {
          setGhData(data);
          setGhStatus('live');
        }
      })
      .catch(() => {
        if (active) setGhStatus('fallback');
      });
    return () => {
      active = false;
    };
  }, []);

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const featuredProjects = profile.projects.slice(0, 4);

  const stackCategories = [
    { label: 'Frontend', items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3'] },
    { label: 'State Management', items: ['Redux Toolkit', 'React Query', 'Context API'] },
    { label: 'UI Libraries', items: ['Material UI (MUI)', 'Recharts', 'Tailwind CSS'] },
    { label: 'Tools', items: ['Vite', 'Git & GitHub', 'Playwright', 'Vitest'] },
    { label: 'Backend / API & Platforms', items: ['REST APIs', 'Node.js / SQLite', 'Salesforce LWC', 'Power BI / WordPress'] }
  ];

  const careerHistory = [
    { period: 'Jul 2026 – Present', role: 'Frontend & Web Developer', org: 'Stackly' },
    { period: 'Nov 2025 – Jul 2026', role: 'Power BI & Salesforce Developer', org: 'Trishana Technologies' },
    { period: 'Sep 2024 – Nov 2024', role: 'Data Analyst', org: 'Programmers.io' },
    { period: 'Aug 2020 – Apr 2024', role: 'B.Tech — Computer Science (7.29)', org: 'Acharya Nagarjuna University' }
  ];

  return (
    <section id="profile-dossier" className="dev-dashboard-section" aria-label="Developer Workspace Dashboard">
      {/* Dashboard Header */}
      <div className="dev-dash-header">
        <div>
          <div className="section-eyebrow">01 / Developer Workspace</div>
          <h2 className="section-title">Frontend Developer Dashboard</h2>
          <p className="dev-dash-intro">
            Personal engineering workspace summarizing active projects, core frontend stack, work timeline, and verified GitHub profile.
          </p>
        </div>
        <div className="dev-dash-header-actions">
          <div className="dev-dash-date-pill">
            <span>{todayFormatted}</span>
            <span className="dev-dash-sep">·</span>
            <span className="dev-dash-role-tag">Frontend Developer</span>
          </div>
          <button type="button" className="dev-cmd-trigger" onClick={onOpenPalette}>
            <LucideIcon name="search" size={14} />
            <span>Quick Search</span>
            <kbd className="cmd-kbd">Ctrl K</kbd>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="dev-overview-grid">
        <div className="dev-overview-card">
          <div className="dev-ov-label">
            <LucideIcon name="folder-git-2" size={14} />
            <span>Featured Projects</span>
          </div>
          <div className="dev-ov-value">{profile.projects.length}</div>
          <div className="dev-ov-sub">Public repositories & builds</div>
        </div>

        <div className="dev-overview-card">
          <div className="dev-ov-label">
            <LucideIcon name="code-2" size={14} />
            <span>Technologies Used</span>
          </div>
          <div className="dev-ov-value">{profile.skills.length}</div>
          <div className="dev-ov-sub">React, TS, LWC, Power BI & AI</div>
        </div>

        <div className="dev-overview-card">
          <div className="dev-ov-label">
            <LucideIcon name="briefcase" size={14} />
            <span>Professional Experience</span>
          </div>
          <div className="dev-ov-value">3</div>
          <div className="dev-ov-sub">Stackly · Trishana · Programmers.io</div>
        </div>

        <div className="dev-overview-card">
          <div className="dev-ov-label">
            <LucideIcon name="github" size={14} />
            <span>GitHub Repositories</span>
          </div>
          <div className="dev-ov-value">{ghData ? ghData.public_repos : '14+'}</div>
          <div className="dev-ov-sub">
            {ghStatus === 'live' ? 'Synced via GitHub API' : 'github.com/maheswari-pinneti'}
          </div>
        </div>
      </div>

      {/* Main 2-Column Asymmetric Workspace Grid */}
      <div className="dev-workspace-grid">
        {/* Left Column: Featured Projects + Tech Stack */}
        <div className="dev-workspace-col">
          {/* Featured Projects Widget */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="layers" size={16} />
                <h3>Featured Projects</h3>
              </div>
              <a href="#projects" className="dev-widget-link">All {profile.projects.length} projects →</a>
            </div>
            <div className="dev-featured-list">
              {featuredProjects.map((proj, idx) => (
                <div key={idx} className="dev-featured-item">
                  <div className="dev-featured-top">
                    <span className="dev-featured-name">{proj.title}</span>
                    <span className="dev-status-chip">Public Repo</span>
                  </div>
                  <p className="dev-featured-desc">{proj.description}</p>
                  <div className="dev-featured-footer">
                    <div className="dev-featured-tags">
                      {proj.tags.slice(0, 3).map((t, i) => (
                        <span key={i} className="dev-mini-tag">{t}</span>
                      ))}
                    </div>
                    <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="dev-repo-link">
                      GitHub ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack Widget */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="code-2" size={16} />
                <h3>Technology Stack</h3>
              </div>
              <a href="#skills" className="dev-widget-link">Full matrix →</a>
            </div>
            <div className="dev-stack-groups">
              {stackCategories.map((group) => (
                <div key={group.label} className="dev-stack-row">
                  <span className="dev-stack-cat">{group.label}</span>
                  <div className="dev-stack-items">
                    {group.items.map((item) => (
                      <span key={item} className="dev-mini-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Developer Profile + GitHub + Career Timeline + Quick Links */}
        <div className="dev-workspace-col">
          {/* Developer Profile Widget */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="user" size={16} />
                <h3>Developer Profile</h3>
              </div>
              <span className="dev-avail-dot-wrap">
                <span className="status-dot"></span>
                <span>Available</span>
              </span>
            </div>
            <div className="dev-profile-summary">
              <div className="dev-profile-name">{profile.name}</div>
              <div className="dev-profile-role">Frontend Developer · React & TypeScript</div>
              <div className="dev-profile-loc">
                <LucideIcon name="map-pin" size={13} />
                <span>{profile.location}</span>
              </div>
              <p className="dev-profile-interests">
                Focused on modular React architecture, RBAC enterprise dashboards, Salesforce LWC interfaces, and Power BI reporting.
              </p>
              <div className="dev-profile-actions">
                <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="btn-secondary dev-sm-btn">
                  <LucideIcon name="github" size={14} />
                  <span>GitHub</span>
                </a>
                <a href="https://linkedin.com/in/maheswari-pinneti" target="_blank" rel="noreferrer" className="btn-secondary dev-sm-btn">
                  <LucideIcon name="linkedin" size={14} />
                  <span>LinkedIn</span>
                </a>
                <button type="button" onClick={() => window.print()} className="btn-primary dev-sm-btn">
                  <span>Resume PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* GitHub Widget */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="github" size={16} />
                <h3>GitHub Profile</h3>
              </div>
              <span className="dev-mini-tag">{ghStatus === 'live' ? 'Live' : 'Profile'}</span>
            </div>
            <div className="dev-gh-body">
              <div className="dev-gh-stats">
                <div>
                  <div className="dev-gh-num">{ghData ? ghData.public_repos : '14+'}</div>
                  <div className="dev-gh-lbl">Public Repos</div>
                </div>
                {ghData && (
                  <div>
                    <div className="dev-gh-num">{ghData.followers}</div>
                    <div className="dev-gh-lbl">Followers</div>
                  </div>
                )}
                <div>
                  <div className="dev-gh-num">@maheswari-pinneti</div>
                  <div className="dev-gh-lbl">Handle</div>
                </div>
              </div>
              <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="btn-github" style={{ marginTop: '12px' }}>
                <span>Open GitHub Profile</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Career Timeline Widget */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="briefcase" size={16} />
                <h3>Career Timeline</h3>
              </div>
              <a href="#experience" className="dev-widget-link">Details →</a>
            </div>
            <div className="dev-mini-timeline">
              {careerHistory.map((item, idx) => (
                <div key={idx} className="dev-mini-tl-row">
                  <div className="dev-mini-tl-period">{item.period}</div>
                  <div className="dev-mini-tl-role">{item.role}</div>
                  <div className="dev-mini-tl-org">{item.org}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links Widget */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="zap" size={16} />
                <h3>Quick Links</h3>
              </div>
            </div>
            <div className="dev-quick-links">
              <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" className="dev-ql-item">GitHub ↗</a>
              <a href="https://linkedin.com/in/maheswari-pinneti" target="_blank" rel="noreferrer" className="dev-ql-item">LinkedIn ↗</a>
              <button type="button" onClick={() => window.print()} className="dev-ql-item">Resume ↓</button>
              <button type="button" onClick={onCopyEmail} className="dev-ql-item">Copy Email</button>
              <a href="#projects" className="dev-ql-item">Projects →</a>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Interactive Terminal */}
      <InteractiveTerminal
        profile={profile}
        isOpen={isTerminalOpen}
        onToggle={onToggleTerminal}
      />
    </section>
  );
};
