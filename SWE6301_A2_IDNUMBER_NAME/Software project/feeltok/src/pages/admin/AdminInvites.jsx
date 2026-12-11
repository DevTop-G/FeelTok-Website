import { useState } from 'react';
import { useApp } from '../../context/AppContext';

function randomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'FTK-';
  for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export default function AdminInvites() {
  const { state, adminAddInvite, adminRevokeInvite } = useApp();
  const [code, setCode] = useState(randomCode());

  const create = (e) => {
    e.preventDefault();
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    if (state.invites.some(i => i.code.toUpperCase() === clean)) { alert('That code already exists.'); return; }
    adminAddInvite(clean);
    setCode(randomCode());
  };

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Administration</span>
        <h1>Invite management</h1>
        <p>Generate and track invite-only registration codes and referral relationships.</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card panel">
          <div className="panel-header"><div><h3>Generate invite code</h3><p>Create a unique invite code for new members.</p></div></div>
          <form onSubmit={create}>
            <div className="field">
              <label htmlFor="code">Invite code</label>
              <input id="code" value={code} onChange={(e) => setCode(e.target.value)} />
            </div>
            <div style={{ display:'flex', gap:8 }}>
              <button type="submit" className="btn btn-primary">Generate code</button>
              <button type="button" className="btn btn-outline" onClick={() => setCode(randomCode())}>Randomise</button>
            </div>
          </form>
          <div className="divider" />
          <p className="small muted">Invite-only registration ensures new members join through trusted connections. Codes can be revoked at any time.</p>
        </div>

        <div className="card panel">
          <div className="panel-header"><div><h3>Referral overview</h3><p>How members are joining FeelTok.</p></div></div>
          <div className="grid-2">
            <div className="stat-card card" style={{ boxShadow:'none' }}>
              <span className="stat-label">Total codes</span>
              <div className="stat-value">{state.invites.length}</div>
            </div>
            <div className="stat-card card" style={{ boxShadow:'none' }}>
              <span className="stat-label">Used</span>
              <div className="stat-value">{state.invites.filter(i=>i.status==='used').length}</div>
            </div>
            <div className="stat-card card" style={{ boxShadow:'none' }}>
              <span className="stat-label">Active</span>
              <div className="stat-value">{state.invites.filter(i=>i.status==='active').length}</div>
            </div>
            <div className="stat-card card" style={{ boxShadow:'none' }}>
              <span className="stat-label">Revoked</span>
              <div className="stat-value">{state.invites.filter(i=>i.status==='revoked').length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card panel" style={{ marginTop: 24 }}>
        <div className="panel-header"><div><h3>All invite codes</h3><p>Track status and who used each code.</p></div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Created by</th><th>Created on</th><th>Used by</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {state.invites.map((i) => (
                <tr key={i.code}>
                  <td style={{ fontWeight: 700, letterSpacing: '0.03em' }}>{i.code}</td>
                  <td className="muted">{i.createdBy}</td>
                  <td className="muted">{i.createdOn}</td>
                  <td className="muted">{i.usedBy}</td>
                  <td><span className={`status ${i.status}`}>{i.status}</span></td>
                  <td>
                    {i.status === 'active' ? (
                      <button className="btn btn-danger btn-sm" onClick={() => adminRevokeInvite(i.code)}>Revoke</button>
                    ) : <span className="small muted">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
