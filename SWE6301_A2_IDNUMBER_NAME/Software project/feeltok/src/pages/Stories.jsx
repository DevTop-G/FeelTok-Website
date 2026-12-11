import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { HI_SIX } from '../data/seed';
import Avatar from '../components/Avatar';

export default function Stories() {
  const { state, addStory, toggleLike, saveStory, unsaveStory, addStoryReply, reportContent, deleteStory, hideStoryFrom } = useApp();
  const user = state.currentUser;
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({ title: '', body: '', category: 'love', visibility: 'followers' });
  const [notice, setNotice] = useState('');

  const visibleStories = useMemo(() => {
    const myId = user?.id;
    const following = state.follows[myId] || [];
    return state.stories.filter((s) => {
      if ((s.hiddenFrom || []).includes(myId)) return false;
      if (s.authorId === myId) return true;
      if (s.visibility === 'private') return false;
      if (s.visibility === 'public') return true;
      if (s.visibility === 'followers') return following.includes(s.authorId) || (state.follows[s.authorId] || []).includes(myId);
      if (s.visibility === 'close') return following.includes(s.authorId); // demo approximation
      return true;
    });
  }, [state.stories, state.follows, user]);

  const filtered = useMemo(() => {
    if (filter === 'all') return visibleStories;
    return visibleStories.filter((s) => s.category === filter);
  }, [visibleStories, filter]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    addStory(form);
    setForm({ title: '', body: '', category: 'love', visibility: 'followers' });
    setNotice('Your story was shared with your circle.');
    setTimeout(() => setNotice(''), 2500);
  };

  const handleReply = (story) => {
    const text = window.prompt(`Send a kind reply to ${story.author}:`);
    if (text && text.trim()) addStoryReply(story.id, text.trim());
  };

  const handleReport = (story) => {
    const reason = window.prompt('Why are you reporting this story? (e.g. inappropriate, spam)');
    if (reason && reason.trim()) { reportContent({ type: 'Story', target: `"${story.title}" — ${reason}` }); alert('Thank you. Your report was submitted for review.'); }
  };

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Stories & reflections</span>
        <h1>Share what you feel</h1>
        <p>Stories are how we connect on FeelTok. Share a moment, read others’ experiences, and respond with kindness.</p>
      </div>

      <div className="stories-layout">
        <div>
          <div className="card compose-card">
            <h3 style={{ marginBottom: 4 }}>Share a story</h3>
            <p className="muted small" style={{ marginBottom: 16 }}>Ground it in a Hi Six feeling if you like.</p>
            {notice && <div className="auth-success">{notice}</div>}
            <form onSubmit={submit}>
              <div className="field">
                <label htmlFor="stitle">Title</label>
                <input id="stitle" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Give your story a gentle title" required />
              </div>
              <div className="field">
                <label htmlFor="sbody">Your story</label>
                <textarea id="sbody" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="What happened, and how did it feel?" required style={{ minHeight: 120 }} />
              </div>
              <div className="field">
                <label>Hi Six category</label>
                <div className="chip-row">
                  {HI_SIX.map((h) => (
                    <button type="button" key={h.key} className={`chip ${form.category === h.key ? 'active' : ''}`} onClick={() => setForm({ ...form, category: h.key })}>
                      {h.icon} {h.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="svis">Visibility</label>
                <select id="svis" value={form.visibility} onChange={(e) => setForm({ ...form, visibility: e.target.value })}>
                  <option value="public">Public</option>
                  <option value="followers">Followers only</option>
                  <option value="close">Close friends</option>
                  <option value="private">Private (only me)</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Share story</button>
            </form>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
            <h3>Community stories</h3>
            <div className="chip-row" style={{ margin: 0 }}>
              <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
              {HI_SIX.map((h) => (
                <button key={h.key} className={`chip ${filter === h.key ? 'active' : ''}`} onClick={() => setFilter(h.key)}>{h.label}</button>
              ))}
            </div>
          </div>

          {filtered.map((s) => {
            const liked = s.likedBy.includes(user?.id);
            const saved = state.savedStories.includes(s.id);
            const h = HI_SIX.find((x) => x.key === s.category);
            const authorUser = state.users.find((u) => u.id === s.authorId);
            return (
              <article className="card story-card" key={s.id}>
                <div className="story-top">
                  <Avatar src={authorUser?.photo} alt={s.author} fallback={s.avatar} color={s.color} />
                  <div style={{ flex: 1 }}>
                    <div className="story-author">{s.author}</div>
                    <div className="story-meta">{s.time} · <span style={{ fontWeight: 600 }}>{h?.label}</span> · {s.visibility}</div>
                  </div>
                  <span className="pill" style={{ background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.icon} {h?.label}</span>
                </div>
                <h4 className="story-title" style={{ marginTop: 14 }}>{s.title}</h4>
                <p className="story-body">{s.body}</p>
                <div className="story-actions">
                  <button className={`action-btn ${liked ? 'liked' : ''}`} onClick={() => toggleLike(s.id)}>♥ {liked ? 'Liked' : 'Like'} · {s.likes}</button>
                  <button className="action-btn" onClick={() => handleReply(s)}>↩ Reply</button>
                  <button className={`action-btn ${saved ? 'saved' : ''}`} onClick={() => saved ? unsaveStory(s.id) : saveStory(s.id)}>{saved ? '★ Saved' : '☆ Save'}</button>
                  <button className="action-btn" onClick={() => handleReport(s)}>⚑ Report</button>
                  {s.authorId === user?.id && <button className="action-btn" onClick={() => { if(window.confirm('Delete this story?')) deleteStory(s.id); }}>🗑 Delete</button>}
                  {s.authorId !== user?.id && <button className="action-btn" onClick={() => hideStoryFrom(s.id, user?.id)}>Hide</button>}
                </div>
              </article>
            );
          })}
          {filtered.length === 0 && <div className="card empty"><div className="empty-icon">❋</div><p>No stories in this category yet. Be the first to share one.</p></div>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card panel">
            <div className="panel-header">
              <div>
                <h3>Curated for you</h3>
                <p>Editorial stories aligned with the Hi Six.</p>
              </div>
            </div>
            {state.curatedStories.filter(c => c.status === 'published').map((c) => {
              const h = HI_SIX.find((x) => x.key === c.category);
              return (
                <div key={c.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                    <span className="pill" style={{ background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.icon} {h?.label}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{c.title}</div>
                  <p className="small muted" style={{ marginTop: 6, lineHeight: 1.7 }}>{c.body}</p>
                </div>
              );
            })}
          </div>

          <div className="card panel">
            <div className="panel-header">
              <div>
                <h3>Saved stories</h3>
                <p>Stories you bookmarked to revisit.</p>
              </div>
            </div>
            {state.savedStories.length === 0 ? (
              <p className="muted small">No saved stories yet.</p>
            ) : (
              state.curatedStories.filter(c => state.savedStories.includes(c.id)).map((c) => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--line)', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.title}</div>
                    <div className="small muted">{c.category}</div>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => unsaveStory(c.id)}>Remove</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
