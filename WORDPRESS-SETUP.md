# 🚀 Complete WordPress Setup & Deployment Guide

This guide explains how to install, configure, and use the **3D Interactive Developer Profile** plugin and theme template on any WordPress site.

---

## 📦 What is Included

| Component | Path | Description |
| :--- | :--- | :--- |
| **WordPress Plugin** | [`wordpress/maheswari-3d-portfolio.php`](file:///F:/Maheswari-Pinneti-Portfolio/wordpress/maheswari-3d-portfolio.php) | Full plugin with Admin Settings, CPT, REST API, Shortcode & Block |
| **Plugin Assets** | [`wordpress/assets/`](file:///F:/Maheswari-Pinneti-Portfolio/wordpress/assets/) | Self-contained JS & CSS bundle (works with zero build steps) |
| **Theme Template** | [`template-3d-profile.php`](file:///F:/Maheswari-Pinneti-Portfolio/template-3d-profile.php) | Standalone custom page template for any theme |
| **React Source** | [`src/`](file:///F:/Maheswari-Pinneti-Portfolio/src/) | Full React 18 + TypeScript component codebase |
| **Live Preview** | [`index.html`](file:///F:/Maheswari-Pinneti-Portfolio/index.html) | Instant standalone browser preview |

---

## ⚙️ Method 1: Install as a WordPress Plugin (Recommended)

### Step 1: Copy Plugin Files to WordPress
Copy the entire `wordpress/` folder into your WordPress plugins directory:
```text
wp-content/plugins/maheswari-3d-portfolio/
├── maheswari-3d-portfolio.php
├── block.json
└── assets/
    ├── portfolio-3d.js
    └── portfolio-3d.css
```

### Step 2: Activate the Plugin
1. Go to **WP Admin > Plugins > Installed Plugins**.
2. Find **Maheswari 3D Portfolio (React + TypeScript)**.
3. Click **Activate**.

### Step 3: Configure Profile Settings
1. Go to **WP Admin > Settings > 3D Portfolio**.
2. Customize your **Name**, **Title**, **Location**, **Social Links**, **Bio**, and **RBAC Stats**.
3. Click **Save Changes**.

### Step 4: Add Projects Dynamically
1. Go to **WP Admin > Portfolio > Add New Project**.
2. Enter project Title, Description, and in the **Project Details** box enter:
   - Tech tags (e.g. `React.js, TypeScript, REST API`)
   - Project / Demo URL
   - Emoji icon (e.g. `💼`, `📰`, `🛡️`)
3. Click **Publish**. Projects automatically update inside the 3D portfolio!

### Step 5: Display the 3D Profile on Any Page
Use either of these two methods:
* **Gutenberg Editor**: Add the block **`3D Developer Profile (React)`**.
* **Shortcode**: Insert `[maheswari_3d_profile]` into any page, post, or widget.

---

## 🎨 Method 2: Use as a Theme Page Template

If you prefer adding it as a theme template without a plugin:
1. Copy [`template-3d-profile.php`](file:///F:/Maheswari-Pinneti-Portfolio/template-3d-profile.php) to your active theme directory:
   ```text
   wp-content/themes/<your-theme>/template-3d-profile.php
   ```
2. Go to **WP Admin > Pages > Add New**.
3. In the right-hand **Template** dropdown, select **`3D Developer Profile`**.
4. Click **Publish**.

---

## ⚡ Method 3: Headless WordPress with React

If running a decoupled frontend:
- Expose profile data via WordPress REST API:
  ```http
  GET /wp-json/maheswari/v1/profile
  ```
- React consumes it cleanly through [`src/services/wpApi.ts`](file:///F:/Maheswari-Pinneti-Portfolio/src/services/wpApi.ts).
