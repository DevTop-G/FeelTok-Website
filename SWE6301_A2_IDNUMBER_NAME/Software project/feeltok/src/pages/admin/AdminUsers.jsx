import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AdminUsers() {
  const { state, adminUpdateUser } = useApp();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState(null);

  const users = useMemo(() => {
    const term = q.toLowerCase();
    return state.users.filter((u) => u.role !== 'admin')
      .filter((u) => !term || u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term))
      .filter((u) => status === 'all' || u.status === status);
  }, [state.users, q, status]);

  const toggleStatus = (u) => {
    adminUpdateUser(u.id, { status: u.status === 'active' ? 'suspended' : 'active' });
  };

  const exportCsv = () => {
    const rows = [['Name','Email','Joined','Status','Location','Invite Code']];
    users.forEach(u => rows.push([u.name,u.email,u.joined,u.status,u.location||'',u.inviteCode||'']));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'feeltok-users.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div>
      <div className="page-header" style={{ display:'flex', justifyContent:'space-between', gap:16, alignItems:'flex-start', flexWrap:'wrap' }}>
        <div>
          <span className="eyebrow">Administration</span>
          <h1>User management</h1>
          <p>View, search, filter, and manage registered FeelTok members.</p>
        </div>
        <button className="btn btn-outline" onClick={exportCsv}>Export CSV</button>
      </div>

      <div className="card panel">
        <div className="toolbar">
          <input className="grow" placeholder="Search by name or email..." value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
          <span className="small muted">{users.length} user(s)</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>User</th><th>Email</th><th>Joined</th><th>Location</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><div style={{ display:'flex', alignItems:'center', gap:10 }}><span className="avatar avatar-sm" style={{ background: u.color }}>{u.avatar}</span><div><div style={{ fontWeight:600 }}>{u.name}</div><div className="small muted">{u.inviteCode}</div></div></div></td>
                  <td className="muted">{u.email}</td>
                  <td className="muted">{u.joined}</td>
                  <td className="muted">{u.location || '—'}</td>
                  <td><span className={`status ${u.status}`}>{u.status}</span></td>
                  <td>
                    <div className="inline-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(u)}>View</button>
                      <button className={`btn btn-sm ${u.status === 'active' ? 'btn-danger' : 'btn-outline'}`} onClick={() => toggleStatus(u)}>
                        {u.status === 'active' ? 'Suspend' : 'Reactivate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {users.length === 0 && <div className="empty"><p>No users match your filters.</p></div>}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>User details</h3>
            <div style={{ display:'flex', gap:14, alignItems:'center', marginBottom: 18 }}>
              <div className="avatar avatar-lg" style={{ background: selected.color }}>{selected.avatar}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{selected.name}</div>
                <div className="muted small">{selected.email}</div>
              </div>
            </div>
            <table>
              <tbody>
                <tr><th>Status</th><td><span className={`status ${selected.status}`}>{selected.status}</span></td></tr>
                <tr><th>Joined</th><td>{selected.joined}</td></tr>
                <tr><th>Location</th><td>{selected.location || '—'}</td></tr>
                <tr><th>Invite code</th><td>{selected.inviteCode}</td></tr>
                <tr><th>Bio</th><td>{selected.bio || '—'}</td></tr>
              </tbody>
            </table>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setSelected(null)}>Close</button>
              <button className={`btn ${selected.status === 'active' ? 'btn-danger' : 'btn-primary'}`} onClick={() => { toggleStatus(selected); setSelected({ ...selected, status: selected.status === 'active' ? 'suspended' : 'active' }); }}>
                {selected.status === 'active' ? 'Suspend account' : 'Reactivate account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
