import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import './LoginPage.css';

const RegisterPage = () => {
  const { register, guestLogin } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', username: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  const set = (k) => (e) => { setForm(f => ({ ...f, [k]: e.target.value })); setErrors(er => ({ ...er, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.username) e.username = 'Required';
    else if (form.username.length < 3) e.username = 'Min 3 characters';
    else if (!/^[a-zA-Z0-9_]+$/.test(form.username)) e.username = 'Letters, numbers, underscores only';
    if (!form.password) e.password = 'Required';
    else if (form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setApiError(''); setLoading(true);
    try {
      await register({ email: form.email, username: form.username, password: form.password });
      navigate('/feed');
    } catch (err) {
      setApiError(err.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const handleGuest = async () => {
    setGuestLoading(true);
    try { await guestLogin(); navigate('/feed'); } catch (_) {}
    finally { setGuestLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-panel-left">
        <div className="auth-brand">Odin<span>book</span></div>
        <div className="auth-panel-tagline">
          <div className="auth-panel-quote">Start your <em>story</em> today.</div>
          <p className="auth-panel-sub">Create an account and join a community of people who love real connection.</p>
        </div>
        <div className="auth-panel-dots">
          <div className="auth-dot" /><div className="auth-dot active" /><div className="auth-dot" />
        </div>
      </div>

      <div className="auth-panel-right">
        <div className="auth-form-wrap">
          <div className="auth-form-header">
            <h1 className="auth-form-title">Create account</h1>
            <p className="auth-form-sub">Already have one? <Link to="/login">Sign in</Link></p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {apiError && <div className="auth-error">{apiError}</div>}
            <Input label="Email" type="email" placeholder="you@example.com"
              value={form.email} onChange={set('email')} error={errors.email} autoFocus />
            <Input label="Username" placeholder="your_handle"
              value={form.username} onChange={set('username')} error={errors.username}
              hint="Letters, numbers, underscores" />
            <Input label="Password" type="password" placeholder="Min. 6 characters"
              value={form.password} onChange={set('password')} error={errors.password} />
            <Input label="Confirm Password" type="password" placeholder="Repeat password"
              value={form.confirm} onChange={set('confirm')} error={errors.confirm} />
            <Button type="submit" full loading={loading}>Create account</Button>
            <div className="auth-divider">or</div>
            <Button type="button" variant="secondary" full loading={guestLoading} onClick={handleGuest}>
              Continue as Guest
            </Button>
          </form>

          <p className="auth-footer-note">By registering you agree to our terms of service.</p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;