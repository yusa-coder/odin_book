import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NotFoundPage = () => {
  const { user } = useAuth();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '32px', gap: '16px', background: '#0f0e0c' }}>
      <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(5rem, 15vw, 10rem)', fontWeight: 700, color: '#e8b86d', lineHeight: 1, opacity: 0.4, letterSpacing: '-0.05em' }}>404</div>
      <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 700, color: '#f0ece3' }}>Page not found</h1>
      <p style={{ fontSize: '0.85rem', color: '#9a9488', maxWidth: '360px', lineHeight: 1.6 }}>The page you're looking for doesn't exist or may have been moved.</p>
      <Link to={user ? '/feed' : '/'} style={{ display: 'inline-flex', alignItems: 'center', padding: '0.55rem 1.2rem', borderRadius: '6px', background: '#e8b86d', color: '#0f0e0c', fontWeight: 600, fontSize: '0.85rem', textDecoration: 'none', marginTop: '8px' }}>
        {user ? '← Back to Feed' : '← Back home'}
      </Link>
    </div>
  );
};

export default NotFoundPage;