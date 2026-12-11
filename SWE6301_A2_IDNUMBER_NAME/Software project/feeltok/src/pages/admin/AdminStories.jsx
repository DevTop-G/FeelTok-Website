import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HI_SIX } from '../../data/seed';

const empty = { id: null, title: '', category: 'love', body: '', status: 'published', author: 'FeelTok Editorial' };

export default function AdminStories() {
  const { state, adminSaveCurated, adminDeleteCurated } = useApp();
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(false);

  const startEdit = (s) => { setForm({ ...s }); setEditing(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const startNew = () => { setForm(empty); setEditing(true); };

  const save = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    adminSaveCurated(form);
    setForm(empty);
    setEditing(false);
  };

  return (
    <div>
      <div className="page-header" style={{ display:'flex', justifyContent:'space-between', gap:16, alignItems:'flex-start', flexWrap:'wrap' }}>
        <div>
          <span className="eyebrow">Administration</span>
          <h1>Curated stories management</h1>
          <p>Create, edit, publish, and organise the editorial stories shown in the FeelTok feed.</p>
        </div>
        <button className="btn btn-primary" onClick={startNew}>New story</button>
      </div>

      {editing && (
        <div className="card panel" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>{form.id ? 'Edit curated story' : 'Create curated story'}</h3>
          <form onSubmit={save}>
            <div className="grid-2">
              <div className="field">
                <label>Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="field">
                <label>Hi Six category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {HI_SIX.map(h => <option key={h.key} value={h.key}>{h.label}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label>Body</label>
              <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} style={{ minHeight: 120 }} required />
            </div>
            <div className="grid-2">
              <div className="field">
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div className="field">
                <label>Author</label>
                <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </div>
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <button type="submit" className="btn btn-primary">{form.id ? 'Save changes' : 'Publish story'}</button>
              <button type="button" className="btn btn-outline" onClick={() => { setEditing(false); setForm(empty); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card panel">
        <div className="panel-header"><div><h3>All curated stories</h3><p>{state.curatedStories.length} stories in the content library.</p></div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Title</th><th>Category</th><th>Author</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {state.curatedStories.map((s) => {
                const h = HI_SIX.find(x => x.key === s.category);
                return (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.title}</td>
                    <td><span className="pill" style={{ background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.label || s.category}</span></td>
                    <td className="muted">{s.author}</td>
                    <td><span className={`status ${s.status}`}>{s.status}</span></td>
                    <td>
                      <div className="inline-actions">
                        <button className="btn btn-outline btn-sm" onClick={() => startEdit(s)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => { if (window.confirm('Delete this curated story?')) adminDeleteCurated(s.id); }}>Delete</button>
                      </div>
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
