# My Portfolio — Naveen M

A modern, responsive personal portfolio web application built with **React**, **Vite**, and **Material UI (MUI)** to showcase my profile, academic background, creative motion work, technical & creative skills, full-stack/analytics projects, verified certifications, and contact channels.

- **Live Website:** [https://naveenportfolio2026.netlify.app/](https://naveenportfolio2026.netlify.app/)
- **GitHub Repository:** [https://github.com/naveenmuruganandham4105-hue/My-Portfolio-Project](https://github.com/naveenmuruganandham4105-hue/My-Portfolio-Project)

---

## Design System & Visual Identity

The interface follows a **60–30–10 architectural color hierarchy** across alternating section canvases for clear contrast and visual rhythm:

- **60% Navy Blue (`#14213D` / `#0D172B`)** — Dominant canvas, navigation bar, editorial cards, and footer.
- **30% Cream (`#F4EDED`)** — Studio portrait framing, alternating section backgrounds, skill cards, and toolkit container.
- **10% Coral (`#FF6B5B`)** — Primary CTAs, active navigation indicators, accent borders, status pulse, and hover highlights.
- **Typography:** `Space Grotesk` (display headings), `Plus Jakarta Sans` (body copy), and `JetBrains Mono` (eyebrows, badges, and metadata).

---

## Key Features & Sections

### 1. Responsive Navigation & Gated Resume Viewer
- **Desktop Navbar & Mobile Sidebar (`Navbar.jsx`)**:
  - Sticky frosted-glass `AppBar` with brand icon, **My Portfolio.** title, scroll-spy active section indicators (`IntersectionObserver`), and smooth scrolling.
  - Responsive mobile `Drawer` sidebar for smaller screens.
- **Fixed Resume Access (`ResumeDialog.jsx`)**:
  - Fixed **Download Resume / Resume** button always accessible at the top across both desktop and mobile views.
  - Prompts visitors for their **Name** and **Email** via a Netlify Form (`resume-view`) notification before unlocking the inline PDF viewer and download option for `Naveen Resume.pdf`.

### 2. Home (`#home` — `HomeSection.jsx`)
- **Editorial Split Hero:** Studio portrait framed on a Cream stage with an offset Coral geometric backplate, availability status pill, greeting (`HI, I'M NAVEEN M`), specialty highlights, bio introduction, and quick CTAs (`View Projects`, `About Me`).
- **Auto-Scrolling Toolkit Marquee:** Compact horizontal Cream showcase displaying all tools and technologies scrolling smoothly one-by-one with hover-to-pause and tooltips.

### 3. About (`#about` — `AboutSection.jsx`, `HobbyVideoCarousel.jsx`)
- **About Me:** Full-width Navy editorial bio card highlighting BCA graduation, ongoing MCA (correspondence), full-stack development experience, and freelance readiness.
- **Education:** 3-card academic timeline covering:
  - **PG:** Master of Computer Applications (MCA) — University of Madras (`2026 – Present`)
  - **UG:** Bachelor of Computer Applications (BCA) — Avichi College of Arts and Science (`2023 – 2026`)
  - **11th & 12th:** Higher Secondary (Commerce with Computer Application) — St. Paul's Matriculation Higher Secondary School (`2021 – 2023`)
  - Each institution card links directly to its **Google Maps** location.
- **Hobbies:** Two horizontal, 1:1 aspect-ratio, viewport-aware autoplaying video carousels with Prev/Next navigation, mute/unmute controls, and direct channel links:
  - **Creative Editing on Instagram** (`@edit_rush_fx`)
  - **3D, 2D Animations and VFX on YouTube** (`@m.m_animation_studio`)

### 4. Skills (`#skills` — `SkillsSection.jsx`)
- Interactive domain filter tabs (`All`, `Web & Dev`, `Data & Security`, `Creative & Tools`, `Soft Skills & Languages`).
- Organized across **12 categories** with custom icons and proficiency indicators:
  - **Programming:** Python, JavaScript, C++ (Basic), TypeScript
  - **Frontend:** HTML, CSS, JavaScript, React.js, Bootstrap, Material UI
  - **Backend & Fullstack:** Node.js, Flask, Next.js (Basic)
  - **Database & Version Control:** MySQL, MongoDB, Git, GitHub
  - **Data & Security:** Web App User Behavior Analysis, Data Science Using Python, Authentication & Password Security Concepts
  - **Animation, VFX & Video Editing:** Blender, Unreal Engine, DaVinci Resolve, Adobe After Effects, HitFilm Express, CapCut (Desktop), Wondershare Filmora (Desktop)
  - **Designing & Productivity:** Canva, MS Office, VS Code
  - **Soft Skills & Languages:** Problem Solving, Good Communication, Teamwork & Collaboration, Time Management, Quick Learner; தமிழ் (Tamil - Native), English (Fluent), Deutsch (German - A2 Level)

### 5. Projects (`#projects` — `ProjectsSection.jsx`)
- Responsive project grid, each featuring an interactive **3-image switcher**, clickable thumbnails, **fullscreen lightbox dialog**, tech stack chips, and GitHub / Live Demo links:
  1. **Nemotron 3 Super – AI Chatbot Assistant** (React, Node.js, Express, MySQL, OpenRouter API)
  2. **VISORA – Face Recognition System** (Python, OpenCV, React, Haar Cascade, LBPH)
  3. **Doctor Syndrome – Team-Based Horror Survival Game** (Unreal Engine, Blender, C++, C#, C)
  4. **Password Strength Checker – Web App** (Python, Flask, HTML, CSS — includes Live Demo on Render)
  5. **My Portfolio – Naveen M** (React, Vite, Material UI, Netlify Forms — 60-30-10 Navy/Cream/Coral design system)
  6. **Web App User Behavior – Data Analysis** (Excel, MySQL, Power BI)
  7. **Foodie Website – React + Material UI** (Chennai budget food discovery app with 35+ dishes, filters & Saved Picks)

### 6. Certificates (`#certificates` — `CertificatesSection.jsx`)
- Balanced 2 + 3 Bento grid showcasing 5 verified certificates with smooth **Read More / Show Less** `Collapse` transitions and a fullscreen lightbox viewer:
  - Web Developer Training Certificate – NSIC (Grade A2)
  - Cyber Security Internship – Thirumoolar IT Solutions (TMIS)
  - Data Science Using Python – Avichi College of Arts & Science
  - Foundation of Coding with Python – TNSDC Naan Mudhalvan & Infosys Springboard
  - MongoDB Basics for Students – MongoDB Inc.

### 7. Contact (`#contact` — `ContactSection.jsx`) & Footer (`Footer.jsx`)
- Clickable **Email**, **Phone**, **Location**, **LinkedIn**, **GitHub**, and **Instagram** cards.
- **Netlify Forms (`contact`)** integration with static form detection in `index.html`, URL-encoded `POST` submission, and an animated `✅ Message sent successfully!` notification popup.

---

## Performance Optimizations

- **Viewport-Aware Video Playback:** Hobby videos use `preload="metadata"` and an `IntersectionObserver` so only videos visible on screen decode and play, automatically pausing off-screen clips.
- **Route/Section Code Splitting & Idle Prefetch:** Below-the-fold sections and `ResumeDialog` are lazy-loaded via `React.lazy` + `Suspense` and prefetched during browser idle time (`requestIdleCallback`).
- **Vendor Chunk Splitting:** `vite.config.js` separates `vendor-react` and `vendor-mui` chunks via `build.rolldownOptions.output.codeSplitting`.
- **Image Optimization:** Hero portrait uses `fetchPriority="high"`, gallery/card images use `loading="lazy"` + `decoding="async"`, and the marquee track uses `will-change: transform`.

---

## Tech Stack

- **Frontend:** React 19, Material UI (`@mui/material`, `@mui/icons-material`), Emotion
- **Build & Tooling:** Vite 8, Oxlint
- **Hosting & Forms:** Netlify + Netlify Forms

---

## Project Structure

```text
My_Portfolio_Project/
├── index.html                  # Fonts, page title, hidden Netlify form definitions
├── package.json                # Dependencies and scripts (dev, build, lint, preview)
├── vite.config.js              # Vite + Rolldown vendor chunk splitting config
└── src/
    ├── main.jsx                # React root entry point
    ├── App.jsx                 # ThemeProvider, scroll-spy observer, lazy-loaded sections
    ├── index.css               # Global box-sizing, smooth scroll, overflow protection
    ├── theme/
    │   └── theme.js            # 60-30-10 Navy/Cream/Coral MUI theme & animations
    ├── utils/
    │   └── scroll.js           # Smooth section scroll helper
    ├── data/
    │   └── portfolioData.js    # Centralized data & imported media assets
    ├── images/                 # Portraits, icons, project screenshots, certificates, videos, resume PDF
    └── components/
        ├── Navbar.jsx          # Desktop AppBar, Mobile Drawer sidebar, Resume trigger
        ├── ResumeDialog.jsx    # Gated Name/Email Netlify form & inline PDF viewer
        ├── HomeSection.jsx     # Split hero, studio portrait, auto-scrolling toolkit
        ├── AboutSection.jsx    # About Me bio card, Education cards, Hobbies wrapper
        ├── HobbyVideoCarousel.jsx # Viewport-aware 1:1 video carousel with Prev/Next controls
        ├── SkillsSection.jsx   # Filterable 12-category Bento skill grid
        ├── ProjectsSection.jsx # 4 projects with 3-image switcher & lightbox dialog
        ├── CertificatesSection.jsx # 5 certificates with Collapse Read More & lightbox
        ├── ContactSection.jsx  # Contact cards, social links & Netlify contact form
        └── Footer.jsx          # Navigation links, social icons & back-to-top button
```

---

## Local Setup & Scripts

1. **Clone the repository**
   ```bash
   git clone https://github.com/naveenmuruganandham4105-hue/My-Portfolio-Project.git
   cd My-Portfolio-Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Run linter & production build**
   ```bash
   npm run lint
   npm run build
   ```

---

## Netlify Deployment & Form Notifications

1. Connect the GitHub repository to Netlify with:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
2. Enable email alerts in **Netlify Dashboard → Project Configuration → Notifications → Emails and webhooks → Add notification → Email notification** for both detected forms:
   - `contact` (Contact section inquiries)
   - `resume-view` (Resume viewer name & email notifications)

---

## Author

**Naveen M**
- Email: [naveen.muruganandham4105@gmail.com](mailto:naveen.muruganandham4105@gmail.com)
- LinkedIn: [linkedin.com/in/naveenm2005](https://www.linkedin.com/in/naveenm2005/)
- GitHub: [github.com/naveenmuruganandham4105-hue](https://github.com/naveenmuruganandham4105-hue)
- Instagram: [@nav_een._.m](https://www.instagram.com/nav_een._.m/)
