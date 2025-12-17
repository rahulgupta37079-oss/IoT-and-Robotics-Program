# PassionBots - IoT & Robotics Internship Landing Page

## Project Overview
- **Name**: PassionBots - IoT & Robotics Internship + ROS 2 Nano Degree Landing Pages
- **Goal**: Professional multi-course platform promoting PassionBots educational programs
- **Design**: Premium black, yellow, and white color scheme with bold typography
- **Courses Offered**:
  - **IoT & Robotics Internship** (2 months, starts 10th January 2026)
  - **Drone Engineering Course** (8 weeks, FLYQ drone kit included)
  - **ROS 2 Nano Degree** (11 modules, 100+ hours, starting 10th January 2026)
- **Features**: 
  - Responsive hero sections with animated backgrounds
  - Unified global navigation menu across all pages
  - Interactive FAQ sections with smooth animations
  - Multiple course landing pages with detailed curricula
  - Program benefits showcase with hover effects
  - WhatsApp integration for enrollment inquiries
  - Mobile-responsive design

## URLs
- **Production (Cloudflare Pages)**: https://passionbots-internship.pages.dev
- **Latest Deployment**: https://32f08b4a.passionbots-internship.pages.dev
- **IoT Internship**: https://passionbots-internship.pages.dev/
- **Drone Course Overview**: https://passionbots-internship.pages.dev/drone-course
- **Drone Curriculum**: https://passionbots-internship.pages.dev/drone-curriculum
- **ROS 2 Course Overview**: https://passionbots-internship.pages.dev/ros2-course
- **ROS 2 Curriculum**: https://passionbots-internship.pages.dev/ros2-curriculum
- **Admin Dashboard**: https://passionbots-internship.pages.dev/admin
- **Contact Email**: info@passionbots.in
- **Phone**: +91 91373 61474
- **WhatsApp**: https://wa.me/919137361474
- **Official Website**: https://www.passionbots.in

## Currently Completed Features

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

## Data Architecture
- **Storage**: Static HTML/CSS/JS served from Cloudflare Pages
- **Backend**: Hono framework for lightweight edge routing
- **Data Models**: None (static landing page with external CTAs)
- **External Integrations**: 
  - WhatsApp for inquiries
  - PassionBots.in website for enrollment
  - Image hosting via GenSpark CDN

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
2. **Read Testimonials**: See what past students say about their experience
3. **Check FAQs**: Get answers to common questions
4. **Enroll**: Click "Enroll Now" to visit the official website or WhatsApp button to inquire

### Navigation:
- Use smooth scrolling navigation
- Click section links to jump to content
- All CTAs lead to enrollment options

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
- **Latest Deployment**: https://32f08b4a.passionbots-internship.pages.dev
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
- ✅ Admin Dashboard (enrollment management)

### ✅ Netlify Configuration
- **Status**: Ready for deployment
- **Config File**: netlify.toml created
- **Build Command**: npm run build
- **Publish Directory**: dist
- **Node Version**: 18.0.0

## Features Not Yet Implemented
- ❌ Email notifications
- ❌ Payment integration (Razorpay/Stripe)
- ❌ Student dashboard/portal
- ❌ Blog/News section
- ❌ Live chat support widget
- ❌ Analytics dashboard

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

### Main Page:
- **GET /**: Landing page with all sections
  - Hero section with CTAs
  - About program
  - Benefits showcase
  - Mentor profiles
  - Student testimonials
  - How to join
  - FAQ section
  - Final CTA
  - Footer

### Static Assets:
- **GET /static/app.js**: Frontend JavaScript
- **GET /static/style.css**: Custom CSS

### External Links:
- **Enrollment**: https://www.passionbots.in
- **WhatsApp**: https://wa.me/?text=I%20want%20to%20join%20IoT%20and%20Robotics%20Internship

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

## Last Updated
December 17, 2025

---

**Building Future Engineers** 🚀🤖
