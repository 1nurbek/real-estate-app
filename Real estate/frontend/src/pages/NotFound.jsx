import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="empty-state" style={{ padding: '5rem 1rem' }}>
      <h1 style={{ fontSize: '5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ marginBottom: '1.5rem' }}>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn btn-lg">← Back to Home</Link>
    </div>
  );
}
