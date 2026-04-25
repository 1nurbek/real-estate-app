import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  const from = loc.state?.from?.pathname || '/dashboard';

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      nav(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setBusy(false); }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>Welcome Back</h1>
        <p className="subtitle">Log in to your EstateHub account</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" required value={form.email} onChange={onChange} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" required value={form.password} onChange={onChange} />
          </div>
          <button className="btn btn-block btn-lg" disabled={busy}>
            {busy ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <div className="form-footer">
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <div className="form-footer">
          Don't have an account? <Link to="/register">Create one</Link>
        </div>
        <div className="form-footer" style={{ fontSize: '0.8rem', marginTop: '1rem' }}>
          <strong>Demo accounts:</strong><br />
          admin@realestate.com / admin123<br />
          sarah@realestate.com / agent123<br />
          buyer@example.com / buyer123
        </div>
      </div>
    </div>
  );
}
