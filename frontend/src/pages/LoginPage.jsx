import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import './LoginPage.css';

const LoginPage = () => {
  const { login, guestLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/feed';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = async () => {
    setGuestLoading(true);
    try {
      await guestLogin();
      navigate('/feed');
    } catch (err) {
      setError(err.message);
    } finally {
      setGuestLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-panel-left">
        <div className="auth-brand">Odin<span>book</span></div>
        <div className="auth-panel-tagline">
          <div className="auth-panel-quote">Where <em>real</em> conversations happen.</div>
          <p className="auth-panel-sub">Join thousands of people sharing ideas, stories, and moments that matter.</p>
        </div>
        <div className="auth-panel-dots">
          <div className="auth-dot active" /><div className="auth-dot" /><div className="auth-dot" />
        </div>
      </div>

      <div className="auth-panel-right">
        <div className="auth-form-wrap">
          <div className="auth-form-header">
            <h1 className="auth-form-title">Welcome back</h1>
            <p className="auth-form-sub">New here? <Link to="/register">Create an account</Link></p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div className="auth-error">{error}</div>}
            <Input label="Email" type="email" placeholder="you@example.com"
              value={form.email} onChange={set('email')} required autoFocus />
            <Input label="Password" type="password" placeholder="••••••••"
              value={form.password} onChange={set('password')} required />
            <Button type="submit" full loading={loading}>Sign in</Button>
            <div className="auth-divider">or</div>
            <Button type="button" variant="secondary" full loading={guestLoading} onClick={handleGuest}>
              Continue as Guest
            </Button>
          </form>

          <p className="auth-footer-note">By signing in you agree to our terms of service.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;