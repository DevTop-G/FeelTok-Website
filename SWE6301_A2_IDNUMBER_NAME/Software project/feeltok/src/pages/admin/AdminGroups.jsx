import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HI_SIX } from '../../data/seed';
import Avatar from '../../components/Avatar';
import { readImageAsDataUrl } from '../../utils/imageUpload';

export default function AdminGroups() {
  const {
    state,
    addGroupMember,
    rejectGroupRequest,
    removeGroupMember,
    toggleGroupAdmin,
    updateGroupDetails,
  } = useApp();

  const [manageId, setManageId] = useState(null);
  const [addUserId, setAddUserId] = useState('');

  const allPending = state.groups.flatMap((g) => {
    const reqIds = state.groupRequests?.[g.id] || [];
    return reqIds
      .map((uid) => ({ group: g, user: state.users.find((u) => u.id === uid) }))
      .filter((item) => item.user);
  });

  const managedGroup = manageId ? state.groups.find((g) => g.id === manageId) : null;
  const managedMembers = managedGroup ? (state.groupMembers[managedGroup.id] || []) : [];
  const managedRequests = managedGroup ? (state.groupRequests?.[managedGroup.id] || []) : [];
  const availableUsers = managedGroup
    ? state.users.filter((u) => !managedMembers.includes(u.id))
    : [];

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Administration</span>
        <h1>Group oversight</h1>
        <p>Monitor groups and communities, approve private group requests, and manage member access.</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card stat-card"><span className="stat-label">Total groups</span><div className="stat-value">{state.groups.length}</div><div className="stat-note">Active communities</div></div>
        <div className="card stat-card"><span className="stat-label">Public groups</span><div className="stat-value">{state.groups.filter(g=>g.privacy==='public').length}</div><div className="stat-note">Open to members</div></div>
        <div className="card stat-card"><span className="stat-label">Private groups</span><div className="stat-value">{state.groups.filter(g=>g.privacy==='private').length}</div><div className="stat-note">Admin approval required</div></div>
        <div className="card stat-card"><span className="stat-label">Pending requests</span><div className="stat-value">{allPending.length}</div><div className="stat-note">Awaiting private access</div></div>
      </div>

      <div className="card panel" style={{ marginBottom: 24 }}>
        <div className="panel-header">
          <div>
            <h3>Pending private group requests</h3>
            <p>Approve or decline member requests for private groups.</p>
          </div>
          {allPending.length > 0 && <span className="pill">{allPending.length} waiting</span>}
        </div>
        {allPending.length === 0 ? (
          <p className="muted small" style={{ margin: 0 }}>No pending join requests right now.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {allPending.map(({ group, user }) => (
              <div
                key={`${group.id}_${user.id}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'rgba(255,255,255,0.03)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Avatar src={user.photo} alt={user.name} fallback={user.avatar} color={user.color} size="sm" />
                  <div>
                    <div style={{ fontWeight: 600 }}>{user.name} <span className="small muted">{user.email}</span></div>
                    <div className="small muted">Requested access to <strong style={{ color: 'var(--ink)' }}>{group.name}</strong></div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary btn-sm" onClick={() => addGroupMember(group.id, user.id)}>Approve (Let in)</button>
                  <button className="btn btn-outline btn-sm" onClick={() => rejectGroupRequest(group.id, user.id)}>Decline</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card panel">
        <div className="panel-header"><div><h3>All groups</h3><p>Group details, owners, privacy controls, and membership access.</p></div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Group</th><th>Category</th><th>Owner</th><th>Members</th><th>Privacy</th><th>Status</th><th>Access</th></tr></thead>
            <tbody>
              {state.groups.map((g) => {
                const owner = state.users.find(u => u.id === g.ownerId);
                const h = HI_SIX.find(x => x.key === g.category);
                const reqCount = (state.groupRequests?.[g.id] || []).length;
                return (
                  <tr key={g.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar
                          src={g.photo}
                          alt={g.name}
                          fallback={h?.icon || '◍'}
                          color={h?.soft || '#F3ECF5'}
                          textColor={h?.color || '#641E71'}
                          size="sm"
                        />
                        <div>
                          <div style={{ fontWeight: 600 }}>{g.name}</div>
                          <div className="small muted" style={{ marginTop: 2 }}>{g.description}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="pill" style={{ background: h?.soft, color: h?.color, borderColor: 'transparent' }}>{h?.label || g.category}</span></td>
                    <td className="muted">{owner?.name || '—'}</td>
                    <td>{g.members}</td>
                    <td><span className={`status ${g.privacy === 'public' ? 'active' : 'reviewing'}`}>{g.privacy}</span></td>
                    <td><span className={`status ${g.status}`}>{g.status}</span></td>
                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setManageId(g.id);
                          setAddUserId('');
                        }}
                      >
                        Manage members{reqCount > 0 ? ` (${reqCount})` : ''}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {managedGroup && (
        <div className="modal-backdrop" onClick={() => setManageId(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar
                  src={managedGroup.photo}
                  alt={managedGroup.name}
                  fallback={HI_SIX.find((x) => x.key === managedGroup.category)?.icon || '◍'}
                  color={HI_SIX.find((x) => x.key === managedGroup.category)?.soft || '#F3ECF5'}
                  textColor={HI_SIX.find((x) => x.key === managedGroup.category)?.color || '#641E71'}
                  size="lg"
                />
                <div>
                  <h2 style={{ marginBottom: 4 }}>{managedGroup.name}</h2>
                  <p className="muted small" style={{ margin: 0 }}>{managedGroup.description}</p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  updateGroupDetails(managedGroup.id, {
                    privacy: managedGroup.privacy === 'public' ? 'private' : 'public',
                  })
                }
              >
                Privacy: {managedGroup.privacy === 'private' ? 'Private (Switch to Public)' : 'Public (Switch to Private)'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <label className="btn btn-outline btn-sm" style={{ marginBottom: 0, cursor: 'pointer' }}>
                {managedGroup.photo ? 'Change group photo' : 'Add group photo'}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    try {
                      const dataUrl = await readImageAsDataUrl(file);
                      updateGroupDetails(managedGroup.id, { photo: dataUrl });
                    } catch {
                      // ignore invalid file
                    }
                  }}
                />
              </label>
              {managedGroup.photo && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => updateGroupDetails(managedGroup.id, { photo: null })}
                >
                  Remove photo
                </button>
              )}
            </div>

            {managedRequests.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div className="small" style={{ fontWeight: 600, marginBottom: 8 }}>Pending join requests ({managedRequests.length})</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {managedRequests.map((uid) => {
                    const u = state.users.find((x) => x.id === uid);
                    if (!u) return null;
                    return (
                      <div key={uid} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <Avatar src={u.photo} alt={u.name} fallback={u.avatar} color={u.color} size="sm" />
                          <span>{u.name}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => addGroupMember(managedGroup.id, uid)}>Let in</button>
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => rejectGroupRequest(managedGroup.id, uid)}>Decline</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ marginBottom: 18 }}>
              <div className="small" style={{ fontWeight: 600, marginBottom: 8 }}>Add user directly to group</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <select
                  className="select"
                  value={addUserId}
                  onChange={(e) => setAddUserId(e.target.value)}
                  disabled={availableUsers.length === 0}
                >
                  <option value="">{availableUsers.length === 0 ? 'All users are already members' : 'Select a user…'}</option>
                  {availableUsers.map((u) => (
                    <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={!addUserId}
                  onClick={() => {
                    if (!addUserId) return;
                    addGroupMember(managedGroup.id, addUserId);
                    setAddUserId('');
                  }}
                >
                  Add member
                </button>
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <div className="small" style={{ fontWeight: 600, marginBottom: 8 }}>Current members ({managedMembers.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 220, overflowY: 'auto' }}>
                {managedMembers.map((uid) => {
                  const u = state.users.find((x) => x.id === uid);
                  if (!u) return null;
                  const isOwner = u.id === managedGroup.ownerId;
                  const isGroupAdmin = (managedGroup.adminIds || [managedGroup.ownerId]).includes(uid) || isOwner;
                  return (
                    <div key={uid} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Avatar src={u.photo} alt={u.name} fallback={u.avatar} color={u.color} size="sm" />
                        <span>
                          {u.name}
                          {isGroupAdmin && (
                            <span className="pill pill-coral" style={{ marginLeft: 6, fontSize: '0.68rem', padding: '2px 8px' }}>
                              {isOwner ? 'Group admin · Creator' : 'Group admin'}
                            </span>
                          )}
                        </span>
                      </div>
                      {!isOwner && (
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => toggleGroupAdmin(managedGroup.id, uid)}
                          >
                            {isGroupAdmin ? 'Remove admin' : 'Make admin'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => removeGroupMember(managedGroup.id, uid)}
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => setManageId(null)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
