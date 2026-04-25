import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { resetPassword } from '../services/api';

export default function ResetPassword() {
  const { token } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      return toast.error('Passwords do not match');
    }
    if (form.password.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    setBusy(true);
    try {
      await resetPassword(token, form.password);
      toast.success('Password reset! You can now log in.');
      nav('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>Reset Your Password</h1>
        <p className="subtitle">Enter a new password for your account.</p>
        <form onSubmit={submit}>
          <div className="form-group">
            <label>New Password</label>
            <input type="password" required minLength="6" value={form.password}
                   onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input type="password" required minLength="6" value={form.confirm}
                   onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
          </div>
          <button className="btn btn-block btn-lg" disabled={busy}>
            {busy ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
        <div className="form-footer">
          <Link to="/login">Back to login</Link>
        </div>
      </div>
    </div>
  );
}