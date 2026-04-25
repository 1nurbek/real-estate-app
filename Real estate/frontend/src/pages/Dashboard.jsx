import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { getMyListings, getFavorites, getInquiries, updateProfile, updateInquiry } from '../services/api';

export default function Dashboard() {
  const { user, updateUser } = useAuth();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({ listings: 0, favorites: 0, inquiries: 0 });
  const [inquiries, setInquiries] = useState([]);
  const [profile, setProfile] = useState({ name: '', phone: '', bio: '', agency: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setProfile({
      name: user.name || '', phone: user.phone || '',
      bio: user.bio || '', agency: user.agency || '',
    });
    Promise.all([
      ['seller','agent','admin'].includes(user.role) ? getMyListings() : Promise.resolve({ data: { items: [] } }),
      getFavorites(),
      ['seller','agent','admin'].includes(user.role) ? getInquiries() : Promise.resolve({ data: { items: [] } }),
    ]).then(([l, f, i]) => {
      setStats({ listings: l.data.items.length, favorites: f.data.items.length, inquiries: i.data.items.length });
      setInquiries(i.data.items);
    });
  }, [user]);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const r = await updateProfile(profile);
      updateUser(r.data.user);
      toast.success('Profile updated');
    } catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  const markRead = async (id) => {
    try {
      await updateInquiry(id, { status: 'read' });
      setInquiries((prev) => prev.map((x) => x._id === id ? { ...x, status: 'read' } : x));
    } catch { toast.error('Failed'); }
  };

  if (!user) return null;

  return (
    <div className="container dashboard">
      <aside className="sidebar">
        <h3>{user.name}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </p>
        <nav>
          <a onClick={() => setTab('overview')} className={tab==='overview'?'active':''}>📊 Overview</a>
          <NavLink to="/favorites">♥ Favorites ({stats.favorites})</NavLink>
          {['seller','agent','admin'].includes(user.role) && (
            <>
              <NavLink to="/my-listings">🏠 My Listings ({stats.listings})</NavLink>
              <NavLink to="/add-property">➕ Add Property</NavLink>
              <a onClick={() => setTab('inquiries')} className={tab==='inquiries'?'active':''}>
                ✉ Inquiries ({stats.inquiries})
              </a>
            </>
          )}
          {user.role === 'admin' && <NavLink to="/admin">⚙ Admin Panel</NavLink>}
          <a onClick={() => setTab('profile')} className={tab==='profile'?'active':''}>👤 Profile</a>
        </nav>
      </aside>

      <div>
        {tab === 'overview' && (
          <>
            <h1 className="mb-2">Welcome back, {user.name.split(' ')[0]}!</h1>
            <div className="stats-grid">
              <div className="stat-card"><div className="label">Favorites</div><div className="value">{stats.favorites}</div></div>
              {['seller','agent','admin'].includes(user.role) && (
                <>
                  <div className="stat-card"><div className="label">My Listings</div><div className="value">{stats.listings}</div></div>
                  <div className="stat-card"><div className="label">Inquiries</div><div className="value">{stats.inquiries}</div></div>
                </>
              )}
            </div>
            <div className="sidebar-card">
              <h3 style={{ marginBottom: '1rem' }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link to="/listings" className="btn btn-outline">Browse Properties</Link>
                {['seller','agent','admin'].includes(user.role) && (
                  <Link to="/add-property" className="btn">+ Add Property</Link>
                )}
                <Link to="/favorites" className="btn btn-outline">View Favorites</Link>
              </div>
            </div>
          </>
        )}

        {tab === 'profile' && (
          <div className="sidebar-card">
            <h1 className="mb-2">Edit Profile</h1>
            <form onSubmit={saveProfile}>
              <div className="form-group"><label>Name</label>
                <input value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} required /></div>
              <div className="form-group"><label>Phone</label>
                <input value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} /></div>
              {['agent','seller'].includes(user.role) && (
                <div className="form-group"><label>Agency</label>
                  <input value={profile.agency} onChange={(e) => setProfile({...profile, agency: e.target.value})} /></div>
              )}
              <div className="form-group"><label>Bio</label>
                <textarea rows="4" value={profile.bio} onChange={(e) => setProfile({...profile, bio: e.target.value})} /></div>
              <button className="btn" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
            </form>
          </div>
        )}

        {tab === 'inquiries' && (
          <div className="sidebar-card">
            <h1 className="mb-2">Inquiries Received</h1>
            {inquiries.length === 0 ? (
              <div className="empty-state">No inquiries yet.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {inquiries.map((q) => (
                  <div key={q._id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '1rem', background: q.status==='new'?'#fff8e1':'#fff' }}>
                    <div className="flex space-between" style={{ marginBottom: '0.5rem' }}>
                      <div>
                        <strong>{q.name}</strong> <span style={{color:'var(--text-muted)'}}>&lt;{q.email}&gt;</span>
                        {q.phone && <div style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>📞 {q.phone}</div>}
                      </div>
                      <span className={`status-pill status-${q.status==='new'?'pending':'active'}`}>{q.status}</span>
                    </div>
                    <p style={{ marginBottom: '0.5rem', color: 'var(--text)' }}>{q.message}</p>
                    <div style={{fontSize:'0.85rem', color:'var(--text-muted)'}}>
                      🏠 <Link to={`/property/${q.property?._id}`}>{q.property?.title}</Link> · {new Date(q.createdAt).toLocaleDateString()}
                    </div>
                    {q.status === 'new' && (
                      <button className="btn btn-sm btn-outline mt-1" onClick={() => markRead(q._id)}>Mark as read</button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
