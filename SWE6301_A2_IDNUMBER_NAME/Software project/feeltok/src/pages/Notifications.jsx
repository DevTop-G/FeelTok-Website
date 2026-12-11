import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Notifications() {
  const { state, markAllRead, markRead, updateSettings } = useApp();
  const navigate = useNavigate();
  const me = state.currentUser;
  const notifs = state.notifications.filter((n) => !n.to || n.to === me?.id);
  const unread = notifs.filter((n) => !n.read).length;

  const open = (n) => {
    markRead(n.id);
    if (n.type === 'message' && n.chatId) {
      navigate('/app/chat', { state: { chatId: n.chatId } });
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow">Notifications</span>
          <h1>Your notifications</h1>
          <p>Stay up to date with reminders, messages, stories, and community activity.</p>
        </div>
        {unread > 0 && <button className="btn btn-outline" onClick={markAllRead}>Mark all as read</button>}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card panel">
          <div className="panel-header">
            <div>
              <h3>Inbox</h3>
              <p>{unread} unread notification{unread !== 1 ? 's' : ''}</p>
            </div>
          </div>
          {notifs.length === 0 ? (
            <div className="empty"><div className="empty-icon">◔</div><p>You're all caught up.</p></div>
          ) : (
            notifs.map((n) => (
              <div className="notif-item" key={n.id} onClick={() => open(n)} style={{ cursor: n.type === 'message' ? 'pointer' : 'default' }}>
                <span className={`notif-dot ${n.read ? 'read' : ''}`} />
                <div style={{ flex: 1 }}>
                  <div className="notif-text" style={{ fontWeight: n.read ? 400 : 600 }}>{n.text}</div>
                  <div className="notif-time">{n.time} · {n.type}{n.type === 'message' ? ' · click to open chat' : ''}</div>
                </div>
                {!n.read && <button className="btn btn-ghost btn-sm" onClick={(e) => { e.stopPropagation(); markRead(n.id); }}>Mark read</button>}
              </div>
            ))
          )}
        </div>

        <div className="card panel">
          <div className="panel-header">
            <div>
              <h3>Notification preferences</h3>
              <p>Choose how FeelTok keeps you in the loop.</p>
            </div>
          </div>
          {[
            { key: 'pushNotifs', label: 'Push notifications', desc: 'Messages, social activity, and reminders on your device.' },
            { key: 'emailNotifs', label: 'Email notifications', desc: 'Occasional summaries and important updates.' },
            { key: 'reminders', label: 'Daily check-in reminders', desc: 'A gentle nudge to record how you feel.' },
          ].map((opt) => (
            <label key={opt.key} style={{ display: 'flex', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--line)', cursor: 'pointer', alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                checked={!!state.settings[opt.key]}
                onChange={(e) => updateSettings({ [opt.key]: e.target.checked })}
                style={{ width: 18, height: 18, marginTop: 2, accentColor: '#641E71' }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{opt.label}</div>
                <div className="small muted">{opt.desc}</div>
              </div>
            </label>
          ))}
          <p className="small muted" style={{ marginTop: 16 }}>
            These preferences are saved for this prototype session (local browser storage).
          </p>
        </div>
      </div>
    </div>
  );
}
