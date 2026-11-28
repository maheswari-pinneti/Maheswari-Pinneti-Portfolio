import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ProjectItem } from '../types/portfolio';
import { LucideIcon, LucideIconName } from './LucideIcon';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onToggleTerminal: () => void;
}

interface PaletteAction {
  id: string;
  group: 'Navigation' | 'Projects' | 'Actions & Links';
  label: string;
  hint: string;
  icon: LucideIconName;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  projects,
  onSelectProject,
  onCopyEmail,
  onToggleTerminal
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  const jumpTo = (hash: string) => {
    onClose();
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const allActions: PaletteAction[] = useMemo(() => {
    const navItems: PaletteAction[] = [
      { id: 'nav-about', group: 'Navigation', label: 'About', hint: 'Profile & 3D Card', icon: 'user', run: () => jumpTo('#about') },
      { id: 'nav-dashboard', group: 'Navigation', label: 'Developer Dashboard', hint: 'Workspace Overview', icon: 'layout-grid', run: () => jumpTo('#profile-dossier') },
      { id: 'nav-projects', group: 'Navigation', label: 'Projects', hint: 'Interactive Explorer', icon: 'folder-git-2', run: () => jumpTo('#projects') },
      { id: 'nav-engineering', group: 'Navigation', label: 'Engineering Showcase', hint: 'Architecture & Decisions', icon: 'cpu', run: () => jumpTo('#engineering') },
      { id: 'nav-activity', group: 'Navigation', label: 'Activity & Changelog', hint: 'GitHub & Milestones', icon: 'activity', run: () => jumpTo('#activity') },
      { id: 'nav-experience', group: 'Navigation', label: 'Experience', hint: 'Work Timeline', icon: 'briefcase', run: () => jumpTo('#experience') },
      { id: 'nav-skills', group: 'Navigation', label: 'Skills', hint: 'Interactive Tech Matrix', icon: 'code-2', run: () => jumpTo('#skills') },
      { id: 'nav-education', group: 'Navigation', label: 'Education', hint: 'Academic Background', icon: 'graduation-cap', run: () => jumpTo('#education') },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact', hint: 'Email & Socials', icon: 'mail', run: () => jumpTo('#contact') }
    ];

    const linkActions: PaletteAction[] = [
      {
        id: 'act-github',
        group: 'Actions & Links',
        label: 'GitHub Profile',
        hint: 'github.com/maheswari-pinneti',
        icon: 'github',
        run: () => {
          onClose();
          window.open('https://github.com/maheswari-pinneti', '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'act-linkedin',
        group: 'Actions & Links',
        label: 'LinkedIn Profile',
        hint: 'linkedin.com/in/maheswari-pinneti',
        icon: 'linkedin',
        run: () => {
          onClose();
          window.open('https://linkedin.com/in/maheswari-pinneti', '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'act-resume',
        group: 'Actions & Links',
        label: 'Resume (Print / Save PDF)',
        hint: 'Download formatted resume',
        icon: 'file-text',
        run: () => {
          onClose();
          setTimeout(() => window.print(), 100);
        }
      },
      {
        id: 'act-copy-email',
        group: 'Actions & Links',
        label: 'Copy Email Address',
        hint: 'pinnetimaheswari17@gmail.com',
        icon: 'copy',
        run: () => {
          onCopyEmail();
          onClose();
        }
      },
      {
        id: 'act-terminal',
        group: 'Actions & Links',
        label: 'Toggle Interactive Terminal',
        hint: 'Run CLI commands',
        icon: 'terminal',
        run: () => {
          onClose();
          onToggleTerminal();
          setTimeout(() => {
            document.getElementById('dev-terminal-widget')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 80);
        }
      }
    ];

    const projectActions: PaletteAction[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.tags.slice(0, 3).join(' · '),
      icon: 'folder-git-2',
      run: () => {
        onClose();
        onSelectProject(p);
      }
    }));

    return [...navItems, ...linkActions, ...projectActions];
  }, [projects, onClose, onSelectProject, onCopyEmail, onToggleTerminal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allActions;
    return allActions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [allActions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <div
      className="cmd-palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="cmd-palette-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-palette-search-row">
          <LucideIcon name="search" size={16} />
          <input
            ref={inputRef}
            type="text"
            className="cmd-palette-input"
            placeholder="Type a section, project, or action (e.g. Projects, Resume, RBAC)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands and sections"
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>

        <div className="cmd-palette-list" role="listbox" aria-label="Command results">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching sections, projects, or actions found.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmd-item ${idx === activeIndex ? 'active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.run}
              >
                <span className="cmd-item-left">
                  <LucideIcon name={item.icon} size={15} />
                  <span className="cmd-item-label">{item.label}</span>
                </span>
                <span className="cmd-item-right">
                  <span className="cmd-item-hint">{item.hint}</span>
                  <span className="cmd-item-group">{item.group}</span>
                </span>
              </button>
            ))
          )}
        </div>

        <div className="cmd-palette-footer">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
};
