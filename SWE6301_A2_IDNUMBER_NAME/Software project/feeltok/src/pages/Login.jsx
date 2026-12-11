import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const isAdmin = params.get('admin') === '1';
  const [email, setEmail] = useState(isAdmin ? 'admin@feeltok.com' : 'amina@feeltok.com');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(email, password, isAdmin);
    if (!res.ok) { setError(res.error); return; }
    navigate(isAdmin ? '/admin' : '/app');
  };

  const fillDemo = (demoEmail, admin) => {
    setEmail(demoEmail);
    setPassword('demo123');
    setError('');
    // if admin demo clicked but on user form, navigate
    if (admin && !isAdmin) { navigate('/login?admin=1'); }
    if (!admin && isAdmin) { navigate('/login'); }
  };

  return (
    <div className="auth-page">
      <div className="container auth-grid auth-single">
        <div className="card auth-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <span className="eyebrow" style={{ marginBottom: 0 }}>{isAdmin ? 'Administrator' : 'Member login'}</span>
            <Link to="/" className="btn btn-outline btn-sm">← Back</Link>
          </div>
          <h1>{isAdmin ? 'Admin sign in' : 'Welcome back'}</h1>
          <p className="auth-sub">{isAdmin ? 'Secure access for authorised FeelTok administrators.' : 'Log in to your FeelTok account.'}</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              {isAdmin ? 'Sign in to admin panel' : 'Sign in'}
            </button>
          </form>

          <div className="demo-box">
            <p>Demo accounts (prototype)</p>
            <div className="demo-accounts">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => fillDemo('amina@feeltok.com', false)}>Amina (user)</button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => fillDemo('ravi@feeltok.com', false)}>Ravi (user)</button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => { setEmail('admin@feeltok.com'); setPassword('demo123'); navigate('/login?admin=1'); }}>Admin</button>
            </div>
          </div>

          <p className="auth-alt">
            {isAdmin ? (
              <>Not an admin? <Link to="/login">Go to member login</Link></>
            ) : (
              <>New to FeelTok? <Link to="/register">Join with an invite</Link> · <Link to="/login?admin=1">Admin login</Link></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
