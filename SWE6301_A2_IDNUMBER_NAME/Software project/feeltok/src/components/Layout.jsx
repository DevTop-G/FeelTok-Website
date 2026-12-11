import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SearchIcon from './SearchIcon';
import Avatar from './Avatar';

const navItems = [
  { to: '/app', label: 'Home', icon: '⌂', end: true },
  { to: '/app/checkin', label: 'Check-in', icon: '◌' },
  { to: '/app/stories', label: 'Stories', icon: '❋' },
  { to: '/app/calendar', label: 'Calendar', icon: '▦' },
  { to: '/app/groups', label: 'Groups', icon: '◍' },
  { to: '/app/chat', label: 'Messages', icon: '✉' },
  { to: '/app/explore', label: 'Explore', icon: <SearchIcon size={16} /> },
  { to: '/app/profile', label: 'Profile', icon: '☺' },
];

export function UserLayout() {
  const { state, logout } = useApp();
  const navigate = useNavigate();
  const user = state.currentUser;
  const unread = state.notifications.filter((n) => (!n.to || n.to === user?.id) && !n.read).length;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand" onClick={() => navigate('/app')} role="button" tabIndex={0}>
          <span className="brand-mark">ft</span>
          <div>
            <div className="brand-name">FeelTok</div>
            <div className="brand-tag">feel the need</div>
          </div>
        </div>
        <nav className="side-nav">
          {navItems.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => 'side-link' + (isActive ? ' active' : '')}>
              <span className="side-icon">{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <NavLink to="/app/notifications" className={({ isActive }) => 'side-link' + (isActive ? ' active' : '')}>
            <span className="side-icon">◔</span>
            <span>Notifications</span>
            {unread > 0 && <span className="nav-badge">{unread}</span>}
          </NavLink>
          <div
            className="sidebar-user is-clickable"
            role="button"
            tabIndex={0}
            title="Edit profile"
            onClick={() => navigate('/app/profile', { state: { edit: true } })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigate('/app/profile', { state: { edit: true } });
              }
            }}
          >
            <Avatar src={user?.photo} alt={user?.name} fallback={user?.avatar || '?'} color={user?.color || '#641E71'} />
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user?.name}</div>
              <div className="sidebar-user-email">{user?.email}</div>
            </div>
          </div>
          <button className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogout}>Log out</button>
        </div>
      </aside>
      <div className="app-main">
        <header className="mobile-topbar">
          <div className="mobile-brand" onClick={() => navigate('/app')}>
            <span className="brand-mark sm">ft</span>
            <span className="brand-name">FeelTok</span>
          </div>
          <div className="mobile-top-actions">
            <NavLink to="/app/notifications" className="mobile-bell" aria-label="Notifications">
              ◔{unread > 0 && <span className="dot" />}
            </NavLink>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Log out</button>
          </div>
        </header>
        <main className="app-content">
          <Outlet />
        </main>
        <nav className="mobile-nav">
          {navItems.filter(n => ['/app','/app/checkin','/app/stories','/app/chat','/app/explore','/app/profile'].includes(n.to)).map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => 'mobile-nav-link' + (isActive ? ' active' : '')}>
              <span className="m-icon">{n.icon}</span>
              <span className="m-label">{n.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function PublicLayout() {
  return (
    <div className="public-shell">
      <header className="public-header">
        <div className="container public-header-inner">
          <NavLink to="/" className="sidebar-brand">
            <span className="brand-mark">ft</span>
            <div>
              <div className="brand-name">FeelTok</div>
              <div className="brand-tag">feel the need</div>
            </div>
          </NavLink>
          <div className="public-header-actions">
            <NavLink to="/login" className="btn btn-ghost">Log in</NavLink>
            <NavLink to="/register" className="btn btn-primary btn-sm">Join FeelTok</NavLink>
          </div>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="public-footer">
        <div className="container public-footer-inner">
          <div>
            <div className="brand-name serif" style={{ fontSize: '1.3rem' }}>FeelTok</div>
            <p className="muted small" style={{ marginTop: 6 }}>Feel the need. Knead the feel.</p>
          </div>
          <p className="muted small">SWE6301 Agile Programming — Assessment 2 Prototype (2026/27)</p>
        </div>
      </footer>
    </div>
  );
}
