import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import EmotionIcon from '../components/EmotionIcon';
import { ACTIVITIES, EMOTIONS, HI_SIX } from '../data/seed';

export default function CheckIn() {
  const { state, addCheckin, completeActivity } = useApp();
  const location = useLocation();
  const [selected, setSelected] = useState(() => (
    location.state?.preselect ? [location.state.preselect] : []
  ));
  const [note, setNote] = useState('');
  const [visibility, setVisibility] = useState('private');
  const [saved, setSaved] = useState(false);

  const toggleEmotion = (id) => {
    setSelected((prev) => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const primary = selected[0] || '';
  const selectedEmotion = EMOTIONS.find((e) => e.id === primary);
  const recommended = useMemo(() => {
    if (!selectedEmotion) return ACTIVITIES.slice(0, 4);
    const cats = new Set(selected.map(id => EMOTIONS.find(e=>e.id===id)?.category).filter(Boolean));
    const match = ACTIVITIES.filter((a) => cats.has(a.category));
    const rest = ACTIVITIES.filter((a) => !cats.has(a.category));
    return [...match, ...rest].slice(0, 4);
  }, [selectedEmotion, selected]);

  const submit = (e) => {
    e.preventDefault();
    if (selected.length === 0) return;
    const labelNote = selected.length > 1 ? `[Also feeling: ${selected.slice(1).map(id=>EMOTIONS.find(e=>e.id===id)?.label).filter(Boolean).join(', ')}] ${note}`.trim() : note;
    addCheckin({ emotion: primary, note: labelNote, visibility });
    setSaved(true);
    setNote('');
    setSelected([]);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Daily emotional check-in</span>
        <h1>How are you feeling today?</h1>
        <p>Name your feeling, add a note if you like, and we’ll suggest a small activity to support you.</p>
      </div>

      <div className="checkin-layout">
        <div className="card panel">
          <form onSubmit={submit}>
            <h3>Choose one or more emotions</h3>
            <p className="muted small" style={{ marginTop: 4 }}>Pick the feeling(s) that are closest right now. You can select more than one.</p>
            <div className="mood-grid">
              {EMOTIONS.map((e) => (
                <button type="button" key={e.id} className={`mood-btn ${selected.includes(e.id) ? 'selected' : ''}`} onClick={() => toggleEmotion(e.id)}>
                  <span className="mood-emoji">
                    <EmotionIcon id={e.id} size={62} interactive active={selected.includes(e.id)} />
                  </span>
                  <span className="mood-label">{e.label}</span>
                </button>
              ))}
            </div>

            {selected.length > 0 && (
              <div className="card" style={{ padding: 16, marginBottom: 18, borderStyle: 'dashed' }}>
                <span className="small muted">You selected</span>
                <div style={{ fontWeight: 700, marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                  {selected.map((id) => {
                    const e = EMOTIONS.find(x => x.id === id);
                    const h = HI_SIX.find(x => x.key === e?.category);
                    return (
                      <span key={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <EmotionIcon id={id} size={24} />
                        <span>{e?.label}</span>
                        <span className="muted" style={{ fontWeight: 500 }}>({h?.label})</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="field">
              <label htmlFor="note">Add a personal note (optional)</label>
              <textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="What's behind this feeling? A moment, a thought, a person..." />
            </div>
            <div className="field">
              <label htmlFor="vis">Who can see this check-in?</label>
              <select id="vis" value={visibility} onChange={(e) => setVisibility(e.target.value)}>
                <option value="private">Private (only me)</option>
                <option value="friends">Friends / followers</option>
              </select>
            </div>
            {saved && <div className="auth-success">Your check-in was saved. Thank you for taking a moment for yourself.</div>}
            <button type="submit" className="btn btn-primary" disabled={selected.length === 0}>Save check-in</button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card panel">
            <div className="panel-header">
              <div>
                <h3>Recommended activities</h3>
                <p>{selectedEmotion ? `Based on feeling ${selectedEmotion.label.toLowerCase()}.` : 'Pick an emotion to personalise these.'}</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {recommended.map((a) => {
                const h = HI_SIX.find((x) => x.key === a.category);
                return (
                  <div key={a.id} className="glass-subbox" style={{ padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{a.title}</div>
                        <div className="small muted" style={{ marginTop: 4 }}>{a.desc}</div>
                        <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
                          <span className="pill" style={{ background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.icon} {h?.label}</span>
                          <span className="small muted">{a.duration}</span>
                        </div>
                      </div>
                    </div>
                    <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }} onClick={() => completeActivity(a)}>Mark as done</button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="card panel" style={{ marginTop: 24 }}>
        <div className="panel-header">
          <div>
            <h3>Your recent check-ins</h3>
            <p>A gentle look back at how you've been feeling.</p>
          </div>
        </div>
        {state.checkins.length === 0 ? (
          <div className="empty"><div className="empty-icon">◌</div><p>No check-ins yet. Your first one will appear here.</p></div>
        ) : (
          <div>
            {state.checkins.slice(0, 8).map((c) => {
              const emo = EMOTIONS.find((e) => e.id === c.emotion);
              return (
                <div className="checkin-history-item" key={c.id}>
                  <div className="checkin-dot">{emo ? <EmotionIcon id={emo.id} size={30} /> : '◌'}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{emo?.label || c.emotion} <span className="pill" style={{ marginLeft: 8 }}>{c.visibility}</span></div>
                    {c.note && <div className="small muted" style={{ marginTop: 4 }}>{c.note}</div>}
                    <div className="checkin-meta">{c.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
