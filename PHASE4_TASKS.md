# Phase 4: Enrollment Form & Updates

## Tasks Completed ✅
1. D1 Database Setup
   - Created migrations/0001_create_enrollments.sql
   - Applied migrations locally
   - Updated wrangler.jsonc with D1 configuration
   - Updated ecosystem.config.cjs for local D1 mode

2. API Routes Added
   - POST /api/enroll - Submit enrollment
   - GET /api/enrollments - View all enrollments (admin)
   - GET /api/stats - Get enrollment statistics

## Tasks Remaining ⏳

### 1. University Logos (High Priority)
Replace text logos with real images using Wikimedia Commons CDN

**Logo URLs:**
- VIT: https://upload.wikimedia.org/wikipedia/en/c/c5/Vellore_Institute_of_Technology_seal_2017.svg
- BITS: https://upload.wikimedia.org/wikipedia/en/d/d3/BITS_Pilani-Logo.svg
- SRM: https://upload.wikimedia.org/wikipedia/en/1/11/SRM_Institute_of_Science_and_Technology_logo.png
- DY Patil: https://www.dypvp.edu.in/images/dpu-logo.png
- Jadavpur: https://upload.wikimedia.org/wikipedia/en/6/6c/Jadavpur_University_Logo.svg
- Hansraj: https://hansrajcollege.ac.in/assets/images/logo/logo.png
- NIT: https://upload.wikimedia.org/wikipedia/en/f/f6/National_Institute_of_Technology%2C_Trichy_Logo.png
- IIT: https://upload.wikimedia.org/wikipedia/en/5/54/Indian_Institute_of_Technology%2C_Bombay_Logo.svg

### 2. WhatsApp Link Updates (High Priority)
Update all WhatsApp links from generic enrollment to specific messages:

**Message Template:**
"Hi! I'm interested in getting added to the PassionBots IoT & Robotics Internship course starting 10th November. Please share more details."

**Links to Update:**
- Line 104: Hero CTA button (#enroll → modal/form)
- Line 955: Testimonials CTA
- Line 1043: How to Join CTA
- Line 1146: Premium Kit pricing CTA
- Line 1234: Learning-Only pricing CTA
- Line 1255: Help choosing program
- Line 1395: Final footer CTA
- Line 1446: WhatsApp support link

### 3. Enrollment Form Modal (High Priority)
Create modal popup form instead of direct WhatsApp links for all "Enroll Now" buttons

**Form Fields:**
- Name* (required)
- Email* (required)
- Phone* (required, 10 digits)
- Course Type* (Premium ₹14,999 / Learning-Only ₹7,999)
- University/College
- Year of Study (1st/2nd/3rd/4th/Graduated)
- Message (optional)

**Form Behavior:**
- Opens in modal overlay
- Form validation
- Submit to POST /api/enroll
- Show success message
- Redirect to WhatsApp with confirmation

### 4. Admin Dashboard (Medium Priority)
Create `/admin` route to view enrollments

**Features:**
- View all enrollments in table
- Filter by status (pending/contacted/enrolled/rejected)
- Search by name/email/phone
- Export to CSV
- Statistics dashboard

