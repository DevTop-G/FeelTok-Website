import { useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import EmotionIcon from '../components/EmotionIcon';
import Avatar from '../components/Avatar';
import { readImageAsDataUrl } from '../utils/imageUpload';
import { EMOTIONS, HI_SIX } from '../data/seed';

export default function Profile() {
  const { state, updateProfile, updateSettings, blockUser, unblockUser, removeFollower, toggleFollow, resetDemo, reportContent } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const me = state.currentUser;
  const [tab, setTab] = useState('timeline');
  const [editState, setEditState] = useState({ locationKey: location.key, open: Boolean(location.state?.edit) });
  const editing = editState.locationKey === location.key
    ? editState.open
    : Boolean(location.state?.edit);
  const setEditing = (updater) => {
    setEditState((prev) => {
      const current = prev.locationKey === location.key ? prev.open : Boolean(location.state?.edit);
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { locationKey: location.key, open: next };
    });
  };
  const [form, setForm] = useState({ name: me?.name || '', bio: me?.bio || '', location: me?.location || '', photo: me?.photo || null });
  const [msg, setMsg] = useState('');
  const [photoErr, setPhotoErr] = useState('');
  const heroFileRef = useRef(null);

  const followers = useMemo(() => {
    // people who follow me
    return state.users.filter((u) => (state.follows[u.id] || []).includes(me?.id));
  }, [state.users, state.follows, me]);
  const following = useMemo(() => {
    const ids = state.follows[me?.id] || [];
    return state.users.filter((u) => ids.includes(u.id));
  }, [state.users, state.follows, me]);
  const myStories = state.stories.filter((s) => s.authorId === me?.id);
  const blocked = (state.blocked[me?.id] || []).map((id) => state.users.find((u) => u.id === id)).filter(Boolean);

  const checkinCount = state.checkins.length;
  const moodCounts = useMemo(() => {
    const counts = {};
    state.checkins.forEach((c) => { counts[c.emotion] = (counts[c.emotion] || 0) + 1; });
    return Object.entries(counts).map(([emotion, count]) => ({ emotion, count, meta: EMOTIONS.find(e => e.id === emotion) })).sort((a,b)=>b.count-a.count);
  }, [state.checkins]);

  const saveProfile = (e) => {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
    setMsg('Profile updated.');
    setTimeout(() => setMsg(''), 2000);
  };

  const handlePhotoUpload = async (file, applyImmediately = false) => {
    if (!file) return;
    setPhotoErr('');
    try {
      const dataUrl = await readImageAsDataUrl(file);
      if (applyImmediately) {
        updateProfile({ photo: dataUrl });
        setForm((prev) => ({ ...prev, photo: dataUrl }));
        setMsg('Profile photo updated.');
        setTimeout(() => setMsg(''), 2000);
      } else {
        setForm((prev) => ({ ...prev, photo: dataUrl }));
      }
    } catch (err) {
      setPhotoErr(err.message || 'Could not upload photo.');
    }
  };

  const handleDeactivate = () => {
    if (window.confirm('Deactivate your account for this demo session? You will be logged out.')) {
      resetDemo();
      navigate('/');
    }
  };
  const handleDelete = () => {
    if (window.confirm('Permanently delete your demo account data? This resets the prototype.')) {
      resetDemo();
      navigate('/');
    }
  };

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Your profile</span>
        <h1>My FeelTok</h1>
        <p>Your story-based profile, timeline, connections, and personal insights.</p>
      </div>

      {msg && <div className="auth-success" style={{ marginBottom: 16 }}>{msg}</div>}
      {photoErr && <div className="auth-error" style={{ marginBottom: 16 }}>{photoErr}</div>}

      <div className="card profile-hero">
        <div className="profile-photo-wrap">
          <div
            role="button"
            tabIndex={0}
            title="Click to upload profile photo"
            onClick={() => heroFileRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                heroFileRef.current?.click();
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <Avatar
              src={me?.photo}
              alt={me?.name}
              fallback={me?.avatar}
              color={me?.color}
              size="lg"
              style={{ width: 88, height: 88, fontSize: '1.6rem' }}
            />
          </div>
          <input
            ref={heroFileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => {
              handlePhotoUpload(e.target.files?.[0], true);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            className="photo-edit-chip"
            onClick={() => heroFileRef.current?.click()}
            title="Upload profile photo"
          >
            {me?.photo ? 'Edit photo' : 'Add photo'}
          </button>
        </div>
        <div className="profile-hero-info">
          <h2>{me?.name}</h2>
          <p className="muted">{me?.bio || 'No bio yet. Tell your story.'}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            <span className="pill pill-coral">Invite code: {me?.inviteCode}</span>
            {me?.location && <span className="pill">📍 {me.location}</span>}
            <span className="pill">Joined {me?.joined}</span>
          </div>
          <div className="profile-stats">
            <div className="profile-stat"><strong>{followers.length}</strong><span>Followers</span></div>
            <div className="profile-stat"><strong>{following.length}</strong><span>Following</span></div>
            <div className="profile-stat"><strong>{myStories.length}</strong><span>Stories</span></div>
            <div className="profile-stat"><strong>{checkinCount}</strong><span>Check-ins</span></div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="btn btn-outline"
            onClick={() => {
              setEditing((v) => !v);
              setForm({ name: me?.name || '', bio: me?.bio || '', location: me?.location || '', photo: me?.photo || null });
            }}
          >
            {editing ? 'Cancel' : 'Edit profile'}
          </button>
        </div>
      </div>

      {editing && (
        <div className="card panel" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Edit profile</h3>
          <form onSubmit={saveProfile} className="grid-2">
            <div className="field">
              <label>Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label>Location</label>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City" />
            </div>
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label>Your story / bio</label>
              <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Share what brings you to FeelTok..." />
            </div>
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label>Profile photo</label>
              <div className="photo-picker-row">
                <Avatar src={form.photo} alt={form.name || me?.name} fallback={me?.avatar} color={me?.color} size="lg" />
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <label className="btn btn-outline btn-sm" style={{ marginBottom: 0, cursor: 'pointer' }}>
                    {form.photo ? 'Change photo' : 'Choose photo'}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        handlePhotoUpload(e.target.files?.[0], false);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  {form.photo && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setForm((prev) => ({ ...prev, photo: null }))}
                    >
                      Remove photo
                    </button>
                  )}
                </div>
              </div>
              <p className="small muted" style={{ marginTop: 6 }}>Visible to everyone in chats, groups, and community feeds.</p>
            </div>
            <div className="field" style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">Save changes</button>
            </div>
          </form>
        </div>
      )}

      <div className="tabs" style={{ marginBottom: 20 }}>
        {[
          ['timeline', 'Timeline'],
          ['emotions', 'Emotions Block'],
          ['connections', 'Connections'],
          ['insights', 'Insights'],
          ['privacy', 'Privacy & settings'],
        ].map(([k, label]) => (
          <button key={k} className={`tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{label}</button>
        ))}
      </div>

      {tab === 'timeline' && (
        <div className="profile-layout">
          <div className="card panel">
            <div className="panel-header"><div><h3>Personal timeline</h3><p>Your activities, stories, and moments in chronological order.</p></div></div>
            {state.timeline.map((t) => (
              <div className="timeline-item" key={t.id}>
                <div className="timeline-icon">{t.icon}</div>
                <div>
                  <div className="timeline-text">{t.text}</div>
                  <div className="timeline-date">{t.date}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="card panel">
            <div className="panel-header"><div><h3>My stories</h3><p>Stories you've shared on FeelTok.</p></div></div>
            {myStories.length === 0 ? <p className="muted small">You haven't shared a story yet.</p> : myStories.map((s) => (
              <div key={s.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
                <div style={{ fontWeight: 700 }}>{s.title}</div>
                <div className="small muted" style={{ marginTop: 4 }}>{s.date} · {s.category} · {s.visibility}</div>
                <p className="small muted" style={{ marginTop: 6, lineHeight: 1.7 }}>{s.body.slice(0, 120)}{s.body.length > 120 ? '…' : ''}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'emotions' && (
        <div className="profile-layout">
          <div className="card panel">
            <div className="panel-header"><div><h3>Emotions Block</h3><p>A private space for your recorded feelings and reflections.</p></div></div>
            {state.checkins.map((c) => {
              const emo = EMOTIONS.find((e) => e.id === c.emotion);
              const h = HI_SIX.find((x) => x.key === emo?.category);
              return (
                <div className="checkin-history-item" key={c.id}>
                  <div className="checkin-dot">{emo ? <EmotionIcon id={emo.id} size={28} /> : '◌'}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{emo?.label || c.emotion} <span className="pill" style={{ marginLeft: 8 }}>{c.visibility}</span></div>
                    {c.note && <div className="small muted" style={{ marginTop: 4 }}>{c.note}</div>}
                    <div className="checkin-meta">{c.date} · {h?.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="card panel">
            <div className="panel-header"><div><h3>Emotional pattern</h3><p>How often you've felt each emotion recently.</p></div></div>
            {moodCounts.length === 0 ? <p className="muted small">No check-ins yet.</p> : (
              <div className="bar-list">
                {moodCounts.map((m) => {
                  const max = moodCounts[0].count || 1;
                  const h = HI_SIX.find((x) => x.key === m.meta?.category);
                  return (
                    <div className="bar-row" key={m.emotion}>
                      <div className="bar-label" style={{ width: 136, display: 'flex', alignItems: 'center', gap: 8 }}>
                        {m.meta && <EmotionIcon id={m.meta.id} size={22} />}
                        <span>{m.meta?.label || m.emotion}</span>
                      </div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${(m.count / max) * 100}%`, background: h?.color || '#641E71' }} /></div>
                      <div className="bar-val">{m.count}</div>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="divider" />
            <p className="small muted">Your emotional records are private by default. You control what is shared in Privacy & settings.</p>
          </div>
        </div>
      )}

      {tab === 'connections' && (
        <div className="profile-layout">
          <div className="card panel">
            <div className="panel-header"><div><h3>Following ({following.length})</h3><p>People you follow.</p></div></div>
            {following.length === 0 ? <p className="muted small">You're not following anyone yet.</p> : following.map((u) => (
              <div className="user-row" key={u.id}>
                <Avatar src={u.photo} alt={u.name} fallback={u.avatar} color={u.color} />
                <div className="user-row-info">
                  <div className="user-row-name">{u.name}</div>
                  <div className="user-row-bio">{u.bio}</div>
                </div>
                <button className="btn btn-outline btn-sm" onClick={() => toggleFollow(u.id)}>Unfollow</button>
              </div>
            ))}
          </div>
          <div className="card panel">
            <div className="panel-header"><div><h3>Followers ({followers.length})</h3><p>People following you. You can remove a follower.</p></div></div>
            {followers.length === 0 ? <p className="muted small">No followers yet.</p> : followers.map((u) => (
              <div className="user-row" key={u.id}>
                <Avatar src={u.photo} alt={u.name} fallback={u.avatar} color={u.color} />
                <div className="user-row-info">
                  <div className="user-row-name">{u.name}</div>
                  <div className="user-row-bio">{u.bio}</div>
                </div>
                <button className="btn btn-outline btn-sm" onClick={() => removeFollower(u.id)}>Remove</button>
              </div>
            ))}

            <div className="divider" />
            <h4 style={{ marginBottom: 10 }}>Blocked users</h4>
            {blocked.length === 0 ? <p className="muted small">No blocked users.</p> : blocked.map((u) => (
              <div className="user-row" key={u.id}>
                <Avatar src={u.photo} alt={u.name} fallback={u.avatar} color={u.color} />
                <div className="user-row-info"><div className="user-row-name">{u.name}</div></div>
                <button className="btn btn-outline btn-sm" onClick={() => unblockUser(u.id)}>Unblock</button>
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <label className="small muted" style={{ display: 'block', marginBottom: 6 }}>Block a user by name (demo)</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <select id="blockSel" defaultValue="" style={{ flex: 1 }} onChange={(e) => { if (e.target.value) { blockUser(e.target.value); e.target.value=''; } }}>
                  <option value="">Select a user to block...</option>
                  {state.users.filter(u => u.id !== me?.id && u.role !== 'admin' && !(state.blocked[me?.id]||[]).includes(u.id)).map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'insights' && (
        <div className="profile-layout">
          <div className="card panel">
            <div className="panel-header"><div><h3>Your activity insights</h3><p>A gentle summary of your FeelTok journey (not a competition).</p></div></div>
            <div className="grid-2">
              <div className="stat-card card" style={{ boxShadow: 'none' }}>
                <span className="stat-label">Check-ins recorded</span>
                <div className="stat-value">{state.checkins.length}</div>
                <div className="stat-note">Keep listening to yourself</div>
              </div>
              <div className="stat-card card" style={{ boxShadow: 'none' }}>
                <span className="stat-label">Stories shared</span>
                <div className="stat-value">{myStories.length}</div>
                <div className="stat-note">Your voice matters</div>
              </div>
              <div className="stat-card card" style={{ boxShadow: 'none' }}>
                <span className="stat-label">Happiness notes</span>
                <div className="stat-value">{state.happinessEntries.length}</div>
                <div className="stat-note">Moments worth remembering</div>
              </div>
              <div className="stat-card card" style={{ boxShadow: 'none' }}>
                <span className="stat-label">Groups joined</span>
                <div className="stat-value">{Object.values(state.groupMembers).filter((m) => m.includes(me?.id)).length}</div>
                <div className="stat-note">Connection builds wellbeing</div>
              </div>
            </div>
          </div>
          <div className="card panel">
            <div className="panel-header"><div><h3>Weekly / monthly summary</h3><p>Recent check-in consistency.</p></div></div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Last 7 check-ins</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {state.checkins.slice(0, 7).map((c) => {
                  const emo = EMOTIONS.find(e => e.id === c.emotion);
                  return <div key={c.id} className="chip active" style={{ cursor: 'default', display: 'inline-flex', alignItems: 'center', gap: 6 }}>{emo && <EmotionIcon id={emo.id} size={18} />} {c.date.slice(5)}</div>;
                })}
              </div>
            </div>
            <div className="divider" />
            <div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Invite & referral</div>
              <p className="small muted" style={{ marginBottom: 10 }}>Share your invite code to bring trusted people to FeelTok.</p>
              <div className="card" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <div>
                  <div className="small muted">Your invite code</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.04em' }}>{me?.inviteCode}</div>
                </div>
                <button className="btn btn-outline btn-sm" onClick={() => { navigator.clipboard?.writeText(me?.inviteCode || ''); alert('Invite code copied!'); }}>Copy</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'privacy' && (
        <div className="profile-layout">
          <div className="card panel">
            <div className="panel-header"><div><h3>Privacy & content controls</h3><p>Choose who can see your content and how you connect.</p></div></div>
            <div className="field">
              <label>Profile visibility</label>
              <select value={state.settings.profileVisibility} onChange={(e) => updateSettings({ profileVisibility: e.target.value })}>
                <option value="public">Public</option>
                <option value="followers">Followers only</option>
                <option value="private">Private</option>
              </select>
            </div>
            <div className="field">
              <label>Default story visibility</label>
              <select value={state.settings.storyVisibility} onChange={(e) => updateSettings({ storyVisibility: e.target.value })}>
                <option value="public">Public</option>
                <option value="followers">Followers only</option>
                <option value="close">Close friends</option>
                <option value="private">Private</option>
              </select>
            </div>
            <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14, cursor: 'pointer' }}>
              <input type="checkbox" checked={!!state.settings.showEmotionsToFriends} onChange={(e) => updateSettings({ showEmotionsToFriends: e.target.checked })} style={{ width: 18, height: 18, marginTop: 2, accentColor: '#641E71' }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Share emotional check-ins with friends</div>
                <div className="small muted">When off, check-ins remain private by default.</div>
              </div>
            </label>
            <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14, cursor: 'pointer' }}>
              <input type="checkbox" checked={!!state.settings.reminders} onChange={(e) => updateSettings({ reminders: e.target.checked })} style={{ width: 18, height: 18, marginTop: 2, accentColor: '#641E71' }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Daily check-in reminders</div>
                <div className="small muted">Receive a gentle reminder each day.</div>
              </div>
            </label>
            <p className="small muted" style={{ marginTop: 10 }}>You can also block/report users from the Explore page and manage followers in the Connections tab.</p>
          </div>

          <div className="card panel">
            <div className="panel-header"><div><h3>Account controls</h3><p>Manage your account status.</p></div></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="card" style={{ padding: 16, boxShadow: 'none' }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>Submit feedback</div>
                <p className="small muted" style={{ marginBottom: 10 }}>Share a suggestion or report an issue to the FeelTok team.</p>
                <button className="btn btn-outline btn-sm" onClick={() => { const fb = window.prompt('Share your feedback or suggestion:'); if (fb && fb.trim()) { reportContent({ type: 'Feedback', target: fb.trim() }); alert('Thank you — your feedback was submitted.'); } }}>Send feedback</button>
              </div>
              <div className="card" style={{ padding: 16, boxShadow: 'none' }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>Deactivate account</div>
                <p className="small muted" style={{ marginBottom: 10 }}>Temporarily disable your account (demo resets session).</p>
                <button className="btn btn-outline btn-sm" onClick={handleDeactivate}>Deactivate</button>
              </div>
              <div className="card" style={{ padding: 16, boxShadow: 'none', borderColor: '#F2D0CB' }}>
                <div style={{ fontWeight: 600, marginBottom: 4, color: '#FF9E94' }}>Delete account</div>
                <p className="small muted" style={{ marginBottom: 10 }}>Permanently remove your account and data (demo resets prototype).</p>
                <button className="btn btn-danger btn-sm" onClick={handleDelete}>Delete account</button>
              </div>
              <div className="card" style={{ padding: 16, boxShadow: 'none' }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>Reset demo data</div>
                <p className="small muted" style={{ marginBottom: 10 }}>Restore the prototype to its original seed state.</p>
                <button className="btn btn-outline btn-sm" onClick={() => { resetDemo(); navigate('/'); }}>Reset prototype</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
