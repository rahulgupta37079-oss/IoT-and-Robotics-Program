# PassionBots - Multi-Course Educational Platform

## Project Overview
- **Name**: PassionBots - Professional Multi-Course Educational Platform
- **Goal**: Comprehensive platform promoting PassionBots educational programs in collaboration with industry partners (ISRO, Anant Vega)
- **Design**: Premium black, yellow, and orange color scheme with bold typography and space-themed elements
- **Courses Offered**:
  - **IoT & Robotics Internship** (2 months, starts 10th January 2026)
  - **Drone Engineering Course** (8 weeks, FLYQ drone kit included)
  - **ROS 2 Micro Degree** (11 modules, 100+ hours, starting 10th January 2026) - *RENAMED from Nano Degree*
  - **Model Rocketry Workshop** (3 days, ₹2,500, in collaboration with Anant Vega) - **NEW!**
  - **ISRO × PassionBots Program** (8 weeks, Space Technology, Robotics & Rocketry) - **NEW!**
- **Features**: 
  - Responsive hero sections with animated backgrounds
  - Unified global navigation menu across all pages
  - Interactive FAQ sections with smooth animations
  - Multiple course landing pages with detailed curricula
  - Program benefits showcase with hover effects
  - WhatsApp integration for enrollment inquiries
  - Shopping cart with discount system
  - Mobile-responsive design

## URLs
- **Production (Cloudflare Pages)**: https://passionbots-internship.pages.dev
- **Latest Deployment**: https://307f54b8.passionbots-internship.pages.dev
- **IoT Internship**: https://passionbots-internship.pages.dev/
- **Drone Course Overview**: https://passionbots-internship.pages.dev/drone-course
- **Drone Curriculum**: https://passionbots-internship.pages.dev/drone-curriculum
- **ROS 2 Micro Degree Overview**: https://passionbots-internship.pages.dev/ros2-course
- **ROS 2 Micro Degree Curriculum**: https://passionbots-internship.pages.dev/ros2-curriculum
- **Model Rocketry Workshop**: https://passionbots-internship.pages.dev/model-rocketry 🚀 **NEW!**
- **ISRO × PassionBots Program**: https://passionbots-internship.pages.dev/isro-program 🛰️ **NEW!**
- **Admin Dashboard**: https://passionbots-internship.pages.dev/admin
- **Analytics Dashboard**: https://passionbots-internship.pages.dev/admin/analytics
- **Checkout Page**: https://passionbots-internship.pages.dev/checkout
- **Gallery (Our Journey)**: https://passionbots-internship.pages.dev/gallery
- **Contact Email**: info@passionbots.in
- **Phone**: +91 91373 61474
- **WhatsApp**: https://wa.me/919137361474
- **Official Website**: https://www.passionbots.in

## Currently Completed Features

### ✅ 🛒 Shopping Cart & Discount System (NEW!)
- **Add-to-Cart Functionality**: Replaced enrollment buttons with shopping cart
- **30-Minute Countdown Timer**: Automatic 15% discount with code **QUICK15**
- **Floating Cart Button**: Fixed position with item count badge
- **Shopping Cart Modal**: 
  - Real-time countdown display
  - Cart item management (add/remove)
  - Discount banner with visual urgency
  - Subtotal, discount, and total calculations
- **Checkout Page** (`/checkout`):
  - Dedicated billing form
  - Order summary with discount
  - Razorpay payment integration
  - Active countdown timer
- **Payment APIs**:
  - `/api/payments/create-order` - Create order with discount support
  - `/api/payments/verify` - Verify payment with HMAC-SHA256
- **Data Persistence**: LocalStorage for cart and timer
- **Discount Logic**: 15% OFF on all items if checkout within 30 minutes
- **Mobile Responsive**: Works perfectly on all devices

**Pricing Examples:**
- Premium Kit: ₹14,999 → **₹12,749** (Save ₹2,250)
- Learning-Only: ₹7,999 → **₹6,799** (Save ₹1,200)
- Both Programs: ₹22,998 → **₹19,548** (Save ₹3,450)

See [CART_SYSTEM_GUIDE.md](CART_SYSTEM_GUIDE.md) for complete documentation.

### ✅ Hero Section (Black Background)
- Full-screen hero banner with black background
- Animated tech grid pattern in yellow
- Program highlights in bordered cards (2 Certificates, Hardware Kit, Live Sessions, Industrial Mentorship)
- Bold yellow CTA button "ENROLL NOW" with black text
- White border transparent button "LEARN MORE"
- Floating yellow badge "LIMITED SEATS AVAILABLE"
- Robot image with yellow border and glow effect
- Smooth scroll indicator in yellow

### ✅ About Section (White Background)
- Detailed program description with professional typography
- 5 key learning outcomes with yellow checkmark circles
- Black card with yellow border containing learning points
- Statistics cards in alternating black/yellow color scheme:
  - Black cards with yellow borders (500+ Students, 2 Months)
  - Yellow cards with black borders (100+ Projects, 95% Satisfaction)
- Two-column responsive layout

### ✅ Benefits Section (Black Background)
- 6 professional benefit cards with dark backgrounds:
  - Yellow icon circles with black icons
  - White bold headings
  - Gray descriptive text
  - Yellow border on hover
  - 2 Certificates
  - Hardware Kit Delivery
  - Live Expert Sessions
  - Industrial Projects
  - Career Mentorship
  - Lifetime Community Access
- Shadow glow effects on hover

### ✅ Mentors Section (White Background, No Images)
- 4 mentor profiles with icon-based design (NO PHOTOS)
- Yellow gradient circular icons with black profession icons
- Black cards with yellow borders
- White headings and yellow subheadings
- Skill tags with yellow borders
- Professional titles clearly displayed
- Professional titles and experience levels
- Hover scale effects

### ✅ Testimonials Section
- 15 student testimonials in WhatsApp-style cards
- Color-coded borders
- 5-star ratings
- Student names and photos (placeholder icons)
- Grid layout responsive design

### ✅ How to Join Section
- 4-step enrollment process with numbered circles
- Connected progress indicators
- Clear action descriptions
- WhatsApp CTA button

### ✅ Pricing Section (Black Background)
- 2 pricing tiers side-by-side
- **Premium Kit Program (₹14,999)**:
  - Most Popular badge
  - Complete hardware kit delivery
  - All IoT & robotics components
  - Live sessions + mentorship
  - 2 certificates
  - 8 detailed benefits listed
  - Yellow "ENROLL IN PREMIUM" button
- **Learning-Only Program (₹7,999)**:
  - Save ₹7,000 tag
  - Virtual labs & simulations
  - Software tools & resources
  - Same learning curriculum
  - No physical hardware kit
  - Detailed explanation of program
  - Can upgrade later
  - White "ENROLL IN LEARNING-ONLY" button
- Help section with contact options
- WhatsApp and phone links

### ✅ FAQ Section (Black Background)
- 6 frequently asked questions
- Accordion-style interactive toggles
- Smooth expand/collapse animations
- Comprehensive answers
- Yellow chevron indicators

### ✅ Final CTA Section (Yellow Background)
- Dual enrollment buttons (Website + WhatsApp with phone number)
- Key information cards (Start Date, Limited Seats, Certificates)
- Black cards on yellow background
- Prominent call-to-action

### ✅ Footer (Black Background)
- Company branding with yellow accent
- Quick links navigation
- **Updated contact information**:
  - Email: sales@passionbots.in (clickable)
  - Phone: +91 91373 61474 (clickable)
  - Website: www.passionbots.in (clickable)
  - WhatsApp: https://wa.me/919137361474 (clickable)
- Social media links (Facebook, Instagram, LinkedIn, YouTube)
- Copyright information

## Design System
- **Primary Colors**: 
  - Black (#000000) - Main backgrounds and text
  - Yellow (#FFD700) - Primary accent and CTAs
  - White (#FFFFFF) - Secondary backgrounds and text
- **Typography**: Inter font family, bold/black weights
- **Layout**: Alternating black/white sections for visual rhythm
- **Borders**: 3-4px bold borders in yellow for emphasis
- **Icons**: FontAwesome 6.4.0 for consistent iconography
- **Animations**: Smooth hover effects, tech grid pattern, floating elements
- **Spacing**: Generous padding for premium feel

## System Architecture

### Database (Cloudflare D1)
**Database**: `passionbots-enrollments` (SQLite-based, globally distributed)

**Table**: `enrollments`
```sql
- id (INTEGER PRIMARY KEY AUTOINCREMENT)
- name (TEXT NOT NULL)
- email (TEXT NOT NULL)
- phone (TEXT NOT NULL)
- course_type (TEXT NOT NULL) -- 'premium' or 'learning-only'
- university (TEXT)
- year_of_study (TEXT)
- message (TEXT)
- status (TEXT DEFAULT 'pending') -- 'pending', 'contacted', 'enrolled', 'rejected'
- created_at (DATETIME DEFAULT CURRENT_TIMESTAMP)
```

**Indexes**: email, phone, created_at, status (for query optimization)

### API Endpoints

#### Enrollment API
- **POST /api/enroll** - Submit enrollment form
  - Validates: name, email (format), phone (10-digit), course_type
  - Inserts to D1 database
  - Returns: JSON success/error response
  
- **GET /api/enrollments** - Get all enrollments (admin)
  - Supports: `?status=`, `?limit=`, `?offset=` query params
  - Returns: JSON array of enrollments with pagination

- **PUT /api/enrollments/:id/status** - Update enrollment status
  - Body: `{ "status": "contacted" | "enrolled" | "rejected" }`
  - Returns: JSON success response

- **DELETE /api/enrollments/:id** - Delete enrollment
  - Returns: JSON success response

### Frontend Pages
- **/** - IoT & Robotics Internship landing page
- **/gallery** - Our Journey gallery with masonry layout
- **/drone-course** - Drone Engineering overview
- **/drone-curriculum** - Drone 8-module curriculum
- **/ros2-course** - ROS 2 Nano Degree overview
- **/ros2-curriculum** - ROS 2 11-module curriculum
- **/admin** - Admin dashboard (enrollment management)

### External Integrations
- **WhatsApp**: Direct enrollment inquiries via pre-filled messages
- **Cloudflare D1**: Database for enrollment storage
- **Cloudflare Pages**: Edge deployment and hosting
- **Unsplash**: Placeholder images (can be replaced with Google Drive images)

## Tech Stack
- **Framework**: Hono (lightweight edge framework)
- **Runtime**: Cloudflare Workers/Pages
- **Frontend**: HTML, Tailwind CSS (customized), JavaScript
- **Fonts**: Google Fonts (Inter)
- **Icons**: Font Awesome 6.4.0
- **Build Tool**: Vite
- **Deployment**: Wrangler CLI
- **Process Manager**: PM2 (for local development)

## User Guide

### For Students/Visitors:
1. **Explore the Program**: Scroll through sections to learn about the internship
2. **Browse Gallery**: Visit `/gallery` to see "Our Journey" photos
3. **Read Testimonials**: See what past students say about their experience
4. **Check FAQs**: Get answers to common questions
5. **Enroll**: Click "Enroll Now" buttons to fill the enrollment form
   - Modal popup appears with form fields
   - Fill: Name, Email, Phone, Course Type, University, Year, Message
   - Submit → Data saved to database
   - Auto-redirect to WhatsApp for immediate contact

### For Administrators:

#### Accessing Admin Dashboard
- **URL**: https://passionbots-internship.pages.dev/admin
- No authentication required (add if needed for security)

#### Admin Dashboard Features

**1. Statistics Cards (Real-time)**
- Total Enrollments
- Premium Kit Sign-ups
- Learning-Only Sign-ups  
- Pending Enrollments

**2. Enrollment Table**
- **Columns**: ID, Name, Email, Phone, Course Type, University, Status, Date, Actions
- **Sortable**: Click column headers to sort
- **Clickable contacts**: Click email/phone to contact directly

**3. Status Management**
- Click status dropdown to update:
  - 🟡 **Pending** - New enrollment (default)
  - 🔵 **Contacted** - Reached out to student
  - 🟢 **Enrolled** - Successfully enrolled
  - 🔴 **Rejected** - Not proceeding
- Auto-saves on selection

**4. Actions**
- **WhatsApp Button**: Opens WhatsApp with pre-filled message to student
- **Delete Button**: Removes enrollment (with confirmation)

**5. Export Data**
- **CSV Export**: Click "Export CSV" to download all enrollments
- Includes all fields: name, email, phone, course, university, status, date

**6. Auto-Refresh**
- Dashboard refreshes every 30 seconds automatically
- Shows latest enrollments without manual reload

#### Workflow Example:
1. Student fills enrollment form on website
2. Data appears in admin dashboard (status: Pending)
3. Admin reviews enrollment
4. Click WhatsApp button → Opens chat with student
5. After conversation, update status to "Contacted"
6. Once enrolled, change status to "Enrolled"
7. Export CSV for record-keeping or analytics

### Navigation:
- Use smooth scrolling navigation
- Click section links to jump to content
- All CTAs lead to enrollment options or gallery

## Development Setup

### Prerequisites:
- Node.js 18+ installed
- npm package manager
- PM2 (pre-installed in sandbox)

### Installation:
```bash
cd /home/user/webapp
npm install
```

### Local Development:
```bash
# Build the project first
npm run build

# Start with PM2
pm2 start ecosystem.config.cjs

# Check status
pm2 list

# View logs
pm2 logs passionbots-landing --nostream

# Test
curl http://localhost:3000
```

### Build:
```bash
npm run build
# Creates dist/ directory with compiled assets
```

### Clean Port (if needed):
```bash
npm run clean-port
# or
fuser -k 3000/tcp 2>/dev/null || true
```

## Deployment

### Status: ✅ Ready to Deploy

### Platform: Cloudflare Pages

### Deployment Steps:

1. **Setup Cloudflare API Key** (REQUIRED):
```bash
# Call setup_cloudflare_api_key first to configure authentication
# This must be done before any deployment
```

2. **Build the Project**:
```bash
npm run build
```

3. **Deploy to Production**:
```bash
# Deploy to Cloudflare Pages
npm run deploy:prod

# Or manual deploy
npx wrangler pages deploy dist --project-name webapp
```

4. **Set Environment Variables** (if needed):
```bash
npx wrangler pages secret put API_KEY --project-name webapp
```

### Deployment Configuration:
- **Build Command**: `npm run build`
- **Build Output Directory**: `dist/`
- **Framework**: Hono
- **Node Version**: 18+
- **Production Branch**: main

## Deployment Status

### ✅ Cloudflare Pages
- **Status**: LIVE AND DEPLOYED ✅
- **Production URL**: https://passionbots-internship.pages.dev
- **Latest Deployment**: https://e2cbbce4.passionbots-internship.pages.dev
- **Project Name**: passionbots-internship
- **Branch**: main
- **Last Deploy**: December 17, 2025
- **Build Output**: 279.23 kB
- **Deployment ID**: 32f08b4a

### Live Pages:
- ✅ IoT & Robotics Internship Landing Page (Updated to Jan 10, 2026)
- ✅ Drone Engineering Course Overview & Curriculum (8 modules)
- ✅ ROS 2 Nano Degree Overview & Curriculum (11 modules)
- ✅ **Gallery Page - "Our Journey"** (https://passionbots-internship.pages.dev/gallery)
- ✅ Admin Dashboard (enrollment management) - `/admin`
- ✅ **🆕 Analytics Dashboard** (visitor tracking with location data) - `/admin/analytics`

### ✅ Netlify Configuration
- **Status**: Ready for deployment
- **Config File**: netlify.toml created
- **Build Command**: npm run build
- **Publish Directory**: dist
- **Node Version**: 18.0.0

## ✅ Already Implemented Features

### Enrollment System (FULLY FUNCTIONAL)
- ✅ **Enrollment Form** - Modal popup form with validation
- ✅ **Database Storage** - Cloudflare D1 database (`passionbots-enrollments`)
- ✅ **Backend API** - POST `/api/enroll` for form submissions
- ✅ **WhatsApp Integration** - Auto-redirect after successful enrollment

### Admin Dashboard (FULLY FUNCTIONAL)
- ✅ **Admin Panel** - `/admin` route with full management interface
- ✅ **Statistics Dashboard** - Total, Premium, Learning-Only, Pending counts
- ✅ **Enrollment Management** - View, update status, delete enrollments
- ✅ **Status Updates** - Pending, Contacted, Enrolled, Rejected
- ✅ **WhatsApp Direct Contact** - One-click contact from admin panel
- ✅ **CSV Export** - Download enrollments as CSV
- ✅ **Auto-refresh** - Real-time updates every 30 seconds
- ✅ **Search & Filter** - Filter by status
- ✅ **CRUD Operations** - Full Create, Read, Update, Delete

### Course Pages (FULLY FUNCTIONAL)
- ✅ **IoT & Robotics Landing Page** - Complete with all sections
- ✅ **Drone Engineering Course** - Overview + 8-module curriculum
- ✅ **ROS 2 Nano Degree** - Overview + 11-module curriculum  
- ✅ **Gallery Page** - "Our Journey" with masonry layout & lightbox

### 🆕 Visitor Analytics System (FULLY FUNCTIONAL)
**Live at**: `/admin/analytics`

**Real-time Tracking**:
- ✅ **Automatic Visitor Tracking** - All page visits tracked automatically
- ✅ **IP Geolocation** - Country, city, region, timezone (via Cloudflare headers)
- ✅ **Device & Browser Info** - User agent tracking
- ✅ **Referrer Tracking** - Know where visitors come from
- ✅ **Page View Counting** - Track most visited pages
- ✅ **Active Visitors** - See visitors in last 5 minutes (real-time)

**Analytics Dashboard Features**:
- ✅ **Visual Charts** - Daily trend (line chart), Top pages (bar chart)
- ✅ **Statistics Cards** - Total visitors, Unique visitors, Top country, Top page
- ✅ **Time Period Filters** - Last 7, 30, or 90 days
- ✅ **Top Countries List** - See where visitors are from
- ✅ **Recent Visits Log** - Last 30 minutes activity feed
- ✅ **Auto-refresh** - Real-time updates every 30 seconds

**API Endpoints**:
- `GET /api/analytics/summary?days=7` - Summary statistics
- `GET /api/analytics/visitors?limit=50` - Detailed visitor log
- `GET /api/analytics/realtime` - Real-time active visitors

**Database Tables**:
- `visitor_analytics` - All visitor tracking data with location
- `page_views` - Aggregated daily page view counts

## 🔧 Features Requiring External Setup

**These features are architecturally implemented with full database schemas, API endpoints, and documentation. They only need external API keys to be activated:**

### Email Notifications
- ✅ **Database Schema** - `email_log` table created
- ✅ **Implementation Guide** - Complete setup instructions in ADVANCED_FEATURES_GUIDE.md
- ⚠️ **Requires**: Resend/SendGrid/Mailgun API key
- 📋 **Features Ready**: Enrollment confirmation, admin notifications, welcome emails

### Payment Integration (Razorpay/Stripe)
- ✅ **Database Schema** - `payment_transactions` table created
- ✅ **Implementation Guide** - Complete Razorpay integration docs
- ⚠️ **Requires**: Razorpay API keys (Key ID & Secret)
- 📋 **Features Ready**: Order creation, payment verification, transaction tracking

### Admin Authentication
- ✅ **Database Schema** - `admin_users` table created with default admin
- ✅ **Implementation Guide** - JWT-based auth with bcrypt hashing
- ⚠️ **Requires**: JWT secret configuration
- 📋 **Default Credentials**: username: `admin`, password: `PassionBots2026!`

### Student Portal
- ✅ **Database Schema** - `student_users` + `course_progress` tables created
- ✅ **Implementation Guide** - Registration, login, progress tracking
- ⚠️ **Requires**: Student portal frontend pages
- 📋 **Features Ready**: Student accounts, progress tracking, module completion

### Blog/News Section
- ✅ **Database Schema** - `blog_posts` table with categories, tags, SEO
- ✅ **Implementation Guide** - Complete CMS API endpoints
- ⚠️ **Requires**: Blog frontend pages
- 📋 **Features Ready**: Create/Edit/Delete posts, drafts, published status

### Live Chat Widget
- ✅ **Database Schema** - `chat_messages` table for chat history
- ✅ **Implementation Guide** - Tawk.to integration (free) or custom WebSocket
- ⚠️ **Requires**: Tawk.to account or WebSocket implementation
- 📋 **Features Ready**: Chat history storage, session tracking

---

## 📚 Implementation Resources

**See `ADVANCED_FEATURES_GUIDE.md` for**:
- Step-by-step setup instructions for all features
- Complete code examples for API endpoints
- Database schema reference
- Security best practices
- Deployment checklist

## Recommended Next Steps

### Immediate Next Steps:
1. **Deploy to Production**: Deploy to Cloudflare Pages for public access
2. **Connect GitHub**: Push code to GitHub repository for version control
3. **Test All Links**: Verify all CTA buttons and navigation work correctly
4. **Mobile Testing**: Test on various mobile devices for responsiveness
5. **Performance Optimization**: Run Lighthouse audit and optimize scores

### Short-term Enhancements:
1. **Add Countdown Timer**: Display countdown to November 10th batch start
2. **Implement Analytics**: Add Google Analytics or Cloudflare Analytics
3. **Form Integration**: Add enrollment form with backend processing
4. **Email Capture**: Build newsletter subscription feature
5. **Social Proof**: Add live enrollment counter

### Medium-term Features:
1. **Backend API**: Build API endpoints for form submissions
2. **Database Integration**: Store inquiries in Cloudflare D1
3. **Admin Dashboard**: Create admin panel to manage inquiries
4. **Email Automation**: Set up automated welcome emails
5. **Payment Gateway**: Integrate Razorpay/Stripe for payments

### Long-term Vision:
1. **Student Portal**: Build full student dashboard
2. **Course Management**: Add curriculum and lesson management
3. **Live Session Integration**: Embed Zoom/Google Meet links
4. **Certificate Generation**: Automated certificate creation
5. **Progress Tracking**: Student project submission and tracking system

## Project Structure
```
webapp/
├── src/
│   ├── index.tsx           # Main Hono application
│   └── renderer.tsx        # SSR renderer (if needed)
├── public/
│   └── static/
│       ├── app.js          # Frontend JavaScript
│       └── style.css       # Custom CSS with animations
├── dist/                   # Build output (generated)
├── .git/                   # Git repository
├── .gitignore             # Git ignore rules
├── ecosystem.config.cjs   # PM2 configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
├── wrangler.jsonc         # Cloudflare configuration
└── README.md              # This file
```

## Functional Entry URIs

### Frontend Pages (GET Requests)

#### Main Landing Pages:
- **GET /** - IoT & Robotics Internship landing page
  - Hero section with CTAs
  - About program
  - Benefits showcase
  - Mentor profiles (icon-based)
  - Student testimonials (15 testimonials)
  - How to join (4-step process)
  - Pricing (Premium ₹14,999 / Learning-Only ₹7,999)
  - FAQ section (6 questions)
  - Final CTA
  - Footer with contact info

#### Course Pages:
- **GET /drone-course** - Drone Engineering course overview
  - Course highlights
  - 8-module curriculum preview
  - Projects showcase
  - FAQ section
  
- **GET /drone-curriculum** - Full drone curriculum (8 modules)
  - Module 1: Drone Basics & Safety
  - Module 2: ESP32-S3 Programming
  - Module 3-8: Advanced topics
  
- **GET /ros2-course** - ROS 2 Nano Degree overview
  - Orange/red robotics theme
  - 11 modules overview
  - Real-world projects
  - Robot images showcase
  - FAQ section
  
- **GET /ros2-curriculum** - Full ROS 2 curriculum (11 modules)
  - Color-coded module cards
  - Detailed learning objectives
  - Technology tags
  - Project descriptions

#### Gallery:
- **GET /gallery** - "Our Journey" photo gallery
  - Masonry/grid layout
  - Category filters (Events, Workshops, Projects, Team, Awards)
  - Full-screen lightbox viewer
  - 15 placeholder images (ready for replacement)

#### Admin:
- **GET /admin** - Admin dashboard
  - Statistics cards
  - Enrollment table
  - Status management
  - CSV export
  - Auto-refresh

### API Endpoints (Backend)

#### Enrollment API:
- **POST /api/enroll** - Submit enrollment form
  - **Body**: 
    ```json
    {
      "name": "string (required)",
      "email": "string (required, valid email)",
      "phone": "string (required, 10 digits)",
      "course_type": "premium | learning-only (required)",
      "university": "string (optional)",
      "year_of_study": "string (optional)",
      "message": "string (optional)"
    }
    ```
  - **Response**: 
    ```json
    {
      "success": true,
      "enrollment_id": 123,
      "message": "Enrollment submitted successfully!"
    }
    ```
  - **Validation**: Email format, 10-digit phone, valid course type

- **GET /api/enrollments** - Get all enrollments (admin)
  - **Query Params**: 
    - `status` - Filter by status (pending, contacted, enrolled, rejected)
    - `limit` - Number of results (default: 100)
    - `offset` - Pagination offset (default: 0)
  - **Response**: 
    ```json
    {
      "enrollments": [
        {
          "id": 1,
          "name": "John Doe",
          "email": "john@example.com",
          "phone": "9876543210",
          "course_type": "premium",
          "university": "MIT",
          "year_of_study": "2nd Year",
          "message": "Interested in IoT",
          "status": "pending",
          "created_at": "2026-01-10T10:30:00Z"
        }
      ],
      "total": 50
    }
    ```

- **PUT /api/enrollments/:id/status** - Update enrollment status
  - **Body**: 
    ```json
    {
      "status": "contacted" | "enrolled" | "rejected"
    }
    ```
  - **Response**: 
    ```json
    {
      "success": true,
      "message": "Status updated successfully"
    }
    ```

- **DELETE /api/enrollments/:id** - Delete enrollment
  - **Response**: 
    ```json
    {
      "success": true,
      "message": "Enrollment deleted successfully"
    }
    ```

#### Analytics API (NEW):
- **GET /api/analytics/summary?days=7** - Get analytics summary
  - **Query Params**:
    - `days` - Number of days to analyze (default: 7)
  - **Response**:
    ```json
    {
      "period_days": 7,
      "total_visitors": 1250,
      "unique_visitors": 890,
      "top_countries": [
        {"country": "India", "count": 450},
        {"country": "United States", "count": 180}
      ],
      "top_pages": [
        {"page_url": "/", "count": 500},
        {"page_url": "/ros2-course", "count": 320}
      ],
      "daily_trend": [
        {"date": "2026-01-10", "count": 180},
        {"date": "2026-01-11", "count": 195}
      ]
    }
    ```

- **GET /api/analytics/visitors?limit=50&offset=0** - Get detailed visitor log
  - **Query Params**:
    - `limit` - Number of records (default: 50)
    - `offset` - Pagination offset (default: 0)
  - **Response**:
    ```json
    {
      "visitors": [
        {
          "id": 1,
          "ip_address": "103.x.x.x",
          "country": "India",
          "city": "Mumbai",
          "region": "Maharashtra",
          "timezone": "Asia/Kolkata",
          "user_agent": "Mozilla/5.0...",
          "page_url": "/",
          "referrer": "https://google.com",
          "visit_timestamp": "2026-01-10T14:30:00Z"
        }
      ],
      "total": 1250,
      "limit": 50,
      "offset": 0
    }
    ```

- **GET /api/analytics/realtime** - Get real-time analytics
  - **Response**:
    ```json
    {
      "active_visitors": 5,
      "recent_visits": [
        {
          "country": "India",
          "city": "Mumbai",
          "page_url": "/ros2-course",
          "visit_timestamp": "2026-01-10T14:30:00Z"
        }
      ]
    }
    ```

### Static Assets:
- **GET /static/app.js**: Frontend JavaScript (if applicable)
- **GET /static/style.css**: Custom CSS (if applicable)

### External Links:
- **WhatsApp**: https://wa.me/919137361474?text=... (various pre-filled messages)
- **FLYQ Drones**: https://flyqdrone.in
- **Official Website**: https://www.passionbots.in

## Design System

### Colors:
- **Primary Blue**: `#0a2540` (passion-blue)
- **Primary Orange**: `#ff6b35` (passion-orange)
- **Accent Cyan**: `#00d4ff` (passion-cyan)
- **Backgrounds**: Gray-50, White
- **Text**: Gray-700, Gray-600

### Typography:
- **Font Family**: System fonts (-apple-system, Segoe UI, Roboto)
- **Headings**: Bold, 4xl to 6xl sizes
- **Body**: Regular, lg to xl sizes

### Components:
- **Buttons**: Rounded-full, Bold text, Shadow effects
- **Cards**: Rounded-2xl, Shadow-lg, Hover effects
- **Sections**: py-20, Alternating backgrounds

### Animations:
- Fade-in on scroll
- Slide-in (left/right)
- Float effects
- Hover transforms
- Stars background animation
- Circuit pattern overlay

## Performance Optimization
- ✅ CDN-based assets (Tailwind, Font Awesome)
- ✅ Optimized images (external CDN)
- ✅ Minimal JavaScript
- ✅ CSS animations (GPU-accelerated)
- ✅ Lazy loading ready
- ✅ Smooth scrolling

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Screen reader friendly

## SEO Optimization
- Meta description
- Semantic HTML5 tags
- Descriptive alt texts (to be added to images)
- Fast loading time
- Mobile responsive
- Clean URL structure

## Contact & Support
- **Website**: https://www.passionbots.in
- **Email**: info@passionbots.in
- **WhatsApp**: Available via CTA buttons
- **Social Media**: Facebook, Instagram, LinkedIn, YouTube

## License
© 2024 PassionBots. All rights reserved.

## Recent Updates (December 17, 2025)

### ✅ Gallery Page - "Our Journey" (NEW!)
- **Route**: `/gallery` 
- **Features**:
  - Beautiful masonry/grid layout responsive across all devices
  - Full-screen lightbox for image viewing with keyboard navigation (←/→/Esc)
  - Category filters: All Photos, Events, Workshops, Projects, Team, Awards
  - Smooth hover animations and scale effects
  - Professional gradient backgrounds
  - Next/Previous image navigation in lightbox
  - Integrated with main navigation menu on all pages
  - WhatsApp CTA for enrollment
- **Placeholder Images**: Currently using Unsplash images; ready to replace with actual Google Drive images
- **How to Update Images**: Replace the `galleryData` array in the JavaScript section with your actual image URLs

### ✅ Date Updates
- Updated IoT & Robotics Internship batch start date from **December 10, 2024** to **January 10, 2026**
- Updated all WhatsApp messages with new January 2026 dates
- Updated poster image and copyright year to 2026

### ✅ New Course Added: ROS 2 Nano Degree
- **Course Overview Page** (`/ros2-course`):
  - 11 comprehensive modules covering ROS 2 fundamentals to advanced applications
  - 100+ hours of learning content
  - 10+ real-world projects
  - SLAM, Navigation, Gazebo simulation, URDF modeling
  - Industrial certifications
  - Complete FAQ section
  - WhatsApp enrollment integration
  
- **Curriculum Page** (`/ros2-curriculum`):
  - **Module 1**: ROS 2 & Linux Environment Setup
  - **Module 2**: Linux and Ubuntu Fundamentals
  - **Module 3**: Core Concepts of ROS 2
  - **Module 4**: ROS 2 Foundation
  - **Module 5**: Simulation (Gazebo & RViz)
  - **Module 6**: Exploration of TortoiseBot Packages
  - **Module 7**: Manipulation & Navigation
  - **Module 8**: Implementing Plugins with URDF
  - **Module 9**: SLAM, Navigation & Autonomous Control
  - **Module 10**: Capstone / Industrial Projects
  - **Module 11**: EXTRAS: OpenCV Integration

### ✅ Navigation Menu Updates
- Added ROS 2 Nano Degree dropdown menu to global navigation
- Desktop navigation with dropdown for ROS 2 course links
- Mobile navigation updated with ROS 2 menu items
- Consistent navigation across all pages

### ✅ WhatsApp Integration
- All WhatsApp links updated with course-specific messaging
- January 2026 dates reflected in all enrollment messages
- Separate WhatsApp messages for IoT Internship and ROS 2 course

### ✅ 🚀 Model Rocketry Workshop (NEW!)
**3-Day Hands-On Workshop in Collaboration with Anant Vega**
- **Duration**: 3 Full Days (Morning to Evening Sessions)
- **Fee**: ₹2,500 per student (All-inclusive with kit)
- **Kit Included**: Complete model rocket kit for each student
- **Features**:
  - Day 1: Foundations - Theory, Newton's Laws, Aerodynamics, Safety Protocols
  - Day 2: Building - Hands-on rocket assembly, fins, parachute system
  - Day 3: Launch! - Supervised group launches, data analysis, certification
- **What Students Learn**:
  - Rocket science fundamentals
  - Hands-on rocket building
  - Launch operations & safety
  - Recovery systems
  - Group activities & competitions
- **Deliverables**:
  - Complete model rocket kit
  - Supervised launch experience
  - Workshop completion certificate
- **Page URL**: https://passionbots-internship.pages.dev/model-rocketry
- **Partner**: Anant Vega | Dot Explorations Pvt. Ltd.

### ✅ 🛰️ ISRO × PassionBots Program (NEW!)
**2-Month Certificate Program in Space Technology, Robotics & Rocketry**
- **Duration**: 8 Weeks (60-70 hours total)
- **Format**: Hybrid (Online Theory + Offline Hands-On)
- **Target Group**: Class 8-12, First-year Engineering, Space Enthusiasts
- **Official Collaboration**: Joint Certificate with ISRO Outreach
- **8-Week Curriculum**:
  1. **Week 1**: Space Science & ISRO - History, missions, ethics
  2. **Week 2**: Rocketry & Aerodynamics - Newton's laws, water rockets
  3. **Week 3**: Rocket Propulsion - Propellants, ISRO systems
  4. **Week 4**: Model Rocket Build - Assembly, parachute, recovery
  5. **Week 5**: Space Robotics - ISRO rovers, sensors, Arduino
  6. **Week 6**: Electronics & Coding - Embedded systems, telemetry
  7. **Week 7**: Simulation & Planning - Trajectory, mission lifecycle
  8. **Week 8**: Launch & Certification - Live launch, final projects
- **Capstone Projects** (Choose One):
  - Model Rocket Design & Launch
  - Space Rover Prototype
  - Satellite Subsystem Model
  - Mission Proposal: "Design Your Own ISRO Mission"
- **Deliverables**:
  - Model Rocket Kit
  - Robotics Kit (basic)
  - Student Workbook & Manuals
  - Joint Certificate of Completion (ISRO + PassionBots)
  - Project Evaluation Report
- **Program Objectives**:
  - Introduce ISRO missions & space systems
  - Build hands-on skills in rocketry & robotics
  - Encourage innovation & problem-solving
  - Prepare for ISRO YUVIKA, internships, STEM careers
- **Outcomes for Students**:
  - Strong foundation in space science & engineering
  - Hands-on exposure to rocketry & robotics
  - Portfolio-ready projects
  - Increased eligibility for ISRO YUVIKA & STEM competitions
- **Page URL**: https://passionbots-internship.pages.dev/isro-program
- **Partner**: Indian Space Research Organisation (ISRO)
- **Logo Integration**: Official ISRO logo displayed on program page

### ✅ ROS 2 Micro Degree (Renamed)
- **Previously**: ROS 2 Nano Degree
- **Now**: ROS 2 Micro Degree
- All references updated across the website
- Navigation menus updated with new name
- Same 11-module curriculum (100+ hours)

## Last Updated
December 20, 2025

---

**Building Future Engineers** 🚀🤖
