import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import EmotionIcon from '../components/EmotionIcon';
import Avatar from '../components/Avatar';
import { ACTIVITIES, EMOTIONS, HI_SIX, seedCuratedStories } from '../data/seed';

function todayStr() {
  return new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Dashboard() {
  const { state, toggleLike } = useApp();
  const user = state.currentUser;
  const first = user?.name?.split(' ')[0] || 'Friend';
  const latestCheckin = state.checkins[0];
  const latestEmotion = EMOTIONS.find((e) => e.id === latestCheckin?.emotion);
  const recentStories = state.stories.slice(0, 2);
  const suggested = ACTIVITIES.slice(0, 3);
  const curated = state.curatedStories[0] || seedCuratedStories[0];

  return (
    <div>
      <div className="welcome-banner">
        <div>
          <span className="eyebrow">Your FeelTok space</span>
          <h1>Good to see you, {first}.</h1>
          <p>Take a moment to check in with yourself, read something uplifting, or reach out to someone you care about.</p>
        </div>
        <div className="welcome-date">
          <strong>{todayStr()}</strong>
          <span>“Feel the need. Knead the feel.”</span>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#F3ECF5' }}>◌</div>
          <span className="stat-label">Latest check-in</span>
          <div className="stat-value" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            {latestEmotion ? (
              <>
                <EmotionIcon id={latestEmotion.id} size={32} />
                <span>{latestEmotion.label}</span>
              </>
            ) : 'Not yet'}
          </div>
          <div className="stat-note">{latestCheckin ? `on ${latestCheckin.date}` : 'Start your first check-in'}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#EAF4EC' }}>✦</div>
          <span className="stat-label">Check-in streak</span>
          <div className="stat-value">7 days</div>
          <div className="stat-note">You're building a kind habit</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#F2EFF8' }}>❋</div>
          <span className="stat-label">Stories shared</span>
          <div className="stat-value">{state.stories.filter((s) => s.authorId === user?.id).length}</div>
          <div className="stat-note">Your voice matters here</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#FBF6E3' }}>◍</div>
          <span className="stat-label">Groups joined</span>
          <div className="stat-value">{Object.values(state.groupMembers).filter((m) => m.includes(user?.id)).length}</div>
          <div className="stat-note">Communities supporting you</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card panel">
            <div className="panel-header">
              <div>
                <h3>How are you feeling today?</h3>
                <p>A quick daily check-in helps you understand your emotional patterns.</p>
              </div>
              <Link to="/app/checkin" className="btn btn-primary btn-sm">Check in now</Link>
            </div>
            <div className="dashboard-mood-grid">
              {EMOTIONS.slice(0, 8).map((e) => (
                <Link to="/app/checkin" state={{ preselect: e.id }} key={e.id} className="mood-btn" style={{ textDecoration: 'none' }}>
                  <span className="mood-emoji">
                    <EmotionIcon id={e.id} size={64} interactive />
                  </span>
                  <span className="mood-label">{e.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="card panel">
            <div className="panel-header">
              <div>
                <h3>Stories from your circle</h3>
                <p>Real moments shared by people in the FeelTok community.</p>
              </div>
              <Link to="/app/stories" className="btn btn-ghost">See all</Link>
            </div>
            {recentStories.map((s) => {
              const liked = s.likedBy.includes(user?.id);
              const authorUser = state.users.find((u) => u.id === s.authorId);
              return (
                <div className="story-card" key={s.id} style={{ padding: 0, marginBottom: 0, borderBottom: '1px solid #F0E6E0', paddingBottom: 18, marginTop: 18 }}>
                  <div className="story-top">
                    <Avatar src={authorUser?.photo} alt={s.author} fallback={s.avatar} color={s.color} />
                    <div>
                      <div className="story-author">{s.author}</div>
                      <div className="story-meta">{s.time} · <span className="pill" style={{ padding: '2px 8px' }}>{s.category}</span></div>
                    </div>
                  </div>
                  <p className="story-title" style={{ marginTop: 12 }}>{s.title}</p>
                  <p className="story-body" style={{ margin: '6px 0 0' }}>{s.body}</p>
                  <div className="story-actions" style={{ borderTop: 'none', paddingTop: 10 }}>
                    <button className={`action-btn ${liked ? 'liked' : ''}`} onClick={() => toggleLike(s.id)}>♥ {s.likes}</button>
                    <span className="muted small">{s.visibility === 'public' ? 'Public' : 'Followers'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card panel">
            <div className="panel-header">
              <div>
                <h3>Suggested for you</h3>
                <p>Small activities based on the Hi Six.</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {suggested.map((a) => {
                const h = HI_SIX.find((x) => x.key === a.category);
                return (
                  <div key={a.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div className="stat-icon" style={{ background: h?.soft || '#F3ECF5', marginBottom: 0, width: 40, height: 40, fontSize: '1rem', flexShrink: 0 }}>{h?.icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{a.title}</div>
                      <div className="small muted">{a.duration} · {h?.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link to="/app/checkin" className="btn btn-outline btn-sm" style={{ marginTop: 18, width: '100%', justifyContent: 'center' }}>Explore activities</Link>
          </div>

          <div className="card panel">
            <span className="eyebrow">Daily reflection</span>
            <h3 style={{ margin: '6px 0 10px', fontSize: '1.15rem' }}>{curated?.title}</h3>
            <p className="muted" style={{ fontSize: '0.92rem', lineHeight: 1.75 }}>{curated?.body}</p>
            <div style={{ marginTop: 14 }}>
              <span className="pill pill-sage">{curated?.category}</span>
            </div>
          </div>

          <div className="card panel">
            <h3 style={{ marginBottom: 12 }}>The Hi Six</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {HI_SIX.map((h) => (
                <span key={h.key} className="pill" style={{ background: h.soft, color: h.color, borderColor: 'transparent' }}>{h.icon} {h.label}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
