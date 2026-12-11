import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { HI_SIX, EMOTIONS } from '../../data/seed';

export default function AdminAnalytics() {
  const { state } = useApp();

  const counts = useMemo(() => {
    // aggregate from checkins plus a baseline for a realistic demo chart
    const base = { love: 18, gratitude: 24, apology: 6, appreciation: 14, mindfulness: 20, thankyou: 16 };
    const map = { ...base };
    state.checkins.forEach((c) => {
      const emo = EMOTIONS.find(e => e.id === c.emotion);
      const k = emo?.category;
      if (k) map[k] = (map[k] || 0) + 1;
    });
    return HI_SIX.map(h => ({ ...h, count: map[h.key] || 0 }));
  }, [state.checkins]);

  const total = counts.reduce((a, b) => a + b.count, 0) || 1;
  const max = Math.max(...counts.map(c => c.count), 1);

  // weekly trend demo
  const weeks = [
    { label: 'Week 1', love: 10, gratitude: 12, apology: 2, appreciation: 6, mindfulness: 9, thankyou: 7 },
    { label: 'Week 2', love: 14, gratitude: 16, apology: 4, appreciation: 9, mindfulness: 13, thankyou: 10 },
    { label: 'Week 3', love: 16, gratitude: 20, apology: 5, appreciation: 11, mindfulness: 17, thankyou: 13 },
    { label: 'Week 4', love: 18, gratitude: 24, apology: 6, appreciation: 14, mindfulness: 20, thankyou: 16 },
  ];
  const weekMax = Math.max(...weeks.flatMap(w => HI_SIX.map(h => w[h.key])));

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Administration</span>
        <h1>Emotions Index analytics</h1>
        <p>Aggregated emotional trends across the FeelTok platform. Individual emotional records remain private; this view uses aggregated data.</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card stat-card"><span className="stat-label">Total emotional check-ins</span><div className="stat-value">{total}</div><div className="stat-note">All time (aggregated)</div></div>
        <div className="card stat-card"><span className="stat-label">Most common feeling</span><div className="stat-value" style={{ fontSize:'1.6rem' }}>{counts.slice().sort((a,b)=>b.count-a.count)[0]?.label}</div><div className="stat-note">Top Hi Six category</div></div>
        <div className="card stat-card"><span className="stat-label">Active emotion categories</span><div className="stat-value">6 / 6</div><div className="stat-note">Hi Six coverage</div></div>
        <div className="card stat-card"><span className="stat-label">Weekly participation</span><div className="stat-value">+18%</div><div className="stat-note">Vs previous week (demo)</div></div>
      </div>

      <div className="admin-grid" style={{ marginBottom: 24 }}>
        <div className="card panel">
          <div className="panel-header"><div><h3>Hi Six distribution</h3><p>Share of recorded emotions by category.</p></div></div>
          <div className="bar-list">
            {counts.map((c) => (
              <div className="bar-row" key={c.key}>
                <div className="bar-label" style={{ width: 130 }}>{c.icon} {c.label}</div>
                <div className="bar-track" style={{ height: 14 }}>
                  <div className="bar-fill" style={{ width: `${(c.count / max) * 100}%`, background: c.color }} />
                </div>
                <div className="bar-val" style={{ width: 70 }}>{c.count} ({Math.round((c.count/total)*100)}%)</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card panel">
          <div className="panel-header"><div><h3>Category breakdown</h3><p>Proportion of each Hi Six emotion.</p></div></div>
          <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
            {counts.map((c) => (
              <div key={c.key} style={{ display:'flex', alignItems:'center', gap: 12 }}>
                <div className="stat-icon" style={{ background: c.soft, color: c.color, marginBottom: 0, width: 44, height: 44 }}>{c.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', gap: 10 }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.label}</span>
                    <span className="small muted">{Math.round((c.count/total)*100)}%</span>
                  </div>
                  <div className="bar-track" style={{ marginTop: 8 }}><div className="bar-fill" style={{ width: `${(c.count/total)*100}%`, background: c.color }} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card panel">
        <div className="panel-header"><div><h3>Weekly emotional trend</h3><p>How Hi Six categories trend across recent weeks (demo data).</p></div></div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Period</th>
                {HI_SIX.map(h => <th key={h.key}>{h.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {weeks.map((w) => (
                <tr key={w.label}>
                  <td style={{ fontWeight: 600 }}>{w.label}</td>
                  {HI_SIX.map(h => (
                    <td key={h.key}>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <div className="bar-track" style={{ width: 70, height: 8 }}><div className="bar-fill" style={{ width: `${(w[h.key]/weekMax)*100}%`, background: h.color }} /></div>
                        <span className="small muted">{w[h.key]}</span>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted" style={{ marginTop: 14 }}>Privacy note: analytics are shown in aggregate. Individual users' private emotional notes and check-in details are not exposed in this admin view.</p>
      </div>
    </div>
  );
}
