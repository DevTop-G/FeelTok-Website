import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Register() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', inviteCode: '', bio: '', story: '' });
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const next = (e) => {
    e.preventDefault();
    setError('');
    if (!form.inviteCode.trim()) { setError('An invite code is required to join FeelTok.'); return; }
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) { setError('Please fill in all required fields.'); return; }
    setStep(2);
  };

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const bio = [form.bio, form.story].filter(Boolean).join(' — ');
    const res = register({ name: form.name, email: form.email, bio, inviteCode: form.inviteCode });
    if (!res.ok) { setError(res.error); return; }
    navigate('/app');
  };

  return (
    <div className="auth-page">
      <div className="container auth-grid auth-single">
        <div className="card auth-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <span className="eyebrow" style={{ marginBottom: 0 }}>Step {step} of 2</span>
            <Link to="/" className="btn btn-outline btn-sm">← Back</Link>
          </div>
          <h1>{step === 1 ? 'Create your account' : 'Tell your story'}</h1>
          <p className="auth-sub">{step === 1 ? 'Join FeelTok with an invite code from someone you trust.' : 'FeelTok profiles begin with a story, not just a bio.'}</p>
          {error && <div className="auth-error">{error}</div>}

          {step === 1 ? (
            <form onSubmit={next}>
              <div className="field">
                <label htmlFor="inviteCode">Invite code *</label>
                <input id="inviteCode" value={form.inviteCode} onChange={set('inviteCode')} placeholder="e.g. FTK-AMINA" required />
              </div>
              <div className="field">
                <label htmlFor="name">Full name *</label>
                <input id="name" value={form.name} onChange={set('name')} placeholder="Your name" required />
              </div>
              <div className="field">
                <label htmlFor="regEmail">Email address *</label>
                <input id="regEmail" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required />
              </div>
              <div className="field">
                <label htmlFor="regPass">Password *</label>
                <input id="regPass" type="password" value={form.password} onChange={set('password')} placeholder="Create a password" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Continue</button>
              <div className="demo-box">
                <p>Demo invite codes you can use</p>
                <div className="demo-accounts">
                  {['FTK-AMINA', 'FTK-JOIN2'].map((c) => (
                    <button key={c} type="button" className="btn btn-outline btn-sm" onClick={() => setForm((f) => ({ ...f, inviteCode: c }))}>{c}</button>
                  ))}
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={submit}>
              <div className="field">
                <label htmlFor="bio">A little about you</label>
                <input id="bio" value={form.bio} onChange={set('bio')} placeholder="e.g. Teacher, parent, and tea lover" />
              </div>
              <div className="field">
                <label htmlFor="story">Your FeelTok story *</label>
                <textarea id="story" value={form.story} onChange={set('story')} placeholder="What brings you to FeelTok? Share a small moment, a hope, or what connection means to you..." required style={{ minHeight: 140 }} />
                <p className="small muted" style={{ marginTop: 8 }}>This becomes the heart of your story-based profile.</p>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Join FeelTok</button>
              </div>
            </form>
          )}

          <p className="auth-alt">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
