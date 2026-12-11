# FeelTok

**FeelTok** (*"Feel the need. Knead the feel."*) is an emotional wellness and invite-only social connection web application built with React and Vite around the **Hi Six** principles: **Love, Gratitude, Apology, Appreciation, Mindfulness, and Thank You**.

## About the Project

FeelTok offers a calm, supportive digital space where members check in with their emotions, track daily happiness patterns, share uplifting stories, connect in topic-based support groups, and exchange private messages.

### Highlights
- **Interactive Landing Preview:** Clickable emotion preview right on the home page displaying matching Hi Six reflections and suggested 2–5 minute wellness activities.
- **Custom 3D Emotional Silhouettes (`src/components/EmotionIcon.jsx`):** Glossy purple/violet/magenta SVG mascot icons with emotion-specific hover animations (*Happy, Grateful, Calm, Loved, Hopeful, Reflective, Sorry, Proud*, plus extended moods) and `prefers-reduced-motion` support.
- **Deep Smoked Glassmorphism & Outfit Typography:** Consistent `#190019` smoked-plum frosted glass surfaces paired with Google Fonts **Outfit** (`400`–`700`) across all public, member, and admin views.
- **Role-Based Member & Admin Portals:** Separate `/app/*` member workspace (Dashboard, Check-in, Stories, Calendar, Groups, Chat, Explore, Notifications, Profile) and `/admin/*` management console, persisted locally via `localStorage` (`src/context/AppContext.jsx`).

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Available Scripts
- `npm run dev` — Start the Vite development server with HMR
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint across the source files

## Demo Credentials
- **Member:** `amina@feeltok.com` / `demo123`
- **Member:** `ravi@feeltok.com` / `demo123`
- **Admin:** `admin@feeltok.com` / `demo123`
- **Invite Codes:** `FTK-AMINA`, `FTK-JOIN2`
