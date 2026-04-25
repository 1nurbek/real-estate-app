# EstateHub — Real Estate Web Application

A full-stack real estate marketplace built as a graduation dissertation project.

**Stack:** MongoDB · Express · React · Node.js · Leaflet · JWT

---

## Features

**For everyone (public)**
- Browse all property listings with thumbnails, price, and specs
- Advanced search & filtering: keyword, city, property type, listing type (sale/rent), price range, minimum bedrooms
- Beautiful property detail pages with image gallery, full description, and interactive map
- Contact form on every property (works for guests too)
- Responsive design — works on mobile, tablet, and desktop

**For buyers / renters**
- Register and log in with a secure account
- Save favorite properties with one click
- Manage favorites in a dedicated page
- Dashboard with profile editing

**For sellers & agents**
- Create rich property listings (title, description, price, address, specs, features, amenities, images)
- Edit and delete your own listings
- Receive inquiries in a built-in inbox
- Track views and favorites on each listing
- Agency profile with phone, bio, and company name

**For administrators**
- Full dashboard with live statistics (users, agents, properties, pending reviews, inquiries)
- Moderate new listings: approve / reject / mark as featured
- Manage users: change roles, enable/disable, delete
- View all properties filtered by status

**Security**
- JWT-based authentication (7-day expiry by default)
- Bcrypt password hashing (cost factor 10)
- Role-based authorization middleware on every sensitive route
- Input validation via `express-validator`
- CORS configured per environment

---

## Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) 6+ running locally, **or** a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env — set MONGO_URI and a strong JWT_SECRET
npm run seed          # seeds the database with demo users and properties
npm run dev           # starts the API on http://localhost:5000
```

### 2. Frontend setup (in a new terminal)

```bash
cd frontend
npm install
npm run dev           # starts the Vite dev server on http://localhost:5173
```

### 3. Open the app

Visit **http://localhost:5173** in your browser.

### Demo accounts

| Role    | Email                    | Password   |
|---------|--------------------------|------------|
| Admin   | admin@realestate.com     | admin123   |
| Agent   | sarah@realestate.com     | agent123   |
| Agent   | david@realestate.com     | agent123   |
| Seller  | maria@example.com        | seller123  |
| Buyer   | buyer@example.com        | buyer123   |

---

## Project Structure

```
real-estate-app/
├── backend/                        # Node.js + Express + MongoDB API
│   ├── config/db.js                # MongoDB connection
│   ├── models/                     # Mongoose schemas
│   │   ├── User.js                 # User (buyer/seller/agent/admin)
│   │   ├── Property.js             # Property listing
│   │   ├── Favorite.js             # User's favorite properties
│   │   └── Inquiry.js              # Contact inquiries
│   ├── routes/                     # Express route handlers
│   │   ├── auth.js                 # register / login / me
│   │   ├── properties.js           # CRUD + search/filter
│   │   ├── favorites.js            # toggle favorites
│   │   ├── inquiries.js            # contact form submissions
│   │   ├── users.js                # profile updates
│   │   └── admin.js                # admin-only routes
│   ├── middleware/auth.js          # JWT protect + role authorize
│   ├── utils/seed.js               # Database seeder
│   ├── server.js                   # Express entry point
│   ├── package.json
│   └── .env.example
├── frontend/                       # React + Vite SPA
│   ├── src/
│   │   ├── components/             # Navbar, Footer, PropertyCard, MapView,
│   │   │                           #   SearchFilters, PropertyForm, ProtectedRoute
│   │   ├── pages/                  # Home, Listings, PropertyDetail, Login,
│   │   │                           #   Register, Dashboard, Favorites, AddProperty,
│   │   │                           #   EditProperty, MyListings, AdminDashboard,
│   │   │                           #   Contact, About, NotFound
│   │   ├── context/AuthContext.jsx # Global auth state
│   │   ├── services/api.js         # Axios instance + API wrappers
│   │   ├── App.jsx                 # Router
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles (CSS custom properties)
│   ├── index.html
│   ├── vite.config.js              # Vite + /api proxy to backend
│   └── package.json
├── dissertation.docx               # Full written dissertation (7 chapters + appendices)
└── README.md                       # This file
```

---

## API Overview

Base URL: `http://localhost:5000/api`

### Auth
| Method | Endpoint             | Body / Query                                |
|--------|----------------------|---------------------------------------------|
| POST   | `/auth/register`     | `{name,email,password,role,phone,agency}`   |
| POST   | `/auth/login`        | `{email,password}` → `{user,token}`         |
| GET    | `/auth/me`           | (JWT)                                       |

### Properties
| Method | Endpoint                        | Notes                                    |
|--------|---------------------------------|------------------------------------------|
| GET    | `/properties`                   | Query: `q, city, propertyType, listingType, minPrice, maxPrice, minBedrooms, featured, page, limit, sort` |
| GET    | `/properties/featured`          | Top featured properties                 |
| GET    | `/properties/:id`               | Single property (increments view count) |
| POST   | `/properties`                   | (seller/agent/admin)                    |
| PUT    | `/properties/:id`               | (owner or admin)                        |
| DELETE | `/properties/:id`               | (owner or admin)                        |
| GET    | `/properties/user/mine`         | Current user's listings                 |

### Favorites
| Method | Endpoint                        | Notes                                    |
|--------|---------------------------------|------------------------------------------|
| GET    | `/favorites`                    | Current user's favorites                 |
| POST   | `/favorites/:propertyId`        | Toggle (add/remove)                      |

### Inquiries
| Method | Endpoint                        | Notes                                    |
|--------|---------------------------------|------------------------------------------|
| POST   | `/inquiries`                    | Send inquiry (guest or auth)             |
| GET    | `/inquiries/received`           | Inquiries for current user (recipient)   |
| PATCH  | `/inquiries/:id`                | Update status (new/read/replied/archived)|

### Admin (role=admin only)
| Method | Endpoint                        | Notes                                    |
|--------|---------------------------------|------------------------------------------|
| GET    | `/admin/stats`                  | Dashboard statistics                     |
| GET    | `/admin/users`                  | All users                                |
| PATCH  | `/admin/users/:id`              | Update role / isActive                   |
| DELETE | `/admin/users/:id`              | Remove user                              |
| GET    | `/admin/properties?status=...`  | All listings, filterable                 |
| PATCH  | `/admin/properties/:id`         | status / featured flag                   |

---

## Tech Highlights

- **MongoDB text search**: properties are searchable by free-text across title, description, address, city
- **Leaflet + OpenStreetMap**: interactive maps without a commercial API key
- **React Router v6** with a role-aware `ProtectedRoute` wrapper
- **Axios interceptors**: JWT automatically attached to every authenticated request
- **CSS custom properties**: consistent theming via `--primary`, `--text`, `--bg`, etc.
- **Responsive grid layouts**: mobile-first, breakpoints at 600px and 900px

---

## Environment Variables (`backend/.env`)

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/realestate
JWT_SECRET=change_me_to_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

---

## Troubleshooting

**Backend won't start — MongoDB connection error**
Make sure MongoDB is running locally (`mongod`) or update `MONGO_URI` to a valid Atlas connection string.

**Frontend shows a white screen**
Check the browser console. Most commonly this means the backend is not running or the `/api` proxy is misconfigured.

**Map doesn't render**
Verify your internet connection — map tiles are fetched from OpenStreetMap servers at runtime.

**"Invalid token" after relogging**
Clear `localStorage` in the browser (Dev Tools → Application → Local Storage → Clear).

---

## License

This project is provided for educational purposes as part of a graduation dissertation. You are free to use, modify, and extend it for personal, academic, or commercial use.

---

## Author

**Abdumurod Abdulhakimov** · 2026
Graduation Dissertation Project

For the full written dissertation — including introduction, literature review, system analysis, design, implementation, testing, and references — see [`dissertation.docx`](./dissertation.docx).
