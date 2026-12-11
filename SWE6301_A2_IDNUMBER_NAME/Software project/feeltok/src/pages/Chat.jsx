import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HI_SIX } from '../data/seed';
import SearchIcon from '../components/SearchIcon';
import Avatar from '../components/Avatar';
import { readImageAsDataUrl } from '../utils/imageUpload';

const QUICK_REACTIONS = ['❤️', '🙏', '😊', '👏', '✨'];
const COMPOSE_EMOJIS = ['😊', '🙏', '❤️', '✨', '👏', '💜', '🌱', '🎉'];

function highlightMatch(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="chat-highlight">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function Chat() {
  const {
    state,
    sendMessage,
    markConversationRead,
    toggleGroupMembership,
    requestJoinGroup,
    addGroupMember,
    rejectGroupRequest,
    removeGroupMember,
    toggleGroupAdmin,
    updateGroupDetails,
    toggleMessageReaction,
    deleteMessage,
  } = useApp();
  const location = useLocation();
  const me = state.currentUser;

  const [selection, setSelection] = useState({ locationKey: location.key, id: location.state?.chatId || null });
  const selectedId = selection.locationKey === location.key
    ? selection.id
    : (location.state?.chatId || selection.id);
  const [filterTab, setFilterTab] = useState('all'); // all | dms | groups
  const [searchQuery, setSearchQuery] = useState('');
  const [inChatSearchOpen, setInChatSearchOpen] = useState(false);
  const [inChatQuery, setInChatQuery] = useState('');
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [showEmojiTray, setShowEmojiTray] = useState(false);
  const [showGroupInfo, setShowGroupInfo] = useState(false);
  const [editGroup, setEditGroup] = useState({ name: '', description: '' });
  const [groupPhotoErr, setGroupPhotoErr] = useState('');
  const [addMemberId, setAddMemberId] = useState('');
  const messagesEndRef = useRef(null);

  // Route state selection updates automatically when location.key changes

  // Build unified list: personal DMs + ALL groups (both public and private)
  const allItems = useMemo(() => {
    const dms = state.conversations
      .filter((c) => !c.isGroup && (c.participants || []).includes(me?.id))
      .map((c) => {
        const otherId = (c.participants || []).find((id) => id !== me?.id);
        const other = state.users.find((u) => u.id === otherId) || { name: 'FeelTok member', avatar: '?', color: '#8E7AA8' };
        const unread = (c.unreadBy || []).includes(me?.id);
        return {
          id: c.id,
          isGroup: false,
          title: other.name,
          subtitle: 'Private conversation',
          other,
          messages: c.messages || [],
          visibleMessages: c.messages || [],
          last: c.last || 'Say hello 👋',
          unread,
          canAccess: true,
        };
      });

    const groupItems = state.groups.map((g) => {
      const convId = `grp_${g.id}`;
      const conv = state.conversations.find((c) => c.id === convId || c.groupId === g.id);
      const memberIds = state.groupMembers[g.id] || [];
      const isMember = memberIds.includes(me?.id);
      const adminIds = Array.from(new Set([...(g.adminIds || []), g.ownerId].filter(Boolean)));
      const isOwner = g.ownerId === me?.id;
      const isGroupAdmin = adminIds.includes(me?.id) || isOwner;
      const pendingIds = (state.groupRequests || {})[g.id] || [];
      const isRequested = pendingIds.includes(me?.id);
      const h = HI_SIX.find((x) => x.key === g.category);
      const joinedMap = (state.groupJoinedAt || {})[g.id] || {};
      const joinedIdx = isMember ? (joinedMap[me?.id] ?? 0) : (conv?.messages?.length || 0);
      const rawMessages = conv?.messages || [];
      const visibleMessages = isMember ? rawMessages.slice(joinedIdx) : [];
      const lastVisible = visibleMessages[visibleMessages.length - 1];
      const preview = isMember
        ? (lastVisible ? (lastVisible.from === 'system' ? lastVisible.text : lastVisible.text) : (conv?.last || g.description))
        : g.privacy === 'public'
          ? 'Public group · Tap to join and chat'
          : isRequested
            ? 'Private group · Pending admin approval'
            : 'Private group · Request access to join';

      return {
        id: conv?.id || convId,
        isGroup: true,
        group: g,
        pillar: h,
        memberIds,
        adminIds,
        isMember,
        isOwner,
        isGroupAdmin,
        pendingIds,
        isRequested,
        title: g.name,
        subtitle: `${g.privacy === 'private' ? 'Private' : 'Public'} group · ${Math.max(g.members || 0, memberIds.length)} members`,
        messages: rawMessages,
        visibleMessages,
        last: preview,
        unread: isMember && (conv?.unreadBy || []).includes(me?.id),
        canAccess: isMember,
      };
    });

    return [...groupItems, ...dms];
  }, [state.conversations, state.groups, state.groupMembers, state.groupRequests, state.groupJoinedAt, state.users, me]);

  // Filter by tab and search query (matches title, description, or message text)
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems
      .filter((item) => {
        if (filterTab === 'dms' && item.isGroup) return false;
        if (filterTab === 'groups' && !item.isGroup) return false;
        if (!q) return true;
        if (item.title.toLowerCase().includes(q)) return true;
        if (item.group?.description?.toLowerCase().includes(q)) return true;
        return item.visibleMessages.some((m) => (m.text || '').toLowerCase().includes(q));
      })
      .map((item) => {
        const q2 = searchQuery.trim().toLowerCase();
        const matchedMsg = q2
          ? item.visibleMessages.find((m) => (m.text || '').toLowerCase().includes(q2))
          : null;
        return { ...item, matchedMsg };
      });
  }, [allItems, filterTab, searchQuery]);

  const activeId = useMemo(() => {
    if (selectedId && allItems.some((i) => i.id === selectedId)) return selectedId;
    return filteredItems[0]?.id || allItems[0]?.id || null;
  }, [selectedId, allItems, filteredItems]);

  const active = useMemo(() => allItems.find((i) => i.id === activeId) || null, [allItems, activeId]);

  useEffect(() => {
    if (activeId && active?.unread) {
      markConversationRead(activeId);
    }
  }, [activeId, active?.unread, markConversationRead]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [active?.id, active?.visibleMessages?.length]);

  const displayedMessages = useMemo(() => {
    if (!active) return [];
    const q = inChatQuery.trim().toLowerCase();
    if (!q) return active.visibleMessages;
    return active.visibleMessages.filter((m) => (m.text || '').toLowerCase().includes(q));
  }, [active, inChatQuery]);

  const openItem = (item) => {
    setSelection({ locationKey: location.key, id: item.id });
    setReplyTo(null);
    setInChatQuery('');
    setShowGroupInfo(false);
    if (item.unread) markConversationRead(item.id);
  };

  const onSend = (e) => {
    e.preventDefault();
    if (!text.trim() || !active || !active.canAccess) return;
    sendMessage(active.id, text.trim(), replyTo);
    setText('');
    setReplyTo(null);
    setShowEmojiTray(false);
  };

  const openGroupInfoModal = () => {
    if (!active?.group) return;
    setEditGroup({ name: active.group.name, description: active.group.description || '' });
    setGroupPhotoErr('');
    const nonMembers = state.users.filter((u) => u.role !== 'admin' && !active.memberIds.includes(u.id));
    setAddMemberId(nonMembers[0]?.id || '');
    setShowGroupInfo(true);
  };

  const handleGroupPhotoUpload = async (file) => {
    if (!file || !active?.group) return;
    setGroupPhotoErr('');
    try {
      const dataUrl = await readImageAsDataUrl(file);
      updateGroupDetails(active.group.id, { photo: dataUrl });
    } catch (err) {
      setGroupPhotoErr(err.message || 'Could not upload group photo.');
    }
  };

  const saveGroupInfo = (e) => {
    e.preventDefault();
    if (!active?.group || !editGroup.name.trim()) return;
    updateGroupDetails(active.group.id, {
      name: editGroup.name.trim(),
      description: editGroup.description.trim(),
    });
    setShowGroupInfo(false);
  };

  const canManageActiveGroup = Boolean(
    active?.isGroup && (active.isGroupAdmin || me?.role === 'admin')
  );

  const nonMembersForActive = active?.isGroup
    ? state.users.filter((u) => u.role !== 'admin' && !active.memberIds.includes(u.id))
    : [];

  return (
    <div>
      <div className="page-header">
        <span className="eyebrow">Messages</span>
        <h1>Chats & Group Circles</h1>
        <p>Message friends directly or connect in public and private groups.</p>
      </div>

      <div className="chat-layout">
        <div className="chat-list">
          <div className="chat-list-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <h3>Messages</h3>
              <span className="small muted">{allItems.length} total</span>
            </div>
            <div className="chat-search-wrap">
              <div className="search-input-field">
                <SearchIcon size={15} className="search-input-icon" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search messages or groups..."
                  aria-label="Search messages and groups"
                />
              </div>
            </div>
            <div className="chip-row" style={{ marginTop: 10, marginBottom: 0 }}>
              {[
                ['all', `All (${allItems.length})`],
                ['groups', `Groups (${allItems.filter((i) => i.isGroup).length})`],
                ['dms', `Direct (${allItems.filter((i) => !i.isGroup).length})`],
              ].map(([k, label]) => (
                <button key={k} type="button" className={`chip ${filterTab === k ? 'active' : ''}`} style={{ padding: '5px 11px', fontSize: '0.74rem' }} onClick={() => setFilterTab(k)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="chat-list-scroll">
            {filteredItems.length === 0 && (
              <div className="empty"><p>No matching chats or messages.</p></div>
            )}
            {filteredItems.map((c) => (
              <button
                type="button"
                key={c.id}
                className={`chat-item ${activeId === c.id ? 'active' : ''}`}
                onClick={() => openItem(c)}
                style={{ width: '100%', textAlign: 'left' }}
              >
                {c.isGroup ? (
                  <Avatar
                    src={c.group.photo}
                    alt={c.title}
                    fallback={c.pillar?.icon || '◍'}
                    color={c.pillar?.soft || '#F3ECF5'}
                    textColor={c.pillar?.color || '#641E71'}
                    style={{ fontSize: '1.05rem' }}
                  />
                ) : (
                  <Avatar src={c.other.photo} alt={c.other.name} fallback={c.other.avatar} color={c.other.color} />
                )}
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, alignItems: 'center' }}>
                    <span className="chat-item-name" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {highlightMatch(c.title, searchQuery)}
                    </span>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexShrink: 0 }}>
                      {c.isGroup && (
                        <span className={`chat-privacy-tag ${c.group.privacy}`}>
                          {c.group.privacy === 'private' ? 'Private' : 'Public'}
                        </span>
                      )}
                      {c.unread && <span className="nav-badge" style={{ marginLeft: 0 }}>•</span>}
                    </div>
                  </div>
                  <div className="chat-item-last">
                    {c.matchedMsg ? (
                      <>Match: {highlightMatch(c.matchedMsg.text, searchQuery)}</>
                    ) : (
                      c.last
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="chat-pane">
          {active ? (
            <>
              <div className="chat-pane-header" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                  {active.isGroup ? (
                    <Avatar
                      src={active.group.photo}
                      alt={active.title}
                      fallback={active.pillar?.icon || '◍'}
                      color={active.pillar?.soft || '#F3ECF5'}
                      textColor={active.pillar?.color || '#641E71'}
                      style={{ fontSize: '1.1rem' }}
                    />
                  ) : (
                    <Avatar src={active.other.photo} alt={active.other.name} fallback={active.other.avatar} color={active.other.color} />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span>{active.title}</span>
                      {active.isGroup && (
                        <span className={`chat-privacy-tag ${active.group.privacy}`}>
                          {active.group.privacy === 'private' ? 'Private' : 'Public'}
                        </span>
                      )}
                    </div>
                    <div className="small muted" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {active.isGroup
                        ? `${active.memberIds.map((id) => state.users.find((u) => u.id === id)?.name.split(' ')[0]).filter(Boolean).join(', ') || 'No members yet'}`
                        : active.subtitle}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {active.canAccess && (
                    <button
                      type="button"
                      className={`btn btn-outline btn-sm ${inChatSearchOpen ? 'is-on' : ''}`}
                      onClick={() => { setInChatSearchOpen((v) => !v); setInChatQuery(''); }}
                      title="Search in this chat"
                    >
                      <SearchIcon size={15} />
                      <span>Search</span>
                    </button>
                  )}
                  {active.isGroup && active.isMember && (
                    <button type="button" className="btn btn-outline btn-sm" onClick={openGroupInfoModal}>
                      ⓘ Group info
                    </button>
                  )}
                </div>
              </div>

              {inChatSearchOpen && active.canAccess && (
                <div className="chat-insearch-bar">
                  <div className="search-input-field">
                    <SearchIcon size={15} className="search-input-icon" />
                    <input
                      type="search"
                      value={inChatQuery}
                      onChange={(e) => setInChatQuery(e.target.value)}
                      placeholder={`Search messages in ${active.title}...`}
                      aria-label="Search inside conversation"
                    />
                  </div>
                  {inChatQuery && (
                    <span className="small muted" style={{ whiteSpace: 'nowrap' }}>
                      {displayedMessages.length} {displayedMessages.length === 1 ? 'match' : 'matches'}
                    </span>
                  )}
                </div>
              )}

              {active.canAccess ? (
                <>
                  <div className="chat-messages">
                    {active.isGroup && (
                      <div className="chat-system-pill">
                        Messages are visible from when you joined this group
                      </div>
                    )}
                    {displayedMessages.length === 0 && (
                      <div className="muted small" style={{ textAlign: 'center', padding: 24 }}>
                        {inChatQuery ? 'No messages match your search.' : 'No messages yet. Say hello 👋'}
                      </div>
                    )}
                    {displayedMessages.map((m) => {
                      if (m.from === 'system') {
                        return (
                          <div key={m.id} className="chat-system-pill">
                            {highlightMatch(m.text, inChatQuery)} · {m.time}
                          </div>
                        );
                      }
                      const mine = m.from === me?.id || m.from === 'me';
                      const sender = mine ? me : (state.users.find((u) => u.id === m.from) || active.other);
                      const reactionEntries = Object.entries(m.reactions || {}).filter(([, users]) => users.length > 0);

                      return (
                        <div key={m.id} className={`msg-row ${mine ? 'me' : 'them'}`}>
                          {active.isGroup && (
                            <Avatar
                              src={sender?.photo}
                              alt={sender?.name}
                              fallback={sender?.avatar || '?'}
                              color={sender?.color || '#8E7AA8'}
                              size="sm"
                              style={{ alignSelf: 'flex-end' }}
                            />
                          )}
                          <div className={`msg ${mine ? 'me' : 'them'} ${m.deleted ? 'is-deleted' : ''}`}>
                            {!mine && active.isGroup && (
                              <div style={{ fontSize: '0.74rem', fontWeight: 700, marginBottom: 4, color: '#F0A4D5' }}>
                                {sender?.name}
                              </div>
                            )}
                            {m.replyTo && !m.deleted && (
                              <div className="msg-reply-quote">
                                <div className="msg-reply-author">{m.replyTo.senderName}</div>
                                <div className="msg-reply-text">{m.replyTo.text}</div>
                              </div>
                            )}
                            <div>{m.deleted ? <em>{m.text}</em> : highlightMatch(m.text, inChatQuery)}</div>
                            <div className="msg-foot">
                              <span className="msg-time">{m.time}</span>
                              {!m.deleted && (
                                <span className="msg-actions">
                                  <button
                                    type="button"
                                    className="msg-action-btn"
                                    title="Reply"
                                    onClick={() => setReplyTo({ id: m.id, senderName: sender?.name || 'Member', text: m.text.slice(0, 70) })}
                                  >
                                    ↩
                                  </button>
                                  {QUICK_REACTIONS.map((emo) => (
                                    <button
                                      key={emo}
                                      type="button"
                                      className="msg-action-btn"
                                      title={`React ${emo}`}
                                      onClick={() => toggleMessageReaction(active.id, m.id, emo)}
                                    >
                                      {emo}
                                    </button>
                                  ))}
                                  {mine && (
                                    <button
                                      type="button"
                                      className="msg-action-btn"
                                      title="Delete message"
                                      onClick={() => deleteMessage(active.id, m.id)}
                                    >
                                      🗑
                                    </button>
                                  )}
                                </span>
                              )}
                            </div>
                            {reactionEntries.length > 0 && (
                              <div className="msg-reactions">
                                {reactionEntries.map(([emo, users]) => (
                                  <button
                                    key={emo}
                                    type="button"
                                    className={`msg-reaction-pill ${users.includes(me?.id) ? 'mine' : ''}`}
                                    onClick={() => toggleMessageReaction(active.id, m.id, emo)}
                                  >
                                    {emo} {users.length}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {replyTo && (
                    <div className="chat-reply-banner">
                      <div style={{ minWidth: 0 }}>
                        <div className="small" style={{ fontWeight: 700, color: '#F0A4D5' }}>Replying to {replyTo.senderName}</div>
                        <div className="small muted" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{replyTo.text}</div>
                      </div>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => setReplyTo(null)}>✕</button>
                    </div>
                  )}

                  {showEmojiTray && (
                    <div className="chat-emoji-tray">
                      {COMPOSE_EMOJIS.map((em) => (
                        <button
                          key={em}
                          type="button"
                          className="chat-emoji-pick"
                          onClick={() => setText((prev) => `${prev}${em}`)}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  )}

                  <form className="chat-compose" onSubmit={onSend}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setShowEmojiTray((v) => !v)}
                      aria-label="Insert emoji"
                      title="Insert emoji"
                    >
                      😊
                    </button>
                    <input
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder={active.isGroup ? `Message ${active.title}...` : `Message ${active.other.name.split(' ')[0]}...`}
                      aria-label="Message"
                    />
                    <button type="submit" className="btn btn-primary">Send</button>
                  </form>
                </>
              ) : (
                <div className="chat-gate">
                  <div className="glass-subbox" style={{ padding: 28, maxWidth: 440, textAlign: 'center' }}>
                    <Avatar
                      src={active.group.photo}
                      alt={active.title}
                      fallback={active.pillar?.icon || '◍'}
                      color={active.pillar?.soft || '#F3ECF5'}
                      textColor={active.pillar?.color || '#641E71'}
                      size="lg"
                      shape="rounded"
                      style={{ margin: '0 auto 14px', width: 64, height: 64, fontSize: '1.5rem' }}
                    />
                    <h3 style={{ marginBottom: 8 }}>{active.title}</h3>
                    <p className="small muted" style={{ marginBottom: 16 }}>{active.group.description}</p>
                    {active.group.privacy === 'public' ? (
                      <>
                        <p className="small" style={{ marginBottom: 18 }}>
                          This is a public group. Anyone can join to chat and see messages from the moment they join.
                        </p>
                        <button type="button" className="btn btn-primary" onClick={() => toggleGroupMembership(active.group.id)}>
                          Join group
                        </button>
                      </>
                    ) : (
                      <>
                        <p className="small" style={{ marginBottom: 18 }}>
                          This is a private group. An admin must approve your request before you can join and view messages.
                        </p>
                        <button
                          type="button"
                          className={`btn ${active.isRequested ? 'btn-outline' : 'btn-primary'}`}
                          onClick={() => requestJoinGroup(active.group.id)}
                        >
                          {active.isRequested ? 'Pending admin approval · Cancel' : 'Request to join'}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="chat-empty">Select a conversation or group to start chatting.</div>
          )}
        </div>
      </div>

      {showGroupInfo && active?.isGroup && (
        <div className="modal-backdrop" onClick={() => setShowGroupInfo(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ marginBottom: 0 }}>Group info</h3>
              <span className={`chat-privacy-tag ${active.group.privacy}`}>
                {active.group.privacy === 'private' ? 'Private' : 'Public'}
              </span>
            </div>

            <div className="group-info-photo-hero">
              <Avatar
                src={active.group.photo}
                alt={active.group.name}
                fallback={active.pillar?.icon || '◍'}
                color={active.pillar?.soft || '#F3ECF5'}
                textColor={active.pillar?.color || '#641E71'}
                size="lg"
                style={{ width: 92, height: 92, fontSize: '2rem' }}
              />
              {canManageActiveGroup ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                    <label className="btn btn-outline btn-sm" style={{ marginBottom: 0, cursor: 'pointer' }}>
                      {active.group.photo ? 'Change group photo' : 'Add group photo'}
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                          handleGroupPhotoUpload(e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    {active.group.photo && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => updateGroupDetails(active.group.id, { photo: null })}
                      >
                        Remove photo
                      </button>
                    )}
                  </div>
                  <span className="small muted">Group admins can update the group photo, details, and roles.</span>
                  {groupPhotoErr && <span className="small" style={{ color: '#F5A3B8' }}>{groupPhotoErr}</span>}
                </div>
              ) : (
                <span className="small muted">Only group admins can edit the group photo or settings.</span>
              )}
            </div>

            {canManageActiveGroup ? (
              <form onSubmit={saveGroupInfo} style={{ marginBottom: 18 }}>
                <div className="field">
                  <label htmlFor="egname">Group name</label>
                  <input id="egname" value={editGroup.name} onChange={(e) => setEditGroup((f) => ({ ...f, name: e.target.value }))} required />
                </div>
                <div className="field">
                  <label htmlFor="egdesc">Description</label>
                  <textarea id="egdesc" value={editGroup.description} onChange={(e) => setEditGroup((f) => ({ ...f, description: e.target.value }))} />
                </div>
                <button type="submit" className="btn btn-primary btn-sm">Save details</button>
              </form>
            ) : (
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{active.group.name}</div>
                <p className="small muted" style={{ marginTop: 4 }}>{active.group.description}</p>
              </div>
            )}

            {canManageActiveGroup && active.pendingIds.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div className="small" style={{ fontWeight: 700, color: '#F0A4D5', marginBottom: 8 }}>
                  Pending join requests ({active.pendingIds.length})
                </div>
                {active.pendingIds.map((uid) => {
                  const u = state.users.find((x) => x.id === uid);
                  if (!u) return null;
                  return (
                    <div key={uid} className="user-row" style={{ padding: '8px 0' }}>
                      <Avatar src={u.photo} alt={u.name} fallback={u.avatar} color={u.color} size="sm" />
                      <div className="user-row-info">
                        <div className="user-row-name">{u.name}</div>
                        <div className="user-row-bio">{u.email}</div>
                      </div>
                      <div className="inline-actions">
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => addGroupMember(active.group.id, uid)}>Approve</button>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => rejectGroupRequest(active.group.id, uid)}>Decline</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {canManageActiveGroup && nonMembersForActive.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div className="small" style={{ fontWeight: 700, marginBottom: 8 }}>Add member to group</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <select value={addMemberId} onChange={(e) => setAddMemberId(e.target.value)}>
                    {nonMembersForActive.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
                  </select>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => { if (addMemberId) addGroupMember(active.group.id, addMemberId); }}
                  >
                    Add
                  </button>
                </div>
              </div>
            )}

            <div style={{ marginBottom: 18 }}>
              <div className="small" style={{ fontWeight: 700, marginBottom: 8 }}>
                Members ({active.memberIds.length}) · {active.adminIds.length} {active.adminIds.length === 1 ? 'admin' : 'admins'}
              </div>
              {active.memberIds.map((uid) => {
                const u = state.users.find((x) => x.id === uid);
                if (!u) return null;
                const isOwner = active.group.ownerId === uid;
                const isUidAdmin = active.adminIds.includes(uid) || isOwner;
                return (
                  <div key={uid} className="user-row" style={{ padding: '8px 0' }}>
                    <Avatar src={u.photo} alt={u.name} fallback={u.avatar} color={u.color} size="sm" />
                    <div className="user-row-info">
                      <div className="user-row-name">
                        {u.name}
                        {isUidAdmin && (
                          <span className="pill pill-coral" style={{ marginLeft: 6, fontSize: '0.68rem', padding: '2px 8px' }}>
                            {isOwner ? 'Group admin · Creator' : 'Group admin'}
                          </span>
                        )}
                      </div>
                      <div className="user-row-bio">{u.bio || u.email}</div>
                    </div>
                    {canManageActiveGroup && !isOwner && (
                      <div className="inline-actions">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => toggleGroupAdmin(active.group.id, uid)}
                        >
                          {isUidAdmin ? 'Remove admin' : 'Make admin'}
                        </button>
                        {uid !== me?.id && (
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => removeGroupMember(active.group.id, uid)}>
                            Remove
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="modal-actions" style={{ justifyContent: 'space-between' }}>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  toggleGroupMembership(active.group.id);
                  setShowGroupInfo(false);
                }}
              >
                Leave group
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowGroupInfo(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
