import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const empty = { title: '', org: '', desc: '', goal: 100000, raised: 0, link: 'https://', image: '🤝' };

export default function AdminCampaigns() {
  const { state, adminAddCampaign, adminRemoveCampaign } = useApp();
  const [form, setForm] = useState(empty);
  const [show, setShow] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    adminAddCampaign({ ...form, goal: Number(form.goal) || 0, raised: Number(form.raised) || 0 });
    setForm(empty);
    setShow(false);
  };

  return (
    <div>
      <div className="page-header" style={{ display:'flex', justifyContent:'space-between', gap:16, alignItems:'flex-start', flexWrap:'wrap' }}>
        <div>
          <span className="eyebrow">Administration</span>
          <h1>Crowdfunding & Spread Smiles</h1>
          <p>Manage campaign links, partner initiatives, and content shown in the Spread Smiles section.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShow(v=>!v)}>{show ? 'Close' : 'Add campaign'}</button>
      </div>

      {show && (
        <div className="card panel" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Add campaign / initiative</h3>
          <form onSubmit={submit} className="grid-2">
            <div className="field"><label>Title</label><input value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} required /></div>
            <div className="field"><label>Organisation</label><input value={form.org} onChange={(e)=>setForm({...form,org:e.target.value})} required /></div>
            <div className="field" style={{ gridColumn:'1 / -1' }}><label>Description</label><textarea value={form.desc} onChange={(e)=>setForm({...form,desc:e.target.value})} required /></div>
            <div className="field"><label>Goal (Rs.)</label><input type="number" value={form.goal} onChange={(e)=>setForm({...form,goal:e.target.value})} /></div>
            <div className="field"><label>Raised (Rs.)</label><input type="number" value={form.raised} onChange={(e)=>setForm({...form,raised:e.target.value})} /></div>
            <div className="field"><label>External link</label><input value={form.link} onChange={(e)=>setForm({...form,link:e.target.value})} /></div>
            <div className="field"><label>Icon/emoji</label><input value={form.image} onChange={(e)=>setForm({...form,image:e.target.value})} /></div>
            <div className="field" style={{ gridColumn:'1 / -1' }}><button type="submit" className="btn btn-primary">Add campaign</button></div>
          </form>
        </div>
      )}

      <div className="card panel">
        <div className="panel-header"><div><h3>Active campaigns</h3><p>Campaigns currently visible in Spread Smiles.</p></div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Campaign</th><th>Organisation</th><th>Progress</th><th>Link</th><th>Action</th></tr></thead>
            <tbody>
              {state.campaigns.map((c) => {
                const pct = Math.min(100, Math.round((c.raised / (c.goal || 1)) * 100));
                return (
                  <tr key={c.id}>
                    <td><div style={{ display:'flex', gap:10, alignItems:'center' }}><span style={{ fontSize:'1.4rem' }}>{c.image}</span><div><div style={{ fontWeight:600 }}>{c.title}</div><div className="small muted">{c.desc.slice(0,60)}{c.desc.length>60?'…':''}</div></div></div></td>
                    <td className="muted">{c.org}</td>
                    <td style={{ minWidth: 160 }}>
                      <div className="small muted" style={{ marginBottom: 6 }}>Rs. {Number(c.raised).toLocaleString()} / {Number(c.goal).toLocaleString()} ({pct}%)</div>
                      <div className="bar-track" style={{ height: 8 }}><div className="bar-fill" style={{ width: `${pct}%`, background: '#7FAE8A' }} /></div>
                    </td>
                    <td><a href={c.link} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">Open</a></td>
                    <td><button className="btn btn-danger btn-sm" onClick={() => { if(window.confirm('Remove this campaign?')) adminRemoveCampaign(c.id); }}>Remove</button></td>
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
