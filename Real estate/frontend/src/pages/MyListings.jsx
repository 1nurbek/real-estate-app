import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getMyListings, deleteProperty } from '../services/api';

export default function MyListings() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => getMyListings().then((r) => setItems(r.data.items)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!window.confirm('Delete this property permanently?')) return;
    try {
      await deleteProperty(id);
      toast.success('Property deleted');
      load();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="container section" style={{ padding: '2rem 1.25rem' }}>
      <div className="flex space-between mb-2">
        <h1>My Listings</h1>
        <Link to="/add-property" className="btn">+ Add Property</Link>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <h3>No listings yet</h3>
          <p>Create your first property listing to get started.</p>
          <Link to="/add-property" className="btn mt-1">+ Add Your First Property</Link>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Property</th><th>Type</th><th>Price</th><th>Status</th><th>Views</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p._id}>
                  <td>
                    <Link to={`/property/${p._id}`} style={{ fontWeight: 600 }}>{p.title}</Link>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{p.city}</div>
                  </td>
                  <td>{p.propertyType}<br/><span style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>({p.listingType})</span></td>
                  <td>${p.price.toLocaleString()}</td>
                  <td><span className={`status-pill status-${p.status}`}>{p.status}</span></td>
                  <td>{p.views}</td>
                  <td>
                    <Link to={`/edit-property/${p._id}`} className="btn btn-outline btn-sm">Edit</Link>
                    <button className="btn btn-danger btn-sm" style={{ marginLeft: '0.5rem' }} onClick={() => onDelete(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
