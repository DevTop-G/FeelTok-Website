import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AdminLogs() {
  const { state } = useApp();
  const [q, setQ] = useState('');

  const logs = useMemo(() => {
    const term = q.toLowerCase();
    return state.adminLogs.filter(l => !term || l.action.toLowerCase().includes(term) || l.actor.toLowerCase().includes(term) || (l.date||'').toLowerCase().includes(term));
  }, [state.adminLogs, q]);

  const exportCsv = () => {
    const rows = [['Date','Actor','Action']];
    logs.forEach(l => rows.push([l.date, l.actor, l.action]));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'feeltok-admin-logs.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div>
      <div className="page-header" style={{ display:'flex', justifyContent:'space-between', gap:16, alignItems:'flex-start', flexWrap:'wrap' }}>
        <div>
          <span className="eyebrow">Administration</span>
          <h1>Activity logs & data exports</h1>
          <p>Audit trail of important admin actions, with filtering and CSV export.</p>
        </div>
        <button className="btn btn-outline" onClick={exportCsv}>Export CSV</button>
      </div>

      <div className="card panel">
        <div className="toolbar">
          <input className="grow" placeholder="Filter logs by action, actor, or date..." value={q} onChange={(e) => setQ(e.target.value)} />
          <span className="small muted">{logs.length} log(s)</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Actor</th><th>Action</th></tr></thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id}>
                  <td className="muted" style={{ whiteSpace: 'nowrap' }}>{l.date}</td>
                  <td>{l.actor}</td>
                  <td>{l.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {logs.length === 0 && <div className="empty"><p>No logs match your filter.</p></div>}
      </div>

      <div className="card panel" style={{ marginTop: 24 }}>
        <div className="panel-header"><div><h3>Data export options</h3><p>Available exports for authorised administrators (prototype demonstrates CSV export).</p></div></div>
        <div className="grid-3">
          {[
            { title: 'User records', desc: 'Export registered users and account status (available in User Management).' },
            { title: 'Admin activity logs', desc: 'Export the audit trail shown on this page as CSV.' },
            { title: 'Platform stats', desc: 'In production, export check-in, story, group, and invitation statistics with permission controls.' },
          ].map((x) => (
            <div key={x.title} className="card" style={{ padding: 18, boxShadow: 'none' }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{x.title}</div>
              <p className="small muted" style={{ lineHeight: 1.7 }}>{x.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
