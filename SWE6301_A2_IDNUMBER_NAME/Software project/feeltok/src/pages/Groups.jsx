import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HI_SIX } from '../data/seed';
import Avatar from '../components/Avatar';
import { readImageAsDataUrl } from '../utils/imageUpload';

export default function Groups() {
  const { state, toggleGroupMembership, requestJoinGroup, createGroup } = useApp();
  const navigate = useNavigate();
  const me = state.currentUser?.id;
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', category: 'gratitude', privacy: 'public', photo: null });
  const [filter, setFilter] = useState('all');

  const groups = state.groups.filter((g) => filter === 'all' || (filter === 'mine' ? (state.groupMembers[g.id] || []).includes(me) : g.category === filter));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    createGroup(form);
    setForm({ name: '', description: '', category: 'gratitude', privacy: 'public', photo: null });
    setShowForm(false);
  };

  const openGroupChat = (groupId) => {
    navigate('/app/chat', { state: { chatId: `grp_${groupId}` } });
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow">Groups & communities</span>
          <h1>Find your circle</h1>
          <p>Join public circles instantly or request access to private groups. Click any group to open it in Messages.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>{showForm ? 'Close' : 'Create a group'}</button>
      </div>

      {showForm && (
        <div className="card panel" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Create a new group</h3>
          <form onSubmit={submit} className="grid-2">
            <div className="field">
              <label htmlFor="gname">Group name</label>
              <input id="gname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Morning Gratitude" required />
            </div>
            <div className="field">
              <label htmlFor="gcat">Category</label>
              <select id="gcat" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {HI_SIX.map((h) => <option key={h.key} value={h.key}>{h.label}</option>)}
                <option value="general">General</option>
              </select>
            </div>
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="gdesc">Description</label>
              <textarea id="gdesc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What is this group about?" />
            </div>
            <div className="field">
              <label htmlFor="gpriv">Privacy</label>
              <select id="gpriv" value={form.privacy} onChange={(e) => setForm({ ...form, privacy: e.target.value })}>
                <option value="public">Public (anyone can join)</option>
                <option value="private">Private (admin approval required)</option>
              </select>
            </div>
            <div className="field">
              <label>Group photo (optional)</label>
              <div className="photo-picker-row">
                <Avatar src={form.photo} alt={form.name || 'Group'} fallback="◍" color="#34103B" />
                <label className="btn btn-outline btn-sm" style={{ marginBottom: 0, cursor: 'pointer' }}>
                  {form.photo ? 'Change photo' : 'Upload photo'}
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (!file) return;
                      try {
                        const dataUrl = await readImageAsDataUrl(file);
                        setForm((prev) => ({ ...prev, photo: dataUrl }));
                      } catch {
                        // ignore invalid file
                      }
                    }}
                  />
                </label>
                {form.photo && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setForm((prev) => ({ ...prev, photo: null }))}>
                    Remove
                  </button>
                )}
              </div>
            </div>
            <div className="field" style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">Create group</button>
            </div>
          </form>
        </div>
      )}

      <div className="chip-row" style={{ marginBottom: 20 }}>
        <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All groups</button>
        <button className={`chip ${filter === 'mine' ? 'active' : ''}`} onClick={() => setFilter('mine')}>My groups</button>
        {HI_SIX.map((h) => <button key={h.key} className={`chip ${filter === h.key ? 'active' : ''}`} onClick={() => setFilter(h.key)}>{h.label}</button>)}
      </div>

      <div className="grid-3">
        {groups.map((g) => {
          const h = HI_SIX.find((x) => x.key === g.category);
          const membersList = state.groupMembers[g.id] || [];
          const isMember = membersList.includes(me);
          const isGroupAdmin = (g.adminIds || [g.ownerId].filter(Boolean)).includes(me) || g.ownerId === me;
          const pendingList = (state.groupRequests || {})[g.id] || [];
          const isRequested = pendingList.includes(me);

          return (
            <div
              className="card group-card"
              key={g.id}
              onClick={() => openGroupChat(g.id)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGroupChat(g.id); } }}
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
            >
              <div className="group-top">
                <div className={`group-icon ${g.photo ? 'has-photo' : ''}`} style={{ background: h?.soft || '#F7F2EF', color: h?.color }}>
                  {g.photo ? <img src={g.photo} alt={g.name} className="avatar-img" /> : (h?.icon || '◍')}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  {isGroupAdmin && pendingList.length > 0 && (
                    <span className="pill pill-coral">{pendingList.length} pending</span>
                  )}
                  <span className={`status ${g.privacy === 'public' ? 'active' : 'reviewing'}`}>{g.privacy}</span>
                </div>
              </div>
              <div>
                <h3 style={{ marginBottom: 6 }}>{g.name}</h3>
                <p>{g.description}</p>
              </div>
              <div className="group-meta">
                <span>👥 {g.members} members</span>
                {h && <span className="pill" style={{ background: h.soft, color: h.color, borderColor: 'transparent' }}>{h.label}</span>}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }} onClick={(e) => e.stopPropagation()}>
                {isMember ? (
                  <>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => openGroupChat(g.id)}>
                      Open group chat
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => toggleGroupMembership(g.id)}>
                      Leave
                    </button>
                  </>
                ) : g.privacy === 'public' ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      toggleGroupMembership(g.id);
                      openGroupChat(g.id);
                    }}
                  >
                    Join & open chat
                  </button>
                ) : (
                  <button
                    type="button"
                    className={`btn btn-sm ${isRequested ? 'btn-outline' : 'btn-primary'}`}
                    onClick={() => requestJoinGroup(g.id)}
                  >
                    {isRequested ? 'Pending approval · Cancel' : 'Request to join'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {groups.length === 0 && <div className="card empty" style={{ marginTop: 8 }}><div className="empty-icon">◍</div><p>No groups found for this filter.</p></div>}
    </div>
  );
}
