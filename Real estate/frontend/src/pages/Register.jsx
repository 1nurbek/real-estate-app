import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', role: 'buyer', agency: '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { register } = useAuth();
  const nav = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      await register(form);
      toast.success('Account created successfully!');
      nav('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Registration failed');
    } finally { setBusy(false); }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>Create Your Account</h1>
        <p className="subtitle">Join thousands finding their perfect home</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" required value={form.name} onChange={onChange} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" required value={form.email} onChange={onChange} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input name="password" type="password" required minLength="6" value={form.password} onChange={onChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={onChange} />
            </div>
          </div>
          <div className="form-group">
            <label>I am a...</label>
            <select name="role" value={form.role} onChange={onChange}>
              <option value="buyer">Buyer / Renter</option>
              <option value="seller">Seller</option>
              <option value="agent">Real Estate Agent</option>
            </select>
          </div>
          {form.role === 'agent' && (
            <div className="form-group">
              <label>Agency</label>
              <input name="agency" placeholder="Your agency name" value={form.agency} onChange={onChange} />
            </div>
          )}
          <button className="btn btn-block btn-lg" disabled={busy}>
            {busy ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <div className="form-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}
