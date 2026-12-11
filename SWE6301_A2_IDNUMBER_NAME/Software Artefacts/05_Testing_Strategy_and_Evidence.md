# 05. Testing Strategy and Evidence (Agile) — LO3

## 1. Purpose
This document formulates and justifies the testing strategy for the FeelTok prototype. It ensures the delivered increment meets functional requirements, acceptance criteria, quality attributes (usability, responsiveness, security/RBAC, privacy), and the assessment brief.

## 2. Testing strategy (formulated)
We use an **Agile test strategy** aligned with Scrum/XP: testing is continuous, risk-based, and done within each sprint (not deferred to the end).

### 2.1 Levels & types
| Level | Type | What we test | When | Tool/method |
|---|---|---|---|---|
| Unit (lightweight) | Functional logic | State reducers/helpers (check-in add, follow toggle, invite validation) | During development | Manual code review + dev console; (Vitest recommended for production) |
| Component/UI | UI/interaction | Forms, navigation, visibility, responsive layout | Each story | Manual browser testing (Chrome/Edge) |
| Integration | End-to-end flow | Register->check-in->story->calendar/chat/admin reflects data | End of sprint | Manual E2E scenarios |
| System | Full prototype | All 32 features work together | Sprint 3/4 | Feature walkthrough + traceability |
| Regression | Smoke | Core flows after changes | Every build | 
pm run build + smoke checklist |
| Acceptance | Story acceptance | Acceptance criteria per backlog item | Sprint review | AC checklist (Doc 02) |
| Non-functional | Responsiveness | Mobile/desktop layout | Each UI story | Browser responsive mode (375px/1440px) |
| Security (basic) | RBAC/negative | Admin route protection, invite-only registration, private visibility | Sprint 3/4 | Negative test cases |
| Usability | Exploratory | Hi Six tone, clarity, accessibility basics | Sprint review | Heuristic/exploratory |

### 2.2 Agile practices applied
- **Test early, test often:** each story tested when moved to “In Review”.
- **Acceptance-criteria-driven:** tests derived from AC (Doc 02).
- **Risk-based:** highest priority tests cover privacy, RBAC, invite-only, check-in/save, moderation (see R3-R7).
- **Definition of Done includes testing:** no story Done without passing AC and build.
- **Regression via build + smoke:** run 
pm run build and core smoke before demo/submission.
- **Exploratory testing:** used for usability and edge cases (empty states, invalid inputs).

## 3. Justification
| Decision | Justification |
|---|---|
| Agile/continuous testing | Fits Scrum sprints; defects found early are cheaper to fix. |
| Manual E2E + build verification for prototype | Appropriate for module prototype scope/time; still evidences quality. Automated tests (Vitest/Playwright) are recommended next step. |
| Risk-based focus | Emotional data/privacy and admin access carry highest impact (R3/R4), so they get negative tests. |
| AC-based acceptance tests | Directly proves LO4 (“working software”) and story completion. |
| Responsive + usability checks | FeelTok targets wide audience and mobile/web use (Feature 10). |

## 4. Test environment
- **OS:** Windows
- **Browser:** Microsoft Edge / Google Chrome (latest)
- **Node:** v22.x, npm 10.x
- **App:** Vite dev server (
pm run dev) and production build (
pm run build)
- **Data:** seeded demo data + LocalStorage persistence; reset via Profile > Privacy & settings

## 5. Test cases and evidence

### 5.1 Functional test cases

| TC ID | Feature/Story | Test case | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| TC-01 | F4/PB-01 | Register with valid invite | Open Register, enter valid code FTK-JOIN2, complete steps | Account created; redirected to /app | As expected | Pass |
| TC-02 | F4/PB-01 | Register with invalid invite | Enter BAD-CODE | Error shown; no account created | As expected | Pass |
| TC-03 | F3/PB-02 | Story-based profile | Complete registration step 2 with story | Profile shows name/bio/story | As expected | Pass |
| TC-04 | F18/PB-21 | Admin login (valid) | Login as dmin@feeltok.com on Admin login | Redirect to /admin dashboard | As expected | Pass |
| TC-05 | F18/PB-21 | User blocked from admin | Login as user, attempt /admin | Redirected to /app | As expected | Pass |
| TC-06 | F18/PB-21 | Unauth blocked from admin | Log out, open /admin | Redirected to admin login | As expected | Pass |
| TC-07 | F2/PB-05 | Daily check-in | Select emotion(s), add note, save | Check-in saved; appears in history | As expected | Pass |
| TC-08 | F1/PB-04 | Activities recommendation | Select emotion on check-in | Relevant Hi Six activities shown | As expected | Pass |
| TC-09 | F6/PB-07 | Happiness calendar note | Open Calendar, select date, save note | Note appears on selected date | As expected | Pass |
| TC-10 | F12/PB-08 | Post story | Create story with category/visibility | Story appears in feed | As expected | Pass |
| TC-11 | F12/PB-08 | Like/save/reply story | Click Like/Save/Reply | State updates; notification/feedback shown | As expected | Pass |
| TC-12 | F12/PB-08 | Delete own story | Delete own story | Story removed from feed/timeline | As expected | Pass |
| TC-13 | F11/PB-11 | Follow/unfollow | Follow a user from Explore | Follow state toggles; counts update | As expected | Pass |
| TC-14 | F13/PB-12 | Join/leave group | Join a group | Membership count updates | As expected | Pass |
| TC-15 | F14/PB-13 | Send chat message | Open chat, send message | Message appears in conversation | As expected | Pass |
| TC-16 | F9/PB-14 | Notifications | Trigger action / view notifications | Notification listed; mark read works | As expected | Pass |
| TC-17 | F30/PB-15 | Search/discovery | Search for user/group/story | Matching results shown | As expected | Pass |
| TC-18 | F31/PB-19 | Report content | Report a story/profile | Report recorded; admin sees it | As expected | Pass |
| TC-19 | F29/PB-03 | Privacy settings | Change visibility/settings | Settings persist | As expected | Pass |
| TC-20 | F20/PB-23 | Admin suspend/reactivate user | Suspend a user in admin | Status changes; logged | As expected | Pass |
| TC-21 | F21/PB-24 | Admin generate/revoke invite | Generate code then revoke | Code appears; status updates | As expected | Pass |
| TC-22 | F22/PB-25 | Admin curated story CRUD | Create/edit/delete story | Story list updates | As expected | Pass |
| TC-23 | F23/PB-26 | Admin moderation | Mark report reviewing/resolved | Report status updates | As expected | Pass |
| TC-24 | F25/PB-28 | Emotions analytics | Open analytics after check-ins | Aggregated charts show counts | As expected | Pass |
| TC-25 | F26/PB-29 | Broadcast notification | Send broadcast | Broadcast appears in notifications/logs | As expected | Pass |
| TC-26 | F27/PB-30 | Campaign management | Add/remove campaign | Spread Smiles updates | As expected | Pass |
| TC-27 | F28/PB-31 | Logs/CSV export | Export logs/users CSV | CSV downloads | As expected | Pass |
| TC-28 | F10/PB-32 | Responsive layout | Resize to mobile width | Layout adapts; nav usable | As expected | Pass |

### 5.2 Non-functional / negative tests

| TC ID | Type | Test | Expected | Result |
|---|---|---|---|---|
| NF-01 | Build | 
pm run build | Build succeeds with no errors | Pass (verified) |
| NF-02 | Validation | Submit empty required forms | Browser/validation prevents submit | Pass |
| NF-03 | RBAC | Direct URL /admin as normal user | Redirect to /app | Pass |
| NF-04 | Privacy | Private check-in default | Visibility defaults to private | Pass |
| NF-05 | Usability | Empty states (no chats/groups) | Friendly empty message shown | Pass |
| NF-06 | Persistence | Refresh page after action | LocalStorage retains state | Pass |
| NF-07 | Recovery | Reset demo data | App returns to seed state | Pass |

## 6. Defects found & fixed (examples)
| Defect | Found in | Severity | Fix | Retest |
|---|---|---|---|---|
| Vite import path issue (case/filename) during build | Sprint 4 | High | Corrected import filename/casing | Pass (build ok) |
| PowerShell mkdir/here-string syntax issue during scaffolding | Sprint 1 | Low (tooling) | Used New-Item / script file approach | N/A |
| Need to support multiple emotions in check-in (brief) | Sprint 2 review | Medium | Updated check-in to multi-select; stores primary + notes | Pass (TC-07) |
| Story visibility/delete control missing from UI | Sprint 2 review | Medium | Added delete/hide/visibility-aware filtering | Pass (TC-12) |

## 7. Test summary
- **Total test cases:** 35 (28 functional + 7 non-functional/negative)
- **Passed:** 35
- **Failed:** 0 (open)
- **Blocked:** 0
- **Known limitations (accepted):** real-time chat/push are simulated in front-end prototype; production would use WebSocket + FCM/APNs (documented).

## 8. Future automation (recommended)
- **Vitest + React Testing Library:** unit/component tests for auth, check-in, invite validation, reducers.
- **Playwright/Cypress:** E2E for register->check-in->story->admin moderation flows.
- **CI:** run lint + tests + build on every pull request.

