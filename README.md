# FeelTok

FeelTok (*“Feel the need. Knead the feel.”*) is an emotional-wellbeing and social-connection web application built around the **Hi Six** principles: **Love, Gratitude, Apology, Appreciation, Mindfulness, and Thank You**.

The project is designed as a calm, invite-only space where people can reflect on how they feel, share uplifting stories, and build supportive connections. This repository contains the working web prototype and the accompanying SWE6301 Agile Project assessment artefacts.

## What’s in the repository

- **Web application:** a React and Vite prototype with member experiences and a separate Super Admin portal.
- **Assessment documentation:** project overview, product backlog, sprint evidence, risk and testing strategies, architecture, feature traceability, and presentation outline.
- **Design reference:** the FeelTok glassmorphism visual example.

## Features

### Member experience

- Public landing page with an interactive emotion preview and Hi Six reflections.
- Invite-code registration and demo sign-in.
- Daily emotional check-ins with notes, visibility options, and suggested activities.
- Stories feed with Hi Six categories, likes, and saved stories.
- Happiness calendar and personal emotion history.
- Groups and community discovery, member search, and follows.
- Direct messaging, notifications, profile insights, and privacy controls.

### Super Admin experience

- Dashboard and engagement analytics.
- User and invite-code management.
- Story and group management, moderation reports, and announcements.
- Campaign oversight and activity logs with CSV export.

Member pages are under `/app/*`; admin pages are under `/admin/*`. Access to these sections is role-gated in the client application.

## Technology

- React 19
- Vite 8
- React Router 7
- Recharts
- Oxlint
- React Context and browser `localStorage` for prototype state

## Run locally

Install Node.js and npm, then open a terminal at the repository root and run:

```bash
cd "SWE6301_A2_IDNUMBER_NAME/Software project/feeltok"
npm ci
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available scripts

Run these from `SWE6301_A2_IDNUMBER_NAME/Software project/feeltok`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload. |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Run Oxlint on the application source. |

## Demo access

The prototype includes seeded demo accounts:

| Role | Email | Password |
| --- | --- | --- |
| Member | `amina@feeltok.com` | `demo123` |
| Member | `ravi@feeltok.com` | `demo123` |
| Admin | `admin@feeltok.com` | `demo123` |

Demo invite codes: `FTK-AMINA`, `FTK-JOIN2`.

These are sample credentials for the local prototype only. Do not use real or sensitive information in this demo.

## Prototype scope

This repository contains a **frontend prototype**, not a production service. Application data is stored in the browser using `localStorage` and seeded demo data. Messaging and notifications are simulated; there is no production backend, real-time messaging service, or push-notification integration. Client-side route guards demonstrate the member/admin experience and are not a substitute for server-side authentication and authorization.

## Project documentation

The source application and its detailed feature notes are in [`Software project/feeltok`](SWE6301_A2_IDNUMBER_NAME/Software%20project/feeltok/README.md).

Assessment artefacts are in [`Software Artefacts`](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/00_README_Artefacts_Index.md):

1. [Project overview and Agile approach](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/01_Project_Overview_and_Agile_Approach.md)
2. [Product backlog and user stories](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/02_Product_Backlog_and_User_Stories.md)
3. [Sprint plan and execution evidence](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/03_Sprint_Plan_and_Execution_Evidence.md)
4. [Risk management strategy](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/04_Risk_Management_Strategy.md)
5. [Testing strategy and evidence](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/05_Testing_Strategy_and_Evidence.md)
6. [Architecture and design](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/06_Architecture_and_Design.md)
7. [Feature traceability matrix](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/07_Feature_Traceability_Matrix.md)
8. [Presentation outline](SWE6301_A2_IDNUMBER_NAME/Software%20Artefacts/08_Presentation_Outline.md)
