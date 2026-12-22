# Multi-Industry Website Builder Platform

Full-stack web platform enabling business clients to register, enter business details and media, preview 4 fixed price-tiered industry-themed templates (₹999 – ₹3,999), complete mock/sandbox payment, and publish a live custom URL (`/site/:slug`) with post-launch editing.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React + Vite + Plain CSS |
| **Backend** | FastAPI (Python) |
| **Database** | MySQL |
| **ORM / Migrations** | SQLAlchemy (+ PyMySQL / Alembic) |
| **Authentication** | JWT (`python-jose`) |
| **Password Hashing** | Argon2 (`argon2-cffi` / `passlib[argon2]`) |
| **Image Uploads** | Cloudinary |
| **Payment** | Mock / Sandbox Checkout |

---

## Project Structure

```text
multi-industry-website-builder/
├── README.md
├── .gitignore
├── backend/                          # FastAPI + SQLAlchemy + MySQL REST API
│   ├── app/
│   │   ├── main.py                   # FastAPI entry point, CORS, router mounting
│   │   ├── core/                     # Config, MySQL DB session, Argon2 + JWT security, Cloudinary client
│   │   ├── models/                   # SQLAlchemy models (users, business_profiles + child tables, templates, industry_themes, orders_payments)
│   │   ├── schemas/                  # Pydantic request/response validation schemas
│   │   ├── routers/                  # FastAPI route handlers (auth, themes, websites, uploads, orders, public_site)
│   │   ├── services/                 # Business logic layer (auth, website CRUD, mock checkout, public site)
│   │   ├── utils/                    # Collision-free slug generator & free Google Map embed helper
│   │   └── seeds/                    # Seed scripts (4 templates, industry themes incl. hospital, demo user)
│   ├── .env.example                  # Required backend environment variables
│   ├── alembic.ini                   # Optional Alembic database migration configuration
│   └── requirements.txt              # Python dependencies
└── frontend/                         # React + Vite + Plain CSS UI
    ├── src/
    │   ├── components/
    │   │   ├── checkout/             # Checkout modal & Order confirmation with Copy Link
    │   │   ├── common/               # Navbar, ProtectedRoute, ImageUploader (Cloudinary), GoogleMapEmbed
    │   │   ├── form/                 # 6-section Business Details form (Create & Edit modes)
    │   │   └── templates/            # IndustryThemeEngine, TemplateGallery, PreviewModal & 4 Tier components
    │   ├── context/                  # AuthContext (JWT state)
    │   ├── pages/                    # Home, Login, Register, Dashboard, PublicSite (/site/:slug)
    │   ├── services/                 # Axios API client & service modules
    │   ├── App.jsx
    │   ├── index.css                 # Plain CSS styles & dynamic industry CSS variables
    │   └── main.jsx
    ├── .env.example                  # Required frontend environment variables
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Team Module Split (4 Members)

| Member | Role | Primary Ownership |
| :--- | :--- | :--- |
| **Member 1** | Platform Frontend | Sign Up / Login UI, Protected Dashboard, 6-Section Business Form, Edit Flow, Validation & Free Google Map Preview (`frontend/src/pages/LoginPage.jsx`, `RegisterPage.jsx`, `DashboardPage.jsx`, `components/form/*`, `components/common/GoogleMapEmbed.jsx`) |
| **Member 2** | Templates & Theming | 4 Fixed Price-Tiered Templates (₹999–₹3,999), Dynamic Industry Theme Engine (Hospital, IT, Real Estate, Restaurant), Live Preview Modal & `/site/:slug` Public View (`components/templates/*`, `pages/PublicSitePage.jsx`) |
| **Member 3** | Backend & APIs | FastAPI Authentication (Argon2 + JWT), CRUD Routers/Services, Cloudinary Image Upload Handler, Mock Payment Checkout & Collision-Free Slug Generator (`backend/app/routers/*`, `services/*`, `core/security.py`, `core/cloudinary_client.py`, `utils/slug_generator.py`) |
| **Member 4** | Database & Deployment | MySQL + SQLAlchemy Schema & Seed Scripts (4 Templates + Industry Themes + Demo User), Integration, PR Reviews, Testing & Cloud Deployment (`backend/app/models/*`, `seeds/*`, `core/database.py`, `.env.example`, `README.md`) |

---

## Local Setup Steps

### 1. Backend Setup (FastAPI + MySQL)
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate  |  macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Update DATABASE_URL (MySQL), JWT_SECRET, and CLOUDINARY_* credentials in .env

# Seed 4 templates, industry themes (including hospital), and demo user
python -m app.seeds.seed_all

# Run FastAPI dev server on http://localhost:8000
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup (React + Vite + Plain CSS)
```bash
cd frontend
cp .env.example .env
# Set VITE_API_BASE_URL=http://localhost:8000/api
npm install
npm run dev
```

---

## Environment Variables (`.env.example`)

### Backend (`backend/.env.example`)
- `PORT` — FastAPI server port (default `8000`)
- `DATABASE_URL` — MySQL SQLAlchemy URI (e.g., `mysql+pymysql://user:password@localhost:3306/website_builder`)
- `JWT_SECRET` — Secret key for signing JWT tokens
- `JWT_ALGORITHM` — `HS256`
- `CLIENT_URL` — Frontend origin for CORS (e.g., `http://localhost:5173`)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — Free Cloudinary image upload credentials

### Frontend (`frontend/.env.example`)
- `VITE_API_BASE_URL` — FastAPI API base URL (e.g., `http://localhost:8000/api`)
- `VITE_APP_BASE_URL` — Public site base URL for displaying/copying custom links

---

## REST API Endpoints Reference

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register user with Argon2-hashed password & return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user & issue JWT token |
| `GET` | `/api/themes/{industry}` | Protected | Get colors, banner, fonts & icons for industry across 4 tiers |
| `POST` | `/api/website` | Protected | Create/save business details, stats, links & Cloudinary media URLs |
| `PUT` | `/api/website/{id}` | Protected | Update published business details (reflects immediately on live URL) |
| `POST` | `/api/upload` | Protected | Upload logo, founder photo, or gallery images to Cloudinary |
| `POST` | `/api/orders/checkout` | Protected | Record mock payment (`paid`) & generate unique custom slug |
| `GET` | `/api/public/site/{slug}` | Public | Fetch published site data (only when payment status is `paid`) |

---

## Demo Credentials & Deployed URLs (Fill Before Submission)
- **Sample Test Login:** `demo@apexhospital.com` / `DemoPass@123` (created via `backend/app/seeds/seed_demo_user.py`)
- **Frontend URL:** *(Add deployed Vercel / Netlify URL)*
- **Backend URL:** *(Add deployed Render / Railway URL)*
- **Demo Video Link:** *(Add 2–3 min walkthrough link)*
