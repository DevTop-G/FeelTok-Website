import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  seedUsers, seedStories, seedCuratedStories, seedGroups, seedCampaigns,
  seedInvites, seedNotifications, seedConversations, seedReports, seedAdminLogs, seedCheckins,
} from '../data/seed';

const AppContext = createContext(null);
const STORAGE_KEY = 'feeltok_v1';

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function normalize(saved) {
  if (!saved) return null;
  const s = { ...initial, ...saved };
  // migrate old conversation shape (was Amina-centric)
  if (Array.isArray(s.conversations)) {
    const oldShape = s.conversations.some((c) => c.withId || (c.messages || []).some((m) => m.from === 'me' || m.from === 'them'));
    if (oldShape) {
      s.conversations = initial.conversations;
      s.notifications = initial.notifications;
    } else {
      // ensure participants/unreadBy/message ids/reactions exist
      s.conversations = s.conversations.map((c) => ({
        participants: [],
        unreadBy: [],
        ...c,
        messages: (c.messages || []).map((m, idx) => ({
          id: m.id || `${c.id}_m${idx}`,
          reactions: {},
          ...m,
        })),
      }));
    }
  }
  // ensure every group has a corresponding group conversation
  const existingGroupIds = new Set((s.conversations || []).filter((c) => c.isGroup).map((c) => c.groupId));
  const missingGroupConvs = (s.groups || [])
    .filter((g) => !existingGroupIds.has(g.id))
    .map((g) => {
      const seedMatch = initial.conversations.find((c) => c.groupId === g.id);
      if (seedMatch) return seedMatch;
      const members = (s.groupMembers || {})[g.id] || [];
      return {
        id: `grp_${g.id}`,
        isGroup: true,
        groupId: g.id,
        participants: members,
        unreadBy: [],
        last: `${g.name} group created`,
        messages: [{ id: uid('gm'), from: 'system', text: `Group "${g.name}" created`, time: 'Recently', reactions: {} }],
      };
    });
  if (missingGroupConvs.length > 0) {
    s.conversations = [...(s.conversations || []), ...missingGroupConvs];
  }
  s.groupRequests = s.groupRequests || initial.groupRequests;
  s.groupJoinedAt = s.groupJoinedAt || initial.groupJoinedAt;
  // ensure every group has photo & adminIds (always including ownerId)
  if (Array.isArray(s.groups)) {
    s.groups = s.groups.map((g) => ({
      photo: null,
      ...g,
      adminIds: Array.from(new Set([...(Array.isArray(g.adminIds) ? g.adminIds : []), g.ownerId].filter(Boolean))),
    }));
  }
  // sync currentUser with users array if logged in
  if (s.currentUser && Array.isArray(s.users)) {
    s.currentUser = s.users.find((u) => u.id === s.currentUser.id) || s.currentUser;
  }
  // migrate notifications missing recipient
  if (Array.isArray(s.notifications) && s.notifications.some((n) => !n.to)) {
    s.notifications = initial.notifications;
  }
  return s;
}

const initial = {
  currentUser: null, // null = logged out
  users: seedUsers,
  stories: seedStories,
  curatedStories: seedCuratedStories,
  groups: seedGroups,
  campaigns: seedCampaigns,
  invites: seedInvites,
  notifications: seedNotifications,
  conversations: seedConversations,
  reports: seedReports,
  adminLogs: seedAdminLogs,
  checkins: seedCheckins,
  follows: { u1: ['u2', 'u3'], u2: ['u1'], u3: ['u1', 'u2'], u4: ['u1'] },
  groupMembers: { g1: ['u1', 'u2', 'u3'], g2: ['u1', 'u3'], g3: ['u1'], g4: ['u2', 'u4'] },
  groupRequests: { g3: ['u2'] },
  groupJoinedAt: {
    g1: { u1: 0, u2: 0, u3: 0 },
    g2: { u1: 0, u3: 0 },
    g3: { u1: 0 },
    g4: { u2: 0, u4: 0 },
  },
  blocked: {},
  savedStories: ['c1', 'c3'],
  timeline: [
    { id: 't1', type: 'checkin', text: 'Checked in as Grateful', date: '2026-12-08', icon: '🙏' },
    { id: 't2', type: 'story', text: 'Shared a story: "Sunday lunch with Amma"', date: '2026-12-08', icon: '📝' },
    { id: 't3', type: 'activity', text: 'Completed "Write a gratitude note"', date: '2026-12-07', icon: '✅' },
    { id: 't4', type: 'social', text: 'Joined the group "Mindful Mornings"', date: '2026-12-06', icon: '👥' },
  ],
  happinessEntries: [
    { date: '2026-12-08', note: 'Cooked with family and felt connected.', mood: 'happy' },
    { date: '2026-12-06', note: 'Finished a tough task and felt proud.', mood: 'proud' },
    { date: '2026-12-04', note: 'A friend checked in on me.', mood: 'loved' },
  ],
  settings: {
    profileVisibility: 'friends',
    storyVisibility: 'followers',
    showEmotionsToFriends: false,
    reminders: true,
    emailNotifs: true,
    pushNotifs: true,
  },
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = normalize(load());
    // merge so new seed fields survive older saves
    return saved ? { ...initial, ...saved } : initial;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const api = useMemo(() => {
    const set = (patch) => setState((s) => ({ ...s, ...patch }));
    const update = (key, fn) => setState((s) => ({ ...s, [key]: fn(s[key]) }));

    return {
      state,
      // auth
      login(email, password, asAdmin = false) {
        const user = state.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!user) return { ok: false, error: 'No account found. Try a demo account below.' };
        if (asAdmin && user.role !== 'admin') return { ok: false, error: 'This account is not an admin.' };
        if (!asAdmin && user.role === 'admin') return { ok: false, error: 'Please use the admin login.' };
        set({ currentUser: user });
        return { ok: true, user };
      },
      logout() { set({ currentUser: null }); },
      register({ name, email, bio, inviteCode }) {
        if (state.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
          return { ok: false, error: 'An account with this email already exists.' };
        }
        const inv = state.invites.find((i) => i.code.toLowerCase() === inviteCode.toLowerCase());
        if (!inv || inv.status !== 'active') {
          return { ok: false, error: 'A valid, active invite code is required to join FeelTok.' };
        }
        const colors = ['#641E71', '#7FAE8A', '#8E7AA8', '#7A9FB5', '#A86A84'];
        const avatar = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
        const user = { id: uid('u'), name, email, role: 'user', avatar, photo: null, color: colors[state.users.length % colors.length], bio: bio || '', location: '', joined: new Date().toISOString().slice(0, 10), status: 'active', inviteCode: `FTK-${name.slice(0, 4).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}` };
        setState((s) => ({
          ...s,
          users: [...s.users, user],
          invites: s.invites.map((i) => i.code === inv.code ? { ...i, status: 'used', usedBy: name } : i),
          currentUser: user,
        }));
        return { ok: true, user };
      },
      updateProfile(patch) {
        setState((s) => {
          if (!s.currentUser) return s;
          const updated = { ...s.currentUser, ...patch };
          return { ...s, currentUser: updated, users: s.users.map((u) => u.id === updated.id ? updated : u) };
        });
      },

      // check-ins & emotions
      addCheckin({ emotion, note, visibility }) {
        const entry = { id: uid('ck'), date: new Date().toISOString().slice(0, 10), emotion, note, visibility };
        update('checkins', (list) => [entry, list]);
        update('timeline', (t) => [{ id: uid('t'), type: 'checkin', text: `Checked in as ${emotion}`, date: entry.date, icon: '💭' }, ...t]);
        return entry;
      },

      // stories
      addStory({ title, body, category, visibility }) {
        const u = state.currentUser;
        if (!u) return;
        const story = { id: uid('s'), authorId: u.id, author: u.name, avatar: u.avatar, color: u.color, category, title, body, likes: 0, likedBy: [], time: 'Just now', date: new Date().toISOString().slice(0, 10), visibility, hiddenFrom: [] };
        update('stories', (list) => [story, ...list]);
        update('timeline', (t) => [{ id: uid('t'), type: 'story', text: `Shared a story: "${title}"`, date: story.date, icon: '📝' }, ...t]);
      },
      toggleLike(storyId) {
        const uidMe = state.currentUser?.id;
        if (!uidMe) return;
        update('stories', (list) => list.map((s) => {
          if (s.id !== storyId) return s;
          const liked = s.likedBy.includes(uidMe);
          return { ...s, likedBy: liked ? s.likedBy.filter((x) => x !== uidMe) : [...s.likedBy, uidMe], likes: liked ? s.likes - 1 : s.likes + 1 };
        }));
      },
      addStoryReply(storyId, text) {
        // represented as a message to self in notifications for demo
        update('notifications', (n) => [{ id: uid('n'), text: `You replied to a story: "${text.slice(0, 40)}${text.length > 40 ? '…' : ''}"`, time: 'Just now', read: false, type: 'social' }, ...n]);
      },
      deleteStory(storyId) {
        update('stories', (list) => list.filter((s) => s.id !== storyId));
        update('timeline', (t) => [{ id: uid('t'), type: 'story', text: 'Deleted a story', date: new Date().toISOString().slice(0, 10), icon: '🗑️' }, ...t]);
      },
      hideStoryFrom(storyId, userId) {
        update('stories', (list) => list.map((s) => s.id === storyId ? { ...s, hiddenFrom: [...(s.hiddenFrom || []), userId] } : s));
      },

      // groups
      createGroup({ name, description, category, privacy, photo = null }) {
        const u = state.currentUser;
        const gid = uid('g');
        const g = { id: gid, name, description, category, privacy, members: u ? 1 : 0, ownerId: u?.id, adminIds: u?.id ? [u.id] : [], photo: photo || null, status: 'active' };
        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const welcomeText = `${u?.name || 'A member'} created ${privacy === 'private' ? 'private ' : ''}group "${name}"`;
        const conv = {
          id: `grp_${gid}`,
          isGroup: true,
          groupId: gid,
          participants: u?.id ? [u.id] : [],
          unreadBy: [],
          last: welcomeText,
          messages: [{ id: uid('gm'), from: 'system', text: welcomeText, time: nowTime, reactions: {} }],
        };
        setState((s) => ({
          ...s,
          groups: [g, ...s.groups],
          groupMembers: { ...s.groupMembers, [gid]: [u?.id].filter(Boolean) },
          groupRequests: { ...s.groupRequests, [gid]: [] },
          groupJoinedAt: { ...s.groupJoinedAt, [gid]: u?.id ? { [u.id]: 0 } : {} },
          conversations: [conv, ...s.conversations],
          timeline: [{ id: uid('t'), type: 'social', text: `Created group "${name}"`, date: new Date().toISOString().slice(0, 10), icon: '👥' }, ...s.timeline],
        }));
        return g;
      },
      toggleGroupMembership(groupId) {
        const me = state.currentUser;
        if (!me) return;
        const group = state.groups.find((g) => g.id === groupId);
        if (!group) return;
        const members = state.groupMembers[groupId] || [];
        const isMember = members.includes(me.id);

        // Private groups require admin approval to join (unless already a member leaving, or user is admin)
        if (!isMember && group.privacy === 'private' && me.role !== 'admin') {
          api.requestJoinGroup(groupId);
          return;
        }

        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setState((s) => {
          const curMembers = s.groupMembers[groupId] || [];
          const currentlyIn = curMembers.includes(me.id);
          const nextMembers = currentlyIn ? curMembers.filter((x) => x !== me.id) : [...curMembers, me.id];
          const convId = `grp_${groupId}`;
          const existingConv = s.conversations.find((c) => c.id === convId || c.groupId === groupId);
          const sysText = currentlyIn ? `${me.name} left the group` : `${me.name} joined the group`;
          const sysMsg = { id: uid('gm'), from: 'system', text: sysText, time: nowTime, reactions: {} };
          const prevMessages = existingConv?.messages || [];
          const joinedIdx = prevMessages.length;

          const nextConvs = existingConv
            ? s.conversations.map((c) => c.id === existingConv.id
              ? { ...c, participants: nextMembers, messages: [...prevMessages, sysMsg], last: sysText }
              : c)
            : [{ id: convId, isGroup: true, groupId, participants: nextMembers, unreadBy: [], last: sysText, messages: [sysMsg] }, ...s.conversations];

          const prevJoinedMap = (s.groupJoinedAt || {})[groupId] || {};
          const nextJoinedMap = currentlyIn
            ? Object.fromEntries(Object.entries(prevJoinedMap).filter(([k]) => k !== me.id))
            : { ...prevJoinedMap, [me.id]: joinedIdx };

          const nextGroups = s.groups.map((g) => {
            if (g.id !== groupId) return g;
            if (!currentlyIn) return { ...g, members: nextMembers.length };
            let nextAdmins = (g.adminIds || [g.ownerId].filter(Boolean)).filter((x) => x !== me.id);
            let nextOwner = g.ownerId;
            if (nextAdmins.length === 0 && nextMembers.length > 0) {
              nextAdmins = [nextMembers[0]];
            }
            if (nextOwner === me.id) {
              nextOwner = nextAdmins[0] || nextMembers[0] || null;
            }
            return { ...g, members: nextMembers.length, ownerId: nextOwner, adminIds: nextAdmins };
          });

          return {
            ...s,
            groupMembers: { ...s.groupMembers, [groupId]: nextMembers },
            groupJoinedAt: { ...s.groupJoinedAt, [groupId]: nextJoinedMap },
            groups: nextGroups,
            conversations: nextConvs,
            timeline: !currentlyIn
              ? [{ id: uid('t'), type: 'social', text: `Joined group "${group.name}"`, date: new Date().toISOString().slice(0, 10), icon: '👥' }, ...s.timeline]
              : s.timeline,
          };
        });
      },
      requestJoinGroup(groupId) {
        const me = state.currentUser;
        if (!me) return;
        setState((s) => {
          const group = s.groups.find((g) => g.id === groupId);
          if (!group) return s;
          const reqs = (s.groupRequests || {})[groupId] || [];
          const hasReq = reqs.includes(me.id);
          const nextReqs = hasReq ? reqs.filter((x) => x !== me.id) : [...reqs, me.id];
          const notifs = [];
          if (!hasReq) {
            const adminRecipients = Array.from(new Set([...(group.adminIds || []), group.ownerId].filter((id) => id && id !== me.id)));
            adminRecipients.forEach((adminId) => {
              notifs.push({
                id: uid('n'),
                to: adminId,
                type: 'social',
                text: `${me.name} requested to join private group "${group.name}".`,
                time: 'Just now',
                read: false,
              });
            });
            notifs.push({
              id: uid('n'),
              to: 'admin1',
              type: 'social',
              text: `${me.name} requested to join private group "${group.name}".`,
              time: 'Just now',
              read: false,
            });
          }
          return {
            ...s,
            groupRequests: { ...s.groupRequests, [groupId]: nextReqs },
            notifications: [...notifs, ...s.notifications],
          };
        });
      },
      addGroupMember(groupId, userId) {
        const actor = state.currentUser;
        const target = state.users.find((u) => u.id === userId);
        const group = state.groups.find((g) => g.id === groupId);
        if (!target || !group || !actor) return;
        const admins = group.adminIds || [group.ownerId].filter(Boolean);
        const canAct = actor.role === 'admin' || admins.includes(actor.id) || group.ownerId === actor.id;
        if (!canAct) return;
        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setState((s) => {
          const curMembers = s.groupMembers[groupId] || [];
          if (curMembers.includes(userId)) {
            return {
              ...s,
              groupRequests: {
                ...s.groupRequests,
                [groupId]: ((s.groupRequests || {})[groupId] || []).filter((x) => x !== userId),
              },
            };
          }
          const nextMembers = [...curMembers, userId];
          const convId = `grp_${groupId}`;
          const existingConv = s.conversations.find((c) => c.id === convId || c.groupId === groupId);
          const sysText = actor?.id === userId
            ? `${target.name} joined the group`
            : `${actor?.name || 'Admin'} added ${target.name} to the group`;
          const sysMsg = { id: uid('gm'), from: 'system', text: sysText, time: nowTime, reactions: {} };
          const prevMessages = existingConv?.messages || [];
          const joinedIdx = prevMessages.length;
          const nextConvs = existingConv
            ? s.conversations.map((c) => c.id === existingConv.id
              ? { ...c, participants: nextMembers, messages: [...prevMessages, sysMsg], last: sysText, unreadBy: [...new Set([...(c.unreadBy || []), userId])] }
              : c)
            : [{ id: convId, isGroup: true, groupId, participants: nextMembers, unreadBy: [userId], last: sysText, messages: [sysMsg] }, ...s.conversations];

          const notif = {
            id: uid('n'),
            to: userId,
            type: 'message',
            chatId: convId,
            text: `You were added to "${group.name}". Tap to open group chat.`,
            time: 'Just now',
            read: false,
          };
          const logEntry = actor?.role === 'admin'
            ? [{ id: uid('l'), action: `Added ${target.name} to group "${group.name}"`, actor: actor.name, date: new Date().toLocaleString() }]
            : [];

          return {
            ...s,
            groupMembers: { ...s.groupMembers, [groupId]: nextMembers },
            groupRequests: {
              ...s.groupRequests,
              [groupId]: ((s.groupRequests || {})[groupId] || []).filter((x) => x !== userId),
            },
            groupJoinedAt: {
              ...s.groupJoinedAt,
              [groupId]: { ...((s.groupJoinedAt || {})[groupId] || {}), [userId]: joinedIdx },
            },
            groups: s.groups.map((g) => g.id === groupId ? { ...g, members: nextMembers.length } : g),
            conversations: nextConvs,
            notifications: [notif, ...s.notifications],
            adminLogs: [...logEntry, ...s.adminLogs],
          };
        });
      },
      rejectGroupRequest(groupId, userId) {
        const actor = state.currentUser;
        const target = state.users.find((u) => u.id === userId);
        const group = state.groups.find((g) => g.id === groupId);
        if (!actor || !group) return;
        const admins = group.adminIds || [group.ownerId].filter(Boolean);
        if (actor.role !== 'admin' && !admins.includes(actor.id) && group.ownerId !== actor.id) return;
        setState((s) => {
          const logEntry = actor?.role === 'admin' && target && group
            ? [{ id: uid('l'), action: `Declined ${target.name}'s request for "${group.name}"`, actor: actor.name, date: new Date().toLocaleString() }]
            : [];
          return {
            ...s,
            groupRequests: {
              ...s.groupRequests,
              [groupId]: ((s.groupRequests || {})[groupId] || []).filter((x) => x !== userId),
            },
            adminLogs: [...logEntry, ...s.adminLogs],
          };
        });
      },
      removeGroupMember(groupId, userId) {
        const actor = state.currentUser;
        const target = state.users.find((u) => u.id === userId);
        const group = state.groups.find((g) => g.id === groupId);
        if (!target || !group || !actor) return;
        const admins = group.adminIds || [group.ownerId].filter(Boolean);
        if (actor.role !== 'admin' && !admins.includes(actor.id) && group.ownerId !== actor.id) return;
        if (userId === group.ownerId) return;
        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setState((s) => {
          const nextMembers = (s.groupMembers[groupId] || []).filter((x) => x !== userId);
          const convId = `grp_${groupId}`;
          const existingConv = s.conversations.find((c) => c.id === convId || c.groupId === groupId);
          const sysText = `${target.name} was removed from the group`;
          const sysMsg = { id: uid('gm'), from: 'system', text: sysText, time: nowTime, reactions: {} };
          const nextConvs = existingConv
            ? s.conversations.map((c) => c.id === existingConv.id
              ? { ...c, participants: nextMembers, messages: [...c.messages, sysMsg], last: sysText }
              : c)
            : s.conversations;
          const prevJoined = (s.groupJoinedAt || {})[groupId] || {};
          const nextJoined = Object.fromEntries(Object.entries(prevJoined).filter(([k]) => k !== userId));
          const logEntry = actor?.role === 'admin'
            ? [{ id: uid('l'), action: `Removed ${target.name} from group "${group.name}"`, actor: actor.name, date: new Date().toLocaleString() }]
            : [];
          return {
            ...s,
            groupMembers: { ...s.groupMembers, [groupId]: nextMembers },
            groupJoinedAt: { ...s.groupJoinedAt, [groupId]: nextJoined },
            groups: s.groups.map((g) => {
              if (g.id !== groupId) return g;
              const nextAdmins = (g.adminIds || [g.ownerId].filter(Boolean)).filter((x) => x !== userId);
              return { ...g, members: nextMembers.length, adminIds: nextAdmins };
            }),
            conversations: nextConvs,
            adminLogs: [...logEntry, ...s.adminLogs],
          };
        });
      },
      toggleGroupAdmin(groupId, userId) {
        const actor = state.currentUser;
        const group = state.groups.find((g) => g.id === groupId);
        const target = state.users.find((u) => u.id === userId);
        if (!actor || !group || !target) return;
        const curAdmins = group.adminIds || [group.ownerId].filter(Boolean);
        const canManage = actor.role === 'admin' || curAdmins.includes(actor.id) || group.ownerId === actor.id;
        if (!canManage) return;
        const members = state.groupMembers[groupId] || [];
        if (!members.includes(userId)) return;
        if (userId === group.ownerId) return; // primary creator retains admin rights
        const isAlreadyAdmin = curAdmins.includes(userId);
        if (isAlreadyAdmin && curAdmins.length <= 1) return;
        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const sysText = isAlreadyAdmin
          ? `${actor.name} removed ${target.name} as group admin`
          : `${actor.name} made ${target.name} a group admin`;

        setState((s) => {
          const gObj = s.groups.find((g) => g.id === groupId);
          const adminsNow = gObj?.adminIds || [gObj?.ownerId].filter(Boolean);
          const nextAdmins = isAlreadyAdmin
            ? adminsNow.filter((id) => id !== userId)
            : Array.from(new Set([...adminsNow, userId]));
          const convId = `grp_${groupId}`;
          const existingConv = s.conversations.find((c) => c.id === convId || c.groupId === groupId);
          const sysMsg = { id: uid('gm'), from: 'system', text: sysText, time: nowTime, reactions: {} };
          const nextConvs = existingConv
            ? s.conversations.map((c) => c.id === existingConv.id
              ? { ...c, messages: [...c.messages, sysMsg], last: sysText }
              : c)
            : s.conversations;
          const notifs = !isAlreadyAdmin && userId !== actor.id
            ? [{
                id: uid('n'),
                to: userId,
                type: 'social',
                chatId: convId,
                text: `You are now a group admin of "${group.name}".`,
                time: 'Just now',
                read: false,
              }, ...s.notifications]
            : s.notifications;
          return {
            ...s,
            groups: s.groups.map((g) => g.id === groupId ? { ...g, adminIds: nextAdmins } : g),
            conversations: nextConvs,
            notifications: notifs,
          };
        });
      },
      updateGroupDetails(groupId, patch) {
        const actor = state.currentUser;
        const group = state.groups.find((g) => g.id === groupId);
        if (!actor || !group) return;
        const admins = group.adminIds || [group.ownerId].filter(Boolean);
        if (actor.role !== 'admin' && !admins.includes(actor.id) && group.ownerId !== actor.id) return;
        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const photoChanged = 'photo' in patch && patch.photo !== group.photo;
        const sysText = photoChanged
          ? (patch.photo ? `${actor.name} updated the group profile photo` : `${actor.name} removed the group profile photo`)
          : null;

        setState((s) => {
          const logEntry = actor?.role === 'admin' && group
            ? [{ id: uid('l'), action: `Updated group "${group.name}"`, actor: actor.name, date: new Date().toLocaleString() }]
            : [];
          const convId = `grp_${groupId}`;
          const existingConv = s.conversations.find((c) => c.id === convId || c.groupId === groupId);
          const nextConvs = sysText && existingConv
            ? s.conversations.map((c) => c.id === existingConv.id
              ? {
                  ...c,
                  last: sysText,
                  messages: [...c.messages, { id: uid('gm'), from: 'system', text: sysText, time: nowTime, reactions: {} }],
                }
              : c)
            : s.conversations;
          return {
            ...s,
            groups: s.groups.map((g) => g.id === groupId ? { ...g, ...patch } : g),
            conversations: nextConvs,
            adminLogs: [...logEntry, ...s.adminLogs],
          };
        });
      },

      // follow
      toggleFollow(targetId) {
        const me = state.currentUser?.id;
        if (!me || me === targetId) return;
        setState((s) => {
          const mine = s.follows[me] || [];
          const isFollowing = mine.includes(targetId);
          const nextMine = isFollowing ? mine.filter((x) => x !== targetId) : [...mine, targetId];
          const note = isFollowing ? null : { id: uid('n'), to: me, text: `You started following ${s.users.find(u=>u.id===targetId)?.name || 'a user'}.`, time: 'Just now', read: false, type: 'social' };
          return { ...s, follows: { ...s.follows, [me]: nextMine }, notifications: note ? [note, s.notifications] : s.notifications };
        });
      },

      // chat
      sendMessage(convId, text, replyTo = null) {
        const me = state.currentUser;
        if (!me) return;
        const msg = {
          id: uid('m'),
          from: me.id,
          text,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          reactions: {},
          ...(replyTo ? { replyTo } : {}),
        };
        setState((s) => {
          const conv = s.conversations.find((c) => c.id === convId);
          if (!conv) return s;
          const recipients = (conv.participants || []).filter((id) => id !== me.id);
          const grp = conv.isGroup ? s.groups.find((g) => g.id === conv.groupId) : null;
          const newNotifs = recipients.map((rid) => ({
            id: uid('n'),
            to: rid,
            type: 'message',
            chatId: convId,
            fromName: me.name,
            text: grp
              ? `${me.name} in ${grp.name}: "${text.slice(0, 50)}${text.length > 50 ? '…' : ''}"`
              : `${me.name} sent you a message: "${text.slice(0, 60)}${text.length > 60 ? '…' : ''}"`,
            time: 'Just now',
            read: false,
          }));
          return {
            ...s,
            conversations: s.conversations.map((c) => c.id === convId ? { ...c, messages: [...c.messages, msg], last: grp ? `${me.name.split(' ')[0]}: ${text}` : text, unreadBy: recipients } : c),
            notifications: [...newNotifs, ...s.notifications],
          };
        });
      },
      toggleMessageReaction(convId, msgId, emoji) {
        const meId = state.currentUser?.id;
        if (!meId) return;
        setState((s) => ({
          ...s,
          conversations: s.conversations.map((c) => {
            if (c.id !== convId) return c;
            return {
              ...c,
              messages: (c.messages || []).map((m) => {
                if (m.id !== msgId) return m;
                const reactions = { ...(m.reactions || {}) };
                const list = reactions[emoji] || [];
                const next = list.includes(meId) ? list.filter((x) => x !== meId) : [...list, meId];
                if (next.length > 0) reactions[emoji] = next;
                else delete reactions[emoji];
                return { ...m, reactions };
              }),
            };
          }),
        }));
      },
      deleteMessage(convId, msgId) {
        const meId = state.currentUser?.id;
        if (!meId) return;
        setState((s) => ({
          ...s,
          conversations: s.conversations.map((c) => {
            if (c.id !== convId) return c;
            return {
              ...c,
              messages: (c.messages || []).map((m) => (
                m.id === msgId && m.from === meId
                  ? { ...m, deleted: true, text: 'This message was deleted', reactions: {} }
                  : m
              )),
            };
          }),
        }));
      },
      startConversation(withUser) {
        const me = state.currentUser;
        if (!me) return null;
        const existing = state.conversations.find((c) => (c.participants || []).includes(me.id) && (c.participants || []).includes(withUser.id) && (c.participants || []).length === 2);
        if (existing) return existing.id;
        const conv = { id: uid('ch'), participants: [me.id, withUser.id], last: 'Say hello 👋', unreadBy: [], messages: [] };
        update('conversations', (list) => [conv, ...list]);
        return conv.id;
      },

      // notifications
      markAllRead() {
        const meId = state.currentUser?.id;
        update('notifications', (list) => list.map((n) => (!n.to || n.to === meId) ? { ...n, read: true } : n));
      },
      markRead(id) { update('notifications', (list) => list.map((n) => n.id === id ? { ...n, read: true } : n)); },
      markConversationRead(convId) {
        const meId = state.currentUser?.id;
        if (!meId) return;
        update('conversations', (list) => list.map((c) => c.id === convId ? { ...c, unreadBy: (c.unreadBy || []).filter((id) => id !== meId) } : c));
      },

      // settings / privacy
      updateSettings(patch) { setState((s) => ({ ...s, settings: { ...s.settings, ...patch } })); },
      blockUser(userId) {
        const me = state.currentUser?.id; if (!me) return;
        setState((s) => { const list = s.blocked[me] || []; return { ...s, blocked: { ...s.blocked, [me]: list.includes(userId) ? list : [...list, userId] } }; });
      },
      unblockUser(userId) {
        const me = state.currentUser?.id; if (!me) return;
        setState((s) => ({ ...s, blocked: { ...s.blocked, [me]: (s.blocked[me] || []).filter((x) => x !== userId) } }));
      },
      removeFollower(userId) {
        // remove them from following me (demo: remove me from their follows)
        const me = state.currentUser?.id; if (!me) return;
        setState((s) => { const theirs = (s.follows[userId] || []).filter((x) => x !== me); return { ...s, follows: { ...s.follows, [userId]: theirs } }; });
      },
      reportContent({ type, target }) {
        const reporter = state.currentUser?.name || 'Anonymous';
        update('reports', (list) => [{ id: uid('r'), type, target, reporter, date: new Date().toISOString().slice(0, 10), status: 'open' }, ...list]);
        update('notifications', (n) => [{ id: uid('n'), text: `Your report was submitted: ${target.slice(0, 50)}`, time: 'Just now', read: false, type: 'system' }, ...n]);
      },

      // happiness / activities
      addHappinessEntry({ date, note, mood }) {
        update('happinessEntries', (list) => [{ date, note, mood }, ...list.filter((e) => e.date !== date)]);
        update('timeline', (t) => [{ id: uid('t'), type: 'happiness', text: `Added a happiness note for ${date}`, date, icon: '🌼' }, ...t]);
      },
      completeActivity(activity) {
        update('timeline', (t) => [{ id: uid('t'), type: 'activity', text: `Completed "${activity.title}"`, date: new Date().toISOString().slice(0, 10), icon: '✅' }, ...t]);
        update('notifications', (n) => [{ id: uid('n'), text: `Nice work! You completed "${activity.title}".`, time: 'Just now', read: false, type: 'activity' }, ...n]);
      },
      saveStory(id) { update('savedStories', (list) => list.includes(id) ? list : [...list, id]); },
      unsaveStory(id) { update('savedStories', (list) => list.filter((x) => x !== id)); },

      // admin
      adminUpdateUser(userId, patch) {
        update('users', (list) => list.map((u) => u.id === userId ? { ...u, ...patch } : u));
        update('adminLogs', (l) => [{ id: uid('l'), action: `Updated user ${userId}: ${Object.keys(patch).join(', ')}`, actor: state.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...l]);
      },
      adminAddInvite(code) {
        const inv = { code, createdBy: state.currentUser?.name || 'Admin', createdOn: new Date().toISOString().slice(0, 10), usedBy: '—', status: 'active' };
        update('invites', (list) => [inv, ...list]);
        update('adminLogs', (l) => [{ id: uid('l'), action: `Generated invite code ${code}`, actor: state.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...l]);
      },
      adminRevokeInvite(code) {
        update('invites', (list) => list.map((i) => i.code === code ? { ...i, status: 'revoked' } : i));
        update('adminLogs', (l) => [{ id: uid('l'), action: `Revoked invite code ${code}`, actor: state.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...l]);
      },
      adminSaveCurated(story) {
        setState((s) => {
          const exists = s.curatedStories.find((c) => c.id === story.id);
          const next = exists ? s.curatedStories.map((c) => c.id === story.id ? { ...c, ...story } : c) : [{ ...story, id: uid('c') }, ...s.curatedStories];
          return { ...s, curatedStories: next, adminLogs: [{ id: uid('l'), action: `${exists ? 'Updated' : 'Published'} curated story "${story.title}"`, actor: s.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...s.adminLogs] };
        });
      },
      adminDeleteCurated(id) {
        setState((s) => ({ ...s, curatedStories: s.curatedStories.filter((c) => c.id !== id), adminLogs: [{ id: uid('l'), action: `Deleted curated story ${id}`, actor: s.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...s.adminLogs] }));
      },
      adminUpdateReport(id, status) {
        update('reports', (list) => list.map((r) => r.id === id ? { ...r, status } : r));
        update('adminLogs', (l) => [{ id: uid('l'), action: `Marked report ${id} as ${status}`, actor: state.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...l]);
      },
      adminBroadcast(message) {
        update('notifications', (n) => [{ id: uid('n'), text: `[Broadcast] ${message}`, time: 'Just now', read: false, type: 'broadcast' }, ...n]);
        update('adminLogs', (l) => [{ id: uid('l'), action: `Sent broadcast: "${message.slice(0, 60)}"`, actor: state.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...l]);
      },
      adminAddCampaign(c) {
        update('campaigns', (list) => [{ ...c, id: uid('cam') }, ...list]);
        update('adminLogs', (l) => [{ id: uid('l'), action: `Added campaign "${c.title}"`, actor: state.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...l]);
      },
      adminRemoveCampaign(id) {
        update('campaigns', (list) => list.filter((c) => c.id !== id));
        update('adminLogs', (l) => [{ id: uid('l'), action: `Removed campaign ${id}`, actor: state.currentUser?.name || 'Admin', date: new Date().toLocaleString() }, ...l]);
      },
      resetDemo() {
        localStorage.removeItem(STORAGE_KEY);
        setState(initial);
      },
    };
  }, [state]);

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
