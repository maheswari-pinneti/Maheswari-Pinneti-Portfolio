<?php
/**
 * Template Name: 3D Developer Profile
 * Description: Interactive 3D Developer Profile for Maheswari Pinneti (Frontend & WordPress Developer)
 * 
 * Instructions:
 * 1. Place this file inside your active WordPress theme directory:
 *    /wp-content/themes/<your-active-theme>/template-3d-profile.php
 * 2. Go to WP Admin > Pages > Add New
 * 3. In the Page Attributes / Template panel on the right, select "3D Developer Profile"
 * 4. Publish and view your live 3D profile!
 */

get_header(); ?>

<div id="wp-3d-profile-root" class="wp-profile-wrapper">
  <!-- Stylesheet scoped to template -->
  <style>
    .wp-profile-wrapper {
      --bg-dark: #090d16;
      --bg-card: rgba(17, 24, 39, 0.75);
      --bg-card-border: rgba(255, 255, 255, 0.1);
      --accent-cyan: #06b6d4;
      --accent-blue: #3b82f6;
      --accent-violet: #8b5cf6;
      --accent-wp: #21759b;
      --accent-react: #61dafb;
      --text-main: #f3f4f6;
      --text-muted: #9ca3af;
      --text-dim: #6b7280;
      background-color: var(--bg-dark);
      color: var(--text-main);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.6;
      padding: 40px 20px 80px 20px;
      min-height: 100vh;
      position: relative;
      overflow-x: hidden;
    }

    .wp-profile-container {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 2;
    }

    /* 3D Profile Showcase Layout */
    .wp-profile-hero {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      align-items: center;
      gap: 50px;
      margin-bottom: 70px;
    }

    .wp-badge-status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.25);
      border-radius: 9999px;
      font-size: 0.85rem;
      color: #34d399;
      font-weight: 500;
      margin-bottom: 16px;
    }

    .wp-badge-dot {
      width: 8px;
      height: 8px;
      background: #10b981;
      border-radius: 50%;
      box-shadow: 0 0 10px #10b981;
    }

    .wp-hero-h1 {
      font-size: clamp(2.2rem, 4vw, 3.2rem);
      font-weight: 800;
      line-height: 1.2;
      color: #ffffff;
      margin-bottom: 16px;
    }

    .wp-gradient-text {
      background: linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .wp-hero-desc {
      font-size: 1.1rem;
      color: var(--text-muted);
      margin-bottom: 24px;
    }

    .wp-pill-tag {
      font-size: 0.8rem;
      padding: 5px 12px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--bg-card-border);
      color: #e5e7eb;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin: 4px;
    }

    /* 3D Card Engine */
    .wp-3d-wrapper {
      perspective: 1200px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .wp-card-3d {
      width: 100%;
      max-width: 400px;
      height: 520px;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
      cursor: grab;
      user-select: none;
    }

    .wp-card-3d.is-flipped {
      transform: rotateY(180deg) !important;
    }

    .wp-card-face {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      border-radius: 28px;
      background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 40px -10px rgba(6, 182, 212, 0.2);
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      padding: 30px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transform-style: preserve-3d;
    }

    .wp-card-face-back {
      transform: rotateY(180deg);
      border-color: rgba(33, 117, 155, 0.4);
      background: linear-gradient(145deg, rgba(15, 23, 42, 0.95), rgba(8, 47, 73, 0.85));
    }

    .wp-depth-1 { transform: translateZ(25px); }
    .wp-depth-2 { transform: translateZ(45px); }
    .wp-depth-3 { transform: translateZ(65px); }

    .wp-avatar-sphere {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: linear-gradient(135deg, #0ea5e9, #6366f1, #a855f7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      font-weight: 800;
      color: #fff;
      margin: 0 auto 12px auto;
      border: 3px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 15px 30px rgba(99, 102, 241, 0.4);
    }

    .wp-btn-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px 20px;
      background: linear-gradient(135deg, var(--accent-cyan), var(--accent-blue));
      color: #090d16 !important;
      font-weight: 700;
      border-radius: 10px;
      text-decoration: none;
      cursor: pointer;
      border: none;
      transition: all 0.2s ease;
    }

    .wp-btn-action:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(6, 182, 212, 0.4);
    }

    @media (max-width: 860px) {
      .wp-profile-hero {
        grid-template-columns: 1fr;
        text-align: center;
      }
    }
  </style>

  <div class="wp-profile-container">
    <div class="wp-profile-hero">
      
      <!-- Profile Intro Text -->
      <div>
        <div class="wp-badge-status">
          <span class="wp-badge-dot"></span>
          <span>Open to Opportunities | Bengaluru, India</span>
        </div>
        <h1 class="wp-hero-h1">
          Maheswari Pinneti<br />
          <span class="wp-gradient-text">Frontend & WordPress Developer</span>
        </h1>
        <p class="wp-hero-desc">
          Crafting modern React.js/TypeScript applications, high-converting WordPress custom themes, Gutenberg block architectures, and headless CMS integrations.
        </p>

        <div>
          <span class="wp-pill-tag">⚛️ React.js</span>
          <span class="wp-pill-tag">📘 TypeScript</span>
          <span class="wp-pill-tag">🌐 WordPress / PHP</span>
          <span class="wp-pill-tag">🧩 Custom Gutenberg</span>
          <span class="wp-pill-tag">🛠️ ACF Pro & CPT</span>
          <span class="wp-pill-tag">⚡ Vite & Material UI</span>
        </div>

        <div style="margin-top: 26px; display: flex; gap: 14px; flex-wrap: wrap;">
          <a href="mailto:pinnetimaheswari17@gmail.com" class="wp-btn-action">Contact Maheswari</a>
          <a href="https://linkedin.com/in/maheswari-pinneti" target="_blank" style="display:inline-flex; align-items:center; padding:10px 20px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); border-radius:10px; color:#fff; text-decoration:none;">LinkedIn Profile</a>
        </div>
      </div>

      <!-- 3D Card Interactive Element -->
      <div class="wp-3d-wrapper">
        <div class="wp-card-3d" id="wp-profile-card">
          
          <!-- Front Face -->
          <div class="wp-card-face">
            <div class="wp-depth-1" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.75rem; color:var(--accent-cyan); font-weight:700;">DEV PROFILE // 2026</span>
              <span style="font-size:0.8rem; background:rgba(33,117,155,0.3); padding:3px 8px; border-radius:6px; color:#38bdf8;">WP + React</span>
            </div>

            <div class="wp-depth-3" style="text-align:center;">
              <div class="wp-avatar-sphere">MP</div>
              <h2 style="font-size:1.5rem; font-weight:800; color:#fff; margin-bottom:4px;">Maheswari Pinneti</h2>
              <div style="color:var(--accent-cyan); font-weight:600; font-size:0.9rem;">Frontend & WordPress Developer</div>
              <div style="color:var(--text-dim); font-size:0.8rem; margin-top:4px;">Stackly • Bengaluru, India</div>
            </div>

            <div class="wp-depth-2" style="background:rgba(0,0,0,0.3); padding:12px; border-radius:12px; display:grid; grid-template-columns:1fr 1fr 1fr; text-align:center; gap:8px;">
              <div>
                <div style="font-weight:800; color:#fff; font-size:1rem;">5+</div>
                <div style="font-size:0.68rem; color:var(--text-muted); text-transform:uppercase;">RBAC Tiers</div>
              </div>
              <div>
                <div style="font-weight:800; color:#fff; font-size:1rem;">React</div>
                <div style="font-size:0.68rem; color:var(--text-muted); text-transform:uppercase;">Core Tech</div>
              </div>
              <div>
                <div style="font-weight:800; color:#fff; font-size:1rem;">100%</div>
                <div style="font-size:0.68rem; color:var(--text-muted); text-transform:uppercase;">Responsive</div>
              </div>
            </div>

            <div class="wp-depth-2">
              <button type="button" id="wp-flip-btn" style="width:100%; padding:10px; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); border-radius:10px; color:#fff; cursor:pointer; font-weight:600;">
                Flip Card: View WordPress Expertise ↳
              </button>
            </div>
          </div>

          <!-- Back Face -->
          <div class="wp-card-face wp-card-face-back">
            <div class="wp-depth-1" style="text-align:center;">
              <h3 style="color:#38bdf8; font-size:1.2rem; font-weight:700;">WordPress Superpowers</h3>
              <p style="font-size:0.75rem; color:var(--text-muted);">Decoupled Head & Custom Architecture</p>
            </div>

            <div class="wp-depth-2" style="display:flex; flex-direction:column; gap:8px; font-size:0.85rem;">
              <div style="background:rgba(0,0,0,0.25); padding:8px 10px; border-radius:8px;">
                <strong>🧩 Custom Gutenberg Blocks</strong>: Built with React & WP Scripts.
              </div>
              <div style="background:rgba(0,0,0,0.25); padding:8px 10px; border-radius:8px;">
                <strong>⚡ Headless WordPress</strong>: WP REST API decoupled with React.js.
              </div>
              <div style="background:rgba(0,0,0,0.25); padding:8px 10px; border-radius:8px;">
                <strong>🛠️ ACF Pro & CPT</strong>: Custom content modeling & clean wp-admin.
              </div>
              <div style="background:rgba(0,0,0,0.25); padding:8px 10px; border-radius:8px;">
                <strong>🚀 Core Web Vitals</strong>: Speed optimization & SEO standards.
              </div>
            </div>

            <div class="wp-depth-2">
              <button type="button" id="wp-unflip-btn" style="width:100%; padding:10px; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); border-radius:10px; color:#fff; cursor:pointer; font-weight:600;">
                ↰ Back to Profile
              </button>
            </div>
          </div>

        </div>

        <p style="font-size:0.75rem; color:var(--text-dim); margin-top:12px;">💡 Hover or move cursor to tilt 3D card • Click to flip</p>
      </div>

    </div>
  </div>

  <script>
    (function() {
      const card = document.getElementById('wp-profile-card');
      const flipBtn = document.getElementById('wp-flip-btn');
      const unflipBtn = document.getElementById('wp-unflip-btn');
      let isFlipped = false;

      function toggleCard() {
        isFlipped = !isFlipped;
        card.classList.toggle('is-flipped', isFlipped);
      }

      if (flipBtn) flipBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleCard(); });
      if (unflipBtn) unflipBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleCard(); });
      if (card) {
        card.addEventListener('click', function(e) {
          if (!e.target.closest('button')) toggleCard();
        });

        window.addEventListener('mousemove', function(e) {
          if (isFlipped) return;
          const rect = card.getBoundingClientRect();
          const cardX = rect.left + rect.width / 2;
          const cardY = rect.top + rect.height / 2;
          const mouseX = e.clientX - cardX;
          const mouseY = e.clientY - cardY;

          if (Math.abs(mouseX) < 400 && Math.abs(mouseY) < 400) {
            const rotX = (-mouseY / (rect.height / 2)) * 16;
            const rotY = (mouseX / (rect.width / 2)) * 16;
            card.style.transform = 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg)';
          } else {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
          }
        });
      }
    })();
  </script>
</div>

<?php get_footer(); ?>
