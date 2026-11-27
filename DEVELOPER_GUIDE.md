# 🚀 Full Stack Architecture: WordPress Developer, React & TypeScript (3D Profile)

This guide walks through every step of building, coding, and deploying the **3D Interactive Developer Profile** combining **WordPress (PHP/REST API)** with **Modern React 18 & TypeScript**.

---

## 🏛️ System Architecture

```mermaid
graph TD
  WP_CPT["WordPress Custom Post Type (portfolio_project)"] --> WP_REST["WordPress REST API (/wp-json/maheswari/v1/profile)"]
  WP_PLUGIN["WordPress Plugin / Gutenberg Block"] -->|wp_localize_script| HYDRATION["Initial State Hydration (Zero Latency)"]
  
  WP_REST -->|fetch() + X-WP-Nonce| TS_SERVICE["TypeScript API Service (src/services/wpApi.ts)"]
  HYDRATION --> TS_SERVICE
  
  TS_SERVICE --> REACT_APP["React 18 App (src/App.tsx)"]
  
  REACT_APP --> COMP_3D["3D Profile Card (src/components/ProfileCard3D.tsx)"]
  REACT_APP --> COMP_CANVAS["Ambient 3D Particle Canvas (src/components/ParticleCanvas.tsx)"]
  REACT_APP --> COMP_SKILLS["Interactive Skills Filter (src/components/SkillsFilter.tsx)"]
```

---

## 📂 Project Structure

```text
├── src/
│   ├── components/
│   │   ├── ProfileCard3D.tsx     # 3D Tilt, Gyro, Glare & Flip Card
│   │   ├── ParticleCanvas.tsx    # 3D Canvas Projection Engine
│   │   └── SkillsFilter.tsx      # Type-safe Filterable Skill Tabs
│   ├── services/
│   │   └── wpApi.ts              # WordPress REST API Client
│   ├── types/
│   │   └── portfolio.ts          # TypeScript Strict Interfaces
│   ├── App.tsx                   # Main React Component
│   ├── main.tsx                  # Dual-mounting (Vite / WordPress)
│   └── styles.css                # CSS 3D Transforms & Glassmorphism
├── wordpress/
│   ├── maheswari-3d-portfolio.php# WordPress Plugin (CPT, REST Route, Enqueue)
│   ├── block.json                # Gutenberg Block Schema
│   └── templates/
│       └── page-3d-profile.php   # Theme Page Template
├── package.json                  # Dependencies & Scripts
├── tsconfig.json                 # Strict TypeScript Config
├── vite.config.ts                # Vite Rollup Bundler Config
└── index.html                    # Zero-dependency Standalone Preview
```

---

## 🛠️ Step 1: Strict TypeScript Contracts (`src/types/portfolio.ts`)

We define strict data models for frontend components and the WordPress REST API response:

```typescript
export type SkillCategory = 'all' | 'frontend' | 'wordpress' | 'backend';

export interface SkillItem {
  id: string;
  name: string;
  category: 'frontend' | 'wordpress' | 'backend';
  icon: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  projectUrl?: string;
}

export interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  isHovered: boolean;
}

export interface WordPressProfilePayload {
  name: string;
  title: string;
  status: string;
  location: string;
  bio: string;
  skills: SkillItem[];
  projects: ProjectItem[];
  stats: {
    rbacTiers: number;
    specialty: string;
    responsive: string;
  };
}
```

---

## 🛠️ Step 2: WordPress REST API & Custom Post Type (`wordpress/maheswari-3d-portfolio.php`)

In PHP, we register a custom post type for portfolio projects and expose a custom REST endpoint (`/wp-json/maheswari/v1/profile`):

```php
// Register REST API Route
add_action('rest_api_init', function () {
    register_rest_route('maheswari/v1', '/profile', [
        'methods'             => 'GET',
        'callback'            => 'get_maheswari_profile_data',
        'permission_callback' => '__return_true',
    ]);
});

function get_maheswari_profile_data() {
    $projects_query = new WP_Query([
        'post_type'      => 'portfolio_project',
        'posts_per_page' => 6,
        'post_status'    => 'publish',
    ]);

    $projects = [];
    while ($projects_query->have_posts()) {
        $projects_query->the_post();
        $tags = get_post_meta(get_the_ID(), '_project_tags', true);
        $projects[] = [
            'id'          => strval(get_the_ID()),
            'title'       => get_the_title(),
            'description' => get_the_excerpt(),
            'tags'        => explode(',', $tags),
            'icon'        => '🚀'
        ];
    }
    wp_reset_postdata();

    return new WP_REST_Response([
        'name'     => 'Maheswari Pinneti',
        'title'    => 'Frontend & WordPress Developer',
        'projects' => $projects,
        // ... rest of payload
    ], 200);
}
```

---

## 🛠️ Step 3: Decoupled REST Service in TypeScript (`src/services/wpApi.ts`)

Connects React to WordPress, utilizing WordPress nonces when logged in and falling back to cached state when running standalone:

```typescript
export async function fetchProfileData(): Promise<WordPressProfilePayload> {
  // 1. Check for server-injected hydration data
  if (window.maheswariWPData?.name) {
    return { ...defaultProfileData, ...window.maheswariWPData };
  }

  // 2. Fetch from active WordPress REST API endpoint
  if (window.wpApiSettings?.root) {
    try {
      const res = await fetch(`${window.wpApiSettings.root}maheswari/v1/profile`, {
        headers: { 'X-WP-Nonce': window.wpApiSettings.nonce || '' }
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("Using fallback profile data", e);
    }
  }

  // 3. Fallback
  return defaultProfileData;
}
```

---

## 🛠️ Step 4: 3D Profile Component (`src/components/ProfileCard3D.tsx`)

Computes real-time tilt angles based on mouse offset from the center of the card:

$$\text{rotateX} = \left(\frac{-\Delta Y}{\text{height}/2}\right) \times \text{maxTilt}$$
$$\text{rotateY} = \left(\frac{\Delta X}{\text{width}/2}\right) \times \text{maxTilt}$$

Key React implementation:
```typescript
const handleMouseMove = useCallback((e: MouseEvent) => {
  if (isFlipped || !cardRef.current) return;
  const rect = cardRef.current.getBoundingClientRect();
  const cardCenterX = rect.left + rect.width / 2;
  const cardCenterY = rect.top + rect.height / 2;

  const diffX = e.clientX - cardCenterX;
  const diffY = e.clientY - cardCenterY;

  if (Math.hypot(diffX, diffY) < 500) {
    const maxTilt = 18;
    setTilt({
      rotateX: (-diffY / (rect.height / 2)) * maxTilt,
      rotateY: (diffX / (rect.width / 2)) * maxTilt,
      glareX: ((e.clientX - rect.left) / rect.width) * 100,
      glareY: ((e.clientY - rect.top) / rect.height) * 100,
      isHovered: true
    });
  }
}, [isFlipped]);
```

---

## 🛠️ Step 5: WordPress Asset Enqueuing & Gutenberg Block

```php
public function enqueue_assets() {
    $plugin_url = plugin_dir_url(__FILE__);
    
    wp_enqueue_script('maheswari-3d-app', $plugin_url . '../dist/assets/main.js', ['wp-element'], '1.0.0', true);
    wp_enqueue_style('maheswari-3d-style', $plugin_url . '../dist/assets/style.css', [], '1.0.0');

    // Hydration data + WP REST credentials
    wp_localize_script('maheswari-3d-app', 'wpApiSettings', [
        'root'  => esc_url_raw(rest_url()),
        'nonce' => wp_create_nonce('wp_rest')
    ]);
    wp_localize_script('maheswari-3d-app', 'maheswariWPData', $this->get_profile_data()->get_data());
}
```

---

## 💻 Commands

### Local Development (Vite)
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```
Generates production bundle in `dist/` ready to be served by WordPress or any static CDN.
