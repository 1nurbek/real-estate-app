import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <svg viewBox="0 0 24 24" width="28" fill="currentColor"><path d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>
              EstateHub
            </div>
            <p>Your trusted partner in finding the perfect home.<br />Modern, reliable, and always at your service.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/listings">All Listings</Link>
            <Link to="/listings?listingType=sale">For Sale</Link>
            <Link to="/listings?listingType=rent">For Rent</Link>
            <Link to="/listings?featured=true">Featured</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/register">Become an Agent</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:info@estatehub.com">info@estatehub.com</a>
            <a href="tel:+15555550100">+1 (555) 555-0100</a>
            <p>123 Market Street<br />New York, NY 10001</p>
          </div>
        </div>
        <div className="bottom">
          © {new Date().getFullYear()} EstateHub. All rights reserved. Built as a graduation dissertation project.
        </div>
      </div>
    </footer>
  );
}
