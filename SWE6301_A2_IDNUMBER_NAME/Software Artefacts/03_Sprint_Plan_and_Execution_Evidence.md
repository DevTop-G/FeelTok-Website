# 03. Sprint Plan and Execution Evidence

## 1. Sprint overview
Project delivered in 4 Scrum sprints (2 weeks each) + a stabilisation week. Team capacity assumed: 4 members × 6 hrs/week = 48 hrs/sprint (module context). Velocity calibrated after Sprint 1.

| Sprint | Dates (planned) | Sprint Goal | Key Stories | SP |
|---|---|---|---|---:|
| Sprint 1 | Weeks 1-2 | Deliver the core FeelTok user MVP (onboarding + emotional core) | PB-01,02,04,05,06,08,09,10,32(part) | 49 |
| Sprint 2 | Weeks 3-4 | Deliver social/community and engagement features | PB-07,11,12,13,14,15,16 | 47 |
| Sprint 3 | Weeks 5-6 | Deliver social impact + full Super Admin panel | PB-03,17,18,19,20,21-31 | 62 |
| Sprint 4 | Weeks 7-8 | Test, harden, document, prepare demo/presentation | Bug fixes, NFRs, PB-32 polish, evidence | 20 |

## 2. Sprint 1 plan (sample)
**Sprint Goal:** “A new user can join FeelTok by invite, create a story-based profile, check in emotionally, and share/view stories.”

| Task | Story | Owner (role) | Est (hrs) | Status |
|---|---|---|---:|---|
| Set up React/Vite project, routing, layout, theme | PB-32 | Dev A | 4 | Done |
| Implement seed data model (Hi Six, emotions, users) | PB-04 | Dev B | 3 | Done |
| Invite-only registration + login + auth context | PB-01 | Dev A | 6 | Done |
| Story-based profile creation/edit | PB-02 | Dev B | 4 | Done |
| Daily check-in UI + multi-emotion + notes + history | PB-05 | Dev C | 6 | Done |
| Emotions index & recommended activities | PB-04 | Dev C | 4 | Done |
| Emotions Block / timeline entries | PB-06/10 | Dev D | 4 | Done |
| Stories feed + compose + Hi Six categories | PB-08/09 | Dev D | 6 | Done |
| Build verification & smoke test | All | Team | 2 | Done |
| Sprint review/demo + retro notes | All | Team | 2 | Done |

## 3. Sprint 2 plan (sample)
**Goal:** “Users can track happiness over time, connect with others, join groups, chat, and receive notifications.”

| Task | Story | Est (hrs) | Status |
|---|---|---:|---|
| Happiness Calendar month/week view + notes | PB-07 | 6 | Done |
| Follow/unfollow + followers/following + people discovery | PB-11 | 5 | Done |
| Groups create/join/leave + categories | PB-12 | 5 | Done |
| Chat UI + conversations + send message (real-time simulated) | PB-13 | 6 | Done |
| Notifications inbox + preferences + reminders | PB-14 | 4 | Done |
| Explore/search across people/groups/stories/activities | PB-15 | 4 | Done |
| Invite/referral code display + copy | PB-16 | 2 | Done |
| Integration testing & bug fixes | All | 4 | Done |

## 4. Sprint 3 plan (sample)
**Goal:** “Deliver Spread Smiles/social impact and the complete secure Super Admin panel.”

| Task | Story | Est (hrs) | Status |
|---|---|---:|---|
| Spread Smiles + crowdfunding campaigns UI | PB-17/18 | 5 | Done |
| Privacy controls, block/report, account controls | PB-03/19 | 5 | Done |
| User insights summary | PB-20 | 2 | Done |
| Admin layout + RBAC route protection | PB-21 | 5 | Done |
| Admin dashboard stats/charts | PB-22 | 5 | Done |
| User management (search/filter/suspend/export CSV) | PB-23 | 5 | Done |
| Invite management (generate/revoke/track) | PB-24 | 3 | Done |
| Curated stories CRUD/publish | PB-25 | 4 | Done |
| Moderation + reports handling | PB-26 | 4 | Done |
| Groups oversight | PB-27 | 2 | Done |
| Emotions analytics (aggregated) | PB-28 | 4 | Done |
| Broadcast notifications | PB-29 | 2 | Done |
| Campaign management | PB-30 | 3 | Done |
| Activity logs + CSV export | PB-31 | 3 | Done |

## 5. Evidence of agile execution

### 5.1 Sample daily stand-up log (Sprint 2, Day 4)
| Member | Yesterday | Today | Impediments |
|---|---|---|---|
| Dev A | Calendar month grid done | Add week view + note saving | Date handling for seeded data |
| Dev B | Follow system working | Groups create/join | None |
| Dev C | Chat UI layout | Send message + conversation state | Need to decide real-time simulation approach |
| Dev D | Notifications list | Preferences + explore search | None |
**Scrum Master action:** agreed to simulate real-time with local state + document production WebSocket approach (see Doc 06).

### 5.2 Sprint Review (Sprint 2) — summary
- **Demonstrated:** check-in -> calendar entry -> join group -> follow user -> send chat -> notification preferences -> search.
- **PO feedback:** “Make story visibility controls obvious; add report action; keep tone warm.”
- **Backlog updates:** added PB-19 acceptance detail (report from stories/explore); added hide/delete story controls; confirmed Spread Smiles priority for Sprint 3.

### 5.3 Sprint Retrospective (Sprint 2)
| Went well | To improve | Action (owner) |
|---|---|---|
| Core social features integrated smoothly | Some components grew large | Refactor into smaller components in Sprint 3 (Dev A) |
| Good alignment to Hi Six tone | Limited automated tests | Add test cases + run build/test checklist (Dev C) |
| Fast demo-ready increments | Risk register not reviewed mid-sprint | Add risk review to stand-up weekly (Scrum Master) |

### 5.4 Burndown (Sprint 3 — illustrative)
| Day | Remaining SP |
|---|---:|
| Day 1 (plan) | 62 |
| Day 2 | 56 |
| Day 4 | 48 |
| Day 6 | 36 |
| Day 8 | 22 |
| Day 10 | 10 |
| Day 12 (review) | 0 |

*Interpretation:* steady burn; small flat spot mid-sprint due to RBAC/routing refactor (impediment resolved by pairing).

## 6. Definition of Done evidence
- Build passes: 
pm run build (Vite production build) — verified.
- Manual test cases executed (see Doc 05).
- All 32 features mapped and demonstrated (see Doc 07).
- Responsive layout verified at desktop and mobile widths.
- Admin/user separation verified by role-based routing.

