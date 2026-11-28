import React, { useEffect, useState } from 'react';
import { curatedMilestones, engineeringShowcaseTopics } from '../data/projectCaseStudies';
import { LucideIcon } from './LucideIcon';

interface GitHubRepoItem {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  updated_at: string;
  description: string | null;
}

export const EngineeringActivity: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string>(engineeringShowcaseTopics[0].id);
  const [repos, setRepos] = useState<GitHubRepoItem[]>([]);
  const [repoStatus, setRepoStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    let mounted = true;
    fetch('https://api.github.com/users/maheswari-pinneti/repos?sort=updated&per_page=5')
      .then((res) => {
        if (!res.ok) throw new Error('GitHub repos unavailable');
        return res.json();
      })
      .then((data: GitHubRepoItem[]) => {
        if (mounted && Array.isArray(data) && data.length > 0) {
          setRepos(data);
          setRepoStatus('live');
        } else if (mounted) {
          setRepoStatus('fallback');
        }
      })
      .catch(() => {
        if (mounted) setRepoStatus('fallback');
      });
    return () => {
      mounted = false;
    };
  }, []);

  const activeTopic =
    engineeringShowcaseTopics.find((t) => t.id === activeTopicId) || engineeringShowcaseTopics[0];

  return (
    <>
      {/* 6. Engineering Showcase */}
      <section id="engineering">
        <div className="section-header">
          <div className="section-eyebrow">Architecture & Patterns</div>
          <h2 className="section-title">Engineering Showcase</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
            Real implementation patterns used across this portfolio, Stackly RBAC dashboards, and API integrations.
          </p>
        </div>

        <div className="eng-showcase-grid">
          <div className="eng-topic-list" role="tablist" aria-label="Engineering topics">
            {engineeringShowcaseTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={topic.id === activeTopic.id}
                className={`eng-topic-btn ${topic.id === activeTopic.id ? 'active' : ''}`}
                onClick={() => setActiveTopicId(topic.id)}
              >
                <span className="eng-topic-tag">{topic.tag}</span>
                <span className="eng-topic-title">{topic.title}</span>
              </button>
            ))}
          </div>

          <div className="eng-detail-panel" role="tabpanel">
            <div className="eng-detail-header">
              <span className="dev-mini-tag">{activeTopic.tag}</span>
              <h3>{activeTopic.title}</h3>
            </div>
            <p className="eng-summary">{activeTopic.summary}</p>
            <p className="eng-detail-copy">{activeTopic.detail}</p>
            <div className="eng-code-block">
              <div className="eng-code-label">{activeTopic.snippetLabel}</div>
              <pre><code>{activeTopic.snippet}</code></pre>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Activity & Changelog */}
      <section id="activity">
        <div className="section-header">
          <div className="section-eyebrow">Milestones & Updates</div>
          <h2 className="section-title">Activity & Changelog</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
            {repoStatus === 'live'
              ? 'Recent public repository updates from GitHub alongside verified engineering milestones.'
              : 'Verified engineering and project milestones.'}
          </p>
        </div>

        <div className="activity-grid">
          {/* Genuine Project Milestones */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="git-commit" size={16} />
                <h3>Engineering Changelog</h3>
              </div>
              <span className="dev-mini-tag">Verified</span>
            </div>
            <div className="dev-mini-timeline">
              {curatedMilestones.map((m, i) => (
                <div key={i} className="activity-milestone-row">
                  <div className="dev-mini-tl-period">{m.date}</div>
                  <div className="dev-mini-tl-role">{m.title}</div>
                  <p className="activity-milestone-detail">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Live GitHub Repositories (or clean offline fallback) */}
          <div className="dev-widget">
            <div className="dev-widget-header">
              <div className="dev-widget-title">
                <LucideIcon name="github" size={16} />
                <h3>Recent GitHub Repositories</h3>
              </div>
              <span className="dev-mini-tag">
                {repoStatus === 'loading' ? 'Syncing…' : repoStatus === 'live' ? 'Live API' : 'Offline Fallback'}
              </span>
            </div>

            {repoStatus === 'loading' && (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>Loading recent repositories from GitHub…</p>
            )}

            {repoStatus === 'live' && (
              <div className="activity-repo-list">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="activity-repo-row"
                  >
                    <div>
                      <div className="activity-repo-name">{repo.name}</div>
                      {repo.description && (
                        <div className="activity-repo-desc">{repo.description}</div>
                      )}
                    </div>
                    <div className="activity-repo-meta">
                      {repo.language && <span className="dev-mini-tag">{repo.language}</span>}
                      <span className="activity-repo-date">
                        {new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {repoStatus === 'fallback' && (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                <p>Live GitHub API data is currently unavailable. Browse all repositories directly on GitHub:</p>
                <a href="https://github.com/maheswari-pinneti?tab=repositories" target="_blank" rel="noreferrer" className="btn-github" style={{ marginTop: '12px' }}>
                  <span>View Repositories on GitHub</span>
                  <span>↗</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
