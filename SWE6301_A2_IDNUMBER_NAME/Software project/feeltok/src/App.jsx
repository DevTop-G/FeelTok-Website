import { Navigate, Route, Routes } from 'react-router-dom';
import { useApp } from './context/AppContext';
import { PublicLayout, UserLayout } from './components/Layout';
import AdminLayout from './components/AdminLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CheckIn from './pages/CheckIn';
import Stories from './pages/Stories';
import CalendarPage from './pages/CalendarPage';
import Groups from './pages/Groups';
import Chat from './pages/Chat';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminInvites from './pages/admin/AdminInvites';
import AdminStories from './pages/admin/AdminStories';
import AdminModeration from './pages/admin/AdminModeration';
import AdminGroups from './pages/admin/AdminGroups';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminBroadcasts from './pages/admin/AdminBroadcasts';
import AdminCampaigns from './pages/admin/AdminCampaigns';
import AdminLogs from './pages/admin/AdminLogs';

function RequireUser({ children }) {
  const { state } = useApp();
  if (!state.currentUser) return <Navigate to="/login" replace />;
  if (state.currentUser.role === 'admin') return <Navigate to="/admin" replace />;
  return children;
}

function RequireAdmin({ children }) {
  const { state } = useApp();
  if (!state.currentUser) return <Navigate to="/login?admin=1" replace />;
  if (state.currentUser.role !== 'admin') return <Navigate to="/app" replace />;
  return children;
}

function PublicOnly({ children }) {
  const { state } = useApp();
  if (state.currentUser?.role === 'admin') return <Navigate to="/admin" replace />;
  if (state.currentUser) return <Navigate to="/app" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<PublicOnly><Landing /></PublicOnly>} />
        <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
        <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />
      </Route>

      <Route path="/app" element={<RequireUser><UserLayout /></RequireUser>}>
        <Route index element={<Dashboard />} />
        <Route path="checkin" element={<CheckIn />} />
        <Route path="stories" element={<Stories />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="groups" element={<Groups />} />
        <Route path="chat" element={<Chat />} />
        <Route path="explore" element={<Explore />} />
        <Route path="profile" element={<Profile />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>

      <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="invites" element={<AdminInvites />} />
        <Route path="stories" element={<AdminStories />} />
        <Route path="moderation" element={<AdminModeration />} />
        <Route path="groups" element={<AdminGroups />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="broadcasts" element={<AdminBroadcasts />} />
        <Route path="campaigns" element={<AdminCampaigns />} />
        <Route path="logs" element={<AdminLogs />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
