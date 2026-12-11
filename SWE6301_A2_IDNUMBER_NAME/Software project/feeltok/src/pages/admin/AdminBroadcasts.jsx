import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AdminBroadcasts() {
  const { state, adminBroadcast } = useApp();
  const [message, setMessage] = useState('');
  const [audience, setAudience] = useState('all');
  const [sent, setSent] = useState(false);

  const send = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const prefix = audience === 'all' ? '' : `[${audience}] `;
    adminBroadcast(prefix + message.trim());
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  const broadcasts = state.adminLogs.filter(l => l.action.startsWith('Sent broadcast'));

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Administration</span>
        <h1>Broadcast notifications</h1>
        <p>Send announcements and updates to all users or selected groups.</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card panel">
          <div className="panel-header"><div><h3>Compose broadcast</h3><p>This will appear in user notifications (demo).</p></div></div>
          {sent && <div className="auth-success">Broadcast sent successfully.</div>}
          <form onSubmit={send}>
            <div className="field">
              <label>Audience</label>
              <select value={audience} onChange={(e) => setAudience(e.target.value)}>
                <option value="all">All registered users</option>
                <option value="active">Active users</option>
                <option value="gratitude-group">Gratitude Circle members</option>
                <option value="mindful-group">Mindful Mornings members</option>
              </select>
            </div>
            <div className="field">
              <label>Message</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write a clear, kind announcement..." style={{ minHeight: 140 }} required />
            </div>
            <button type="submit" className="btn btn-primary">Send broadcast</button>
          </form>
        </div>

        <div className="card panel">
          <div className="panel-header"><div><h3>Delivery notes</h3><p>How broadcasts work in this prototype.</p></div></div>
          <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
            {[
              ['Audience targeting', 'Choose all users or a selected group segment.'],
              ['User preferences', 'In production, broadcasts respect user notification preferences.'],
              ['Delivery tracking', 'Delivery/engagement metrics would be tracked via the notification service.'],
              ['Use cases', 'New features, curated stories, wellbeing reminders, community updates.'],
            ].map(([t,d]) => (
              <div key={t} style={{ display:'flex', gap: 12 }}>
                <div className="stat-icon" style={{ background:'#F3ECF5', marginBottom:0, width:40, height:40 }}>◉</div>
                <div><div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t}</div><div className="small muted">{d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card panel" style={{ marginTop: 24 }}>
        <div className="panel-header"><div><h3>Broadcast history</h3><p>Previously sent announcements.</p></div></div>
        {broadcasts.length === 0 ? <p className="muted small">No broadcasts sent yet.</p> : broadcasts.map((b) => (
          <div key={b.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
            <div style={{ fontSize: '0.92rem' }}>{b.action.replace('Sent broadcast: ', '')}</div>
            <div className="small muted" style={{ marginTop: 4 }}>{b.actor} · {b.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
