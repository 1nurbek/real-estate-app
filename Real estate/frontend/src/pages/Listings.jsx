import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import SearchFilters from '../components/SearchFilters';
import { getProperties, getFavorites } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [favIds, setFavIds] = useState(new Set());

  const params = Object.fromEntries(searchParams.entries());

  useEffect(() => {
    setLoading(true);
    getProperties(params)
      .then((r) => setData(r.data))
      .finally(() => setLoading(false));

  }, [searchParams]);

  useEffect(() => {
    if (user) getFavorites().then((r) => setFavIds(new Set(r.data.items.map((f) => f.property?._id).filter(Boolean))));
  }, [user]);

  const onSearch = (values) => {
    const clean = Object.fromEntries(Object.entries(values).filter(([, v]) => v));
    setSearchParams(clean);
  };

  const goPage = (p) => {
    setSearchParams({ ...params, page: String(p) });
  };

  return (
    <div className="container section" style={{ padding: '2rem 1.25rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Browse Properties</h1>
      <SearchFilters onSearch={onSearch} initial={params} />

      {loading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : data.items.length === 0 ? (
        <div className="empty-state">
          <h3>No properties found</h3>
          <p>Try adjusting your filters or check back later.</p>
        </div>
      ) : (
        <>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Showing {data.items.length} of {data.total} properties
          </p>
          <div className="property-grid">
            {data.items.map((p) => (
              <PropertyCard key={p._id} property={p} favorited={favIds.has(p._id)} />
            ))}
          </div>

          {data.pages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
              {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
                <button key={p} className={`btn ${p === data.page ? '' : 'btn-outline'} btn-sm`}
                        onClick={() => goPage(p)}>
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
