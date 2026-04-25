import { useEffect, useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { getFavorites } from '../services/api';

export default function Favorites() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => getFavorites()
    .then((r) => setItems(r.data.items.filter((f) => f.property)))
    .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const onToggle = (_pid, favorited) => {
    if (!favorited) load();
  };

  return (
    <div className="container section" style={{ padding: '2rem 1.25rem' }}>
      <h1 className="mb-2">My Favorites</h1>
      {loading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <h3>No favorites yet</h3>
          <p>Browse properties and click the heart icon to save them here.</p>
        </div>
      ) : (
        <div className="property-grid">
          {items.map((f) => (
            <PropertyCard key={f._id} property={f.property} favorited={true} onFavToggle={onToggle} />
          ))}
        </div>
      )}
    </div>
  );
}
