import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import EmotionIcon from '../components/EmotionIcon';
import { EMOTIONS, HI_SIX } from '../data/seed';

function monthMatrix(year, month) {
  const first = new Date(year, month, 1);
  const startDay = first.getDay(); // 0 Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

const pad = (n) => String(n).padStart(2, '0');
const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export default function CalendarPage() {
  const { state, addHappinessEntry } = useApp();
  const today = new Date();
  const [cursor, setCursor] = useState({ y: 2026, m: 11 }); // Dec 2026 to match seed data
  const [selected, setSelected] = useState('2026-12-08');
  const [note, setNote] = useState('');
  const [mood, setMood] = useState('happy');
  const [view, setView] = useState('month');

  const cells = useMemo(() => monthMatrix(cursor.y, cursor.m), [cursor]);
  const monthLabel = new Date(cursor.y, cursor.m, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  const checkinByDate = useMemo(() => {
    const map = {};
    state.checkins.forEach((c) => { if (!map[c.date]) map[c.date] = c; });
    return map;
  }, [state.checkins]);
  const happyByDate = useMemo(() => {
    const map = {};
    state.happinessEntries.forEach((e) => { map[e.date] = e; });
    return map;
  }, [state.happinessEntries]);

  const selectedCheckin = checkinByDate[selected];
  const selectedHappy = happyByDate[selected];
  const selectedEmotion = EMOTIONS.find((e) => e.id === selectedCheckin?.emotion);

  const prev = () => setCursor((c) => c.m === 0 ? { y: c.y - 1, m: 11 } : { ...c, m: c.m - 1 });
  const next = () => setCursor((c) => c.m === 11 ? { y: c.y + 1, m: 0 } : { ...c, m: c.m + 1 });

  const save = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    addHappinessEntry({ date: selected, note: note.trim(), mood });
    setNote('');
  };

  // weekly summary (last 7 entries by date)
  const weekEntries = [...state.checkins].slice(0, 7).reverse();

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Happiness calendar</span>
        <h1>Your happiness journey</h1>
        <p>Record positive moments, revisit memories, and see how your emotional patterns change over time.</p>
      </div>

      <div className="calendar-layout">
        <div className="card panel">
          <div className="cal-month-bar">
            <div>
              <h3>{monthLabel}</h3>
              <p className="small muted" style={{ marginTop: 4 }}>Click a day to view or add a happiness note.</p>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div className="tabs" style={{ marginBottom: 0 }}>
                <button className={`tab ${view === 'month' ? 'active' : ''}`} onClick={() => setView('month')}>Month</button>
                <button className={`tab ${view === 'week' ? 'active' : ''}`} onClick={() => setView('week')}>Week</button>
              </div>
              <button className="btn btn-outline btn-sm" onClick={prev}>←</button>
              <button className="btn btn-outline btn-sm" onClick={next}>→</button>
            </div>
          </div>

          {view === 'month' ? (
            <div className="cal-grid">
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => <div key={d} className="cal-head">{d}</div>)}
              {cells.map((d, i) => {
                if (!d) return <div key={`e-${i}`} className="cal-cell empty" />;
                const key = toKey(d);
                const hasCheckin = !!checkinByDate[key];
                const hasHappy = !!happyByDate[key];
                const isToday = key === toKey(today);
                const isSelected = key === selected;
                const emo = EMOTIONS.find((e) => e.id === checkinByDate[key]?.emotion);
                return (
                  <button
                    key={key}
                    className={`cal-cell ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${(hasCheckin || hasHappy) ? 'has-entry' : ''} ${hasHappy ? 'has-happy' : ''}`}
                    onClick={() => setSelected(key)}
                    title={key}
                  >
                    <span>{d.getDate()}</span>
                    {(hasCheckin || hasHappy) && (emo ? <EmotionIcon id={emo.id} size={22} /> : <span style={{ fontSize: '0.8rem', lineHeight: 1 }}>🌼</span>)}
                  </button>
                );
              })}
            </div>
          ) : (
            <div>
              <p className="muted small" style={{ marginBottom: 14 }}>A quick look at your recent emotional check-ins (most recent 7).</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {weekEntries.map((c) => {
                  const emo = EMOTIONS.find((e) => e.id === c.emotion);
                  const h = HI_SIX.find((x) => x.key === emo?.category);
                  return (
                    <button key={c.id} className="card" style={{ padding: 14, textAlign: 'left', display: 'flex', gap: 14, alignItems: 'center', borderColor: selected === c.date ? 'rgba(133, 36, 94, 0.55)' : undefined }} onClick={() => setSelected(c.date)}>
                      <div className="checkin-dot">{emo ? <EmotionIcon id={emo.id} size={28} /> : '◌'}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600 }}>{c.date} — {emo?.label}</div>
                        <div className="small muted">{c.note || 'No note added.'}</div>
                      </div>
                      <span className="pill" style={{ background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div style={{ marginTop: 20, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <span className="small muted"><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: '#641E71', marginRight: 6 }} />Check-in recorded</span>
            <span className="small muted"><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: '#7FAE8A', marginRight: 6 }} />Happiness note</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card panel">
            <div className="panel-header">
              <div>
                <h3>{new Date(selected + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
                <p>Details for the selected day.</p>
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <div className="small muted" style={{ fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.05em' }}>Emotional check-in</div>
              {selectedCheckin ? (
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div className="checkin-dot">{selectedEmotion ? <EmotionIcon id={selectedEmotion.id} size={28} /> : '◌'}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{selectedEmotion?.label}</div>
                    <div className="small muted" style={{ marginTop: 4 }}>{selectedCheckin.note || 'No note added.'}</div>
                    <span className="pill" style={{ marginTop: 8 }}>{selectedCheckin.visibility}</span>
                  </div>
                </div>
              ) : (
                <p className="small muted">No check-in recorded for this day.</p>
              )}
            </div>

            <div className="divider" />

            <div>
              <div className="small muted" style={{ fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.05em' }}>Happiness note</div>
              {selectedHappy ? (
                <div className="glass-subbox" style={{ padding: 14, borderRadius: 12 }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>🌼 {selectedHappy.mood}</div>
                  <p className="small muted" style={{ lineHeight: 1.7 }}>{selectedHappy.note}</p>
                </div>
              ) : (
                <p className="small muted">No happiness note for this day yet.</p>
              )}
            </div>
          </div>

          <div className="card panel">
            <h3 style={{ marginBottom: 4 }}>Add a happiness note</h3>
            <p className="small muted" style={{ marginBottom: 16 }}>Capture a positive moment for {selected}.</p>
            <form onSubmit={save}>
              <div className="field">
                <label htmlFor="hmood">Mood</label>
                <select id="hmood" value={mood} onChange={(e) => setMood(e.target.value)}>
                  {['happy','grateful','calm','loved','proud','hopeful','thankful','joyful'].map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="hnote">What made this day meaningful?</label>
                <textarea id="hnote" value={note} onChange={(e) => setNote(e.target.value)} placeholder="A small win, a kind word, a moment of peace..." />
              </div>
              <button type="submit" className="btn btn-primary" disabled={!note.trim()}>Save note</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
