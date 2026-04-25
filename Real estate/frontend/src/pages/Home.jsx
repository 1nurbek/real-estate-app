import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { getFeatured } from '../services/api';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState({ q: '', propertyType: '', listingType: 'sale' });
  const nav = useNavigate();

  useEffect(() => {
    getFeatured()
      .then((r) => setFeatured(r.data.items))
      .finally(() => setLoading(false));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(search).forEach(([k, v]) => v && params.append(k, v));
    nav(`/listings?${params.toString()}`);
  };

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Find Your Perfect Home</h1>
          <p>Discover the best properties for sale and rent, from cozy apartments to luxury villas — all in one place.</p>
          <form className="hero-search" onSubmit={submit}>
            <input placeholder="City or keyword..." value={search.q}
                   onChange={(e) => setSearch({ ...search, q: e.target.value })} />
            <select value={search.propertyType}
                    onChange={(e) => setSearch({ ...search, propertyType: e.target.value })}>
              <option value="">Property type</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="condo">Condo</option>
              <option value="studio">Studio</option>
              <option value="office">Office</option>
            </select>
            <select value={search.listingType}
                    onChange={(e) => setSearch({ ...search, listingType: e.target.value })}>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
            <button className="btn btn-lg" type="submit">🔍 Search</button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Featured Properties</h2>
            <p>Hand-picked premium listings from top agents</p>
          </div>
          {loading ? (
            <div className="loading"><div className="spinner" /></div>
          ) : featured.length ? (
            <div className="property-grid">
              {featured.map((p) => <PropertyCard key={p._id} property={p} />)}
            </div>
          ) : (
            <div className="empty-state">No featured properties yet.</div>
          )}
          <div className="text-center mt-2">
            <Link to="/listings" className="btn btn-outline btn-lg">View All Listings →</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-title">
            <h2>Why Choose EstateHub?</h2>
            <p>We make finding your dream property simple and enjoyable</p>
          </div>
          <div className="property-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {[
              { icon: '🏡', title: 'Wide Selection', desc: 'Thousands of verified listings across every city and price range.' },
              { icon: '🔒', title: 'Secure & Verified', desc: 'All properties and agents verified through our admin team.' },
              { icon: '💬', title: 'Direct Contact', desc: 'Message agents and sellers directly — no middlemen.' },
              { icon: '📍', title: 'Map-Based Search', desc: 'Explore properties on an interactive map with exact locations.' },
            ].map((f, i) => (
              <div key={i} style={{ background: 'var(--bg)', padding: '2rem', borderRadius: 'var(--radius)', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>{f.icon}</div>
                <h3 style={{ marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--primary)', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Ready to list your property?</h2>
          <p style={{ marginBottom: '1.5rem', opacity: 0.95 }}>Join thousands of sellers and agents growing their business with EstateHub.</p>
          <Link to="/register" className="btn btn-lg" style={{ background: '#fff', color: 'var(--primary)' }}>
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  );
}
