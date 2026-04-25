import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import MapView from '../components/MapView';
import { getProperty, sendInquiry, toggleFavorite } from '../services/api';
import { useAuth } from '../context/AuthContext';

const fallback = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200';

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fav, setFav] = useState(false);
  const [inquiry, setInquiry] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    getProperty(id)
      .then((r) => {
        setProperty(r.data.property);
        if (user) setInquiry((q) => ({ ...q, name: user.name || '', email: user.email || '', phone: user.phone || '' }));
      })
      .catch(() => toast.error('Property not found'))
      .finally(() => setLoading(false));
  }, [id, user]);

  const onFav = async () => {
    if (!user) return toast.info('Please login to save favorites');
    try {
      const r = await toggleFavorite(id);
      setFav(r.data.favorited);
      toast.success(r.data.favorited ? 'Saved to favorites' : 'Removed from favorites');
    } catch { toast.error('Failed'); }
  };

  const onInquiry = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await sendInquiry({ ...inquiry, property: id });
      toast.success('Message sent! The agent will get back to you.');
      setInquiry({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send inquiry');
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!property) return <div className="empty-state">Property not found.</div>;

  const images = property.images?.length ? property.images : [fallback];
  const price = property.listingType === 'rent'
    ? `$${property.price.toLocaleString()}/month`
    : `$${property.price.toLocaleString()}`;

  return (
    <div className="container" style={{ padding: '2rem 1.25rem' }}>
      <div className="pdetail-gallery">
        <img className="main-img" src={images[0]} alt={property.title}
             onError={(e) => (e.currentTarget.src = fallback)} />
        {images.slice(1, 5).map((img, i) => (
          <img key={i} src={img} alt={`${property.title}-${i}`}
               onError={(e) => (e.currentTarget.src = fallback)} />
        ))}
      </div>

      <div className="pdetail-layout">
        <div className="pdetail-main">
          <div className="flex space-between" style={{ marginBottom: '0.5rem' }}>
            <span className={`status-pill status-${property.status}`}>{property.status}</span>
            <button className={`btn ${fav ? 'btn-danger' : 'btn-outline'} btn-sm`} onClick={onFav}>
              {fav ? '♥ Saved' : '♡ Save'}
            </button>
          </div>
          <h1>{property.title}</h1>
          <div className="loc">📍 {property.address}, {property.city}{property.state ? `, ${property.state}` : ''}</div>
          <div className="pdetail-price">{price}</div>

          <div className="pdetail-specs">
            {property.bedrooms > 0 && <div className="spec"><div className="val">{property.bedrooms}</div><div className="lbl">Bedrooms</div></div>}
            {property.bathrooms > 0 && <div className="spec"><div className="val">{property.bathrooms}</div><div className="lbl">Bathrooms</div></div>}
            {property.area > 0 && <div className="spec"><div className="val">{property.area}</div><div className="lbl">{property.areaUnit}</div></div>}
            {property.yearBuilt && <div className="spec"><div className="val">{property.yearBuilt}</div><div className="lbl">Built</div></div>}
            {property.parking > 0 && <div className="spec"><div className="val">{property.parking}</div><div className="lbl">Parking</div></div>}
            <div className="spec"><div className="val">{property.propertyType}</div><div className="lbl">Type</div></div>
          </div>

          <h3 className="mt-2 mb-1">Description</h3>
          <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-line' }}>{property.description}</p>

          {property.features?.length > 0 && (
            <>
              <h3 className="mt-2 mb-1">Features</h3>
              <div className="features-list">
                {property.features.map((f, i) => <span key={i} className="chip">✓ {f}</span>)}
              </div>
            </>
          )}

          {property.amenities?.length > 0 && (
            <>
              <h3 className="mt-2 mb-1">Amenities</h3>
              <div className="features-list">
                {property.amenities.map((a, i) => <span key={i} className="chip">★ {a}</span>)}
              </div>
            </>
          )}

          <h3 className="mt-2 mb-1">Location</h3>
          <MapView lat={property.location?.lat} lng={property.location?.lng} title={property.title} height={350} />
        </div>

        <div className="pdetail-sidebar">
          <div className="sidebar-card">
            <h3 style={{ marginBottom: '1rem' }}>Listed by</h3>
            <div className="agent-info">
              <div className="avatar">{property.owner?.name?.[0] || '?'}</div>
              <div>
                <div style={{ fontWeight: 600 }}>{property.owner?.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {property.owner?.role === 'agent' ? 'Agent' : property.owner?.role === 'seller' ? 'Seller' : 'Lister'}
                  {property.owner?.agency && ` · ${property.owner.agency}`}
                </div>
              </div>
            </div>
            {property.owner?.phone && (
              <a href={`tel:${property.owner.phone}`} className="btn btn-outline btn-block mt-1">
                📞 {property.owner.phone}
              </a>
            )}
          </div>

          <div className="sidebar-card">
            <h3 style={{ marginBottom: '1rem' }}>Send a Message</h3>
            <form onSubmit={onInquiry}>
              <div className="form-group">
                <input placeholder="Your name" required value={inquiry.name}
                       onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })} />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your email" required value={inquiry.email}
                       onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })} />
              </div>
              <div className="form-group">
                <input placeholder="Your phone (optional)" value={inquiry.phone}
                       onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <textarea placeholder="I'm interested in this property..." rows="4" required
                          value={inquiry.message}
                          onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })} />
              </div>
              <button className="btn btn-block" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
