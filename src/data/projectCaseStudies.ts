export interface ProjectCaseStudy {
  id: string;
  featured?: boolean;
  role: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: string;
  technicalDecisions: string[];
  challenges: string;
  challengeSolution: string;
}

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  p7: {
    id: 'p7',
    featured: true,
    role: 'Frontend & Full-Stack Developer',
    problem:
      'Enterprise workforce portals require strict separation of views and actions across Admin, HR, Manager, Team Lead, and Employee roles without duplicating route trees.',
    solution:
      'Designed a dynamic Role-Based Access Control (RBAC) engine in React and TypeScript that resolves route and component permissions declaratively from role policies.',
    features: [
      'Granular permission matrix across 5 organizational tiers',
      'Declarative route guards and conditional UI action rendering',
      'Type-safe role definitions and centralized policy lookup'
    ],
    architecture: 'React.js + TypeScript client -> Declarative RBAC policy resolver -> Node.js REST API',
    technicalDecisions: [
      'Centralized permission predicates in TypeScript to avoid scattered role string checks.',
      'Separated navigation metadata from view components so sidebar items filter automatically by role.'
    ],
    challenges: 'Keeping UI state synchronized when switching simulated roles or updating permission matrices.',
    challengeSolution: 'Normalized role-to-capability mappings into pure selector functions with predictable fallbacks.'
  },
  p14: {
    id: 'p14',
    featured: true,
    role: 'Frontend Developer & UI Architect',
    problem:
      'Standard static portfolios lack interactive inspection tools, structured case studies, and seamless fallback when connected to an external CMS.',
    solution:
      'Built a dual-mode React 18 + TypeScript and WordPress REST API portfolio featuring perspective 3D cards, a developer workspace dashboard, command palette, and live GitHub sync.',
    features: [
      'Ctrl+K / Cmd+K Command Palette with full keyboard navigation',
      'Shareable project explorer with category, tech-tag, and text filtering',
      'Non-blocking WordPress REST & GitHub API hydration with static fallbacks'
    ],
    architecture: 'React 18 + TypeScript + Vite -> wpApi / GitHub REST services -> Modular Workspace Components',
    technicalDecisions: [
      'Used CSS custom properties and requestAnimationFrame-throttled pointer handlers for smooth 3D tilt.',
      'Implemented reduced-motion media queries and accessible modal focus management.'
    ],
    challenges: 'Maintaining parity between headless WordPress payloads and standalone static hosting on GitHub Pages.',
    challengeSolution: 'Structured a typed WordPressProfilePayload contract with deterministic defaultProfileData fallback.'
  },
  p1: {
    id: 'p1',
    featured: true,
    role: 'Data & BI Developer',
    problem:
      'HR teams struggled with fragmented spreadsheets when tracking attrition drivers, department headcount, and satisfaction trends.',
    solution:
      'Engineered an interactive Power BI dashboard backed by Power Query ETL pipelines and custom DAX measures for real-time workforce slicing.',
    features: [
      'Attrition breakdown by department, tenure, and job role',
      'Custom DAX KPI cards for retention and satisfaction metrics',
      'Automated Power Query data cleaning and normalization'
    ],
    architecture: 'Raw HR CSV/SQL sources -> Power Query ETL -> Star Schema Data Model -> DAX & Power BI Visuals',
    technicalDecisions: [
      'Modeled dimension tables cleanly in Power Query to keep DAX measures concise and fast.',
      'Organized visual hierarchy around executive KPIs at top and drill-down tables below.'
    ],
    challenges: 'Handling inconsistent categorical labels and missing survey values across raw HR exports.',
    challengeSolution: 'Created reusable Power Query transformation steps to standardize nulls and normalize categories.'
  },
  p3: {
    id: 'p3',
    featured: true,
    role: 'Salesforce & Frontend Developer',
    problem:
      'Sales and client operations needed unified visibility into lead stages, communication logs, and account workflows.',
    solution:
      'Built a CRM web application integrating lead tracking, client pipeline stages, and role-aware workflow views.',
    features: [
      'Lead lifecycle tracking and status transitions',
      'Client communication timeline and activity history',
      'REST API integration for structured CRM records'
    ],
    architecture: 'Client UI (JavaScript / LWC patterns) -> REST API layer -> CRM Data Objects & Workflows',
    technicalDecisions: [
      'Structured modular pipeline cards so stage updates reflect immediately in summary metrics.',
      'Aligned data models with standard Salesforce Lead/Account relationships.'
    ],
    challenges: 'Keeping multi-stage pipeline filters responsive across growing lead lists.',
    challengeSolution: 'Indexed client-side filter predicates and separated summary aggregations from row rendering.'
  },
  p2: {
    id: 'p2',
    role: 'Team Lead & ML Developer (3-member team)',
    problem:
      'Synthetic facial manipulation in video sequences poses verification risks that single-frame classifiers miss.',
    solution:
      'Led a 3-member team to train an LSTM-based sequence model capturing temporal facial inconsistencies across video frames.',
    features: [
      'Frame extraction and facial region preprocessing pipeline',
      'LSTM temporal sequence classification for video authenticity',
      'Evaluation across real vs. manipulated video sequences'
    ],
    architecture: 'Video Input -> Frame & Face Extraction -> Feature Sequence -> LSTM Classifier -> Authenticity Score',
    technicalDecisions: [
      'Used sequence modeling (LSTM) rather than isolated frame classification to capture temporal artifacts.',
      'Standardized frame sampling rates to balance training memory and sequence context.'
    ],
    challenges: 'High variance in video resolution and lighting across training clips.',
    challengeSolution: 'Applied consistent face cropping and normalization during preprocessing.'
  },
  p11: {
    id: 'p11',
    role: 'Frontend & Database Integrator',
    problem:
      'Local workforce datasets needed a fast, zero-cloud analytical interface for querying and inspecting records.',
    solution:
      'Connected a React.js frontend to a local SQLite backend using better-sqlite3 and REST endpoints.',
    features: [
      'Fast local SQLite query execution via better-sqlite3',
      'Structured REST endpoints serving analytical views',
      'Responsive React dashboard for record inspection'
    ],
    architecture: 'React.js UI -> REST API -> better-sqlite3 -> Local SQLite Database',
    technicalDecisions: [
      'Chose better-sqlite3 for synchronous, low-overhead local query performance.',
      'Kept SQL queries parameterized and isolated in service modules.'
    ],
    challenges: 'Translating relational SQLite tables into responsive frontend table and filter states.',
    challengeSolution: 'Designed clean DTO shapes on the API boundary matching frontend filter controls.'
  },
  p8: {
    id: 'p8',
    role: 'Frontend Developer',
    problem:
      'Patients needed an intuitive scheduling interface to browse doctor availability and book appointments without friction.',
    solution:
      'Built a responsive appointment portal with React.js/JavaScript featuring specialty filters and time-slot selection.',
    features: [
      'Doctor availability filtering by specialty and schedule',
      'Interactive calendar & slot booking workflow',
      'Responsive layout across desktop and mobile viewports'
    ],
    architecture: 'React.js UI Components -> State & Slot Availability Logic -> REST APIs',
    technicalDecisions: [
      'Separated slot availability calculation from presentation components for clarity.',
      'Prioritized accessible form controls and clear booking confirmation states.'
    ],
    challenges: 'Preventing double-booked or stale time slots during interactive selection.',
    challengeSolution: 'Added explicit slot state validation before confirming appointment submission.'
  },
  p9: {
    id: 'p9',
    role: 'Backend & API Developer',
    problem:
      'Integrating multiple external REST services directly from client apps leads to duplicated error handling and inconsistent responses.',
    solution:
      'Created Mahi APIverse using Node.js and Express as a unified API gateway with caching, validation, and resilient error handling.',
    features: [
      'Centralized routing across heterogeneous REST endpoints',
      'Request validation and standardized error envelopes',
      'Response caching layer to reduce redundant upstream calls'
    ],
    architecture: 'Client Apps -> Express Gateway (Validation + Cache + Error Middleware) -> Upstream REST APIs',
    technicalDecisions: [
      'Standardized error response schemas across all proxy routes.',
      'Added lightweight in-memory caching for repeatable read endpoints.'
    ],
    challenges: 'Handling inconsistent upstream HTTP error formats gracefully.',
    challengeSolution: 'Implemented centralized Express error-normalization middleware.'
  }
};

export interface EngineeringTopic {
  id: string;
  title: string;
  tag: string;
  summary: string;
  detail: string;
  snippetLabel: string;
  snippet: string;
}

export const engineeringShowcaseTopics: EngineeringTopic[] = [
  {
    id: 'rbac-ui',
    title: 'Multi-Tier Role-Based UI',
    tag: 'Stackly · Dynamic RBAC',
    summary: 'Structured 5-tier access control (Admin, HR, Manager, Team Lead, Employee) in React, TypeScript, and MUI.',
    detail: 'Instead of duplicating dashboard pages per role, capability selectors derive permitted routes, widgets, and actions from a single typed policy map.',
    snippetLabel: 'Declarative Permission Gate',
    snippet: `const canView = (role: Role, cap: Capability) =>
  ROLE_POLICIES[role]?.includes(cap) ?? false;`
  },
  {
    id: 'api-fallback',
    title: 'Resilient API Hydration & Fallback',
    tag: 'Portfolio · wpApi & GitHub',
    summary: 'Non-blocking WordPress REST and GitHub API integration with deterministic static fallbacks.',
    detail: 'The dashboard hydrates live GitHub repository metadata and optional WordPress payloads while rendering immediately from typed default data if offline or rate-limited.',
    snippetLabel: 'Graceful GitHub Sync',
    snippet: `fetch('https://api.github.com/users/maheswari-pinneti')
  .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
  .then(setLiveProfile)
  .catch(() => setStatus('fallback'));`
  },
  {
    id: 'state-caching',
    title: 'Client vs. Server State Separation',
    tag: 'Redux Toolkit + React Query',
    summary: 'Keeping UI interaction state (filters, modals, sidebar) separate from cached asynchronous server state.',
    detail: 'Using React Query for server-state caching/invalidation and Redux Toolkit or local React state for synchronous UI controls prevents stale dashboard views.',
    snippetLabel: 'Scoped Filter & Query Flow',
    snippet: `// Server state cached independently from UI filter state
const visible = projects.filter(p =>
  (cat === 'all' || p.category === cat) &&
  (!tech || p.tags.includes(tech))
);`
  },
  {
    id: 'a11y-motion',
    title: 'Accessible Interactions & Reduced Motion',
    tag: 'UX · Keyboard & WCAG',
    summary: 'Full keyboard support for Command Palette (Ctrl+K), Escape-to-close modals, focus restoration, and reduced-motion guards.',
    detail: 'Interactive 3D tilt and smooth scrolling honor prefers-reduced-motion, while semantic ARIA roles keep dialogs and navigation screen-reader friendly.',
    snippetLabel: 'Global Shortcut Listener',
    snippet: `if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
  e.preventDefault();
  togglePalette();
}`
  }
];

export interface ProjectMilestone {
  date: string;
  title: string;
  detail: string;
  type: 'work' | 'project' | 'education';
}

export const curatedMilestones: ProjectMilestone[] = [
  {
    date: 'Oct 2026 – Present',
    title: 'AI Education & Certifications Platform (Stackly)',
    detail: 'Developing modular React.js & TypeScript interfaces for curriculum delivery, assessments, and automated certificates.',
    type: 'work'
  },
  {
    date: 'Jul 2026 – Oct 2026',
    title: 'Workforce Analytics Multi-Tier RBAC Dashboards',
    detail: 'Engineered 5 role-based dashboards (Admin, HR, Manager, Team Lead, Employee) with React, MUI, Redux Toolkit & React Query.',
    type: 'work'
  },
  {
    date: 'Nov 2025 – Jul 2026',
    title: 'Salesforce LWC & Power BI Engineering (Trishana Technologies)',
    detail: 'Delivered custom Lightning Web Components, Apex/SOQL automations, and executive Power BI KPI reports.',
    type: 'work'
  },
  {
    date: '2025 – 2026',
    title: 'Open-Source Portfolio, Dynamic RBAC & APIverse',
    detail: 'Published 14+ public repositories spanning React/TypeScript, SQLite dashboards, Deep Learning (LSTM/CNN), and Power BI.',
    type: 'project'
  }
];
