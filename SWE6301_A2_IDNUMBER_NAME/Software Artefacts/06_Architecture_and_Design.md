# 06. Architecture and Design

## 1. Solution overview
The delivered FeelTok prototype is a **responsive web application** with two separated interfaces:
- **User app** (/app/*) — mobile-first UI for members.
- **Super Admin panel** (/admin/*) — separate, role-protected administrative interface.

This satisfies the brief’s requirement for a FeelTok app and Admin panel and demonstrates end-to-end agile delivery. The design is intentionally **API-ready** so the same product can be deployed as:
- Mobile app: React Native / Flutter (or PWA/Capacitor wrapper) consuming the same backend API.
- Web app: this React SPA.
- Admin panel: web (and optionally internal mobile) with RBAC.

## 2. Architecture (prototype)

`	ext
+---------------------------+        +-----------------------------+
|   FeelTok User Web App    |        |   Super Admin Panel (Web)   |
|  (React + Router, /app)   |        |   (React + Router, /admin)  |
+-------------+-------------+        +--------------+--------------+
              \                                  /
               \                                /
                +------ React App State -------+
                |  AppContext (useReducer-ish) |
                |  + seed data + actions        |
                +---------------+--------------+
                                |
                     LocalStorage persistence
                     (demo / offline prototype)
`

### Production target architecture (recommended)
`	ext
Mobile App (RN/Flutter)  Web App (React)  Admin Web
          \                 |               /
           \                |              /
            ----------- HTTPS REST / GraphQL -----------
                            API Gateway
                                 |
                     +-----------+-----------+
                     |   Backend (Node/Nest) |
                     | Auth, RBAC, Validation|
                     +--+-----+-----+-----+--+
                        |     |     |     |
                  PostgreSQL Redis  S3   WebSocket
                  (core data) (cache (media) (chat/
                               /sessions)     realtime)
                                        |
                                  Push Service
                                 (FCM / APNs)
`

## 3. Technology choices
| Layer | Prototype choice | Justification |
|---|---|---|
| Frontend | React + Vite | Fast iteration, component reuse, easy responsive SPA. |
| Routing | React Router | Clean separation of public/user/admin routes; guards for RBAC. |
| State | React Context + LocalStorage | Simple, transparent demo persistence; no backend dependency. |
| Styling | Custom CSS (mobile-first) | Warm FeelTok brand, responsive control, no heavy UI dependency. |
| Charts | Lightweight CSS/SVG-style bars | Simple admin analytics without heavy chart lib. |
| Build | Vite build | Fast production build; CI-friendly. |

## 4. Key design decisions
- **Invite-only onboarding:** registration validates active invite code; used codes tracked; referral relationship recorded.
- **Story-based profiles:** registration captures a personal story/bio.
- **Hi Six model:** central enum used across check-ins, activities, stories, analytics.
- **Privacy by default:** emotional check-ins default to private; visibility controls on stories/profile.
- **RBAC / admin separation:** RequireUser and RequireAdmin route guards; admin layout and nav are separate.
- **Aggregated analytics:** admin sees aggregated emotion trends, not private notes.
- **Auditability:** admin actions logged (invite revoke, moderation, broadcasts, CRUD).
- **Real-time simulation:** chat/messages/notifications update in-app state; production would use WebSocket (Socket.IO) + push notifications (FCM/APNs) and notification preferences stored server-side.

## 5. Data model (logical)
Main entities:
- **User**: id, name, email, role(user/admin), avatar, bio, location, joined, status, inviteCode.
- **Invite**: code, createdBy, createdOn, usedBy, status(active/used/revoked).
- **CheckIn**: id, date, emotion(s), note, visibility, userId.
- **Story**: id, authorId, category(Hi Six), title, body, likes, likedBy, visibility, date, hiddenFrom.
- **CuratedStory**: id, category, title, body, status, author.
- **Group**: id, name, description, category, privacy, ownerId, members/status.
- **Conversation/Message**: conversationId, participants, messages(from,text,time).
- **Notification**: id, text, time, read, type.
- **Report**: id, type, target, reporter, date, status.
- **Campaign**: id, title, org, desc, goal, raised, link, image.
- **AdminLog**: id, action, actor, date.
- **HappinessEntry**: date, mood, note.
- **TimelineEvent**: id, type, text, date, icon.
- **Settings**: profileVisibility, storyVisibility, showEmotionsToFriends, reminders, emailNotifs, pushNotifs.

## 6. Security & privacy controls
- Role-based route guards (user vs admin).
- Separate admin login entry and separate admin UI.
- Invite-only registration.
- Default-private emotional records; visibility options.
- Block/remove/report controls.
- Moderation workflow (open/reviewing/resolved) and account suspension/reactivation.
- Aggregated analytics only (no exposure of private emotional notes).
- Production recommendations: password hashing (bcrypt/Argon2), JWT/OAuth sessions, HTTPS, CSRF/CORS controls, rate limiting, input validation, encryption at rest/in transit, audit logs, GDPR-style data retention/deletion.

## 7. Responsiveness & accessibility
- Mobile-first layout, collapsible/mobile nav, responsive grids.
- Semantic labels, readable contrast, focus styles, button/label usage.
- Empty states and clear feedback messages.

## 8. Real-time/chat/notification design note
**Prototype:** in-app state updates and notification list (simulated real-time).
**Production:** 
- Chat via WebSocket (Socket.IO) channels per conversation; messages persisted in DB; typing/read receipts optional.
- Push notifications via FCM/APNs; user preferences respected; admin broadcasts via notification service.
- Feed updates via subscription/WebSocket or polling fallback.

## 9. Mapping to “mobile app + Admin panel”
The brief requests mobile app and Admin panel. The prototype delivers:
- **Mobile experience:** responsive mobile-first user web app (usable on phone browsers; can be packaged as PWA/Capacitor).
- **Admin panel:** fully separate web admin panel with RBAC.
A production rollout would add native React Native mobile clients using the same API contracts and feature modules.

