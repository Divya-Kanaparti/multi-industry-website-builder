# SiteForge — Multi-Industry Website Builder Platform

SiteForge is a full-stack, no-code website builder that allows businesses to create, customize, preview and publish industry-specific websites without writing code. Business owners can enter their details and media, choose from four fixed price-tiered templates, complete a simulated checkout, receive a unique public website URL and edit their website after publication.

## Live application

| Resource               | URL                                                                                                                                    |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend (Vercel)      | [https://siteforge-two-lime.vercel.app](https://siteforge-two-lime.vercel.app/)                                                        |
| Backend (Render)       | [https://siteforge-backend-72cm.onrender.com](https://siteforge-backend-72cm.onrender.com/)                                            |
| REST API documentation | [https://siteforge-backend-72cm.onrender.com/docs](https://siteforge-backend-72cm.onrender.com/docs)                                   |
| GitHub repository      | [https://github.com/Divya-Kanaparti/multi-industry-website-builder](https://github.com/Divya-Kanaparti/multi-industry-website-builder) |
| Demo video             | TODO: Add the final 2–3 minute walkthrough link                                                                                        |

The production database is hosted on TiDB Cloud and is accessed through the backend, not directly by the browser. Checkout is a simulation; no real payment is collected.

## Features

- Account registration, login, Google sign-in and logout.
- Forgot-password recovery using email OTP verification and password reset.
- Protected dashboard for creating and managing business websites.
- Multi-section business form with company details, industry, branding, founder information, services, portfolio, image gallery, statistics, testimonials, contact information and Google Map preview.
- Image uploads through Cloudinary.
- Industry-specific themes for Healthcare, IT & Software, Real Estate, and Restaurant & Hospitality.
- Four fixed price-tiered templates with live previews.
- Mock checkout, payment history and publication using a unique URL.
- Public website rendering at `/site/:slug` and editing after publication.
- Responsive layout and light/dark theme support for the builder platform.

## Application workflow

1. Register a business account and log in.
2. Open the dashboard and choose Create Website.
3. Select an industry and enter business details and media.
4. Preview the four industry-themed templates.
5. Choose a template and complete mock checkout.
6. Copy and open the unique published link.
7. Edit the website from the dashboard and refresh its public URL to see the changes.

## Pricing and templates

| Tier         |     Price | Features                                                   |
| :----------- | --------: | :--------------------------------------------------------- |
| Basic        |   INR 999 | Company information, branding, about, services and contact |
| Standard     | INR 1,999 | Basic features plus founder, statistics and map            |
| Professional | INR 2,999 | Standard features plus portfolio, gallery and testimonials |
| Premium      | INR 3,999 | Professional features plus enhanced design and animations  |

The same template tiers adapt to the selected industry using reusable sections and theme settings.

## Technology stack

| Layer                        | Technologies                                     |
| :--------------------------- | :----------------------------------------------- |
| Frontend                     | React, JavaScript, JSX, Vite, CSS                |
| Frontend libraries           | React Router, Axios, Lucide React, Framer Motion |
| State management             | React Context and hooks                          |
| Backend                      | Python, FastAPI, Uvicorn                         |
| Validation and configuration | Pydantic, pydantic-settings                      |
| Database                     | MySQL (local), TiDB Cloud (production)           |
| ORM and migrations           | SQLAlchemy, PyMySQL, Alembic                     |
| Authentication               | JWT, Google Sign-In                              |
| Password hashing             | Argon2                                           |
| Password recovery            | Email OTP, Brevo HTTPS Email API                 |
| Image hosting                | Cloudinary                                       |
| Map preview                  | Google Maps embed                                |
| Payments                     | Mock checkout                                    |
| Deployment                   | Vercel (frontend), Render (backend)              |
| API documentation            | OpenAPI / Swagger UI                             |
| Version control              | Git and GitHub                                   |

## Architecture

```text
Browser / React frontend (Vercel)
              |
              | HTTPS / REST API / JWT
              v
       FastAPI backend (Render)
        |         |         |
        v         v         v
   TiDB Cloud  Cloudinary  Brevo Email API
   (database) (images)     (password reset OTP)

```

Google Sign-In provides an additional authentication option. The frontend sends authentication credentials to the backend for verification. The backend also validates business ownership, determines the checkout price from stored template information and handles publication.

## Project structure

```text
multi-industry-website-builder/
|-- README.md
|-- .gitignore
|-- backend/
|   |-- app/
|   |   |-- main.py
|   |   |-- core/          # Configuration, database, security
|   |   |-- models/        # SQLAlchemy models
|   |   |-- schemas/       # Request and response validation
|   |   |-- routers/       # REST endpoints
|   |   |-- services/      # Authentication, email, business and payment logic
|   |   |-- utils/         # Shared utilities
|   |   `-- seeds/         # Template and industry-theme catalog seed scripts
|   |-- alembic/
|   |-- alembic.ini
|   |-- .env.example
|   `-- requirements.txt
`-- frontend/
    |-- src/
    |   |-- api/           # API integration
    |   |-- components/    # Reusable UI components
    |   |-- context/       # Authentication and theme context
    |   |-- pages/         # Application screens and public site
    |   |-- styles/        # Platform styles
    |   |-- App.jsx
    |   `-- main.jsx
    |-- .env.example
    |-- package.json
    |-- vercel.json        # SPA routing configuration
    `-- vite.config.js

```

## Team contributions

Development was organized into five individual branches and integrated into `main`.

| Team member              | Branch                    | Primary contribution                                                                             |
| :----------------------- | :------------------------ | :----------------------------------------------------------------------------------------------- |
| Rajesh Cheruku           | `rajesh_cheruku_frontend` | Platform frontend, dashboard, business forms, checkout UI                                        |
| Bharat Sai Venkat Dasari | `bharat-templates`        | Four template tiers, dynamic industry themes and live previews                                   |
| Rajesh Giduthuri         | `rajesh-backend`          | FastAPI backend, authentication, CRUD APIs and upload integration                                |
| Uma Mahesh               | `UmaMahesh-Database`      | Database schema, SQLAlchemy models, migrations and catalog seed scripts                          |
| Divya Kanaparti          | `divya`                   | Mock checkout, publishing, integration, cloud deployment and final authentication/UI/email fixes |

The shared repository and branch history document individual and collaborative contributions.

## Local setup

### Prerequisites

- Python and pip
- Node.js and npm
- MySQL Server (running locally)
- Git
- Cloudinary credentials for image uploads
- Google OAuth web client ID for Google sign-in (optional for regular login)
- Brevo API key and verified sender for email recovery

### 1. Clone the repository

```cmd
git clone https://github.com/Divya-Kanaparti/multi-industry-website-builder.git
cd multi-industry-website-builder
git checkout main

```

### 2. Create the local MySQL database

Open MySQL Command Line Client using an authorized local MySQL account and execute:

```sql
CREATE DATABASE IF NOT EXISTS multi_industry_website_builder
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

```

### 3. Configure and run the backend (Windows CMD)

```cmd
cd backend
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
copy .env.example .env

```

Edit `backend/.env` to configure the local database connection, JWT secret, media storage and optional external integrations. Use unique strong secrets; do not reuse the example placeholders.

Apply database migrations and seed the template/theme catalogs:

```cmd
alembic upgrade head
python -m app.seeds.seed_all
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

```

Backend: [http://127.0.0.1:8000](http://127.0.0.1:8000/)

Swagger UI: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

Catalog seeding creates reference data, not a confirmed review login. Register a dedicated test account if one does not already exist. On macOS/Linux, activate the environment with `source venv/bin/activate` and use `cp` instead of `copy`.

### 4. Configure and run the frontend

In a new CMD window, navigate to the repository root:

```cmd
cd frontend
copy .env.example .env
npm install
npm run dev

```

Set the frontend environment variables below before running Vite. Open [http://localhost:5173](http://localhost:5173/).

Create a production build with:

```cmd
npm run build

```

## Environment variables

### Backend — backend/.env.example

Example configuration (placeholders only):

```dotenv
APP_ENV=development
PORT=8000
CLIENT_URL=http://localhost:5173

DATABASE_URL=mysql+pymysql://your_user:your_password@127.0.0.1:3306/multi_industry_website_builder

JWT_SECRET=replace_with_a_unique_random_secret
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=60

GOOGLE_CLIENT_ID=your_google_web_client_id

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

PAYMENT_MODE=mock

EMAIL_PROVIDER=brevo
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=your_verified_sender_email
BREVO_SENDER_NAME=SiteForge
BREVO_TIMEOUT_SECONDS=15

# Optional SMTP configuration for local email delivery
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=
SMTP_FROM_NAME=SiteForge
SMTP_TIMEOUT_SECONDS=15

PASSWORD_RESET_SECRET=replace_with_a_random_secret_at_least_32_characters_long
OTP_EXPIRE_MINUTES=5
OTP_MAX_ATTEMPTS=5
OTP_RESEND_SECONDS=60
OTP_MAX_REQUESTS_PER_HOUR=5
RESET_TOKEN_EXPIRE_MINUTES=10

```

Use URL encoding for special characters in the database username or password. Production uses the TiDB Cloud connection configuration and TLS.

### Frontend — frontend/.env.example

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here

```

The API base URL does not include the `/api` suffix because the frontend API endpoints supply that prefix. Vite-prefixed variables are visible in the client build. Never put a private API key, database password, JWT secret or Cloudinary secret in a Vite variable.

## REST API overview

| Method | Route                   | Purpose                                           |
| :----- | :---------------------- | :------------------------------------------------ |
| POST   | /api/auth/register      | Register an account                               |
| POST   | /api/auth/login         | Authenticate and obtain a JWT                     |
| GET    | /api/auth/me            | Retrieve current user                             |
| GET    | /api/themes/{industry}  | Get industry theme and tier information           |
| POST   | /api/website            | Create business profile                           |
| GET    | /api/website/my         | List owned websites                               |
| PUT    | /api/website/{id}       | Update an owned website                           |
| DELETE | /api/website/{id}       | Delete an owned website, subject to backend rules |
| POST   | /api/upload             | Upload an image                                   |
| POST   | /api/orders/checkout    | Complete simulated payment and publish            |
| GET    | /api/orders/my          | View order/payment history                        |
| GET    | /api/public/site/{slug} | Retrieve published website                        |

For the complete current API contract, including Google sign-in, password recovery and OTP verification, use [live Swagger UI](https://siteforge-backend-72cm.onrender.com/docs).

## Database design

The relational schema stores users, business profiles, services, project portfolios, gallery images, reviews, templates, industry themes and orders/payments. Password recovery has separate state with expiry and verification rules. The business profile links to its owner, selected template and related content. Image assets are stored externally and referenced by their URLs. Unique emails and public slugs help prevent conflicts.

## Deployment

- **Vercel:** frontend root directory `frontend`, Vite build using `npm run build`, output directory `dist`. Set `VITE_API_BASE_URL` to the Render URL and configure the Google OAuth client ID.
- **Render:** backend root directory `backend`, install with `pip install -r requirements.txt`, start with `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Configure the production database connection and backend-only secrets. Set `CLIENT_URL` to the Vercel origin.
- **TiDB Cloud:** MySQL-compatible database, with the required TLS configuration and migrated schema/catalog data.
- **Cloudinary:** hosted image assets.
- **Brevo:** transactional email through HTTPS for password reset OTP delivery. Configure the verified sender and API key on Render.
- **Google Cloud:** authorized JavaScript origins for the frontend OAuth web client.

Changes merged into `main` are deployed through the GitHub-connected hosting workflow. Verify build status and test the live application after every deployment.

**Render cold-start note:** The free backend instance may spin down after inactivity. The first request can take about a minute or longer while it initializes. If the application cannot connect, wait and retry. The backend health endpoint is [https://siteforge-backend-72cm.onrender.com/api/health](https://siteforge-backend-72cm.onrender.com/api/health).

## Demo login and walkthrough

Use either dedicated demo account to explore the deployed platform. Both accounts have pre-created demonstration websites and were tested on the live application.

| Account | Email | Password |
| :------ | :---- | :------- |
| Demo User 1 | `user1@gmail.com` | `Demouser@1` |
| Demo User 2 | `user2@gmail.com` | `Demouser@2` |

Login URL: [https://siteforge-two-lime.vercel.app/login](https://siteforge-two-lime.vercel.app/login)

Keep these demo accounts active throughout the review period. They are intended only for evaluation using fictional business data and mock payments. Do not enter sensitive information, change the demo passwords or delete existing demo websites. No real payment is collected.

Suggested 2–3 minute walkthrough:

1. Sign up, log in and enter Apex Hospital details.
2. Show a live Google Map preview.
3. Preview the four Healthcare-themed templates (INR 999–3,999).
4. Complete mock checkout and open the public URL.
5. Edit a business detail and refresh the published page to confirm the update.

## Functional test checklist

- Registration redirects to login; valid login opens the dashboard.
- Protected pages reject unauthenticated access.
- Google sign-in and logout work.
- Forgot-password OTP, verification and password reset work.
- Image upload, business creation, form validation and editing work.
- Four templates adapt to the selected industry.
- Mock checkout generates a unique public link; payment history is accessible to its owner.
- Published content reflects saved updates.
- Responsive layouts and navigation work on mobile and desktop.

## Security and limitations

Production credentials are stored in environment variables. Passwords are hashed, protected requests use JWT authentication and business access is checked by the backend. Do not commit local .env files. The application demonstrates no-code website creation with fixed templates and simulated payments; it does not charge real money or provision a separate purchased domain per website.
