// Seed data for the FeelTok prototype (SWE6301 A2)

export const HI_SIX = [
  { key: 'love', label: 'Love', color: '#641E71', soft: '#F3ECF5', icon: '♥', desc: 'Warmth, care, and connection.' },
  { key: 'gratitude', label: 'Gratitude', color: '#467D56', soft: '#EAF5EE', icon: '✦', desc: 'Appreciating the good around you.' },
  { key: 'apology', label: 'Apology', color: '#654F86', soft: '#F0ECF8', icon: '❋', desc: 'Healing through honest repair.' },
  { key: 'appreciation', label: 'Appreciation', color: '#B58318', soft: '#FBF5E4', icon: '★', desc: 'Noticing and valuing others.' },
  { key: 'mindfulness', label: 'Mindfulness', color: '#3F6F8C', soft: '#E8F4FA', icon: '◌', desc: 'Being present in the moment.' },
  { key: 'thankyou', label: 'Thank You', color: '#944D6B', soft: '#FCEEF2', icon: '☀', desc: 'Expressing thanks, big or small.' },
];

export const EMOTIONS = [
  { id: 'happy', label: 'Happy', emoji: '😊', category: 'love' },
  { id: 'grateful', label: 'Grateful', emoji: '🙏', category: 'gratitude' },
  { id: 'calm', label: 'Calm', emoji: '😌', category: 'mindfulness' },
  { id: 'loved', label: 'Loved', emoji: '🥰', category: 'love' },
  { id: 'hopeful', label: 'Hopeful', emoji: '🌱', category: 'gratitude' },
  { id: 'reflective', label: 'Reflective', emoji: '🤔', category: 'mindfulness' },
  { id: 'sorry', label: 'Sorry', emoji: '💜', category: 'apology' },
  { id: 'proud', label: 'Proud', emoji: '🌟', category: 'appreciation' },
  { id: 'anxious', label: 'Anxious', emoji: '😟', category: 'mindfulness' },
  { id: 'tired', label: 'Tired', emoji: '😴', category: 'mindfulness' },
  { id: 'joyful', label: 'Joyful', emoji: '😄', category: 'love' },
  { id: 'thankful', label: 'Thankful', emoji: '💛', category: 'thankyou' },
];

export const ACTIVITIES = [
  { id: 'a1', title: 'Write a gratitude note', category: 'gratitude', duration: '5 min', desc: 'Write down three things you appreciate about someone close to you.' },
  { id: 'a2', title: 'Mindful breathing', category: 'mindfulness', duration: '3 min', desc: 'Take 10 slow breaths. Inhale calm, exhale tension.' },
  { id: 'a3', title: 'Send a kind message', category: 'love', duration: '2 min', desc: 'Send a heartfelt message to someone you care about today.' },
  { id: 'a4', title: 'Apology reflection', category: 'apology', duration: '5 min', desc: 'Reflect on a moment you wish to repair and write a gentle apology.' },
  { id: 'a5', title: 'Appreciate a colleague', category: 'appreciation', duration: '3 min', desc: 'Acknowledge someone’s effort at work or study with a sincere compliment.' },
  { id: 'a6', title: 'Say thank you', category: 'thankyou', duration: '2 min', desc: 'Thank someone who made your day a little easier.' },
  { id: 'a7', title: 'Joy playlist', category: 'love', duration: '10 min', desc: 'Listen to three songs that lift your mood and note how you feel.' },
  { id: 'a8', title: 'Evening reflection', category: 'mindfulness', duration: '5 min', desc: 'Note one positive moment from today and one thing you learned.' },
];

export const seedUsers = [
  { id: 'u1', name: 'Amina Perera', email: 'amina@feeltok.com', role: 'user', avatar: 'AP', color: '#641E71', bio: 'Believer in small kindnesses and slow mornings.', location: 'Colombo', joined: '2026-09-01', status: 'active', inviteCode: 'FTK-AMINA' },
  { id: 'u2', name: 'Ravi Fernando', email: 'ravi@feeltok.com', role: 'user', avatar: 'RF', color: '#7FAE8A', bio: 'Teacher, dad, and gratitude journal fan.', location: 'Kandy', joined: '2026-09-03', status: 'active', inviteCode: 'FTK-RAVI1' },
  { id: 'u3', name: 'Maya Jayasinghe', email: 'maya@feeltok.com', role: 'user', avatar: 'MJ', color: '#8E7AA8', bio: 'Finding calm through mindfulness and art.', location: 'Galle', joined: '2026-09-10', status: 'active', inviteCode: 'FTK-MAYA1' },
  { id: 'u4', name: 'Daniel Silva', email: 'daniel@feeltok.com', role: 'user', avatar: 'DS', color: '#7A9FB5', bio: 'Here to reconnect with friends and family.', location: 'Negombo', joined: '2026-09-15', status: 'active', inviteCode: 'FTK-DAN01' },
  { id: 'admin1', name: 'FeelTok Admin', email: 'admin@feeltok.com', role: 'admin', avatar: 'FA', color: '#2C2436', bio: 'Platform administrator.', location: 'HQ', joined: '2026-08-01', status: 'active', inviteCode: 'FTK-ADMIN' },
];

export const seedStories = [
  { id: 's1', authorId: 'u2', author: 'Ravi Fernando', avatar: 'RF', color: '#7FAE8A', category: 'gratitude', title: 'A note from my student', body: 'Today a student left a sticky note on my desk saying "thank you for believing in me." It reminded me how small gestures can carry so much weight.', likes: 24, likedBy: ['u1', 'u3'], time: '2h ago', date: '2026-12-08', visibility: 'public' },
  { id: 's2', authorId: 'u1', author: 'Amina Perera', avatar: 'AP', color: '#641E71', category: 'love', title: 'Sunday lunch with Amma', body: 'We cooked together after months of busy schedules. No phones, just stories and laughter. My heart feels full.', likes: 42, likedBy: ['u2', 'u3', 'u4'], time: '5h ago', date: '2026-12-08', visibility: 'followers' },
  { id: 's3', authorId: 'u3', author: 'Maya Jayasinghe', avatar: 'MJ', color: '#8E7AA8', category: 'mindfulness', title: 'Five minutes of quiet', body: 'I sat by the window and just breathed. The world did not stop, but I felt steady again. Mindfulness is a gift I keep unwrapping.', likes: 18, likedBy: ['u1'], time: 'Yesterday', date: '2026-12-07', visibility: 'public' },
  { id: 's4', authorId: 'u4', author: 'Daniel Silva', avatar: 'DS', color: '#7A9FB5', category: 'apology', title: 'Making it right', body: 'I finally apologised to a friend I had hurt with careless words. It was uncomfortable, but honest. We are rebuilding.', likes: 31, likedBy: ['u1', 'u2'], time: '2 days ago', date: '2026-12-06', visibility: 'public' },
];

export const seedCuratedStories = [
  { id: 'c1', category: 'love', title: 'The power of showing up', body: 'Love is often found in the quiet act of being there — a call, a visit, a shared meal. It is presence over perfection.', status: 'published', author: 'FeelTok Editorial' },
  { id: 'c2', category: 'gratitude', title: 'Small thanks, big impact', body: 'A simple thank you can transform an ordinary day. Gratitude reminds us that we are supported in ways we sometimes forget.', status: 'published', author: 'FeelTok Editorial' },
  { id: 'c3', category: 'mindfulness', title: 'Pause before you rush', body: 'A mindful pause creates space between feeling and reaction. In that space, we find kindness for ourselves and others.', status: 'published', author: 'FeelTok Editorial' },
  { id: 'c4', category: 'apology', title: 'The courage to say sorry', body: 'An honest apology does not erase the past, but it opens a door to healing. Repair is a brave form of love.', status: 'published', author: 'FeelTok Editorial' },
];

export const seedGroups = [
  { id: 'g1', name: 'Gratitude Circle', description: 'A daily space to share what we are thankful for.', members: 128, category: 'gratitude', privacy: 'public', ownerId: 'u2', adminIds: ['u2'], photo: null, status: 'active' },
  { id: 'g2', name: 'Mindful Mornings', description: 'Gentle morning check-ins and mindfulness prompts.', members: 86, category: 'mindfulness', privacy: 'public', ownerId: 'u3', adminIds: ['u3'], photo: null, status: 'active' },
  { id: 'g3', name: 'Family Bonds', description: 'Stories and ideas for nurturing family relationships.', members: 64, category: 'love', privacy: 'private', ownerId: 'u1', adminIds: ['u1'], photo: null, status: 'active' },
  { id: 'g4', name: 'Kindness at Work', description: 'Appreciation and support for colleagues and teams.', members: 52, category: 'appreciation', privacy: 'public', ownerId: 'u4', adminIds: ['u4'], photo: null, status: 'active' },
];

export const seedCampaigns = [
  { id: 'cam1', title: 'Meals for Colombo Families', org: 'Community Care LK', goal: 500000, raised: 325000, desc: 'Providing warm meals to families in need across Colombo.', link: 'https://example.org/meals', image: '🍲' },
  { id: 'cam2', title: 'School Supplies Drive', org: 'Bright Futures', goal: 250000, raised: 180000, desc: 'Helping children start the school year with the supplies they deserve.', link: 'https://example.org/supplies', image: '🎒' },
  { id: 'cam3', title: 'Elder Care Visits', org: 'Spread Smiles Foundation', goal: 150000, raised: 94000, desc: 'Funding companionship visits and care packs for elders living alone.', link: 'https://example.org/elders', image: '🤝' },
];

export const seedInvites = [
  { code: 'FTK-AMINA', createdBy: 'Amina Perera', createdOn: '2026-09-01', usedBy: '—', status: 'active' },
  { code: 'FTK-RAVI1', createdBy: 'Ravi Fernando', createdOn: '2026-09-03', usedBy: 'Maya Jayasinghe', status: 'used' },
  { code: 'FTK-JOIN2', createdBy: 'Maya Jayasinghe', createdOn: '2026-10-12', usedBy: '—', status: 'active' },
  { code: 'FTK-HELLO', createdBy: 'Admin', createdOn: '2026-11-01', usedBy: '—', status: 'revoked' },
];

export const seedNotifications = [
  { id: 'n1', to: 'u1', text: 'Ravi Fernando liked your story "Sunday lunch with Amma".', time: '10 min ago', read: false, type: 'social' },
  { id: 'n2', to: 'u1', text: 'Daily check-in reminder: How are you feeling today?', time: '1h ago', read: false, type: 'reminder' },
  { id: 'n3', to: 'u1', text: 'New curated story: "The courage to say sorry" is live.', time: '3h ago', read: true, type: 'content' },
  { id: 'n4', to: 'u1', text: 'Maya Jayasinghe started following you.', time: 'Yesterday', read: true, type: 'social' },
  { id: 'n5', to: 'u2', text: 'Amina Perera sent you a message: "Thank you Ravi, that means a lot 😊"', time: '09:12', read: false, type: 'message', chatId: 'ch1', fromName: 'Amina Perera' },
  { id: 'n6', to: 'u3', text: 'Amina Perera sent you a message: "Yes! I will be there."', time: 'Yesterday', read: false, type: 'message', chatId: 'ch2', fromName: 'Amina Perera' },
];

export const seedConversations = [
  { id: 'ch1', participants: ['u1', 'u2'], last: 'That gratitude note idea was lovely!', unreadBy: ['u1'],
    messages: [
      { id: 'm1', from: 'u2', text: 'Hey Amina! Loved your story today.', time: '09:10', reactions: {} },
      { id: 'm2', from: 'u1', text: 'Thank you Ravi, that means a lot 😊', time: '09:12', reactions: { '❤️': ['u2'] } },
      { id: 'm3', from: 'u2', text: 'That gratitude note idea was lovely!', time: '09:15', reactions: {} },
    ] },
  { id: 'ch2', participants: ['u1', 'u3'], last: 'See you in Mindful Mornings!', unreadBy: [],
    messages: [
      { id: 'm4', from: 'u3', text: 'Are you joining the group check-in tomorrow?', time: 'Yesterday', reactions: {} },
      { id: 'm5', from: 'u1', text: 'Yes! I will be there.', time: 'Yesterday', reactions: {} },
      { id: 'm6', from: 'u3', text: 'See you in Mindful Mornings!', time: 'Yesterday', reactions: { '✨': ['u1'] } },
    ] },
  { id: 'grp_g1', isGroup: true, groupId: 'g1', participants: ['u1', 'u2', 'u3'], last: 'Grateful for quiet morning tea today.', unreadBy: [],
    messages: [
      { id: 'gm1', from: 'system', text: 'Ravi Fernando created group "Gratitude Circle"', time: 'Yesterday', reactions: {} },
      { id: 'gm2', from: 'u2', text: 'Welcome everyone! What is one small thing you feel grateful for today?', time: '08:30', reactions: { '🙏': ['u1', 'u3'] } },
      { id: 'gm3', from: 'u1', text: 'Grateful for quiet morning tea today.', time: '08:42', reactions: { '❤️': ['u2'] } },
    ] },
  { id: 'grp_g2', isGroup: true, groupId: 'g2', participants: ['u1', 'u3'], last: 'Take 5 slow breaths before starting work.', unreadBy: [],
    messages: [
      { id: 'gm4', from: 'system', text: 'Maya Jayasinghe created group "Mindful Mornings"', time: 'Yesterday', reactions: {} },
      { id: 'gm5', from: 'u3', text: 'Take 5 slow breaths before starting work.', time: '07:50', reactions: { '✨': ['u1'] } },
    ] },
  { id: 'grp_g3', isGroup: true, groupId: 'g3', participants: ['u1'], last: 'A private space for our close family circle.', unreadBy: [],
    messages: [
      { id: 'gm6', from: 'system', text: 'Amina Perera created private group "Family Bonds"', time: '2 days ago', reactions: {} },
      { id: 'gm7', from: 'u1', text: 'A private space for our close family circle.', time: '2 days ago', reactions: {} },
    ] },
  { id: 'grp_g4', isGroup: true, groupId: 'g4', participants: ['u2', 'u4'], last: 'Shoutout to everyone supporting each other this week!', unreadBy: [],
    messages: [
      { id: 'gm8', from: 'system', text: 'Daniel Silva created group "Kindness at Work"', time: '2 days ago', reactions: {} },
      { id: 'gm9', from: 'u4', text: 'Shoutout to everyone supporting each other this week!', time: '11:20', reactions: { '👏': ['u2'] } },
    ] },
];

export const seedReports = [
  { id: 'r1', type: 'Story', target: 'Inappropriate comment on story #s2', reporter: 'Daniel Silva', date: '2026-12-06', status: 'open' },
  { id: 'r2', type: 'Profile', target: 'Fake profile impersonation', reporter: 'Maya Jayasinghe', date: '2026-12-05', status: 'reviewing' },
  { id: 'r3', type: 'Group', target: 'Spam posts in "Kindness at Work"', reporter: 'Ravi Fernando', date: '2026-12-04', status: 'resolved' },
];

export const seedAdminLogs = [
  { id: 'l1', action: 'Published curated story "The courage to say sorry"', actor: 'FeelTok Admin', date: '2026-12-07 14:20' },
  { id: 'l2', action: 'Revoked invite code FTK-HELLO', actor: 'FeelTok Admin', date: '2026-12-06 09:05' },
  { id: 'l3', action: 'Suspended user account (spam report)', actor: 'FeelTok Admin', date: '2026-12-05 16:42' },
  { id: 'l4', action: 'Sent broadcast notification: "New mindfulness activities added"', actor: 'FeelTok Admin', date: '2026-12-04 10:00' },
];

export const seedCheckins = [
  { id: 'ck1', date: '2026-12-08', emotion: 'grateful', note: 'Felt supported by my team today.', visibility: 'private' },
  { id: 'ck2', date: '2026-12-07', emotion: 'calm', note: 'Took a quiet walk after lunch.', visibility: 'friends' },
  { id: 'ck3', date: '2026-12-06', emotion: 'happy', note: 'Had a great call with family.', visibility: 'private' },
  { id: 'ck4', date: '2026-12-05', emotion: 'anxious', note: 'Deadline pressure, but managed.', visibility: 'private' },
  { id: 'ck5', date: '2026-12-04', emotion: 'loved', note: 'Friend sent a kind message.', visibility: 'friends' },
  { id: 'ck6', date: '2026-12-03', emotion: 'thankful', note: 'Grateful for a mentor’s advice.', visibility: 'private' },
  { id: 'ck7', date: '2026-12-02', emotion: 'reflective', note: 'Thinking about how to be more present.', visibility: 'private' },
];
