# Life Water Solutions - Full Stack Web Application

A complete, production-ready full-stack web application for **Life Water Solutions**, a local RO (Reverse Osmosis) water purifier installation, repair, servicing, AMC (Annual Maintenance Contract), and purifier sales business based in Kalyan West, Mumbai, India.

## 🚀 Features

### Customer-Facing Features
- **Hero Section with Quick Booking** - Embedded booking form with instant confirmation and WhatsApp integration
- **Symptom Checker** - Interactive problem selector with probable causes, cost estimates, and auto-filled booking
- **TDS Calculator & Purifier Recommender** - Water source selection or TDS slider with dynamic technology recommendations
- **Services & Transparent Rate Card** - Dynamic service listings with pricing
- **AMC Comparison** - 3-tier plans (Basic, Silver, Gold) with detailed feature comparison
- **Multi-Brand Support Grid** - Visual grid for Kent, Aquaguard, Pureit, Livpure, Blue Star, AO Smith, LG, Aquafresh, and custom systems
- **Products & Spare Parts Catalog** - Filterable catalog with MRP, offer price, warranty, and WhatsApp enquiry
- **Booking Tracker** - Track booking status by mobile number or Booking ID (LWS-XXXX)
- **Service Areas, Reviews, FAQ** - Local SEO optimized sections with Google Maps integration

### Admin Dashboard (JWT Protected)
- **Dashboard Overview** - Stats cards: Total Bookings, Pending, Active AMC, Completed Today, Revenue
- **Bookings Management** - Filter, search, paginate, update status, assign technician, TDS readings, billing
- **AMC Customer Tracker** - Active subscribers, expiry dates, upcoming service reminders, WhatsApp triggers
- **Catalog Manager (CRUD)** - Full management of Services, AMC Plans, Products, Spare Parts
- **PDF Receipt Generator** - Branded service receipts with warranty stamp

### Technical Features
- **WhatsApp Click-to-Chat Integration** - Deep links with dynamic pre-filled messages
- **Responsive Design** - Mobile-first with sticky bottom action bar
- **Brand Identity** - Custom SVG logo, navy/accent color palette, clean professional aesthetic
- **RESTful API** - Structured endpoints with validation and error handling
- **Database Seeding** - Auto-populates admin, services, AMC plans, products, reviews

## 🛠 Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- Lucide React Icons
- React Router DOM v6
- Axios
- jsPDF (PDF generation)

### Backend
- Node.js + Express.js
- MongoDB + Mongoose ODM
- JWT Authentication
- Express Validator
- Nodemailer (optional)
- Morgan (logging)

## 📦 Project Structure

```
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
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                      # Node.js + Express Backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Booking.js
│   │   ├── ServiceItem.js
│   │   ├── AmcCustomer.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── bookings.js
│   │   ├── catalog.js
│   │   ├── amc.js
│   │   ├── dashboard.js
│   │   └── reviews.js
│   ├── middleware/
│   │   ├── auth.js             # JWT protection
│   │   └── errorHandler.js
│   ├── seed.js                 # Database seeder
│   ├── server.js               # Express entry point
│   └── package.json
│
├── .env.example                # Environment variables template
├── package.json                # Root package.json with concurrently
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB 6+ (local or Atlas)
- npm or yarn

### Installation

1. **Clone and navigate to project**
   ```bash
   cd life-water-solutions
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment**
   ```bash
   cp server/.env.example server/.env
   # Edit server/.env with your MongoDB URI and JWT secret
   ```

4. **Seed the database** (creates admin user, services, AMC plans, products, reviews)
   ```bash
   npm run seed
   ```

5. **Start development servers** (runs both frontend and backend)
   ```bash
   npm run dev
   ```

   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

### Default Admin Credentials
After seeding:
- **Email:** lifewatersolution1@gmail.com
- **Password:** admin123

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both frontend & backend in development mode |
| `npm run server` | Start only backend server |
| `npm run client` | Start only frontend dev server |
| `npm run install:all` | Install dependencies for root, server, and client |
| `npm run seed` | Seed database with default data |
| `npm run build` | Build frontend for production |
| `npm start` | Start production server |

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/lifewatersolutions` |
| `JWT_SECRET` | Secret for JWT tokens | **Change in production!** |
| `PORT` | Backend server port | `5000` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `EMAIL_HOST` | SMTP host for emails | `smtp.gmail.com` |
| `EMAIL_PORT` | SMTP port | `587` |
| `EMAIL_USER` | SMTP username | - |
| `EMAIL_PASS` | SMTP password/app password | - |

## 🌐 API Endpoints

### Public Endpoints
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/track?query=` - Track booking by phone or booking ID
- `GET /api/catalog` - Get all active services, AMC plans, products, spare parts
- `GET /api/reviews?approved=true` - Get approved reviews

### Admin Endpoints (Require JWT)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin
- `GET /api/bookings` - List bookings (filter, search, paginate)
- `PATCH /api/bookings/:id` - Update booking (status, technician, TDS, amount)
- `GET /api/amc-customers` - List AMC customers
- `POST /api/amc-customers` - Create AMC customer
- `PATCH /api/amc-customers/:id` - Update AMC customer
- `GET /api/catalog` - List all catalog items (including inactive)
- `POST /api/catalog` - Create catalog item
- `PUT /api/catalog/:id` - Update catalog item
- `DELETE /api/catalog/:id` - Delete catalog item
- `GET /api/dashboard/stats` - Dashboard statistics

## 🎨 Brand Guidelines

### Colors
- **Primary Dark Navy:** `#0E3A5D` - Headers, footers, primary buttons, admin sidebar
- **Accent Aqua/Cyan:** `#5BC0DE` / `#7AD7F0` - Highlights, badges, icons, hover states
- **Soft Ice Tint:** `#EBF4F6` - Alternating section backgrounds & cards
- **Pure White:** `#FFFFFF` - Main surface & forms

### Typography
- **Display Font:** Playfair Display (headings, logo)
- **Body Font:** Inter (UI, content)

### Logo
Custom SVG water-drop emblem with wavy water lines, "AQUA" text, paired with bold "Life Water" and tracked uppercase "SOLUTIONS".

## 📱 WhatsApp Integration

All WhatsApp links use the Click-to-Chat API:
```
https://wa.me/918104976343?text=URL_ENCODED_MESSAGE
```

Dynamic messages generated for:
- Booking confirmations
- Status updates
- AMC reminders
- Product enquiries
- General contact

## 📄 PDF Receipt Generation

Admin dashboard includes client-side PDF generation using jsPDF for:
- Service receipts with branding
- Customer details
- Parts replaced with pricing
- TDS before/after readings
- 90-day warranty stamp
- Business address and contact info

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy client/dist folder
```

### Backend (Railway/Render/Heroku/VPS)
```bash
# Set environment variables
# Run: npm start
```

### Database
- Use MongoDB Atlas for production
- Update `MONGODB_URI` in environment variables

## 📋 Business Information (Used Throughout App)

- **Business Name:** Life Water Solutions
- **Tagline:** RO Installation • Repair • Service • AMC • Purifier Sales
- **Primary Phone:** +91 81049 76343
- **Secondary Phone:** +91 90826 03924
- **Email:** lifewatersolution1@gmail.com
- **Website:** www.lifewatersolution.com
- **Address:** Shop No. 8, Allahrakhi Commercial Complex, Bail Bazar Circle, Kalyan West, Mumbai – 421301
- **Service Areas:** Kalyan West, Kalyan East, Bail Bazar, Khadakpada, Rambaug, Murbad Road, Birla College Road, Shahad, Dombivli, Ulhasnagar, Bhiwandi
- **Hours:** Mon–Sun: 9:00 AM – 9:00 PM (Open All 7 Days)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary to Life Water Solutions. All rights reserved.

## 📞 Support

For technical support or customization inquiries:
- **Email:** lifewatersolution1@gmail.com
- **Phone:** +91 81049 76343
- **WhatsApp:** +91 81049 76343

---

**Built with ❤️ for Life Water Solutions - Your Trusted RO Water Purifier Experts in Kalyan & Dombivli**