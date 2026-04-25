import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { toggleFavorite } from '../services/api';
import { useState } from 'react';

const fallback = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800';

export default function PropertyCard({ property, favorited: initialFav = false, onFavToggle }) {
  const { user } = useAuth();
  const [fav, setFav] = useState(initialFav);
  const [busy, setBusy] = useState(false);

  const onFav = async (e) => {
    e.preventDefault();
    if (!user) { toast.info('Please login to save favorites'); return; }
    setBusy(true);
    try {
      const res = await toggleFavorite(property._id);
      setFav(res.data.favorited);
      onFavToggle?.(property._id, res.data.favorited);
      toast.success(res.data.favorited ? 'Added to favorites' : 'Removed from favorites');
    } catch {
      toast.error('Could not update favorite');
    } finally {
      setBusy(false);
    }
  };

  const price = property.listingType === 'rent'
    ? `$${property.price.toLocaleString()}/mo`
    : `$${property.price.toLocaleString()}`;

  return (
    <Link to={`/property/${property._id}`} className="property-card" style={{ color: 'inherit', textDecoration: 'none' }}>
      <div className="img-wrap">
        <img src={property.images?.[0] || fallback} alt={property.title}
             onError={(e) => (e.currentTarget.src = fallback)} />
        <span className={`badge ${property.listingType === 'rent' ? 'rent' : ''}`}>
          {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
        </span>
        <button className={`fav-btn ${fav ? 'active' : ''}`}
                onClick={onFav} disabled={busy}
                aria-label="Toggle favorite">
          {fav ? '♥' : '♡'}
        </button>
      </div>
      <div className="body">
        <h3>{property.title}</h3>
        <div className="location">📍 {property.city}{property.state ? `, ${property.state}` : ''}</div>
        <div className="price">{price}</div>
        <div className="specs">
          {property.bedrooms > 0 && <span>🛏️ {property.bedrooms} bd</span>}
          {property.bathrooms > 0 && <span>🛁 {property.bathrooms} ba</span>}
          {property.area > 0 && <span>📐 {property.area} {property.areaUnit}</span>}
        </div>
      </div>
    </Link>
  );
}
