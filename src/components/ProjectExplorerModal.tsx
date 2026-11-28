import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ProjectItem } from '../types/portfolio';
import { projectCaseStudies } from '../data/projectCaseStudies';
import { LucideIcon } from './LucideIcon';

interface ProjectExplorerProps {
  projects: ProjectItem[];
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'frontend', label: 'Frontend & React' },
  { id: 'powerbi', label: 'Power BI & Analytics' },
  { id: 'aiml', label: 'AI / ML & Vision' },
  { id: 'salesforce', label: 'Salesforce & CRM' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'wordpress', label: 'WordPress' }
];

export const ProjectExplorer: React.FC<ProjectExplorerProps> = ({
  projects,
  selectedProject,
  onSelectProject
}) => {
  const [category, setCategory] = useState<string>('all');
  const [techFilter, setTechFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [shareCopied, setShareCopied] = useState<boolean>(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const topTechTags = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => {
      p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = category === 'all' || p.category === category;
      const techMatch = techFilter === 'all' || p.tags.includes(techFilter);
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && techMatch && qMatch;
    });
  }, [projects, category, techFilter, search]);

  useEffect(() => {
    if (!selectedProject) return;
    setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, onSelectProject]);

  const copyShareUrl = (projId: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('project', projId);
    url.hash = 'projects';
    navigator.clipboard.writeText(url.toString());
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const activeCaseStudy = selectedProject ? projectCaseStudies[selectedProject.id] : null;

  return (
    <section id="projects">
      <div className="section-header">
        <div className="section-eyebrow">GitHub Codebase & Case Studies</div>
        <h2 className="section-title">Project Explorer</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
          Filter by domain or technology, inspect architecture details, or open source repositories on{' '}
          <a href="https://github.com/maheswari-pinneti" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>
            github.com/maheswari-pinneti
          </a>
        </p>
      </div>

      {/* Search + Technology Filter Controls */}
      <div className="explorer-controls">
        <div className="explorer-search-wrap">
          <LucideIcon name="search" size={15} />
          <input
            type="search"
            className="explorer-search-input"
            placeholder="Search projects by name, problem, or stack..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search projects"
          />
        </div>

        <div className="explorer-tech-chips" role="group" aria-label="Filter by technology">
          <button
            type="button"
            className={`explorer-chip ${techFilter === 'all' ? 'active' : ''}`}
            onClick={() => setTechFilter('all')}
          >
            All Tech
          </button>
          {topTechTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`explorer-chip ${techFilter === tag ? 'active' : ''}`}
              onClick={() => setTechFilter(techFilter === tag ? 'all' : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="skills-tabs" style={{ marginBottom: '26px' }}>
        {CATEGORIES.map((c) => {
          const count = c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length;
          if (c.id !== 'all' && count === 0) return null;
          return (
            <button
              key={c.id}
              type="button"
              className={`project-tab-btn ${category === c.id ? 'active' : ''}`}
              onClick={() => setCategory(c.id)}
            >
              {c.label} ({count})
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="explorer-empty">
          <p>No projects match the current filters.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setCategory('all');
              setTechFilter('all');
              setSearch('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const cs = projectCaseStudies[project.id];
            return (
              <article key={project.id} className="project-card">
                <div>
                  <div className="project-thumb-bar">
                    <span className="project-thumb-code">/{project.id}</span>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      {cs?.featured && <span className="dev-featured-badge">Featured</span>}
                      <span className={`project-card-badge badge-${project.category}`}>
                        {project.category.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <h3 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.35, marginTop: '12px' }}>
                    {project.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, marginTop: '8px' }}>
                    {project.description}
                  </p>
                </div>

                <div style={{ marginTop: '16px' }}>
                  <div className="project-tags">
                    {project.tags.map((t) => (
                      <span key={t} className="pill-tag">{t}</span>
                    ))}
                  </div>
                  <div className="project-card-actions">
                    <button
                      type="button"
                      className="btn-primary dev-sm-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>Case Study</span>
                    </button>
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-secondary dev-sm-btn">
                        Live ↗
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-github"
                      style={{ flex: 1 }}
                    >
                      <span>GitHub</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Detailed Project Case Study Modal */}
      {selectedProject && (
        <div
          className="case-study-backdrop open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cs-modal-title"
          onClick={() => onSelectProject(null)}
        >
          <div className="case-study-dialog" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
              <div>
                <span className="cs-cat-eyebrow">
                  {selectedProject.category.toUpperCase()} {activeCaseStudy?.role ? `· ${activeCaseStudy.role}` : ''}
                </span>
                <h3 id="cs-modal-title" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fafafa', marginTop: '4px' }}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="case-study-close"
                aria-label="Close case study"
                onClick={() => onSelectProject(null)}
              >
                <LucideIcon name="x" size={16} />
              </button>
            </div>

            <div className="cs-section-label">Project Overview</div>
            <p className="cs-body-text">{selectedProject.description}</p>

            {activeCaseStudy ? (
              <>
                <div className="cs-two-col">
                  <div className="cs-box">
                    <div className="cs-section-label" style={{ marginTop: 0 }}>Problem</div>
                    <p className="cs-body-text">{activeCaseStudy.problem}</p>
                  </div>
                  <div className="cs-box">
                    <div className="cs-section-label" style={{ marginTop: 0 }}>Solution</div>
                    <p className="cs-body-text">{activeCaseStudy.solution}</p>
                  </div>
                </div>

                <div className="cs-section-label">Architecture</div>
                <div className="cs-arch-bar">{activeCaseStudy.architecture}</div>

                <div className="cs-two-col">
                  <div>
                    <div className="cs-section-label">Key Features</div>
                    <ul className="cs-list">
                      {activeCaseStudy.features.map((f, i) => <li key={i}>{f}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div className="cs-section-label">Technical Decisions</div>
                    <ul className="cs-list">
                      {activeCaseStudy.technicalDecisions.map((d, i) => <li key={i}>{d}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="cs-two-col">
                  <div className="cs-box">
                    <div className="cs-section-label" style={{ marginTop: 0 }}>Challenges</div>
                    <p className="cs-body-text">{activeCaseStudy.challenges}</p>
                  </div>
                  <div className="cs-box">
                    <div className="cs-section-label" style={{ marginTop: 0 }}>Solution to Challenge</div>
                    <p className="cs-body-text">{activeCaseStudy.challengeSolution}</p>
                  </div>
                </div>
              </>
            ) : null}

            <div className="cs-section-label">Technologies</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
              {selectedProject.tags.map((t) => (
                <span key={t} className="pill-tag">{t}</span>
              ))}
            </div>

            <div className="cs-actions-bar">
              <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="btn-primary dev-sm-btn">
                <LucideIcon name="github" size={14} />
                <span>GitHub Repository ↗</span>
              </a>
              {selectedProject.demoUrl && (
                <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" className="btn-secondary dev-sm-btn">
                  <span>Live Demo ↗</span>
                </a>
              )}
              <button type="button" className="btn-secondary dev-sm-btn" onClick={() => copyShareUrl(selectedProject.id)}>
                <LucideIcon name="link" size={14} />
                <span>{shareCopied ? 'Link Copied!' : 'Copy Shareable URL'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
