import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const adminNav = [
  { to: '/admin', label: 'Dashboard', icon: '▣', end: true },
  { to: '/admin/users', label: 'Users', icon: '☺' },
  { to: '/admin/invites', label: 'Invites', icon: '✉' },
  { to: '/admin/stories', label: 'Curated Stories', icon: '❋' },
  { to: '/admin/moderation', label: 'Moderation', icon: '⚑' },
  { to: '/admin/groups', label: 'Groups', icon: '◍' },
  { to: '/admin/analytics', label: 'Emotions Analytics', icon: '◔' },
  { to: '/admin/broadcasts', label: 'Broadcasts', icon: '◉' },
  { to: '/admin/campaigns', label: 'Campaigns', icon: '♡' },
  { to: '/admin/logs', label: 'Activity Logs', icon: '≡' },
];

export default function AdminLayout() {
  const { state, logout } = useApp();
  const navigate = useNavigate();
  const user = state.currentUser;
  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="app-shell admin-shell">
      <aside className="sidebar admin-sidebar">
        <div className="sidebar-brand" onClick={() => navigate('/admin')} role="button" tabIndex={0}>
          <span className="brand-mark admin-mark">ft</span>
          <div>
            <div className="brand-name">FeelTok</div>
            <div className="brand-tag">admin panel</div>
          </div>
        </div>
        <nav className="side-nav">
          {adminNav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => 'side-link' + (isActive ? ' active' : '')}>
              <span className="side-icon">{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="sidebar-user">
            <div className="avatar" style={{ background: '#2C2436' }}>{user?.avatar || 'A'}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user?.name}</div>
              <div className="sidebar-user-email">Administrator</div>
            </div>
          </div>
          <button className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogout}>Log out</button>
        </div>
      </aside>
      <div className="app-main">
        <header className="mobile-topbar">
          <div className="mobile-brand" onClick={() => navigate('/admin')}>
            <span className="brand-mark sm admin-mark">ft</span>
            <span className="brand-name">FeelTok Admin</span>
          </div>
          <button className="btn btn-outline btn-sm" onClick={handleLogout}>Log out</button>
        </header>
        <main className="app-content">
          <Outlet />
        </main>
        <nav className="mobile-nav admin-mobile-nav">
          {adminNav.slice(0, 5).map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => 'mobile-nav-link' + (isActive ? ' active' : '')}>
              <span className="m-icon">{n.icon}</span>
              <span className="m-label">{n.label.split(' ')[0]}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
