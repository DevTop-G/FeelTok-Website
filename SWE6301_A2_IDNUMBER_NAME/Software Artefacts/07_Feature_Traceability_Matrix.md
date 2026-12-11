# 07. Feature Traceability Matrix (All 32 Brief Features)

This matrix maps every required FeelTok feature to backlog item(s), prototype implementation, and test evidence.

| # | Brief feature | Backlog | Implementation (prototype) | Test(s) | Status |
|---:|---|---|---|---|---|
| 1 | Emotions-Based Activities and Emotions Index | PB-04 | CheckIn.jsx (emotion index + recommended activities), data/seed.js (EMOTIONS/ACTIVITIES/HI_SIX) | TC-07, TC-08 | Done |
| 2 | Daily Emotional Check-In (How Are You Feeling Today?) | PB-05 | CheckIn.jsx multi-emotion select, note, visibility, history; AppContext.addCheckin | TC-07 | Done |
| 3 | Easy and Creative User Registration with Story-Based Profiles | PB-02 | Register.jsx 2-step story-based signup; Profile.jsx profile/story display/edit | TC-03 | Done |
| 4 | Invite-a-Friend and Invite-Only Registration | PB-01, PB-16 | Register.jsx invite code validation; AppContext.register checks active invite; Profile.jsx shows invite code; Admin invites | TC-01, TC-02, TC-21 | Done |
| 5 | Emotions Block | PB-06 | Profile.jsx Emotions Block tab + history; check-ins stored in context | TC-07 | Done |
| 6 | Happiness Calendar | PB-07 | CalendarPage.jsx month/week views, day details, happiness notes; AppContext.addHappinessEntry | TC-09 | Done |
| 7 | Curated Stories Feed — Based on Hi Six Principles | PB-09 | Stories.jsx curated section; Dashboard.jsx reflection; AdminStories.jsx CRUD/publish | TC-22 | Done |
| 8 | Personal Timeline | PB-10 | Profile.jsx timeline; timeline events added on check-in/story/activity/group | TC-10 | Done |
| 9 | Notifications and Push Notifications | PB-14 | Notifications.jsx inbox + preferences; AppContext notifications; broadcast support (push simulated) | TC-16, TC-25 | Done |
| 10 | Web Application | PB-32 | Responsive React/Vite SPA, mobile nav/layout, routes for all major features | TC-28, NF-01 | Done |
| 11 | Friends and Social Connections (Follow System) | PB-11 | Explore.jsx follow/unfollow, message; Profile.jsx followers/following/remove/block | TC-13 | Done |
| 12 | Friends' Stories and Content Visibility | PB-08 | Stories.jsx post/like/reply/save/report/delete/hide/visibility; visibility-aware feed | TC-10,11,12 | Done |
| 13 | Groups and Communities | PB-12 | Groups.jsx create/join/leave/filter; group data in context; admin oversight | TC-14 | Done |
| 14 | Real-Time Chat and Messaging | PB-13 | Chat.jsx conversations + send message; start conversation from Explore (simulated real-time) | TC-15 | Done |
| 15 | Invite and Referral Network | PB-16, PB-24 | Profile invite code/copy; admin invite tracking (who invited/used); registration marks used | TC-01, TC-21 | Done |
| 16 | Crowdfunding Platform Integration | PB-17 | SpreadSmiles.jsx campaign cards, support links, share; admin campaign management | TC-26 | Done |
| 17 | Spread Smiles — Social Impact Platform | PB-18 | SpreadSmiles.jsx dedicated section, initiatives, kindness actions, community spotlight | TC-26 | Done |
| 18 | Secure Admin Login and Role-Based Access | PB-21 | Login.jsx?admin=1, AdminLayout.jsx, route guards RequireAdmin/RequireUser in App.jsx | TC-04,05,06, NF-03 | Done |
| 19 | Admin Dashboard and Key Statistics | PB-22 | AdminDashboard.jsx KPIs, weekly activity chart, emotions snapshot, recent users/logs | TC-04 (access) | Done |
| 20 | User Management | PB-23 | AdminUsers.jsx list/search/filter/suspend-reactivate/view/export CSV | TC-20, TC-27 | Done |
| 21 | Invite Management | PB-24 | AdminInvites.jsx generate/revoke/track codes and referral overview | TC-21 | Done |
| 22 | Curated Stories Management | PB-25 | AdminStories.jsx create/edit/publish/draft/delete Hi Six stories | TC-22 | Done |
| 23 | Activity Monitoring and Content Moderation | PB-26 | AdminModeration.jsx reports review/resolve, story moderation, suspend user actions | TC-18, TC-23 | Done |
| 24 | Group Oversight and Moderation | PB-27 | AdminGroups.jsx group list, privacy, owner, members, status | (manual walkthrough) | Done |
| 25 | Emotions Index Analytics | PB-28 | AdminAnalytics.jsx aggregated Hi Six distribution/trends (privacy-safe) | TC-24 | Done |
| 26 | Broadcast Notifications Management | PB-29 | AdminBroadcasts.jsx compose/send broadcast to audience; logs history | TC-25 | Done |
| 27 | Crowdfunding and Spread Smiles Management | PB-30 | AdminCampaigns.jsx add/remove/update campaigns and links | TC-26 | Done |
| 28 | Activity Logs and Data Exports | PB-31 | AdminLogs.jsx audit logs, filter, CSV export; CSV export also in User Management | TC-27 | Done |
| 29 | User Privacy and Content Controls | PB-03 | Profile.jsx privacy settings, block/unblock/remove follower, deactivate/delete (demo) | TC-19 | Done |
| 30 | Search and Discovery | PB-15 | Explore.jsx search across people/groups/stories/activities | TC-17 | Done |
| 31 | Reporting and Feedback System | PB-19 | Report actions in Stories/Explore; feedback in Profile; admin moderation review | TC-18 | Done |
| 32 | User Engagement and Activity Insights | PB-20 | Profile.jsx Insights tab: check-ins/stories/happiness/groups, weekly summary, invite code | (manual walkthrough) | Done |

## Notes
- **Mobile app + Admin panel:** the prototype delivers a responsive mobile-first user web app and a separate admin panel. Production path includes React Native mobile clients using same API (Doc 06).
- **Real-time chat / push:** simulated in prototype; production design documented (Doc 06).
- All features are demonstrable via the demo accounts in Software Project/README.md.

