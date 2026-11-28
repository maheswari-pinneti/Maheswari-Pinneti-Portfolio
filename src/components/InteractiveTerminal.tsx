import React, { useEffect, useRef, useState } from 'react';
import { WordPressProfilePayload } from '../types/portfolio';
import { LucideIcon } from './LucideIcon';

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'err';
  text: string;
}

interface InteractiveTerminalProps {
  profile: WordPressProfilePayload;
  isOpen: boolean;
  onToggle: () => void;
}

const QUICK_COMMANDS = ['help', 'about', 'projects', 'skills', 'experience', 'contact', 'github', 'resume', 'clear'];

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ profile, isOpen, onToggle }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, kind: 'out', text: 'Maheswari Pinneti — Developer Workspace Shell. Type "help" for available commands.' }
  ]);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines, isOpen]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const nextId = Date.now() + Math.random();
    if (cmd === 'clear') {
      setLines([]);
      setHistory((prev) => [raw.trim(), ...prev]);
      setHistoryIdx(-1);
      setInput('');
      return;
    }

    let response: string[] = [];
    let isErr = false;

    switch (cmd) {
      case 'help':
        response = [
          'Available commands:',
          '  help        Show this command reference',
          '  about       Profile summary & current focus',
          '  projects    List featured & public repositories',
          '  skills      Core frontend, backend & BI stack',
          '  experience  Career timeline summary',
          '  contact     Email & LinkedIn details',
          '  github      Open GitHub profile link',
          '  resume      Trigger PDF resume print view',
          '  clear       Clear terminal output'
        ];
        break;
      case 'about':
        response = [
          `${profile.name} — ${profile.title}`,
          `Location: ${profile.location} | Status: ${profile.status}`,
          'Focus: React.js, TypeScript, RBAC dashboards, Salesforce LWC, and Power BI.'
        ];
        break;
      case 'projects':
        response = [
          `Total repositories (${profile.projects.length}):`,
          ...profile.projects.slice(0, 6).map((p, i) => `  ${i + 1}. ${p.title} [${p.tags.slice(0, 3).join(', ')}]`),
          'Tip: Use the Project Explorer below to filter or inspect full case studies.'
        ];
        break;
      case 'skills':
        response = [
          'Frontend: React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3',
          'State & UI: Redux Toolkit, React Query, Material UI (MUI), Recharts',
          'Platforms & Data: Salesforce LWC/Apex, Power BI, SQLite, Node.js, Python'
        ];
        break;
      case 'experience':
        response = [
          '• Jul 2026 – Present  | Frontend & Web Developer @ Stackly',
          '• Nov 2025 – Jul 2026 | Power BI & Salesforce Developer @ Trishana Technologies',
          '• Sep 2024 – Nov 2024 | Data Analyst @ Programmers.io',
          '• Dec 2023 – Jan 2024 | BDA Intern @ Ava',
          '• May 2023 – Aug 2023 | Web Dev Intern @ Coincent.ai'
        ];
        break;
      case 'contact':
        response = [
          'Email:    pinnetimaheswari17@gmail.com',
          'LinkedIn: https://linkedin.com/in/maheswari-pinneti',
          'GitHub:   https://github.com/maheswari-pinneti'
        ];
        break;
      case 'github':
        window.open('https://github.com/maheswari-pinneti', '_blank', 'noopener,noreferrer');
        response = ['Opened https://github.com/maheswari-pinneti in a new tab.'];
        break;
      case 'resume':
        setTimeout(() => window.print(), 150);
        response = ['Opening print/PDF resume dialog...'];
        break;
      default:
        isErr = true;
        response = [`Command not found: "${cmd}". Type "help" to see supported commands.`];
    }

    setLines((prev) => [
      ...prev,
      { id: nextId, kind: 'cmd', text: `$ ${raw.trim()}` },
      ...response.map((line, i) => ({
        id: nextId + i + 1,
        kind: (isErr ? 'err' : 'out') as 'out' | 'err',
        text: line
      }))
    ]);
    setHistory((prev) => [raw.trim(), ...prev]);
    setHistoryIdx(-1);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div id="dev-terminal-widget" className="dev-widget dev-terminal-wrap">
      <div className="dev-widget-header">
        <div className="dev-widget-title">
          <LucideIcon name="terminal" size={16} />
          <h3>Interactive Workspace Terminal</h3>
        </div>
        <button
          type="button"
          className="dev-terminal-toggle"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls="dev-terminal-body"
        >
          {isOpen ? 'Hide Terminal' : 'Open Terminal'}
        </button>
      </div>

      {isOpen && (
        <div id="dev-terminal-body" className="dev-terminal-body">
          <div className="dev-terminal-chips" aria-label="Quick terminal commands">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="dev-term-chip"
                onClick={() => executeCommand(cmd)}
              >
                {cmd}
              </button>
            ))}
          </div>

          <div
            ref={outputRef}
            className="dev-terminal-output"
            role="log"
            aria-live="polite"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line) => (
              <div key={line.id} className={`dev-term-line dev-term-${line.kind}`}>
                {line.text}
              </div>
            ))}
          </div>

          <div className="dev-terminal-input-row">
            <span className="dev-term-prompt" aria-hidden="true">maheswari@dev:~$</span>
            <input
              ref={inputRef}
              type="text"
              className="dev-term-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. help, projects, skills)..."
              aria-label="Terminal command input"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
            <button
              type="button"
              className="dev-term-run-btn"
              onClick={() => executeCommand(input)}
              aria-label="Run command"
            >
              Run
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
