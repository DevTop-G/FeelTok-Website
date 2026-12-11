import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HI_SIX } from '../data/seed';
import SearchIcon from '../components/SearchIcon';
import Avatar from '../components/Avatar';

export default function Explore() {
  const { state, toggleFollow, startConversation, toggleGroupMembership, requestJoinGroup, reportContent } = useApp();
  const me = state.currentUser;
  const navigate = useNavigate();
  const [tab, setTab] = useState('people');
  const [q, setQ] = useState('');

  const people = useMemo(() => {
    const term = q.toLowerCase();
    return state.users.filter((u) => u.role !== 'admin' && u.id !== me?.id && (!term || u.name.toLowerCase().includes(term) || (u.bio || '').toLowerCase().includes(term)));
  }, [state.users, q, me]);

  const groups = useMemo(() => {
    const term = q.toLowerCase();
    return state.groups.filter((g) => !term || g.name.toLowerCase().includes(term) || g.description.toLowerCase().includes(term));
  }, [state.groups, q]);

  const stories = useMemo(() => {
    const term = q.toLowerCase();
    return state.curatedStories.filter((s) => s.status === 'published' && (!term || s.title.toLowerCase().includes(term) || s.body.toLowerCase().includes(term) || s.category.toLowerCase().includes(term)));
  }, [state.curatedStories, q]);

  const activities = useMemo(() => {
    const term = q.toLowerCase();
    // simple curated activity suggestions as discoverable items
    const list = [
      { id: 'd1', title: 'Gratitude journaling circle', desc: 'A weekly prompt to notice the good.', category: 'gratitude' },
      { id: 'd2', title: 'Mindful breathing session', desc: 'A short guided pause for busy days.', category: 'mindfulness' },
      { id: 'd3', title: 'Write a thank-you note', desc: 'Send appreciation to someone who helped you.', category: 'thankyou' },
      { id: 'd4', title: 'Acts of appreciation', desc: 'Spot and celebrate effort around you.', category: 'appreciation' },
    ];
    return list.filter((a) => !term || a.title.toLowerCase().includes(term) || a.desc.toLowerCase().includes(term));
  }, [q]);

  const myFollows = state.follows[me?.id] || [];

  const handleMessage = (person) => {
    const id = startConversation(person);
    if (id) navigate('/app/chat', { state: { chatId: id } });
  };

  const handleReportUser = (person) => {
    const reason = window.prompt(`Report ${person.name}. What's the issue?`);
    if (reason) { reportContent({ type: 'Profile', target: `${person.name} — ${reason}` }); alert('Report submitted. Thank you for keeping FeelTok safe.'); }
  };

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Search & discovery</span>
        <h1>Explore FeelTok</h1>
        <p>Find people, groups, curated stories, and activities that resonate with you.</p>
      </div>

      <div className="card panel" style={{ marginBottom: 24 }}>
        <div className="search-bar">
          <div className="search-input-field">
            <SearchIcon size={17} className="search-input-icon" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for people, groups, stories, or activities..." aria-label="Search" />
          </div>
        </div>
        <div className="tabs">
          {['people', 'groups', 'stories', 'activities'].map((t) => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>
          ))}
        </div>

        {tab === 'people' && (
          <div>
            {people.length === 0 && <div className="empty"><p>No people found.</p></div>}
            {people.map((p) => {
              const following = myFollows.includes(p.id);
              return (
                <div className="user-row" key={p.id}>
                  <Avatar src={p.photo} alt={p.name} fallback={p.avatar} color={p.color} size="lg" />
                  <div className="user-row-info">
                    <div className="user-row-name">{p.name}</div>
                    <div className="user-row-bio">{p.bio || p.location || 'FeelTok member'}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button className={`btn btn-sm ${following ? 'btn-outline' : 'btn-primary'}`} onClick={() => toggleFollow(p.id)}>{following ? 'Following' : 'Follow'}</button>
                    <button className="btn btn-outline btn-sm" onClick={() => handleMessage(p)}>Message</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleReportUser(p)}>Report</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'groups' && (
          <div className="grid-2" style={{ marginTop: 8 }}>
            {groups.map((g) => {
              const h = HI_SIX.find((x) => x.key === g.category);
              const isMember = (state.groupMembers[g.id] || []).includes(me?.id);
              const isPending = (state.groupRequests?.[g.id] || []).includes(me?.id);
              const isPrivate = g.privacy === 'private';
              const openGroupChat = () => navigate('/app/chat', { state: { chatId: `grp_${g.id}` } });
              return (
                <div className="card group-card" key={g.id}>
                  <div className="group-top">
                    <div className={`group-icon ${g.photo ? 'has-photo' : ''}`} style={{ background: h?.soft || '#F7F2EF', color: h?.color }}>
                      {g.photo ? <img src={g.photo} alt={g.name} className="avatar-img" /> : (h?.icon || '◍')}
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className="pill">{g.privacy}</span>
                      <span className="pill">{g.members} members</span>
                    </div>
                  </div>
                  <div>
                    <h3 style={{ marginBottom: 6 }}>{g.name}</h3>
                    <p>{g.description}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button className="btn btn-primary btn-sm" onClick={openGroupChat}>Open chat</button>
                    {isMember ? (
                      <button className="btn btn-outline btn-sm" onClick={() => toggleGroupMembership(g.id)}>Leave</button>
                    ) : isPrivate ? (
                      <button className="btn btn-outline btn-sm" onClick={() => requestJoinGroup(g.id)}>
                        {isPending ? 'Pending · Cancel' : 'Request to join'}
                      </button>
                    ) : (
                      <button className="btn btn-outline btn-sm" onClick={() => toggleGroupMembership(g.id)}>Join</button>
                    )}
                  </div>
                </div>
              );
            })}
            {groups.length === 0 && <div className="empty"><p>No groups match your search.</p></div>}
          </div>
        )}

        {tab === 'stories' && (
          <div>
            {stories.map((s) => {
              const h = HI_SIX.find((x) => x.key === s.category);
              return (
                <div key={s.id} style={{ padding: '18px 0', borderBottom: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                    <span className="pill" style={{ background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.icon} {h?.label}</span>
                    <span className="small muted">Curated story</span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{s.title}</h3>
                  <p className="muted" style={{ lineHeight: 1.75 }}>{s.body}</p>
                </div>
              );
            })}
            {stories.length === 0 && <div className="empty"><p>No stories match your search.</p></div>}
          </div>
        )}

        {tab === 'activities' && (
          <div className="grid-2" style={{ marginTop: 8 }}>
            {activities.map((a) => {
              const h = HI_SIX.find((x) => x.key === a.category);
              return (
                <div className="card panel" key={a.id}>
                  <div className="stat-icon" style={{ background: h?.soft, color: h?.color }}>{h?.icon}</div>
                  <h3 style={{ marginBottom: 6 }}>{a.title}</h3>
                  <p className="muted small" style={{ lineHeight: 1.7 }}>{a.desc}</p>
                  <span className="pill" style={{ marginTop: 12, background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
