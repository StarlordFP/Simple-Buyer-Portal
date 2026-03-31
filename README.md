# Estato — Buyer Portal

A full-stack real-estate buyer portal built with **React**, **Express**, and **Knex.js** (SQLite).

---

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | React 18, React Router v6, Vite         |
| Backend  | Node.js, Express 4                      |
| Database | SQLite via `better-sqlite3` + Knex.js   |
| Auth     | JWT (jsonwebtoken) + bcrypt             |

---

## Project Structure

```
buyer-portal/
├── server/
│   ├── db/
│   │   ├── db.js          # Knex connection (SQLite)
│   │   ├── migrate.js     # Creates tables
│   │   └── seed.js        # Seeds 8 sample properties
│   ├── middleware/
│   │   └── auth.js        # JWT verification middleware
│   ├── routes/
│   │   ├── auth.js        # POST /api/auth/register, /login, GET /me
│   │   ├── properties.js  # GET /api/properties
│   │   └── favourites.js  # GET/POST/DELETE /api/favourites/:id
│   └── index.js           # Express app entry point
├── client/
│   └── src/
│       ├── api/api.js         # Fetch wrapper for all API calls
│       ├── components/
│       │   ├── AuthContext.jsx  # Auth state + JWT persistence
│       │   └── PropertyCard.jsx # Property card with heart toggle
│       ├── pages/
│       │   ├── AuthPage.jsx    # Login + Register
│       │   └── Dashboard.jsx   # Buyer dashboard (all / favourites)
│       ├── main.jsx           # Router + protected routes
│       └── index.css          # Global styles
├── package.json               # Root: server deps + scripts
└── README.md
```

---

## Getting Started

### 1. Install dependencies

```bash
# From the project root
npm run install:all
```

This installs server dependencies and then client dependencies.

### 2. Run database migrations + seed

```bash
npm run setup
```

This creates the SQLite database file (`server/db/portal.db`) with three tables (`users`, `properties`, `favourites`) and seeds 8 sample properties.

### 3. Start the development servers

```bash
npm run dev
```

This starts both servers concurrently:
- **API** → `http://localhost:4000`
- **Frontend** → `http://localhost:5173`

Open `http://localhost:5173` in your browser.

---

## Example Flows

### Sign up → Login → Add Favourite

1. Open `http://localhost:5173`
2. Click the **Register** tab
3. Fill in your name, email, and a password (min 6 chars) → click **Create Account**
4. You are redirected to the dashboard automatically
5. Browse the property grid — click the **♡ heart** on any card to favourite it
6. Switch to the **My Favourites** tab to see your saved properties
7. Click the **♥ heart** again on any favourited card to remove it

### Login with existing account

1. Open `http://localhost:5173`
2. Stay on the **Sign In** tab
3. Enter your registered email and password → click **Sign In**
4. Your favourites are restored from the database

### Sign out + Sign back in

1. Click **Sign Out** in the top-right corner
2. You are returned to the login screen
3. Sign in again — your favourites persist in the DB

---

## API Reference

All protected routes require the header:
```
Authorization: Bearer <token>
```

| Method | Endpoint                       | Auth | Description                        |
|--------|--------------------------------|------|------------------------------------|
| POST   | `/api/auth/register`           | ✗    | Register a new user                |
| POST   | `/api/auth/login`              | ✗    | Login and receive a JWT            |
| GET    | `/api/auth/me`                 | ✓    | Get the current user's profile     |
| GET    | `/api/properties`              | ✓    | List all properties (with fav flag)|
| GET    | `/api/favourites`              | ✓    | Get current user's favourites      |
| POST   | `/api/favourites/:propertyId`  | ✓    | Add a property to favourites       |
| DELETE | `/api/favourites/:propertyId`  | ✓    | Remove a property from favourites  |

### Register — `POST /api/auth/register`
```json
// Request
{ "name": "Jane Smith", "email": "jane@example.com", "password": "secret123" }

// Response 201
{ "token": "<jwt>", "user": { "id": 1, "name": "Jane Smith", "email": "jane@example.com", "role": "buyer" } }
```

### Login — `POST /api/auth/login`
```json
// Request
{ "email": "jane@example.com", "password": "secret123" }

// Response 200
{ "token": "<jwt>", "user": { "id": 1, "name": "Jane Smith", "email": "jane@example.com", "role": "buyer" } }
```

---

## Security Notes

- Passwords are **never stored in plain text** — bcrypt with cost factor 12 is used.
- JWTs expire after **7 days**.
- The favourites API enforces **ownership** — users can only read and modify their own favourites via the `user_id` taken from the verified JWT payload (not from the request body).
- Server-side validation rejects malformed emails, short passwords, duplicate emails, and invalid property IDs.

---

## Environment Variables

The server uses a hardcoded fallback for development. For production, set:

```bash
JWT_SECRET=your-long-random-secret-here
PORT=4000
```
