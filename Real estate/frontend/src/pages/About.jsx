export default function About() {
  return (
    <div className="container section" style={{ padding: '3rem 1.25rem', maxWidth: 900 }}>
      <div className="section-title">
        <h2>About EstateHub</h2>
        <p>Connecting people with properties, beautifully.</p>
      </div>
      <div className="sidebar-card">
        <h3 className="mb-1">Our Mission</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          EstateHub was built to make buying, selling, and renting real estate simple, transparent, and enjoyable.
          We bring together buyers, sellers, and agents in a single trusted platform with modern tools, verified
          listings, and map-based discovery.
        </p>

        <h3 className="mb-1">The Project</h3>
        <p style={{ marginBottom: '1rem' }}>
          EstateHub is a full-stack web application built as a graduation dissertation project.
          It demonstrates the design and implementation of a modern real estate marketplace using the MERN stack
          (MongoDB, Express.js, React, Node.js).
        </p>

        <h3 className="mb-1">Features</h3>
        <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
          <li>Advanced property search and filtering</li>
          <li>Role-based authentication (buyer / seller / agent / admin)</li>
          <li>Interactive map view with exact property locations</li>
          <li>Favorites and saved searches</li>
          <li>Direct messaging and inquiry forms</li>
          <li>Full admin dashboard with moderation tools</li>
          <li>Responsive, mobile-friendly interface</li>
          <li>Secure JWT-based authentication</li>
        </ul>

        <h3 className="mt-2 mb-1">Technology Stack</h3>
        <p style={{ color: 'var(--text-muted)' }}>
          <strong>Frontend:</strong> React 18 · React Router · Axios · Leaflet<br />
          <strong>Backend:</strong> Node.js · Express · MongoDB · Mongoose · JWT · bcrypt<br />
          <strong>Tools:</strong> Vite · ESLint · Nodemon
        </p>
      </div>
    </div>
  );
}
