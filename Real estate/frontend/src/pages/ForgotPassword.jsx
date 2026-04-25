import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { forgotPassword } from '../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [resetUrl, setResetUrl] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await forgotPassword(email);
      setMessage(res.data.message);
      if (res.data.resetUrl) setResetUrl(res.data.resetUrl);
      toast.success('Reset link generated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate reset link');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>Forgot Password</h1>
        <p className="subtitle">Enter your email and we'll generate a reset link.</p>

        {!resetUrl ? (
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <button className="btn btn-block btn-lg" disabled={busy}>
              {busy ? 'Generating...' : 'Send Reset Link'}
            </button>
          </form>
        ) : (
          <div className="alert alert-success">
            <p style={{ marginBottom: '0.75rem' }}>{message}</p>
            <p style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Click the link below to reset your password:</p>
            <Link to={resetUrl.replace(window.location.origin, '')}
                  style={{ wordBreak: 'break-all' }}>
              {resetUrl}
            </Link>
            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <em>Note: in a production system this link would be emailed to you. It's shown here for demonstration purposes (dissertation).</em>
            </p>
          </div>
        )}

        <div className="form-footer">
          Remembered? <Link to="/login">Back to login</Link>
        </div>
      </div>
    </div>
  );
}