# PassionBots Internship Platform

A comprehensive web platform for IoT, Robotics, Drone Development, ROS2, Model Rocketry, and ISRO Space Technology programs. Built on Cloudflare Workers with Hono framework for lightning-fast edge computing.

---

## 🚀 Live Deployments

- **Production**: https://passionbots-internship.pages.dev
- **Latest**: https://505d4301.passionbots-internship.pages.dev
- **ISRO Program**: https://passionbots-internship.pages.dev/isro-program

---

## 📚 Available Programs

### 1. IoT & Robotics Internship
**URL**: `/iot-internship` or `/`  
- 2-month intensive program
- Hardware kit included
- Live expert sessions
- Industrial mentorship
- Dual certificates

### 2. Drone Development Course
**URL**: `/drone-course`  
- Complete drone building
- FPV racing training
- Flight controller programming
- Aerial photography basics

### 3. ROS2 Nano Degree
**URL**: `/ros2-course`  
- 11-module comprehensive curriculum
- Robot Operating System 2
- Autonomous navigation
- Computer vision integration

### 4. Model Rocketry Program
**URL**: `/model-rocketry`  
- Build & launch rockets
- Aerodynamics & propulsion
- Recovery systems
- Safety protocols

### 5. ISRO Space Technology Program ⭐ NEW
**URL**: `/isro-program`  
- Official ISRO collaboration
- 8-week intensive program
- Rocket building & launch
- Space robotics
- ISRO joint certificate
- **Packages**: ₹7,999 (program only) | ₹14,999 (with kits)

### 6. Photo Gallery
**URL**: `/gallery`  
- Event photos & highlights
- Lightbox view
- Category filters

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Vanilla JavaScript with Tailwind CSS
- **CDN Libraries**: Font Awesome, Axios, Chart.js
- **Icons**: Font Awesome 6.4.0
- **Styling**: Tailwind CSS 3.x (via CDN)

### Backend
- **Runtime**: Cloudflare Workers (Edge Computing)
- **Framework**: Hono v4.0+ (Lightweight, fast)
- **Language**: TypeScript 5.0+
- **Database**: Cloudflare D1 (SQLite-based, globally distributed)
- **Storage**: Cloudflare R2 (S3-compatible)
- **Key-Value**: Cloudflare KV (for sessions/cache)
- **Build Tool**: Vite 5.0+ with SSR

### Integrations
- **Payments**: Razorpay
- **Communication**: WhatsApp Business API
- **Analytics**: Custom + Cloudflare Analytics

---

## 📂 Project Structure

```
webapp/
├── src/
│   ├── index.tsx                    # Main Hono application (8,191 lines)
│   ├── routes/                      # API route handlers
│   └── types/                       # TypeScript definitions
├── migrations/
│   ├── 0001_initial_schema.sql
│   ├── 0002_add_analytics.sql
│   └── 0003_add_cart_and_coupons.sql
├── public/static/
│   ├── app.js                       # Frontend JavaScript
│   └── styles.css                   # Custom CSS
├── dist/
│   ├── _worker.js                   # Compiled worker (523.24 kB)
│   └── _routes.json                 # Routing config
├── wrangler.jsonc                   # Cloudflare configuration
├── vite.config.ts                   # Vite SSR configuration
├── package.json                     # Dependencies
├── BACKEND_ARCHITECTURE.md          # Backend documentation
├── API_DOCUMENTATION.md             # API reference
└── README.md                        # This file
```

---

## 🗄️ Database Schema

### Tables (Cloudflare D1)

1. **enrollments** - Student enrollment records
2. **analytics** - Page views and user actions
3. **cart_items** - Shopping cart (30-min expiry)
4. **coupons** - Discount coupons with validation
5. **orders** - Payment orders and transactions

See [BACKEND_ARCHITECTURE.md](./BACKEND_ARCHITECTURE.md) for complete schema details.

---

## 🔌 API Endpoints

### Public APIs
- `POST /api/enroll` - Submit enrollment
- `POST /api/analytics/track` - Track events
- `POST /api/cart/add` - Add to cart
- `GET /api/cart/:session_id` - Get cart items
- `POST /api/coupons/validate` - Validate coupon
- `POST /api/payment/create-order` - Create payment order
- `POST /api/payment/verify` - Verify payment

### Admin APIs (Authenticated)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/enrollments` - All enrollments
- `GET /api/analytics/summary` - Analytics summary
- `POST /api/coupons` - Create coupon
- `GET /api/admin/export/:type` - Export data

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

---

## 🚀 Development Setup

### Prerequisites
- Node.js 18+ and npm
- Wrangler CLI (`npm install -g wrangler`)
- Git

### Installation

```bash
# Clone repository
git clone https://github.com/rahulgupta37079-oss/IoT-and-Robotics-Program.git
cd IoT-and-Robotics-Program

# Install dependencies
npm install

# Initialize database (local)
npm run db:migrate:local
npm run db:seed

# Start development server
npm run build
pm2 start ecosystem.config.cjs

# Or run directly (blocking)
npm run dev:d1
```

### Environment Variables

Create `.dev.vars` file:
```env
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
ADMIN_PASSWORD=your_secure_password
```

---

## 📦 Available Scripts

```bash
# Development
npm run dev                    # Vite dev server
npm run dev:sandbox           # Sandbox development
npm run dev:d1                # With D1 database

# Build & Deploy
npm run build                 # Build for production
npm run deploy                # Deploy to Cloudflare Pages
npm run deploy:prod           # Deploy with project name

# Database
npm run db:migrate:local      # Apply migrations locally
npm run db:migrate:prod       # Apply migrations to production
npm run db:seed               # Seed test data
npm run db:reset              # Reset local database
npm run db:console:local      # SQL console (local)
npm run db:console:prod       # SQL console (production)

# Utilities
npm run clean-port            # Kill port 3000
npm run test                  # Test with curl
npm run cf-typegen            # Generate Cloudflare types

# Git
npm run git:init              # Initialize git
npm run git:status            # Git status
npm run git:log               # Git log
```

---

## 🎨 ISRO Program Features

The ISRO Space Technology Program page includes:

### Complete Sections (12 Total)
1. ✅ **Hero Section** - Modern design with floating badges
2. ✅ **Quick Stats Bar** - Key program metrics
3. ✅ **Pricing Section** - ₹7,999 and ₹14,999 packages
4. ✅ **Trusted Universities** - 12 partner institutions
5. ✅ **Benefits** - 6 program highlights
6. ✅ **Mentors** - 4 ISRO expert profiles
7. ✅ **Testimonials** - 15 student reviews
8. ✅ **FAQ** - 15 comprehensive Q&A
9. ✅ **Program Objectives** - 4 learning goals
10. ✅ **8-Week Curriculum** - Detailed weekly breakdown
11. ✅ **Capstone Projects** - 4 final project options
12. ✅ **Final CTA** - Enrollment call-to-action

### Theme
- **Colors**: Orange (#ff6600), Blue (#0d47a1), White, Black
- **Style**: Modern, clean, professional
- **Responsive**: Mobile-friendly design
- **Animations**: Smooth hover effects

### Integration
- ✅ WhatsApp enrollment links
- ✅ Shopping cart support
- ✅ Coupon validation
- ✅ Razorpay payment gateway
- ✅ Analytics tracking

---

## 🔐 Security Features

- SQL injection prevention via prepared statements
- XSS protection with proper escaping
- CORS configuration
- Rate limiting (100 req/min public, 500 req/min admin)
- Secure payment verification
- Session management via KV
- Encrypted secrets via Cloudflare

---

## 📊 Performance

- **Build Size**: 523.24 kB (compressed)
- **Global Latency**: <50ms (via Cloudflare Edge)
- **Uptime**: 99.9%+ (Cloudflare SLA)
- **Scaling**: Automatic via Workers
- **Database**: Globally replicated (D1)

---

## 📈 Analytics

Built-in tracking for:
- Page views
- User interactions
- Enrollment conversions
- Cart abandonments
- Coupon usage
- Revenue metrics

Admin dashboard available at `/admin` (authentication required).

---

## 🌐 Deployment

### Production Deployment

```bash
# Build project
npm run build

# Deploy to Cloudflare Pages
npm run deploy

# Or with project name
npx wrangler pages deploy dist --project-name passionbots-internship
```

### Database Migration

```bash
# Apply to production
npm run db:migrate:prod

# Verify
npx wrangler d1 execute webapp-production --command="SELECT COUNT(*) FROM enrollments"
```

### Set Production Secrets

```bash
npx wrangler pages secret put RAZORPAY_KEY_ID --project-name passionbots-internship
npx wrangler pages secret put RAZORPAY_KEY_SECRET --project-name passionbots-internship
npx wrangler pages secret put ADMIN_PASSWORD --project-name passionbots-internship
```

---

## 📞 Contact & Support

- **Website**: https://www.passionbots.in
- **WhatsApp**: +91 91373 61474
- **Email**: info@passionbots.in
- **GitHub**: https://github.com/rahulgupta37079-oss/IoT-and-Robotics-Program

---

## 📝 Documentation

- [Backend Architecture](./BACKEND_ARCHITECTURE.md) - Complete backend overview
- [API Documentation](./API_DOCUMENTATION.md) - API reference guide
- [ISRO Page Complete](./ISRO_COMPREHENSIVE_COMPLETE.md) - ISRO program details
- [Deployment Guide](./HOSTINGER_DOMAIN_SETUP.md) - Domain setup guide

---

## 🤝 Contributing

This is a private project for PassionBots. For questions or contributions, please contact the development team.

---

## 📄 License

© 2025 PassionBots. All rights reserved.

---

## 🎯 Recent Updates

### December 20, 2025
- ✅ Redesigned ISRO program page with clean modern UI
- ✅ Fixed pricing section layout
- ✅ Added comprehensive backend documentation
- ✅ Created complete API reference guide
- ✅ Updated project structure and README
- ✅ Build size optimized to 523.24 kB
- ✅ All 12 sections complete and deployed

### Previous Updates
- ✅ Added ISRO program with 4 mentors, 15 testimonials, 15 FAQs
- ✅ Implemented shopping cart with 30-minute expiry
- ✅ Integrated Razorpay payment gateway
- ✅ Added coupon validation system
- ✅ Created admin dashboard with analytics
- ✅ Added visitor analytics tracking
- ✅ Built photo gallery with lightbox

---

**Status**: ✅ Production Ready  
**Build**: 523.24 kB  
**Deployment**: https://passionbots-internship.pages.dev  
**Last Updated**: December 20, 2025
