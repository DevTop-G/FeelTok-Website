import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmotionIcon from '../components/EmotionIcon';
import { ACTIVITIES, EMOTIONS, HI_SIX } from '../data/seed';

const HERO_FEELINGS = [
  { id: 'happy', quote: 'Joy grows brighter when you pause to notice the small moments that lifted your day.' },
  { id: 'grateful', quote: 'A simple thank you can transform an ordinary day. Gratitude reminds us that we are supported.' },
  { id: 'calm', quote: 'A mindful pause creates space between feeling and reaction, bringing steadiness back.' },
  { id: 'loved', quote: 'Warmth and care live in small acts of presence—reaching out keeps bonds strong.' },
  { id: 'hopeful', quote: 'Even a quiet spark of hope can gently guide your next step forward.' },
];

const features = [
  { icon: '◌', color: '#F3ECF5', title: 'Daily emotional check-ins', desc: 'Pause, name how you feel, and build a gentle record of your emotional journey.' },
  { icon: '❋', color: '#EAF4EC', title: 'Stories that uplift', desc: 'Share and discover real stories grounded in the Hi Six principles of FeelTok.' },
  { icon: '◍', color: '#F2EFF8', title: 'Circles of support', desc: 'Join groups and communities that nurture kindness, reflection, and connection.' },
  { icon: '♡', color: '#FBF6E3', title: 'Spread smiles', desc: 'Turn positive feelings into real-world impact through social initiatives and campaigns.' },
];

export default function Landing() {
  const [selectedId, setSelectedId] = useState('grateful');
  const activeFeel = HERO_FEELINGS.find((f) => f.id === selectedId) || HERO_FEELINGS[1];
  const activeEmotion = EMOTIONS.find((e) => e.id === activeFeel.id) || EMOTIONS[1];
  const activePillar = HI_SIX.find((h) => h.key === activeEmotion.category) || HI_SIX[1];
  const suggestedActivity = ACTIVITIES.find((a) => a.category === activeEmotion.category) || ACTIVITIES[0];

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">An ode to humanity</span>
            <h1>Feel the need.<br />Knead the feel.</h1>
            <p>
              FeelTok is a warm space to reconnect with the people who matter. Check in with your emotions,
              share meaningful stories, and nurture relationships through love, gratitude, apology,
              appreciation, mindfulness, and thank you.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">Join with an invite</Link>
              <Link to="/login" className="btn btn-outline">I already have an account</Link>
            </div>
            <p className="hero-note">Invite-only community · Built around the Hi Six principles</p>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-orb a" />
              <div className="hero-orb b" />
              <div className="hero-mock">
                <div className="mock-top">
                  <div className="mock-greeting">How are you feeling today?</div>
                  <span className="pill pill-coral">{activePillar.icon} {activePillar.label}</span>
                </div>
                <div className="mock-checkin">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div className="small muted" style={{ fontWeight: 600 }}>Choose your feeling</div>
                    <span className="small" style={{ fontWeight: 600, color: '#F0A4D5' }}>{activeEmotion.label}</span>
                  </div>
                  <div className="mock-emotions">
                    {HERO_FEELINGS.map((f) => {
                      const emo = EMOTIONS.find((e) => e.id === f.id);
                      const isSel = selectedId === f.id;
                      return (
                        <button
                          type="button"
                          key={f.id}
                          className={`mock-emotion ${isSel ? 'selected' : ''}`}
                          onClick={() => setSelectedId(f.id)}
                          aria-label={emo?.label || f.id}
                          title={emo?.label || f.id}
                        >
                          <EmotionIcon id={f.id} size={40} interactive active={isSel} />
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="mock-quote">
                  “{activeFeel.quote}”
                </div>
                <div className="mock-activity">
                  <div className="mock-activity-copy">
                    <div className="mock-activity-kicker">
                      Suggested gentle activity · {suggestedActivity.duration}
                    </div>
                    <div className="mock-activity-title">{suggestedActivity.title}</div>
                    <div className="mock-activity-desc">{suggestedActivity.desc}</div>
                  </div>
                  <Link to="/register" className="btn btn-primary btn-sm">Start check-in</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <span className="eyebrow">The Hi Six</span>
            <h2>Six feelings that bring us closer</h2>
            <p style={{ margin: '8px auto 0' }}>FeelTok is powered by six emotional beliefs that guide every feature and story on the platform.</p>
          </div>
          <div className="hisix-grid">
            {HI_SIX.map((h) => (
              <div className="hisix-card" key={h.key}>
                <div className="hisix-icon" style={{ background: h.soft, color: h.color }}>{h.icon}</div>
                <h4>{h.label}</h4>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header row">
            <div>
              <span className="eyebrow">Why FeelTok</span>
              <h2>Made for real human connection</h2>
              <p>A safe, invite-only space designed to help you slow down, reflect, and reconnect.</p>
            </div>
          </div>
          <div className="grid-4">
            {features.map((f) => (
              <div className="card feature-card" key={f.title}>
                <div className="feature-icon" style={{ background: f.color }}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <span className="eyebrow">Ready when you are</span>
              <h2 style={{ marginBottom: 8 }}>Start your FeelTok journey</h2>
              <p className="muted">Join with an invite code from a friend and begin building kinder connections.</p>
            </div>
            <Link to="/register" className="btn btn-primary">Create your account</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
