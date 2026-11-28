/**
 * 3D Developer Portfolio Client Engine (WordPress Plugin Asset)
 * Handles 3D Tilt, Gyroscope, Dynamic Glare, Flip Card, Particle Background & Skill Tabs
 */
(function() {
  'use strict';

  function initPortfolio() {
    const root = document.getElementById('maheswari-3d-root');
    if (!root) return;

    // Retrieve localized server data or defaults
    const profile = window.maheswariWPData || {
      name: "Maheswari Pinneti",
      title: "Frontend & WordPress Developer | Salesforce | AI/ML & Power BI",
      status: "Available for Frontend, Salesforce & Analytics Roles",
      location: "Bengaluru, Karnataka, India",
      bio: "Multi-stack Developer & Analyst specializing in React.js, TypeScript, Salesforce (LWC/Apex), Deep Learning (LSTM), and Power BI Analytics.",
      stats: { rbacTiers: 5, specialty: "Full Stack+AI", responsive: "100%" },
      skills: [
        { id: "1", name: "React.js", category: "frontend", icon: "⚛️", level: "Expert" },
        { id: "2", name: "TypeScript", category: "frontend", icon: "📘", level: "Advanced" },
        { id: "3", name: "Lightning Web Components", category: "salesforce", icon: "⚡", level: "Advanced" },
        { id: "4", name: "Apex & Triggers", category: "salesforce", icon: "☁️", level: "Advanced" },
        { id: "5", name: "Python", category: "aiml", icon: "🐍", level: "Advanced" },
        { id: "6", name: "LSTM Deep Learning", category: "aiml", icon: "🧠", level: "Advanced" },
        { id: "7", name: "Power BI Desktop", category: "powerbi", icon: "📊", level: "Advanced" },
        { id: "8", name: "DAX Measures & Modeling", category: "powerbi", icon: "📈", level: "Advanced" },
        { id: "9", name: "Custom WP Themes", category: "wordpress", icon: "🌐", level: "Advanced" },
        { id: "10", name: "Gutenberg React Blocks", category: "wordpress", icon: "🧩", level: "Advanced" }
      ],
      projects: [
        {
          id: "p1",
          title: "HR Analytics Dashboard",
          description: "Interactive Power BI dashboard analyzing employee attrition, workforce demographics, job satisfaction, and HR KPIs for data-driven decisions.",
          tags: ["Power BI", "DAX", "Power Query", "HR Analytics"],
          icon: "📊",
          githubUrl: "https://github.com/maheswari-pinneti/HR-Dashboard-Analytics"
        },
        {
          id: "p2",
          title: "DeepFake Face Detection using LSTM",
          description: "Led a 3-member team to build an LSTM neural network model to detect synthetic facial manipulation and deepfake video sequences.",
          tags: ["Python", "LSTM", "Deep Learning", "Computer Vision"],
          icon: "🛡️",
          githubUrl: "https://github.com/maheswari-pinneti/DeepFake-Face-Detection-using-LSTM"
        },
        {
          id: "p3",
          title: "CRM Web Application & Architecture",
          description: "Full-featured CRM application featuring lead tracking, client pipelines, communication timelines, and role-based workflows.",
          tags: ["Salesforce", "JavaScript", "CRM", "REST APIs"],
          icon: "💼",
          githubUrl: "https://github.com/maheswari-pinneti/CRM-WEB-APPLICATION"
        },
        {
          id: "p4",
          title: "AI Career Coach Chatbot",
          description: "Intelligent conversational chatbot offering personalized career roadmaps, resume evaluations, and interview guidance.",
          tags: ["Python", "Generative AI", "NLP", "Streamlit"],
          icon: "🤖",
          githubUrl: "https://github.com/maheswari-pinneti/-AI-Career-Coach-Chatbot"
        },
        {
          id: "p5",
          title: "Chest X-Ray Medical Classifier",
          description: "Deep learning convolutional network classifier to assist clinical screening from radiograph medical imaging.",
          tags: ["Deep Learning", "CNN", "Computer Vision", "Python"],
          icon: "🩺",
          githubUrl: "https://github.com/maheswari-pinneti/Chest-X-ray-Classifier"
        },
        {
          id: "p6",
          title: "Workforce Analytics Dashboard",
          description: "Comprehensive operational dashboard monitoring workforce allocation, productivity tiers, and department efficiency.",
          tags: ["Power BI", "Analytics", "Data Visualization", "SQL"],
          icon: "📈",
          githubUrl: "https://github.com/maheswari-pinneti/WorkForce-Analytics-Dashboard-"
        },
        {
          id: "p7",
          title: "Dynamic RBAC System",
          description: "Dynamic Role-Based Access Control engine handling granular permissions across Admin, HR, Manager, Team Lead, and Employee tiers.",
          tags: ["React.js", "TypeScript", "Node.js", "RBAC"],
          icon: "🔐",
          githubUrl: "https://github.com/maheswari-pinneti/dynamic-rbac-system"
        },
        {
          id: "p8",
          title: "Doctor Appointment System",
          description: "Modern patient booking and clinical scheduling portal with doctor availability filters and calendar interfaces.",
          tags: ["React.js", "JavaScript", "REST APIs", "UI/UX"],
          icon: "🏥",
          githubUrl: "https://github.com/maheswari-pinneti/Doctor-Appointment-System"
        },
        {
          id: "p9",
          title: "Mahi APIverse",
          description: "Centralized API ecosystem integrating heterogeneous REST endpoints with caching, validation, and error resilience.",
          tags: ["REST APIs", "Node.js", "Express", "Microservices"],
          icon: "🌐",
          githubUrl: "https://github.com/maheswari-pinneti/Mahi-APIverse"
        },
        {
          id: "p10",
          title: "HashX 256-Bit Hashing Algorithm",
          description: "High-performance 256-bit hashing algorithm engineered for data integrity, checksums, and avalanche effect resistance.",
          tags: ["Algorithms", "Data Integrity", "Hashing", "Python"],
          icon: "⚡",
          githubUrl: "https://github.com/maheswari-pinneti/HashX"
        }
      ]
    };

    // Render HTML Structure
    root.innerHTML = `
      <canvas id="maheswari-wp-canvas" class="maheswari-canvas-bg"></canvas>
      <div class="maheswari-inner-wrap">
        
        <!-- Hero with 3D Profile Card -->
        <div class="hero-grid-3d">
          <div>
            <div class="badge-status-dot">
              <span class="status-dot-pulse"></span>
              <span>${profile.status}</span>
            </div>
            <h1 class="hero-main-title">
              Building Modern <br />
              <span class="gradient-heading-text">Web Apps & WordPress</span><br />
              Experiences.
            </h1>
            <p class="hero-bio-p">${profile.bio}</p>

            <div>
              <span class="tag-capsule">⚛️ React.js</span>
              <span class="tag-capsule">📘 TypeScript</span>
              <span class="tag-capsule">🌐 WordPress / PHP</span>
              <span class="tag-capsule">🧩 Custom Gutenberg</span>
              <span class="tag-capsule">🛠️ ACF Pro & CPT</span>
              <span class="tag-capsule">⚡ Material UI & Vite</span>
            </div>

            <div style="margin-top: 26px; display: flex; gap: 14px; flex-wrap: wrap;">
              <a href="mailto:pinnetimaheswari17@gmail.com" style="display:inline-flex; align-items:center; gap:8px; padding:12px 24px; background:linear-gradient(135deg, var(--accent-cyan), var(--accent-blue)); color:#090d16; font-weight:700; border-radius:12px; text-decoration:none;">
                <span>Hire / Connect</span> <span>→</span>
              </a>
              <button id="wp-manual-flip-btn" style="padding:12px 22px; background:rgba(255,255,255,0.06); border:1px solid var(--bg-card-border); color:#fff; font-weight:600; border-radius:12px; cursor:pointer;">
                🔄 Flip 3D Profile
              </button>
            </div>
          </div>

          <!-- 3D Card -->
          <div class="card-perspective-box">
            <div class="card-viewport-3d" id="wp-3d-card-element">
              
              <!-- Front Face -->
              <div class="card-face-layer card-face-front">
                <div class="card-light-glare" id="wp-card-glare"></div>
                
                <div class="z-layer-1" style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--accent-cyan); font-weight:700; padding:4px 8px; border:1px solid rgba(6,182,212,0.3); border-radius:6px;">DEV PROFILE // 2026</span>
                  <span style="font-size:0.8rem; background:rgba(33,117,155,0.3); padding:4px 10px; border-radius:6px; color:#38bdf8; font-weight:600;">WP + React</span>
                </div>

                <div class="z-layer-3" style="text-align:center; margin:10px 0;">
                  <div class="avatar-sphere-glow">MP</div>
                  <h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:4px;">${profile.name}</h2>
                  <div style="color:var(--accent-cyan); font-weight:600; font-size:0.92rem;">${profile.title}</div>
                  <div style="color:var(--text-dim); font-size:0.82rem; margin-top:4px;">📍 ${profile.location}</div>
                </div>

                <div class="stats-grid-card z-layer-2">
                  <div>
                    <div style="font-weight:800; color:#fff; font-size:1.1rem;">${profile.stats.rbacTiers}+</div>
                    <div style="font-size:0.68rem; color:var(--text-muted); text-transform:uppercase;">RBAC Tiers</div>
                  </div>
                  <div>
                    <div style="font-weight:800; color:#fff; font-size:1.1rem;">${profile.stats.specialty}</div>
                    <div style="font-size:0.68rem; color:var(--text-muted); text-transform:uppercase;">Specialty</div>
                  </div>
                  <div>
                    <div style="font-weight:800; color:#fff; font-size:1.1rem;">${profile.stats.responsive}</div>
                    <div style="font-size:0.68rem; color:var(--text-muted); text-transform:uppercase;">Responsive</div>
                  </div>
                </div>

                <div class="z-layer-2">
                  <button type="button" class="btn-card-flip" id="wp-card-front-btn">
                    <span>Explore WordPress & Stack</span> <span>↳</span>
                  </button>
                </div>
              </div>

              <!-- Back Face -->
              <div class="card-face-layer card-face-back">
                <div class="z-layer-1" style="text-align:center;">
                  <h3 style="color:#38bdf8; font-size:1.25rem; font-weight:700;">WordPress Superpowers</h3>
                  <p style="font-size:0.75rem; color:var(--text-muted);">From custom themes to decoupled head</p>
                </div>

                <div class="z-layer-2" style="display:flex; flex-direction:column; gap:9px;">
                  <div style="background:rgba(0,0,0,0.25); padding:9px 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.05);">
                    <strong style="color:#fff; font-size:0.85rem;">🧩 Custom Gutenberg Blocks</strong>
                    <p style="color:var(--text-muted); font-size:0.72rem;">Developed dynamic editor blocks with React & Block API.</p>
                  </div>
                  <div style="background:rgba(0,0,0,0.25); padding:9px 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.05);">
                    <strong style="color:#fff; font-size:0.85rem;">⚡ Headless WordPress</strong>
                    <p style="color:var(--text-muted); font-size:0.72rem;">Decoupled frontends via WP REST API + React.js/TypeScript.</p>
                  </div>
                  <div style="background:rgba(0,0,0,0.25); padding:9px 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.05);">
                    <strong style="color:#fff; font-size:0.85rem;">🛠️ Custom Themes & ACF Pro</strong>
                    <p style="color:var(--text-muted); font-size:0.72rem;">Pixel-perfect, SEO-optimized, client-friendly admin fields.</p>
                  </div>
                  <div style="background:rgba(0,0,0,0.25); padding:9px 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.05);">
                    <strong style="color:#fff; font-size:0.85rem;">🚀 Core Web Vitals & Speed</strong>
                    <p style="color:var(--text-muted); font-size:0.72rem;">Strict performance tuning, asset optimization & caching.</p>
                  </div>
                </div>

                <div class="z-layer-2">
                  <button type="button" class="btn-card-flip" id="wp-card-back-btn">
                    <span>↰ Back to Overview</span>
                  </button>
                </div>
              </div>

            </div>

            <p style="font-size:0.78rem; color:var(--text-dim); margin-top:14px;">💡 Hover or move cursor to tilt 3D card • Click to flip</p>
          </div>
        </div>

        <!-- Pillars -->
        <div class="section-wp-block">
          <div class="section-head-title">
            <p>Expertise</p>
            <h2>What I Bring to the Table</h2>
          </div>
          <div class="grid-pillars-3d">
            <div class="box-pillar">
              <div style="font-size:1.6rem;">⚛️</div>
              <h3>Modern React & TypeScript</h3>
              <p>Architecting modular component hierarchies, robust client caching with React Query, and scalable state stores via Redux Toolkit.</p>
            </div>
            <div class="box-pillar">
              <div style="font-size:1.6rem;">🌐</div>
              <h3>WordPress & Headless CMS</h3>
              <p>Building bespoke themes, custom React Gutenberg blocks, and connecting decoupled WordPress REST APIs to modern frontends.</p>
            </div>
            <div class="box-pillar">
              <div style="font-size:1.6rem;">🛡️</div>
              <h3>Role-Based Dashboards</h3>
              <p>Engineering complex RBAC/ABAC enterprise portals (Admin, HR, Manager, Team Lead, Employee) with Material UI.</p>
            </div>
            <div class="box-pillar">
              <div style="font-size:1.6rem;">⚡</div>
              <h3>Performance & a11y</h3>
              <p>Prioritizing Core Web Vitals, accessible HTML semantics (WCAG), mobile-first layouts, and cross-browser reliability.</p>
            </div>
          </div>
        </div>

        <!-- GitHub Projects Grid -->
        <div class="section-wp-block" style="padding-top: 20px;">
          <div class="section-head-title">
            <p>GitHub Showcase</p>
            <h2>Featured Projects & Repositories</h2>
          </div>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
            ${profile.projects.map(p => `
              <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:18px; padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="font-size:1.6rem; margin-bottom:8px;">${p.icon}</div>
                  <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">${p.title}</h3>
                  <p style="color:var(--text-muted); font-size:0.88rem; margin:8px 0 14px 0;">${p.description}</p>
                  <div style="display:flex; flex-wrap:wrap; gap:6px;">
                    ${p.tags.map(t => `<span class="tag-capsule">${t}</span>`).join('')}
                  </div>
                </div>
                <div style="margin-top:18px;">
                  <a href="${p.githubUrl || p.projectUrl}" target="_blank" rel="noreferrer" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; width:100%; padding:10px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); border-radius:10px; color:#fff; text-decoration:none; font-size:0.85rem; font-weight:600;">
                    <span>View on GitHub</span> <span>↗</span>
                  </a>
                </div>
              </div>
            `).join('')}
          </div>
        <!-- Career Journey Timeline -->
        <div class="section-wp-block" style="padding-top: 20px;">
          <div class="section-head-title">
            <p>Career Journey</p>
            <h2>Professional Experience</h2>
          </div>
          <div style="display:flex; flex-direction:column; gap:20px;">
            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">Frontend & Web Developer</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.06); padding:4px 10px; border-radius:9999px;">July 2026 – Present</span>
              </div>
              <div style="color:var(--accent-cyan); font-weight:600; font-size:0.92rem; margin-top:2px;">Stackly — Bengaluru, India</div>
              <p style="color:var(--text-muted); font-size:0.88rem; margin-top:10px;">Engineering AI learning platforms and 5-tier role-based analytics dashboards using React.js, TypeScript, Redux Toolkit, and Material UI.</p>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">Power BI Specialist & Salesforce Developer</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.06); padding:4px 10px; border-radius:9999px;">Nov 2025 – Jul 2026 · 9 mos</span>
              </div>
              <div style="color:var(--accent-cyan); font-weight:600; font-size:0.92rem; margin-top:2px;">Trishana Technologies — Bangalore, India</div>
              <p style="color:var(--text-muted); font-size:0.88rem; margin-top:10px;">Built custom Lightning Web Components (LWC), Apex triggers, SOQL automation pipelines, and executive Power BI dashboards with DAX modeling.</p>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-left:3px solid var(--accent-violet); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">Career Transition & Tech Upskilling</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.06); padding:4px 10px; border-radius:9999px;">Apr 2024 – Apr 2025 · 1 yr 1 mo</span>
              </div>
              <p style="color:var(--text-muted); font-size:0.88rem; margin-top:10px;">Dedicated intentional year to master modern frontend development, Python, Flask, and Hugging Face AI models through intensive real-world project builds.</p>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">Data Analyst</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.06); padding:4px 10px; border-radius:9999px;">Sep 2024 – Nov 2024 · 3 mos</span>
              </div>
              <div style="color:var(--accent-cyan); font-weight:600; font-size:0.92rem; margin-top:2px;">Programmers.io</div>
              <p style="color:var(--text-muted); font-size:0.88rem; margin-top:10px;">Built interactive Power BI dashboards, DAX measures, and Power Query ETL workflows for organizational KPI metrics.</p>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">Web Development & AI Internships</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.06); padding:4px 10px; border-radius:9999px;">2023 – 2024</span>
              </div>
              <div style="color:var(--accent-cyan); font-weight:600; font-size:0.92rem; margin-top:2px;">Ava • Coincent.ai • 1Stop.ai</div>
              <p style="color:var(--text-muted); font-size:0.88rem; margin-top:10px;">Built automated scheduling web apps (HTML5/CSS3), business process automations (+25% efficiency), and TensorFlow computer vision models.</p>
            </div>
          </div>
        </div>

        <!-- Education & Qualifications -->
        <div class="section-wp-block" style="padding-top: 20px;">
          <div class="section-head-title">
            <p>Academic Foundations</p>
            <h2>Education & Qualifications</h2>
          </div>
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-left:3px solid var(--accent-blue); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">B.Tech in Computer Science & Engineering</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:#60a5fa; background:rgba(59,130,246,0.12); padding:4px 10px; border-radius:9999px;">Aug 2020 – Apr 2024</span>
              </div>
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:4px;">
                <span style="color:var(--accent-cyan); font-weight:600; font-size:0.92rem;">Acharya Nagarjuna University (ANU), Guntur • Bapatla Women's Engineering College</span>
                <span style="color:#34d399; font-weight:700; font-size:0.85rem;">Grade: 7.29 CGPA</span>
              </div>
              <p style="color:var(--text-muted); font-size:0.88rem; margin-top:8px;">Comprehensive coursework in Computer Science, full-stack web architectures, and algorithms. Active NSS camp volunteer.</p>
              <div style="margin-top:10px;">
                <a href="https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/846037072/" target="_blank" rel="noreferrer" style="font-size:0.85rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">View on LinkedIn ↗</a>
              </div>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-left:3px solid var(--accent-violet); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">Intermediate (Class XII) — MPC</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.06); padding:4px 10px; border-radius:9999px;">Jun 2018 – Mar 2020</span>
              </div>
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:4px;">
                <span style="color:var(--accent-violet); font-weight:600; font-size:0.92rem;">Vignan Girls Junior College</span>
                <span style="color:#c084fc; font-weight:700; font-size:0.85rem;">Grade: 7.34 CGPA</span>
              </div>
              <div style="margin-top:10px;">
                <a href="https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/1024090649/" target="_blank" rel="noreferrer" style="font-size:0.85rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">View on LinkedIn ↗</a>
              </div>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-left:3px solid var(--accent-emerald); border-radius:18px; padding:24px;">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">Secondary School Certificate (Class X - SSC)</h3>
                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.06); padding:4px 10px; border-radius:9999px;">Jun 2017 – Apr 2018</span>
              </div>
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:4px;">
                <span style="color:var(--accent-emerald); font-weight:600; font-size:0.92rem;">SRINIVASA HIGH SCHOOL</span>
                <span style="color:#34d399; font-weight:700; font-size:0.85rem;">Grade: 8.5 CGPA</span>
              </div>
              <div style="margin-top:10px;">
                <a href="https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/1024087892/" target="_blank" rel="noreferrer" style="font-size:0.85rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">View on LinkedIn ↗</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Volunteering & Community Leadership -->
        <div class="section-wp-block" style="padding-top: 20px;">
          <div class="section-head-title">
            <p>Social Impact</p>
            <h2>Volunteering & Community Leadership</h2>
          </div>
          <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-left:3px solid var(--accent-cyan); border-radius:18px; padding:24px;">
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
              <h3 style="color:#fff; font-size:1.15rem; font-weight:700;">National Service Scheme (NSS) Volunteer</h3>
              <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--accent-cyan); background:rgba(6,182,212,0.12); padding:4px 10px; border-radius:9999px;">Jan 2022 – Dec 2023 · 2 yrs</span>
            </div>
            <div style="color:var(--accent-cyan); font-weight:600; font-size:0.92rem; margin-top:2px;">Bapatla Women's Engineering College — Social Services & Rural Outreach</div>
            <p style="color:var(--text-muted); font-size:0.88rem; margin-top:10px; line-height:1.6;">
              Organized and led grassroots community initiatives across rural areas, including sanitation awareness drives, women's empowerment programs, eco-sustainability tree-planting, medical check-up camps with local doctors, and literacy sessions for underprivileged children.
            </p>
            <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:6px;">
              <span class="tag-capsule">Community Outreach</span>
              <span class="tag-capsule">Leadership</span>
              <span class="tag-capsule">Public Health</span>
              <span class="tag-capsule">Environmental Sustainability</span>
            </div>
            <div style="margin-top:14px;">
              <a href="https://www.linkedin.com/in/maheswari-pinneti/details/volunteer-experiences/edit/forms/473265049/" target="_blank" rel="noreferrer" style="font-size:0.85rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">
                View Volunteer Experience on LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        <!-- Research Publications -->
        <div class="section-wp-block" style="padding-top: 20px;">
          <div class="section-head-title">
            <p>Academic Research</p>
            <h2>Publications & Research Papers</h2>
          </div>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-top:3px solid var(--accent-violet); border-radius:18px; padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <span style="font-size:0.75rem; color:#c084fc; background:rgba(139,92,246,0.15); padding:3px 9px; border-radius:9999px; font-weight:700;">IARJSET • Mar 2024</span>
                  <span style="font-size:0.75rem; color:#34d399; font-weight:700;">99.9% Accuracy</span>
                </div>
                <h3 style="color:#fff; font-size:1.1rem; font-weight:700; margin-bottom:8px;">DEEP FAKE FACE DETECTION USING LSTM</h3>
                <p style="color:var(--text-muted); font-size:0.86rem; line-height:1.6; margin-bottom:12px;">
                  Developed an AI detection model using recurrent LSTM networks to analyze temporal patterns across video frames, achieving 99.9% accuracy for deepfake forensics.
                </p>
                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                  <span class="tag-capsule">LSTM</span>
                  <span class="tag-capsule">Deep Learning</span>
                  <span class="tag-capsule">Computer Vision</span>
                  <span class="tag-capsule">Forensics</span>
                </div>
              </div>
              <div style="margin-top:16px;">
                <a href="https://iarjset.com/papers/deep-fake-face-detection-using-lstm/" target="_blank" rel="noreferrer" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; width:100%; padding:10px; background:linear-gradient(135deg, var(--accent-violet), var(--accent-blue)); border-radius:10px; color:#fff; text-decoration:none; font-size:0.85rem; font-weight:600;">
                  <span>Read Paper in IARJSET</span> <span>↗</span>
                </a>
              </div>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-top:3px solid var(--accent-cyan); border-radius:18px; padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <span style="font-size:0.75rem; color:#38bdf8; background:rgba(6,182,212,0.15); padding:3px 9px; border-radius:9999px; font-weight:700;">IARJSET • Jun 2024</span>
                  <span style="font-size:0.75rem; color:#60a5fa; font-weight:700;">Game Logic</span>
                </div>
                <h3 style="color:#fff; font-size:1.1rem; font-weight:700; margin-bottom:8px;">Computer - Driven Rock Paper Scissors</h3>
                <p style="color:var(--text-muted); font-size:0.86rem; line-height:1.6; margin-bottom:12px;">
                  Architected an interactive gaming system with randomized computer decision logic, state machines, and responsive semantic HTML5/CSS3 frontend architecture.
                </p>
                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                  <span class="tag-capsule">JavaScript</span>
                  <span class="tag-capsule">Game Systems</span>
                  <span class="tag-capsule">Algorithms</span>
                  <span class="tag-capsule">Responsive UI</span>
                </div>
              </div>
              <div style="margin-top:16px;">
                <a href="https://iarjset.com/papers/computer-driven-rock-paper-scissors/" target="_blank" rel="noreferrer" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; width:100%; padding:10px; background:linear-gradient(135deg, var(--accent-cyan), var(--accent-blue)); border-radius:10px; color:#090d16; text-decoration:none; font-size:0.85rem; font-weight:700;">
                  <span>Read Paper in IARJSET</span> <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Verified Certifications -->
        <div class="section-wp-block" style="padding-top: 20px;">
          <div class="section-head-title">
            <p>Verified Credentials</p>
            <h2>Licenses & Certifications</h2>
          </div>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">Salesforce</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Salesforce Certified Agentforce Specialist</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Credential ID: 7297364 • Dec 2025</p>
              </div>
              <a href="https://drive.google.com/file/d/1GfebUrjMTo-irfhW_plDjlZIedjBAMSf/view?usp=drivesdk" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Credential ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">Copado</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Copado AI Certified</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Credential ID: 066451 • Apr 2026</p>
              </div>
              <a href="https://www.linkedin.com/in/maheswari-pinneti/overlay/Certifications/1146054828/treasury/" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Credential ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">Udemy</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Apex Programming: OOPs, Triggers & Sync/Async</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Credential ID: UC-28fe7a8a • Dec 2025</p>
              </div>
              <a href="https://udemy-certificate.s3.amazonaws.com/pdf/UC-28fe7a8a-7a7b-4ed2-be27-e16d11431faf.pdf" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Certificate ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">Oracle</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">1Z0-1122-25: OCI 2025 AI Foundations Associate</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Credential ID: 321778171OCI25AICFA • Aug 2025</p>
              </div>
              <a href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=B469DADF8C2E0BCBE2CA2269F7C15E49DD67F6E4CF750B9E6D3E105A0A5FEE33" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Badge ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">LinkedIn Learning</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Agentic AI: Planning and Execution</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Issued Jul 2025</p>
              </div>
              <a href="https://www.linkedin.com/learning/certificates/e4baba9410027015187c1464fd11c5f25590eac1147aa63991dd9e2fd0253a7d/" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Certificate ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">DeepLearning.AI</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Build Apps with Windsurf’s AI Coding Agents</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Issued Mar 2025</p>
              </div>
              <a href="https://learn.deeplearning.ai/accomplishments/076982df-025c-4895-8688-6f9c63453572?usp=sharing" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Certificate ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">Databricks</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Generative AI Fundamentals Accreditation</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Credential ID: 130939205 • Jan 2025</p>
              </div>
              <a href="https://credentials.databricks.com/30af2a24-04a2-475f-bcf9-ed7a25f12823" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Credential ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">Google Cloud</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Generative AI for Healthcare & Fundamentals</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Google Cloud Skills Boost • 2024–2025</p>
              </div>
              <a href="https://www.cloudskillsboost.google/public_profiles/4ba8b149-6251-4cd5-9bbb-30b597ad8d71/badges/14400703" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Badges ↗</a>
            </div>

            <div style="background:var(--bg-card); border:1px solid var(--bg-card-border); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span style="color:var(--accent-cyan); font-weight:700; font-size:0.75rem; text-transform:uppercase;">HackerRank</span>
                <h4 style="color:#fff; font-size:1rem; margin:6px 0;">Problem Solving (Basic) Certificate</h4>
                <p style="color:var(--text-dim); font-size:0.75rem;">Issued Sep 2023</p>
              </div>
              <a href="https://www.hackerrank.com/certificates/iframe/31725b5b5df1" target="_blank" style="margin-top:12px; font-size:0.8rem; color:var(--accent-cyan); text-decoration:none; font-weight:600;">Verify Certificate ↗</a>
            </div>
          </div>
        </div>

      </div>
    `;

    // 3D Tilt & Flip Logic
    const card = document.getElementById('wp-3d-card-element');
    const glare = document.getElementById('wp-card-glare');
    const frontBtn = document.getElementById('wp-card-front-btn');
    const backBtn = document.getElementById('wp-card-back-btn');
    const manualBtn = document.getElementById('wp-manual-flip-btn');

    let isFlipped = false;

    function toggleFlip() {
      isFlipped = !isFlipped;
      card.classList.toggle('flipped', isFlipped);
    }

    if (frontBtn) frontBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleFlip(); });
    if (backBtn) backBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleFlip(); });
    if (manualBtn) manualBtn.addEventListener('click', toggleFlip);
    if (card) {
      card.addEventListener('click', function(e) {
        if (!e.target.closest('button')) toggleFlip();
      });

      window.addEventListener('mousemove', function(e) {
        if (isFlipped) return;
        const rect = card.getBoundingClientRect();
        const cardX = rect.left + rect.width / 2;
        const cardY = rect.top + rect.height / 2;
        const diffX = e.clientX - cardX;
        const diffY = e.clientY - cardY;

        if (Math.hypot(diffX, diffY) < 450) {
          const maxTilt = 18;
          const rotX = (-diffY / (rect.height / 2)) * maxTilt;
          const rotY = (diffX / (rect.width / 2)) * maxTilt;
          card.style.transform = 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg)';

          if (glare) {
            const gx = ((e.clientX - rect.left) / rect.width) * 100;
            const gy = ((e.clientY - rect.top) / rect.height) * 100;
            glare.style.opacity = '1';
            glare.style.background = 'radial-gradient(circle at ' + gx + '% ' + gy + '%, rgba(255,255,255,0.22), transparent 60%)';
          }
        } else {
          card.style.transform = 'rotateX(0deg) rotateY(0deg)';
          if (glare) glare.style.opacity = '0';
        }
      });
    }

    // Canvas Background
    const canvas = document.getElementById('maheswari-wp-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);

      window.addEventListener('resize', function() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });

      const pts = [];
      for (let i = 0; i < 50; i++) {
        pts.push({
          x: (Math.random() - 0.5) * w * 1.5,
          y: (Math.random() - 0.5) * h * 1.5,
          z: Math.random() * 800 + 200,
          speed: Math.random() * 0.8 + 0.3
        });
      }

      function draw() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          p.z -= p.speed;
          if (p.z <= 10) {
            p.z = 900;
            p.x = (Math.random() - 0.5) * w * 1.5;
            p.y = (Math.random() - 0.5) * h * 1.5;
          }
          const scale = 350 / p.z;
          const px = p.x * scale + w / 2;
          const py = p.y * scale + h / 2;
          if (px >= 0 && px <= w && py >= 0 && py <= h) {
            ctx.beginPath();
            ctx.arc(px, py, Math.max(0.5, 1.5 * scale), 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(6, 182, 212, ' + ((1000 - p.z) / 1400) + ')';
            ctx.fill();
          }
        }
        requestAnimationFrame(draw);
      }
      draw();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }
})();
