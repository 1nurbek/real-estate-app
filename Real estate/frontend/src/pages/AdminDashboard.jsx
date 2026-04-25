import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  getAdminStats, getAdminUsers, updateUserAdmin, deleteUserAdmin,
  getAdminProperties, updatePropertyAdmin, deleteProperty,
} from '../services/api';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [props, setProps] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadStats = () => getAdminStats().then((r) => setStats(r.data)).catch(() => toast.error('Failed to load stats'));
  const loadUsers = () => getAdminUsers().then((r) => setUsers(r.data.items));
  const loadProps = (status) => getAdminProperties(status).then((r) => setProps(r.data.items));

  useEffect(() => {
    setLoading(true);
    loadStats().finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (tab === 'users') loadUsers();
    if (tab === 'properties') loadProps(statusFilter);
  }, [tab, statusFilter]);

  const approve = async (id) => {
    await updatePropertyAdmin(id, { status: 'active' });
    toast.success('Approved'); loadProps(statusFilter); loadStats();
  };
  const reject = async (id) => {
    await updatePropertyAdmin(id, { status: 'rejected' });
    toast.success('Rejected'); loadProps(statusFilter); loadStats();
  };
  const feature = async (id, current) => {
    await updatePropertyAdmin(id, { featured: !current });
    loadProps(statusFilter);
  };
  const remProp = async (id) => {
    if (!window.confirm('Delete property?')) return;
    await deleteProperty(id);
    toast.success('Deleted'); loadProps(statusFilter); loadStats();
  };
  const toggleUser = async (id, field, value) => {
    await updateUserAdmin(id, { [field]: value });
    loadUsers(); loadStats();
  };
  const remUser = async (id) => {
    if (!window.confirm('Delete user?')) return;
    await deleteUserAdmin(id);
    loadUsers(); loadStats();
  };

  return (
    <div className="container dashboard">
      <aside className="sidebar">
        <h3>Admin Panel</h3>
        <nav>
          <a onClick={() => setTab('overview')} className={tab==='overview'?'active':''}>📊 Overview</a>
          <a onClick={() => setTab('properties')} className={tab==='properties'?'active':''}>🏠 Properties</a>
          <a onClick={() => setTab('users')} className={tab==='users'?'active':''}>👥 Users</a>
        </nav>
      </aside>

      <div>
        {tab === 'overview' && (
          loading || !stats ? <div className="loading"><div className="spinner" /></div> : (
            <>
              <h1 className="mb-2">System Overview</h1>
              <div className="stats-grid">
                <div className="stat-card"><div className="label">Total Users</div><div className="value">{stats.totals.users}</div></div>
                <div className="stat-card"><div className="label">Agents</div><div className="value">{stats.totals.agents}</div></div>
                <div className="stat-card"><div className="label">Buyers</div><div className="value">{stats.totals.buyers}</div></div>
                <div className="stat-card"><div className="label">Total Properties</div><div className="value">{stats.totals.properties}</div></div>
                <div className="stat-card"><div className="label">Active</div><div className="value">{stats.totals.active}</div></div>
                <div className="stat-card"><div className="label">Pending Review</div><div className="value" style={{color:'var(--warning)'}}>{stats.totals.pending}</div></div>
                <div className="stat-card"><div className="label">Inquiries</div><div className="value">{stats.totals.inquiries}</div></div>
              </div>

              <div className="sidebar-card">
                <h3 className="mb-1">Recent Properties</h3>
                <table className="table">
                  <thead><tr><th>Title</th><th>Owner</th><th>Status</th><th>Created</th></tr></thead>
                  <tbody>
                    {stats.recentProperties.map((p) => (
                      <tr key={p._id}>
                        <td><Link to={`/property/${p._id}`}>{p.title}</Link></td>
                        <td>{p.owner?.name}</td>
                        <td><span className={`status-pill status-${p.status}`}>{p.status}</span></td>
                        <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )
        )}

        {tab === 'properties' && (
          <>
            <div className="flex space-between mb-2">
              <h1>All Properties</h1>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                      style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--border)' }}>
                <option value="">All statuses</option>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="rejected">Rejected</option>
                <option value="sold">Sold</option>
              </select>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Title</th><th>Owner</th><th>Price</th><th>Status</th><th>Featured</th><th>Actions</th></tr></thead>
                <tbody>
                  {props.map((p) => (
                    <tr key={p._id}>
                      <td><Link to={`/property/${p._id}`}>{p.title}</Link></td>
                      <td>{p.owner?.name}<br/><span style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>{p.owner?.role}</span></td>
                      <td>${p.price.toLocaleString()}</td>
                      <td><span className={`status-pill status-${p.status}`}>{p.status}</span></td>
                      <td>{p.featured ? '★' : '—'}</td>
                      <td>
                        {p.status === 'pending' && (
                          <>
                            <button className="btn btn-success btn-sm" onClick={() => approve(p._id)}>Approve</button>
                            <button className="btn btn-danger btn-sm" style={{marginLeft:4}} onClick={() => reject(p._id)}>Reject</button>
                          </>
                        )}
                        <button className="btn btn-outline btn-sm" style={{marginLeft:4}} onClick={() => feature(p._id, p.featured)}>
                          {p.featured ? 'Unfeature' : 'Feature'}
                        </button>
                        <button className="btn btn-danger btn-sm" style={{marginLeft:4}} onClick={() => remProp(p._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'users' && (
          <>
            <h1 className="mb-2">All Users</h1>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>
                        <select value={u.role} onChange={(e) => toggleUser(u._id, 'role', e.target.value)}
                                disabled={u.role === 'admin'} style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                          <option value="buyer">Buyer</option>
                          <option value="seller">Seller</option>
                          <option value="agent">Agent</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td>
                        <span className={`status-pill status-${u.isActive ? 'active' : 'rejected'}`}>
                          {u.isActive ? 'active' : 'disabled'}
                        </span>
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-outline btn-sm" onClick={() => toggleUser(u._id, 'isActive', !u.isActive)}>
                          {u.isActive ? 'Disable' : 'Enable'}
                        </button>
                        {u.role !== 'admin' && (
                          <button className="btn btn-danger btn-sm" style={{marginLeft:4}} onClick={() => remUser(u._id)}>Delete</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
