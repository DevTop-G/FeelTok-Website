import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { HI_SIX, EMOTIONS } from '../../data/seed';

function Stat({ icon, label, value, note, bg }) {
  return (
    <div className="card stat-card">
      <div className="stat-icon" style={{ background: bg }}>{icon}</div>
      <span className="stat-label">{label}</span>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const { state } = useApp();
  const users = state.users.filter(u => u.role !== 'admin');
  const active = users.filter(u => u.status === 'active').length;
  const totalCheckins = state.checkins.length;
  const totalStories = state.stories.length + state.curatedStories.length;

  // simple weekly trend (based on seed dates + today)
  const week = [
    { day: 'Mon', users: 42, actions: 68 },
    { day: 'Tue', users: 55, actions: 84 },
    { day: 'Wed', users: 49, actions: 72 },
    { day: 'Thu', users: 63, actions: 95 },
    { day: 'Fri', users: 71, actions: 110 },
    { day: 'Sat', users: 58, actions: 88 },
    { day: 'Sun', users: 76, actions: 124 },
  ];
  const maxA = Math.max(...week.map(w => w.actions));

  const emotionCounts = useMemo(() => {
    const counts = {};
    HI_SIX.forEach(h => counts[h.key] = 0);
    state.checkins.forEach((c) => {
      const emo = EMOTIONS.find(e => e.id === c.emotion);
      const key = emo?.category || 'mindfulness';
      counts[key] = (counts[key] || 0) + 1;
    });
    // add a baseline so chart looks alive for demo
    const base = { love: 18, gratitude: 24, apology: 6, appreciation: 14, mindfulness: 20, thankyou: 16 };
    return HI_SIX.map(h => ({ ...h, count: (counts[h.key] || 0) + (base[h.key] || 0) }));
  }, [state.checkins]);
  const maxE = Math.max(...emotionCounts.map(e => e.count), 1);

  const recentLogs = state.adminLogs.slice(0, 5);
  const recentUsers = [...users].sort((a,b) => (b.joined||'').localeCompare(a.joined||'')).slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Administration</span>
        <h1>Dashboard</h1>
        <p>Overview of FeelTok platform activity, growth, and engagement.</p>
      </div>

      <div className="kpi-grid">
        <Stat icon="☺" label="Total users" value={users.length} note={`+2 this week`} bg="#F3ECF5" />
        <Stat icon="◔" label="Active users" value={active} note={`${Math.round((active/users.length)*100)||0}% of members`} bg="#EAF4EC" />
        <Stat icon="◌" label="Check-ins (total)" value={124 + totalCheckins} note="Across all users" bg="#F2EFF8" />
        <Stat icon="❋" label="Stories & posts" value={86 + totalStories} note="Published content" bg="#FBF6E3" />
      </div>

      <div className="admin-grid" style={{ marginBottom: 24 }}>
        <div className="card panel">
          <div className="panel-header">
            <div>
              <h3>Weekly activity</h3>
              <p>Active users and actions performed per day (demo data).</p>
            </div>
            <span className="pill pill-sage">Last 7 days</span>
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end', height: 220, padding: '10px 0' }}>
            {week.map((w) => (
              <div key={w.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%' }}>
                <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: '100%', width: '100%' }}>
                  <div style={{ flex: 1, background: '#F2DCD6', borderRadius: 8, height: `${(w.users / maxA) * 100}%`, minHeight: 4 }} title={`Users: ${w.users}`} />
                  <div style={{ flex: 1, background: '#641E71', borderRadius: 8, height: `${(w.actions / maxA) * 100}%`, minHeight: 4 }} title={`Actions: ${w.actions}`} />
                </div>
                <span className="small muted">{w.day}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
            <span className="small muted"><span style={{ display:'inline-block',width:10,height:10,borderRadius:3,background:'#F2DCD6',marginRight:6 }} />Active users</span>
            <span className="small muted"><span style={{ display:'inline-block',width:10,height:10,borderRadius:3,background:'#641E71',marginRight:6 }} />Actions</span>
          </div>
        </div>

        <div className="card panel">
          <div className="panel-header">
            <div>
              <h3>Emotions snapshot</h3>
              <p>Aggregated Hi Six emotional activity.</p>
            </div>
          </div>
          <div className="bar-list">
            {emotionCounts.map((e) => (
              <div className="bar-row" key={e.key}>
                <div className="bar-label">{e.icon} {e.label}</div>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${(e.count / maxE) * 100}%`, background: e.color }} /></div>
                <div className="bar-val">{e.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-grid">
        <div className="card panel">
          <div className="panel-header">
            <div>
              <h3>Recent registrations</h3>
              <p>Newest members on the platform.</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Email</th><th>Joined</th><th>Status</th></tr></thead>
              <tbody>
                {recentUsers.map((u) => (
                  <tr key={u.id}>
                    <td><div style={{ display:'flex', alignItems:'center', gap:10 }}><span className="avatar avatar-sm" style={{ background: u.color }}>{u.avatar}</span>{u.name}</div></td>
                    <td className="muted">{u.email}</td>
                    <td className="muted">{u.joined}</td>
                    <td><span className={`status ${u.status}`}>{u.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card panel">
          <div className="panel-header">
            <div>
              <h3>Recent admin activity</h3>
              <p>Latest actions in the admin panel.</p>
            </div>
          </div>
          {recentLogs.map((l) => (
            <div key={l.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <div style={{ fontSize: '0.9rem' }}>{l.action}</div>
              <div className="small muted" style={{ marginTop: 4 }}>{l.actor} · {l.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
