# Life Water Solutions — Full-Stack Web Application

A complete, production-ready MERN stack web application for **Life Water Solutions**, a local RO (Reverse Osmosis) water purifier installation, repair, servicing, AMC (Annual Maintenance Contract), and purifier sales business based in Kalyan West, Mumbai, India.

---

## Live Links

- **Frontend (Vercel):** [life-water-solutions.vercel.app](https://life-water-solutions.vercel.app)
- **Backend API (Render):** [lifewatersolutions.onrender.com](https://lifewatersolutions.onrender.com)
- **Admin Portal:** [life-water-solutions.vercel.app/admin/login](https://life-water-solutions.vercel.app/admin/login)

---

## Features

### Customer-Facing Features
- **Hero Section with Quick Booking:** Embedded booking form with instant confirmation and WhatsApp integration.
- **Symptom Checker:** Interactive problem selector with probable causes, cost estimates, and auto-filled booking.
- **TDS Calculator & Purifier Recommender:** Water source selection or TDS slider with dynamic technology recommendations.
- **Services & Transparent Rate Card:** Dynamic service listings with pricing.
- **AMC Comparison:** 3-tier plans (Basic, Silver, Gold) with detailed feature comparison.
- **Multi-Brand Support Grid:** Visual grid for Kent, Aquaguard, Pureit, Livpure, Blue Star, AO Smith, LG, Aquafresh, and custom systems.
- **Products & Spare Parts Catalog:** Filterable catalog with MRP, offer price, warranty, and WhatsApp enquiry.
- **Booking Tracker:** Track booking status by mobile number or Booking ID (`LWS-XXXX`).
- **Service Areas, Reviews & FAQ:** Local SEO–optimized sections with Google Maps integration.

### Admin Dashboard (JWT Protected)
- **Dashboard Overview:** Stats cards for Total Bookings, Pending, Active AMC, Completed Today, and Revenue.
- **Bookings Management:** Filter, search, paginate, update status, assign technician, TDS readings, and billing.
- **AMC Customer Tracker:** Active subscribers, expiry dates, upcoming service reminders, and WhatsApp triggers.
- **Catalog Manager (CRUD):** Full management of Services, AMC Plans, Products, and Spare Parts.
- **PDF Receipt Generator:** Branded service receipts with warranty stamp.
- **Admin Password Management & Security:**
  - **Change Password:** Authenticated admins can update their password under *Settings → Security* with `bcrypt` verification of the current password, show/hide toggles, and validation.
  - **Forgot Password via 6-Digit Email OTP:** Dedicated step-based flow (`/admin/forgot-password`) with strict email format & registered-account verification on both frontend and backend, cryptographically secure 6-digit OTP stored as a `bcrypt` hash, **10-minute expiry countdown**, and a **max 5 failed attempts** limit.
  - **Resend HTTP API Integration:** Reliable transactional email delivery on Render's free tier without SMTP timeouts, with an automatic console-logging fallback for local development.

### Technical Features
- **WhatsApp Click-to-Chat Integration:** Deep links with dynamic pre-filled messages.
- **Mobile-First Responsive Design:** Persistent mobile brand header, sticky bottom action bar, and clean Tailwind layout.
- **SPA Routing on Vercel:** Configured `client/vercel.json` rewrites so deep links like `/admin/login` and `/admin/forgot-password` load smoothly without `404` errors.
- **Safe Database Seeding:** `seed.js` uses `findOne({ email })` to prevent server restarts from overwriting an updated admin password.
- **CORS Hardening:** Production backend strictly allows the deployed Vercel origin via `CLIENT_URL`.
- **RESTful API:** Structured endpoints with validation and centralized error handling.

---

## Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- Lucide React Icons
- React Router DOM v6
- Axios
- jsPDF (PDF generation)

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose ODM
- JWT Authentication & bcrypt
- Express Validator
- Resend HTTP API (Email OTP)
- Morgan (logging) & CORS

**Deployment**
- **Frontend:** Vercel
- **Backend API:** Render
- **Database:** MongoDB Atlas

---

## Project Structure

```text
life-water-solutions/
├── client/                      # React + Vite Frontend
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── MobileStickyBar.jsx
│   │   │   ├── Logo.jsx
│   │   │   ├── HeroBookingForm.jsx
│   │   │   ├── SymptomChecker.jsx
│   │   │   ├── TDSCalculator.jsx
│   │   │   ├── ServiceCards.jsx
│   │   │   ├── BrandGrid.jsx
│   │   │   ├── AreasReviewsFAQ.jsx
│   │   │   ├── GoogleMap.jsx
│   │   │   └── AdminLayout.jsx
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── AMC.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── TrackBooking.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminForgotPassword.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminBookings.jsx
│   │   │   ├── AdminAMC.jsx
│   │   │   ├── AdminCatalog.jsx
│   │   │   └── AdminSettings.jsx
│   │   ├── services/
│   │   │   └── api.js           # Axios instance & API helpers
│   │   ├── App.jsx              # Routing
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Tailwind + custom styles
│   ├── vercel.json              # SPA rewrite rules for Vercel
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                      # Node.js + Express Backend
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── models/
│   │   ├── Admin.js             # Includes resetOtpHash, resetOtpExpires, resetOtpAttempts
│   │   ├── Booking.js
│   │   ├── ServiceItem.js
│   │   ├── AmcCustomer.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── auth.js              # Login, Change Password, Forgot/Reset Password (OTP)
│   │   ├── bookings.js
│   │   ├── catalog.js
│   │   ├── amc.js
│   │   ├── dashboard.js
│   │   └── reviews.js
│   ├── utils/
│   │   └── email.js             # Resend HTTP API utility with console fallback
│   ├── middleware/
│   │   ├── auth.js              # JWT protection
│   │   └── errorHandler.js
│   ├── seed.js                  # Safe database seeder
│   ├── server.js                # Express entry point & CORS config
│   └── package.json
│
├── .env.example                 # Environment variables template
├── package.json                 # Root package.json with concurrently
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 6+ (local or Atlas)
- npm or yarn

### Installation

```bash
# 1. Clone and navigate to project
git clone [https://github.com/ZaidSolanki/life-water-solutions.git](https://github.com/ZaidSolanki/life-water-solutions.git)
cd life-water-solutions

# 2. Install all dependencies
npm run install:all

# 3. Configure environment
cp server/.env.example server/.env
# Edit server/.env with your MongoDB URI, JWT secret, and optional Resend API key

# 4. Seed the database (creates admin user, services, AMC plans, products, reviews)
npm run seed

# 5. Start development servers (runs both frontend and backend)
npm run dev
```

- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:5000`

### Default Admin Credentials (After Seeding)
- **Email:** `lifewatersolution1@gmail.com`
- **Password:** `admin123` *(Change immediately after first login via Settings → Security)*

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start both frontend & backend in development mode |
| `npm run server` | Start only backend server |
| `npm run client` | Start only frontend dev server |
| `npm run install:all` | Install dependencies for root, server, and client |
| `npm run seed` | Seed database with default data |
| `npm run build` | Build frontend for production |
| `npm start` | Start production server |

---

## Environment Variables

### Backend (`server/.env` & Render)

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/lifewatersolutions` |
| `JWT_SECRET` | Secret for JWT tokens | Change in production |
| `PORT` | Backend server port | `5000` |
| `CLIENT_URL` | Frontend URL for CORS | `https://life-water-solutions.vercel.app` |
| `RESEND_API_KEY` | Resend API key for live Email OTP delivery | `re_xxxxxxxxxxxxxxxx` *(optional locally)* |
| `EMAIL_FROM` | Sender address for Resend emails | `onboarding@resend.dev` |

> **Note:** If `RESEND_API_KEY` is not set in local development, the 6-digit OTP is printed to the backend terminal console for easy testing.

---

## API Endpoints

### Public Endpoints
- `POST /api/bookings` — Create new booking
- `GET /api/bookings/track?query=` — Track booking by phone or booking ID
- `GET /api/catalog` — Get all active services, AMC plans, products, spare parts
- `GET /api/reviews?approved=true` — Get approved reviews
- `POST /api/auth/login` — Admin login
- `POST /api/auth/forgot-password` — Validate email & account, send 6-digit OTP (10-min expiry)
- `POST /api/auth/reset-password` — Verify OTP (max 5 attempts) & reset admin password

### Admin Endpoints (Require JWT)
- `GET /api/auth/me` — Get current admin
- `PUT /api/auth/change-password` — Update password after verifying current password
- `GET /api/bookings` — List bookings (filter, search, paginate)
- `PATCH /api/bookings/:id` — Update booking (status, technician, TDS, amount)
- `GET /api/amc-customers` — List AMC customers
- `POST /api/amc-customers` — Create AMC customer
- `PATCH /api/amc-customers/:id` — Update AMC customer
- `GET /api/catalog` — List all catalog items (including inactive)
- `POST /api/catalog` — Create catalog item
- `PUT /api/catalog/:id` — Update catalog item
- `DELETE /api/catalog/:id` — Delete catalog item
- `GET /api/dashboard/stats` — Dashboard statistics

---

## Brand Guidelines

- **Primary Dark Navy:** `#0E3A5D` — Headers, footers, primary buttons, admin sidebar
- **Accent Aqua/Cyan:** `#5BC0DE` / `#7AD7F0` — Highlights, badges, icons, hover states
- **Soft Ice Tint:** `#EBF4F6` — Alternating section backgrounds & cards
- **Pure White:** `#FFFFFF` — Main surface & forms
- **Typography:** Playfair Display (headings, logo) & Inter (UI, content)
- **Logo:** Custom SVG water-drop emblem with wavy water lines, paired with bold "Life Water" and tracked uppercase "SOLUTIONS"

---

## WhatsApp Integration & PDF Receipts

- **WhatsApp Click-to-Chat:** `https://wa.me/918104976343?text=URL_ENCODED_MESSAGE` for booking confirmations, status updates, AMC reminders, product enquiries, and general contact.
- **PDF Receipts (jsPDF):** Branded service receipts with customer details, parts replaced, TDS before/after readings, 90-day warranty stamp, and business contact info.

---

## Business Information

- **Business Name:** Life Water Solutions
- **Tagline:** RO Installation • Repair • Service • AMC • Purifier Sales
- **Primary Phone:** +91 81049 76343 | **Secondary Phone:** +91 90826 03924
- **Email:** lifewatersolution1@gmail.com
- **Address:** Shop No. 8, Allahrakhi Commercial Complex, Bail Bazar Circle, Kalyan West, Mumbai – 421301
- **Service Areas:** Kalyan West, Kalyan East, Bail Bazar, Khadakpada, Rambaug, Murbad Road, Birla College Road, Shahad, Dombivli, Ulhasnagar, Bhiwandi
- **Hours:** Mon–Sun: 9:00 AM – 9:00 PM (Open All 7 Days)

---

## License

This project is proprietary to **Life Water Solutions PVT LTD.**. All rights reserved.

Built by **[Mohammedzaid Solanki](https://github.com/ZaidSolanki)** for Life Water Solutions PVT LTD.
