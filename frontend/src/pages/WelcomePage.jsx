import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import './WelcomePage.css';

const FEATURES = [
  { icon: '✦', title: 'Share your thoughts', desc: 'Post updates, stories, and ideas with your community.' },
  { icon: '♥', title: 'React & connect', desc: 'Like posts and leave comments to engage with others.' },
  { icon: '◎', title: 'Follow people', desc: 'Build your feed by following the people you care about.' },
  { icon: '⊹', title: 'Your own profile', desc: 'Customize your bio, avatar, and tell the world who you are.' },
];

const PREVIEWS = [
  { initials: 'AK', name: 'Alex Kim', handle: 'alexkim', content: 'Just shipped a new feature after 3 weeks of grind. The feeling is unmatched 🚀', likes: 24, comments: 5 },
  { initials: 'SR', name: 'Sofia R.', handle: 'sofiar', content: "Morning coffee + good music = the perfect start. What's everyone listening to?", likes: 18, comments: 9 },
  { initials: 'JM', name: 'Jake M.', handle: 'jakemdev', content: "Hot take: dark mode isn't a preference, it's a lifestyle.", likes: 61, comments: 14 },
];

const WelcomePage = () => {
  const { guestLogin } = useAuth();
  const navigate = useNavigate();

  const handleGuest = async () => {
    try {
      await guestLogin();
      navigate('/feed');
    } catch (_) {}
  };

  return (
    <div className="welcome">
      <nav className="welcome-nav">
        <div className="welcome-logo">Odin<span>book</span></div>
        <div className="welcome-nav-links">
          <Link to="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
          <Link to="/register"><Button size="sm">Get started</Button></Link>
        </div>
      </nav>

      <section className="welcome-hero">
        <div className="welcome-eyebrow">✦ Your social space</div>
        <h1 className="welcome-headline">Connect, share &<br /><em>build together</em></h1>
        <p className="welcome-sub">A clean, focused social network for people who value real conversations over noise.</p>
        <div className="welcome-cta">
          <Link to="/register"><Button size="lg">Create your account</Button></Link>
          <Link to="/login"><Button variant="secondary" size="lg">Sign in</Button></Link>
          <button className="welcome-guest-link" onClick={handleGuest}>Continue as guest →</button>
        </div>
      </section>

      <div className="welcome-features">
        {FEATURES.map(f => (
          <div key={f.title} className="feature-card">
            <span className="feature-icon">{f.icon}</span>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>

      <div className="welcome-preview">
        <div className="welcome-preview-label">See what people are sharing</div>
        <div className="welcome-preview-cards">
          {PREVIEWS.map(p => (
            <div key={p.handle} className="welcome-preview-card">
              <div className="preview-card-header">
                <div className="preview-avatar">{p.initials}</div>
                <div>
                  <div className="preview-name">{p.name}</div>
                  <div className="preview-handle">@{p.handle}</div>
                </div>
              </div>
              <p className="preview-content">{p.content}</p>
              <div className="preview-actions">
                <span>♥ {p.likes}</span>
                <span>◎ {p.comments}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;