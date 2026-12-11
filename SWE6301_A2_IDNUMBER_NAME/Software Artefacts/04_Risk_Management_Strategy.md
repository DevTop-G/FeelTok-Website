# 04. Risk Management Strategy (Formulated & Justified) — LO2

## 1. Purpose
This document formulates and justifies the risk management strategy for the FeelTok Agile project (SWE6301 A2). It ensures risks to delivery, quality, security, privacy, and stakeholder value are identified early, assessed consistently, treated proactively, and monitored continuously across Scrum sprints.

## 2. Strategy (formulated)
We adopt a **lightweight, iterative risk management process** integrated into Scrum (not a separate waterfall phase). This is justified because FeelTok has evolving requirements, sensitive emotional data, and a fixed module deadline: risks must be reviewed every sprint.

### 2.1 Process (cycle)
1. **Identify** — risks captured during backlog refinement, planning, stand-ups, reviews, and testing. Anyone can raise a risk.
2. **Analyse** — assess Likelihood (L) and Impact (I) on a 1–5 scale; Risk Score = L×I.
3. **Prioritise** — use risk matrix (High/Medium/Low) to focus treatment.
4. **Plan response** — choose Avoid / Reduce (Mitigate) / Transfer / Accept; assign owner and trigger.
5. **Implement** — mitigation tasks added to Sprint Backlog (with acceptance criteria where relevant).
6. **Monitor & review** — risk register reviewed at each Sprint Planning and weekly stand-up; new risks added; status updated at Sprint Review/Retro.
7. **Communicate** — risks visible in project board/report; escalations to Product Owner/Scrum Master.

### 2.2 Risk scoring
- **Likelihood:** 1 Rare, 2 Unlikely, 3 Possible, 4 Likely, 5 Almost certain.
- **Impact:** 1 Negligible, 2 Minor, 3 Moderate, 4 Major, 5 Severe (affects safety/privacy/delivery).
- **Thresholds:** 1–6 Low (monitor), 8–12 Medium (mitigation plan), 15–25 High (immediate action/escalate).

### 2.3 Roles
| Role | Risk responsibility |
|---|---|
| Product Owner | Owns business/value risks; prioritises risk-reducing stories. |
| Scrum Master | Facilitates risk reviews; tracks impediments; escalates. |
| Dev Team | Identifies technical/security risks; implements mitigations; tests. |
| All | Report new risks early (psychological safety / no-blame). |

### 2.4 Tools/artefacts
- Risk Register (this document) — living artefact.
- Sprint Backlog — mitigation tasks.
- Test evidence (Doc 05) — verifies controls.
- Git/build logs — technical quality evidence.

## 3. Justification
| Decision | Justification |
|---|---|
| Iterative (per sprint) vs one-time upfront | FeelTok scope (32 features) and new feedback mean risks change; Scrum reviews catch them early. |
| Qualitative 5x5 matrix | Simple, fast, suitable for student/team context; gives consistent prioritisation without heavy statistics. |
| Risk owners + backlog actions | Ensures accountability and makes mitigation real work (not just documentation). |
| Focus on privacy/security/safety | FeelTok handles emotional data and social interactions; harm from leakage/abuse is high impact. |
| Residual risk acceptance | Some risks (e.g., real push delivery in prototype) are acceptable when documented with workaround. |

## 4. Risk Register

| ID | Category | Risk | L | I | Score | Response | Mitigation / Action | Owner | Trigger/Indicator | Status |
|---|---|---|---:|---:|---:|---|---|---|---|---|
| R1 | Scope | 32-feature scope exceeds sprint capacity, causing incomplete delivery | 4 | 4 | 16 (High) | Reduce | MoSCoW prioritisation; MVP vertical slices; defer Could-have; track velocity. | PO/SM | Burndown flat; stories spill over | Controlled |
| R2 | Schedule | Deadline missed / last-minute integration issues | 3 | 5 | 15 (High) | Reduce | 2-week sprints, early integration, Sprint 4 stabilisation, build checks. | SM | Milestone slip >2 days | Controlled |
| R3 | Privacy/Security | Emotional/private check-ins exposed to unauthorised users | 2 | 5 | 10 (Med) | Reduce/Avoid | Default private visibility; RBAC; hide private data from admin analytics (aggregated only); access-control tests. | Dev | Any unauthorised view in test | Controlled |
| R4 | Security | Admin panel accessed by normal user / unauthenticated user | 2 | 5 | 10 (Med) | Reduce | Separate admin routes/layout; role-based guards; session logout; negative tests. | Dev | Guard test fails | Controlled |
| R5 | Security | Weak authentication/session handling | 3 | 4 | 12 (Med) | Reduce | Validate inputs; secure auth flow design (hashing/JWT in production); prototype uses demo auth with documented production controls. | Dev | Login bypass | Controlled (prototype) |
| R6 | Data | Loss of demo data / inconsistent state | 3 | 3 | 9 (Med) | Reduce | LocalStorage persistence; reset-demo control; seed data; export CSV for admin records. | Dev | State corruption | Controlled |
| R7 | Safety/Moderation | Harmful/inappropriate content or abuse in stories/groups/chat | 3 | 4 | 12 (Med) | Reduce | Report/feedback system; admin moderation; suspend/reactivate; visibility controls; block/remove follower. | PO/Dev | Report submitted | Controlled |
| R8 | Technical | Real-time chat/push notifications not fully real-time in prototype | 4 | 2 | 8 (Med) | Accept/Reduce | Simulate in-app chat/notifications; document WebSocket/FCM architecture for production. | Dev | Feature demo limitation | Accepted |
| R9 | UX | Users find emotional features confusing or insensitive | 3 | 3 | 9 (Med) | Reduce | Hi Six consistent tone; simple check-in flow; usability testing; sprint review feedback. | PO/Dev | Negative feedback | Controlled |
| R10 | Technical | Build/dependency errors block demo | 2 | 4 | 8 (Med) | Reduce | Clean install/build checks; pinned dependencies; README run steps; remove node_modules before zip. | Dev | Build fails | Controlled |
| R11 | Integration | Frontend features not aligned to admin/analytics data | 3 | 3 | 9 (Med) | Reduce | Shared state/data model; traceability matrix; end-to-end manual tests. | Dev | Mismatched counts/views | Controlled |
| R12 | Compliance/Ethics | Emotional wellbeing features create unhealthy comparison | 2 | 4 | 8 (Med) | Avoid/Reduce | No public competitive scoring; private-by-default check-ins; insights framed gently (brief requirement). | PO | Design review | Controlled |
| R13 | People | Team member unavailable / uneven contribution | 3 | 3 | 9 (Med) | Reduce | Shared repo/docs, knowledge sharing, task reallocation, small stories. | SM | Missed stand-up/task | Monitor |
| R14 | Requirements | Misunderstanding client Hi Six/feature intent | 3 | 4 | 12 (Med) | Reduce | Backlog with acceptance criteria; sprint reviews; traceability to brief; demo. | PO | PO rejects story | Controlled |
| R15 | Accessibility | UI not usable on mobile/small screens | 2 | 3 | 6 (Low) | Reduce | Responsive CSS, mobile nav, viewport testing. | Dev | Layout breaks | Controlled |

## 5. Monitoring & control
- **Weekly:** risk register reviewed in stand-up; new risks logged; high risks escalated.
- **Per sprint:** planning includes risk-based prioritisation; review checks risk outcomes; retro captures process risks.
- **Metrics:** open high risks, slipped stories, build pass/fail, defects found/fixed, test pass rate.
- **Escalation:** Score >=15 escalated to PO/lecturer guidance; security/privacy risks trigger immediate mitigation.

## 6. Residual risk statement
After mitigations, residual risk is **Low–Medium** for the prototype submission. The main accepted residual risks are simulated real-time/push and demo-only authentication; these are explicitly documented with production-grade designs (Doc 06) and do not block the assessment objective of an agile-engineered working prototype with justified risk/testing strategies.

