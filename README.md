# ⚡ Aryan H V — Premium Futuristic Developer Portfolio

A visually stunning, futuristic, and responsive personal portfolio website engineered for **Aryan H V** — Developer, Technology Enthusiast, Creative Thinker, Editor, and Vibe Coder.

Built with a cyberpunk-inspired dark luxury aesthetic: deep black surfaces (`#080808`), electric cyan and violet neon accents, glassmorphic HUD overlays, GSAP ScrollTrigger timeline animations, and interactive Framer Motion micro-interactions.

---

## 🚀 Live Demo & Aesthetic Preview

- **Deep Black Canvas (`#080808`)**: Immersive dark charcoal backdrop with cyber grid textures and glowing radial spotlights.
- **Electric Dual Accents**: Cyber cyan (`#00f0ff`) and ultraviolet (`#8b5cf6`) lighting.
- **Interactive Particle System**: Custom HTML5 Canvas constellation mesh reacting to cursor proximity.
- **Micro-Interactions**: Magnetic buttons, 3D card tilt with specular glare, and desktop trailing cyber cursor.
- **Responsive Navigation**: Minimal floating glass capsule with active section detection and mobile drawer.
- **Selected Deployments**: Comprehensive specifications modals, Live Demos, GitHub Pages links, and source code repositories.
- **Honest Telemetry & Validation**: Direct email dispatcher with prefilled parameters and confetti celebration.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| **React 19** | Modern UI framework with optimized component lifecycle |
| **Vite 8** | Ultra-fast build tool and development server with manual code splitting |
| **Tailwind CSS 3** | Utility-first styling with custom cyber neon design tokens |
| **Framer Motion 14** | Spring animations, staggered reveals, and layout transitions |
| **GSAP & ScrollTrigger** | High-performance scrubbed scroll and parallax timeline effects |
| **Lucide Icons** | Crisp, scalable SVG iconography |
| **Canvas Confetti** | Dynamic celebratory particle blast on contact dispatch |

---

## 📂 Project Structure

```
my-portfolio/
├── index.html                   # HTML entry point with Syne & Space Grotesk fonts
├── vite.config.js               # Vite config with relative paths & code-splitting
├── tailwind.config.js           # Custom futuristic palette and animations
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Project dependencies and scripts
├── README.md                    # Documentation & deployment guide
├── public/                      # Static assets
└── src/
    ├── main.jsx                 # React root mount
    ├── App.jsx                  # Master app orchestrator
    ├── animations/
    │   ├── variants.js          # Reusable Framer Motion animation variants
    │   └── gsapUtils.js         # GSAP ScrollTrigger registration & parallax hook
    ├── assets/                  # Graphics and brand assets
    ├── components/
    │   ├── LoadingScreen.jsx    # Animated HUD boot sequence with AHV monogram & 0-100% counter
    │   ├── Navbar.jsx           # Minimal floating glass capsule with active section spy
    │   ├── CustomCursor.jsx     # Dual-ring cursor trailing system (auto-disabled on touch)
    │   ├── ScrollProgress.jsx   # Top-edge neon reading progress indicator
    │   ├── BackgroundParticles.jsx # Canvas interactive constellation mesh
    │   ├── AmbientGlow.jsx      # Mouse-following radial lighting aura
    │   ├── MagneticButton.jsx   # Spring-physics magnetic hover button
    │   ├── TiltCard.jsx         # 3D perspective card tilt with specular sheen
    │   ├── SocialIcons.jsx      # Vector GitHub, LinkedIn, and Twitter icons
    │   └── Footer.jsx           # Cyber telemetry footer with circular back-to-top ring
    ├── data/
    │   └── portfolioData.js     # Single source of truth for bio, skills, projects & 2025 timeline
    ├── sections/
    │   ├── Hero.jsx             # Editorial headline, animated word reveal, 5 identities & CTAs
    │   ├── About.jsx            # Split-screen bio, holographic avatar, and focus cards
    │   ├── Skills.jsx           # Animated cards for C, Python, JS, React, AI, ML, UI/UX
    │   ├── Projects.jsx         # 3D project showcase with category filters & specifications modal
    │   ├── Experience.jsx       # Laser-connected trajectory timeline beginning in 2025
    │   └── Contact.jsx          # Validated transmission form with direct transmission
    └── styles/
        └── globals.css          # Tailwind directives, cyberpunk scrollbar & glass utilities
```

---

## 💻 Running Locally

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** installed:
```bash
node -v
npm -v
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000/` (or the port displayed in your terminal).

### 4. Build for Production
To create an optimized production build:
```bash
npm run build
```
The output will be placed in the `dist/` directory with vendor code splitting.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🌐 How to Publish to GitHub Pages

The portfolio is pre-configured with `base: './'` in `vite.config.js`, making it compatible with GitHub Pages out of the box.

### Method 1: Automated GitHub Actions (Recommended)

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "feat: update Aryan H V portfolio with 2025 timeline and 5 identities"
   git push origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub (`https://github.com/Aryanhv-653/my-portfolio`).
   - Click **Settings** > **Pages**.
   - Under **Build and deployment**, set **Source** to **GitHub Actions**.
   - Your site will automatically build and go live at:
     `https://Aryanhv-653.github.io/my-portfolio/`

---

## 🎨 Customizing Project URLs

All project URLs are configured in `src/data/portfolioData.js`:
- `demoUrl`: Live deployment URL
- `githubPagesUrl`: Live GitHub Pages deployment URL
- `githubRepoUrl`: Source code GitHub repository URL

---

## 📄 License
MIT License © 2026 Aryan H V.
