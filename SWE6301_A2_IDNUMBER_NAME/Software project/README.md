# FeelTok — Software Project (SWE6301 A2)

**FeelTok** (*"Feel the need. Knead the feel."*) is an emotional well-being and invite-only social connection web application built around the **Hi Six** emotional principles: **Love, Gratitude, Apology, Appreciation, Mindfulness, and Thank You**.

This folder contains the working **FeelTok** web prototype developed for:

- **Module:** SWE6301 Agile Programming (BEng (Hons) Software Engineering Top-up)
- **Assessment:** Assessment 2 — Agile Project (Portfolio, 60%)
- **Academic Year:** 2026/2027, Semester 1 Cohort 15

## Project Description

FeelTok provides a calm, safe, invite-only space designed to help people pause, reflect on their emotions, share uplifting stories, and nurture meaningful human connections. Instead of algorithmic feeds or noisy social metrics, FeelTok centers every interaction around emotional awareness and supportive communities.

### Visual & UI/UX Design
- **Dark Smoked Glassmorphism Theme:** Built on a deep plum-black canvas (`#190019` smoked glass containers with subtle violet/magenta ambient lighting, frosted backdrop blur, and clean translucent surfaces).
- **Typography:** Styled end-to-end with the **Outfit** font family (`400`–`700` weights) for warm, rounded, high-legibility wellness typography across headings, cards, navigation, and forms.
- **Custom Animated Emotional Silhouettes:** Features bespoke 3D glossy purple/violet/pink SVG mascot characters (`EmotionIcon`) for emotions (*Happy, Grateful, Calm, Loved, Hopeful, Reflective, Sorry, Proud*, plus extended moods), each with emotion-specific hover animations and accessible `prefers-reduced-motion` support.
- **Interactive Public Landing Preview:** Visitors can click emotions directly on the landing hero card to preview live Hi Six reflections and suggested gentle wellness activities before creating an account.

## Core Features

### User Experience
- **Invite-Only Story-Based Onboarding:** Two-step registration (`Register`) with invite code validation, personal story prompt, and streamlined authentication (`Login`) with direct back-to-home navigation.
- **Daily Emotional Check-In & Activities (`Dashboard`, `CheckIn`):** Multi-emotion check-ins powered by custom animated silhouette characters, personal notes, visibility controls (`private` / `friends`), and tailored Hi Six micro-activities.
- **Stories Feed (`Stories`):** Share personal reflections tagged to Hi Six categories, filter by category, like/save stories, and read curated editorial stories.
- **Happiness Calendar (`CalendarPage`):** Monthly and weekly visual emotional timeline with daily happiness notes and emotion history.
- **Communities & Groups (`Groups`, `Explore`):** Discover and join support circles, search people/groups/curated stories/activities, follow members, and submit content reports.
- **Simulated Real-Time Messaging & Notifications (`Chat`, `Notifications`):** Direct conversations between members and notification preferences.
- **Profile & Insights (`Profile`):** Personal timeline, private Emotions Block breakdown, connections/followers management, invite referral code sharing, and privacy controls.

### Super Admin Panel (Role-Based)
- **Overview & Analytics (`AdminDashboard`, `AdminAnalytics`):** KPI snapshots, weekly engagement trends, and Hi Six emotion distribution charts.
- **Platform Management:** User oversight (`AdminUsers`), invite code generation/revocation (`AdminInvites`), curated editorial publishing (`AdminStories`), group moderation (`AdminGroups`), safety reports (`AdminModeration`), broadcast announcements (`AdminBroadcasts`), campaign oversight (`AdminCampaigns`), and activity audit logs with CSV export (`AdminLogs`).

The prototype uses **local browser storage (`localStorage`)** seeded via `src/data/seed.js` to persist demo data with zero external backend required.

## Tech Stack
- **Frontend:** React 19 + Vite 8
- **Routing:** React Router v7 (`react-router-dom`)
- **Charts / Visualization:** Recharts + custom CSS charts
- **Linting:** Oxlint
- **State Persistence:** React Context (`AppContext`) + `localStorage`

## Project Structure
```text
Software project/
├── README.md
└── feeltok/
    ├── index.html
    ├── package.json
    └── src/
        ├── App.jsx
        ├── index.css
        ├── app.css
        ├── components/
        │   ├── AdminLayout.jsx
        │   ├── EmotionIcon.jsx
        │   └── Layout.jsx
        ├── context/
        │   └── AppContext.jsx
        ├── data/
        │   └── seed.js
        └── pages/
            ├── Landing.jsx, Login.jsx, Register.jsx
            ├── Dashboard.jsx, CheckIn.jsx, Stories.jsx
            ├── CalendarPage.jsx, Groups.jsx, Chat.jsx
            ├── Explore.jsx, Notifications.jsx, Profile.jsx
            └── admin/ (AdminDashboard, AdminUsers, AdminInvites, AdminStories,
                        AdminModeration, AdminGroups, AdminAnalytics,
                        AdminBroadcasts, AdminCampaigns, AdminLogs)
```

## How to Run
1. Open a terminal in `Software project/feeltok`
2. Install dependencies (first time only):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the URL shown (usually `http://localhost:5173`).

## Build & Lint
```bash
npm run lint
npm run build
npm run preview
```

## Demo Accounts & Invite Codes
- **User:** `amina@feeltok.com` / `demo123`
- **User:** `ravi@feeltok.com` / `demo123`
- **Admin:** `admin@feeltok.com` / `demo123`
- **Demo invite codes for registration:** `FTK-AMINA`, `FTK-JOIN2`

## Notes for Assessment
- Admin routes (`/admin/*`) are separated from the member workspace (`/app/*`) and protected by role-based route guards (`RequireUser`, `RequireAdmin`, `PublicOnly`).
- Real-time chat and push notifications are simulated in the front-end prototype; production architecture details are documented in `Software Artefacts/`.
