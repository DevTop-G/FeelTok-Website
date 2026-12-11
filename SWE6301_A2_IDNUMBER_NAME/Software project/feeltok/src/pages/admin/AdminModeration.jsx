import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AdminModeration() {
  const { state, adminUpdateReport, adminUpdateUser } = useApp();
  const [filter, setFilter] = useState('all');

  const reports = state.reports.filter(r => filter === 'all' || r.status === filter);

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Administration</span>
        <h1>Activity monitoring & moderation</h1>
        <p>Review reported content, monitor platform activity, and take moderation action to keep FeelTok safe.</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card stat-card"><span className="stat-label">Open reports</span><div className="stat-value">{state.reports.filter(r=>r.status==='open').length}</div><div className="stat-note">Needs review</div></div>
        <div className="card stat-card"><span className="stat-label">In review</span><div className="stat-value">{state.reports.filter(r=>r.status==='reviewing').length}</div><div className="stat-note">Being handled</div></div>
        <div className="card stat-card"><span className="stat-label">Resolved</span><div className="stat-value">{state.reports.filter(r=>r.status==='resolved').length}</div><div className="stat-note">Action taken</div></div>
        <div className="card stat-card"><span className="stat-label">Suspended users</span><div className="stat-value">{state.users.filter(u=>u.status==='suspended').length}</div><div className="stat-note">Currently restricted</div></div>
      </div>

      <div className="card panel" style={{ marginBottom: 24 }}>
        <div className="panel-header" style={{ marginBottom: 12 }}>
          <div><h3>Reported content</h3><p>Review and resolve reports submitted by users.</p></div>
          <div className="chip-row" style={{ margin: 0 }}>
            {['all','open','reviewing','resolved'].map(s => (
              <button key={s} className={`chip ${filter===s?'active':''}`} onClick={() => setFilter(s)}>{s[0].toUpperCase()+s.slice(1)}</button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Type</th><th>Target</th><th>Reporter</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td className="muted">{r.id}</td>
                  <td><span className="pill">{r.type}</span></td>
                  <td>{r.target}</td>
                  <td className="muted">{r.reporter}</td>
                  <td className="muted">{r.date}</td>
                  <td><span className={`status ${r.status}`}>{r.status}</span></td>
                  <td>
                    <div className="inline-actions">
                      {r.status !== 'reviewing' && <button className="btn btn-outline btn-sm" onClick={() => adminUpdateReport(r.id, 'reviewing')}>Review</button>}
                      {r.status !== 'resolved' && <button className="btn btn-primary btn-sm" onClick={() => adminUpdateReport(r.id, 'resolved')}>Resolve</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {reports.length === 0 && <div className="empty"><p>No reports in this view.</p></div>}
      </div>

      <div className="card panel">
        <div className="panel-header"><div><h3>Recent user activity (moderation view)</h3><p>Monitor recent stories and take action where needed.</p></div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Author</th><th>Story</th><th>Category</th><th>Visibility</th><th>Date</th><th>Action</th></tr></thead>
            <tbody>
              {state.stories.slice(0, 8).map((s) => {
                const u = state.users.find(x => x.id === s.authorId);
                return (
                  <tr key={s.id}>
                    <td>{s.author}</td>
                    <td style={{ maxWidth: 320 }}>{s.title}</td>
                    <td className="muted">{s.category}</td>
                    <td className="muted">{s.visibility}</td>
                    <td className="muted">{s.date}</td>
                    <td>
                      {u && u.role !== 'admin' ? (
                        <button className={`btn btn-sm ${u.status === 'suspended' ? 'btn-outline' : 'btn-danger'}`} onClick={() => adminUpdateUser(u.id, { status: u.status === 'suspended' ? 'active' : 'suspended' })}>
                          {u.status === 'suspended' ? 'Reactivate user' : 'Suspend user'}
                        </button>
                      ) : <span className="small muted">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
