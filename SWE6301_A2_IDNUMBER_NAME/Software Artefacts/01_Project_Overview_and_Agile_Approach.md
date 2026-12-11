# 01. Project Overview and Agile Approach

## 1. Project overview
**Product:** FeelTok — an emotional well-being and social connection platform (“Feel the need. Knead the feel.”) that helps people reconnect and nurture relationships around the **Hi Six** principles: Love, Gratitude, Apology, Appreciation, Mindfulness, Thank You.

**Client goal (from brief):** develop a mobile app and Admin panel for the FeelTok scenario using Agile project management techniques, producing artefacts for each step.

**Delivered prototype (this submission):** a working, responsive **web application** (React/Vite) that implements the full user-side and Super Admin feature set specified in the brief, plus documentary artefacts. The same component/feature design maps directly to a mobile client (React Native/Flutter) backed by the same API (see Doc 06). This approach allowed the team to deliver and demonstrate an end-to-end, testable product increment within the module timeline.

## 2. Chosen agile approach: Scrum (with XP engineering practices)
**Method:** Scrum, 2-week sprints, with XP practices (user stories, acceptance criteria, continuous integration/build verification, test-first mindset for critical flows, refactoring, small increments, Definition of Done).

### 2.1 Justification (why Scrum fits FeelTok)
| Factor | Why Scrum is appropriate |
|---|---|
| Evolving, human-centred requirements | FeelTok’s emotional-wellbeing and social features need frequent client feedback (Hi Six tone, privacy, invite-only flow). Scrum’s sprint reviews enable this. |
| Large but prioritised scope (32 features) | Scrum delivers a **vertical slice** each sprint (working software + admin + evidence) rather than big-bang delivery. |
| Risk & uncertainty (privacy, real-time chat, moderation) | Short iterations surface risks early; backlog can be re-prioritised. |
| Team learning (module context) | Clear ceremonies/roles give structure while remaining lightweight. |
| Evidence/assessment need | Backlog, sprint board, increments, reviews and retrospectives produce the required documentary evidence (LO4). |

**Why not pure Kanban/Waterfall:** Waterfall would delay feedback until late and is high-risk for a 32-feature social product. Kanban suits steady flow but provides fewer time-boxed planning/review artefacts than Scrum; we used a Kanban board *within* Scrum sprints.

## 3. Team roles (Scrum)
| Role | Responsibility in this project |
|---|---|
| Product Owner (client/lecturer proxy) | Owns vision (Hi Six), prioritises backlog, accepts increments. |
| Scrum Master | Facilitates ceremonies, removes impediments, ensures agile practice. |
| Development Team (group members) | Design, implement, test, document; cross-functional (UI, logic, QA, docs). |

> *Note for submission:* replace the role table names with your actual group member names/IDs. Suggested format: “Name (ID) — Role/responsibility”.

## 4. Ceremonies (time-boxed)
| Ceremony | Cadence | Purpose / output |
|---|---|---|
| Sprint Planning | Start of each 2-week sprint (60–90 min) | Select sprint goal + stories; break into tasks; estimate (story points). |
| Daily Stand-up | 15 min, 3x/week (module timetable) | Progress, plan, impediments. |
| Sprint Review | End of sprint (30–45 min) | Demo working increment to PO; gather feedback; update backlog. |
| Sprint Retrospective | End of sprint (20–30 min) | What went well / improve / actions. |
| Backlog Refinement | Mid-sprint (30 min) | Clarify stories, split, add acceptance criteria. |

## 5. Tools & artefacts
- **Backlog & board:** Product Backlog + Sprint Backlog (Doc 02/03) — columns To Do / In Progress / In Review / Done.
- **Version control:** Git (recommended) — commits per story/task.
- **Definition of Done / acceptance criteria:** per story (Doc 02).
- **Build/CI check:** 
pm run build must pass; manual test cases executed (Doc 05).
- **Communication:** Teams/WhatsApp + weekly client checkpoint (simulated).

## 6. Definition of Done (DoD)
A story is “Done” when:
1. Functional code implemented and integrated.
2. Acceptance criteria met and manually verified (test case recorded).
3. UI responsive (mobile/desktop) and consistent with FeelTok branding/Hi Six tone.
4. No console/build errors (
pm run build passes).
5. Admin/user access rules respected where applicable.
6. Documentary evidence updated (backlog status, test result, screenshot/demo note).

## 7. Release plan (increments)
- **Sprint 1 (MVP):** Auth (invite-only, story-based profile), Hi Six check-in, emotions index/activities, stories feed, timeline/emotions block — working user core.
- **Sprint 2:** Happiness calendar, groups/communities, friends/follow, chat, notifications, explore/search.
- **Sprint 3:** Spread Smiles/crowdfunding, privacy/reporting/insights, full Super Admin panel, analytics, logs/export, hardening & testing.
- **Sprint 4 (stabilisation):** bug fixes, test evidence, performance/accessibility pass, documentation & presentation pack.

This plan delivered the working prototype contained in Software project/feeltok.

