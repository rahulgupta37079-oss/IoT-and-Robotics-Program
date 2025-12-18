# Advanced Features Implementation Guide

This guide explains how to implement and configure the advanced features for your PassionBots platform.

## ✅ Already Implemented Features

### 1. Visitor Analytics with Location Tracking
**Status**: ✅ FULLY FUNCTIONAL

**Features**:
- Automatic tracking of all page visits
- IP-based geolocation (country, city, region, timezone)
- User agent tracking
- Referrer tracking
- Page view counting
- Real-time visitor monitoring

**Access**:
- Analytics Dashboard: https://passionbots-internship.pages.dev/admin/analytics
- API Endpoints:
  - `GET /api/analytics/summary?days=7` - Summary statistics
  - `GET /api/analytics/visitors?limit=50` - Detailed visitor log
  - `GET /api/analytics/realtime` - Real-time active visitors

**Data Stored**:
- Visitor IP address (privacy: stored for analytics only)
- Country, City, Region, Timezone
- User agent (browser/device info)
- Page URL visited
- Referrer source
- Visit timestamp

**Charts & Insights**:
- Daily visits trend (line chart)
- Top pages visited (bar chart)
- Top countries list
- Recent visits (last 30 minutes)
- Active visitors (last 5 minutes)

---

## 🔧 Features Requiring Setup

### 2. Email Notifications

**What's Needed**: Email service API (Resend, SendGrid, or Mailgun)

#### Option A: Using Resend (Recommended)

**Steps**:
1. **Sign up**: Go to https://resend.com and create account
2. **Get API Key**: Dashboard → API Keys → Create API Key
3. **Add to Cloudflare**:
   ```bash
   cd /home/user/webapp
   npx wrangler pages secret put RESEND_API_KEY --project-name passionbots-internship
   # Enter your API key when prompted
   ```

4. **Add email endpoint** to `src/index.tsx`:
   ```typescript
   // Email notification API
   app.post('/api/send-email', async (c) => {
     const { to, subject, html } = await c.req.json()
     const RESEND_API_KEY = c.env.RESEND_API_KEY
     
     const response = await fetch('https://api.resend.com/emails', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         'Authorization': `Bearer ${RESEND_API_KEY}`
       },
       body: JSON.stringify({
         from: 'PassionBots <onboarding@passionbots.in>',
         to: [to],
         subject: subject,
         html: html
       })
     })
     
     return c.json(await response.json())
   })
   ```

5. **Update wrangler.jsonc** to include environment variables:
   ```jsonc
   {
     "vars": {
       "RESEND_API_KEY": ""
     }
   }
   ```

6. **Trigger emails on enrollment**:
   - Modify `/api/enroll` endpoint
   - Send confirmation email to student
   - Send notification email to admin

**Email Templates**:
- Student Welcome Email
- Admin Notification Email
- Enrollment Confirmation
- Payment Receipt

---

### 3. Razorpay Payment Integration

**What's Needed**: Razorpay account and API keys

#### Setup Steps:

1. **Create Razorpay Account**:
   - Go to https://razorpay.com
   - Sign up and complete KYC
   - Get API Keys: Dashboard → Settings → API Keys

2. **Add Secrets to Cloudflare**:
   ```bash
   # Test/Live Mode Keys
   npx wrangler pages secret put RAZORPAY_KEY_ID --project-name passionbots-internship
   npx wrangler pages secret put RAZORPAY_KEY_SECRET --project-name passionbots-internship
   ```

3. **Create Payment Order Endpoint**:
   ```typescript
   app.post('/api/payment/create-order', async (c) => {
     const { amount, enrollment_id, email, phone } = await c.req.json()
     const { DB, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = c.env
     
     // Create Razorpay order
     const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`)
     const response = await fetch('https://api.razorpay.com/v1/orders', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         'Authorization': `Basic ${auth}`
       },
       body: JSON.stringify({
         amount: amount * 100, // Convert to paise
         currency: 'INR',
         receipt: `enrollment_${enrollment_id}`,
         notes: {
           enrollment_id: enrollment_id,
           email: email,
           phone: phone
         }
       })
     })
     
     const order = await response.json()
     
     // Save to database
     await DB.prepare(`
       INSERT INTO payment_transactions 
       (enrollment_id, razorpay_order_id, amount, currency, email, phone, description)
       VALUES (?, ?, ?, ?, ?, ?, ?)
     `).bind(
       enrollment_id, order.id, amount * 100, 'INR', 
       email, phone, 'Course Enrollment Payment'
     ).run()
     
     return c.json({ order })
   })
   ```

4. **Add Payment Verification Endpoint**:
   ```typescript
   app.post('/api/payment/verify', async (c) => {
     const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await c.req.json()
     const { DB, RAZORPAY_KEY_SECRET } = c.env
     
     // Verify signature
     const crypto = require('crypto')
     const hmac = crypto.createHmac('sha256', RAZORPAY_KEY_SECRET)
     hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`)
     const generated_signature = hmac.digest('hex')
     
     if (generated_signature === razorpay_signature) {
       // Update payment status
       await DB.prepare(`
         UPDATE payment_transactions 
         SET status = 'captured', razorpay_payment_id = ?, razorpay_signature = ?
         WHERE razorpay_order_id = ?
       `).bind(razorpay_payment_id, razorpay_signature, razorpay_order_id).run()
       
       return c.json({ success: true, message: 'Payment verified' })
     }
     
     return c.json({ success: false, message: 'Invalid signature' }, 400)
   })
   ```

5. **Frontend Integration**:
   - Add Razorpay Checkout script
   - Display payment button after enrollment
   - Handle payment success/failure

**Payment Flow**:
1. Student fills enrollment form
2. Submit enrollment → Get enrollment ID
3. Click "Pay Now" → Create Razorpay order
4. Razorpay Checkout modal opens
5. Student completes payment
6. Verify payment signature
7. Update payment status
8. Send confirmation email
9. Grant course access

---

### 4. Admin Authentication

**What's Needed**: Password hashing and session management

#### Implementation:

1. **Install bcrypt for Cloudflare Workers**:
   ```bash
   npm install bcryptjs
   ```

2. **Add Login Route**:
   ```typescript
   app.post('/api/admin/login', async (c) => {
     const { username, password } = await c.req.json()
     const { DB } = c.env
     
     const user = await DB.prepare(
       'SELECT * FROM admin_users WHERE username = ?'
     ).bind(username).first()
     
     if (!user) {
       return c.json({ success: false, message: 'Invalid credentials' }, 401)
     }
     
     // Verify password (implement bcrypt comparison)
     const isValid = await verifyPassword(password, user.password_hash)
     
     if (!isValid) {
       return c.json({ success: false, message: 'Invalid credentials' }, 401)
     }
     
     // Generate JWT token
     const token = await generateJWT({ id: user.id, username: user.username })
     
     return c.json({ success: true, token })
   })
   ```

3. **Add Auth Middleware**:
   ```typescript
   async function requireAuth(c, next) {
     const token = c.req.header('Authorization')?.replace('Bearer ', '')
     
     if (!token) {
       return c.json({ error: 'Unauthorized' }, 401)
     }
     
     try {
       const payload = await verifyJWT(token)
       c.set('user', payload)
       return next()
     } catch {
       return c.json({ error: 'Invalid token' }, 401)
     }
   }
   
   // Protect admin routes
   app.use('/admin/*', requireAuth)
   ```

4. **Create Login Page**:
   - Simple form with username and password
   - Store JWT token in localStorage
   - Redirect to admin dashboard
   - Add logout functionality

**Default Admin Account**:
- Username: `admin`
- Password: `PassionBots2026!`
- *Change this immediately after first login*

---

### 5. Student Portal

**Features to Implement**:
- Student registration/login
- Course dashboard
- Module progress tracking
- Video lessons
- Assignment submission
- Certificate download

#### Basic Setup:

1. **Student Registration**:
   ```typescript
   app.post('/api/student/register', async (c) => {
     const { enrollment_id, email, password, full_name, phone } = await c.req.json()
     const { DB } = c.env
     
     // Hash password
     const password_hash = await hashPassword(password)
     
     // Create student account
     await DB.prepare(`
       INSERT INTO student_users (enrollment_id, email, password_hash, full_name, phone, status)
       VALUES (?, ?, ?, ?, ?, 'active')
     `).bind(enrollment_id, email, password_hash, full_name, phone).run()
     
     return c.json({ success: true })
   })
   ```

2. **Student Login**:
   ```typescript
   app.post('/api/student/login', async (c) => {
     const { email, password } = await c.req.json()
     const { DB } = c.env
     
     const student = await DB.prepare(
       'SELECT * FROM student_users WHERE email = ? AND status = "active"'
     ).bind(email).first()
     
     if (!student) {
       return c.json({ success: false, message: 'Invalid credentials' }, 401)
     }
     
     const isValid = await verifyPassword(password, student.password_hash)
     
     if (!isValid) {
       return c.json({ success: false, message: 'Invalid credentials' }, 401)
     }
     
     const token = await generateJWT({ id: student.id, email: student.email, type: 'student' })
     
     return c.json({ success: true, token, student: {
       id: student.id,
       name: student.full_name,
       email: student.email,
       course_type: student.course_type
     }})
   })
   ```

3. **Progress Tracking**:
   ```typescript
   app.get('/api/student/progress', async (c) => {
     const student = c.get('user') // From auth middleware
     const { DB } = c.env
     
     const progress = await DB.prepare(`
       SELECT * FROM course_progress WHERE student_id = ?
     `).bind(student.id).all()
     
     return c.json({ progress: progress.results })
   })
   
   app.post('/api/student/progress/update', async (c) => {
     const { course_name, module_name, module_number, status, completion_percentage } = await c.req.json()
     const student = c.get('user')
     const { DB } = c.env
     
     await DB.prepare(`
       INSERT INTO course_progress (student_id, course_name, module_name, module_number, status, completion_percentage)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(student_id, course_name, module_name) 
       DO UPDATE SET status = ?, completion_percentage = ?, last_accessed = CURRENT_TIMESTAMP
     `).bind(student.id, course_name, module_name, module_number, status, completion_percentage, status, completion_percentage).run()
     
     return c.json({ success: true })
   })
   ```

---

### 6. Blog/News Section

**Features**:
- Create/Edit/Delete posts
- Categories and tags
- Featured images
- Draft/Published status
- SEO-friendly slugs

#### Implementation:

1. **Blog Post Management API**:
   ```typescript
   // Create post
   app.post('/api/blog/posts', requireAuth, async (c) => {
     const { title, content, excerpt, category, tags, featured_image, status } = await c.req.json()
     const { DB } = c.env
     const author = c.get('user').username
     
     const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
     
     await DB.prepare(`
       INSERT INTO blog_posts (title, slug, content, excerpt, author, category, tags, featured_image, status, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CASE WHEN ? = 'published' THEN CURRENT_TIMESTAMP ELSE NULL END)
     `).bind(title, slug, content, excerpt, author, category, JSON.stringify(tags), featured_image, status, status).run()
     
     return c.json({ success: true, slug })
   })
   
   // Get all posts
   app.get('/api/blog/posts', async (c) => {
     const { DB } = c.env
     const status = c.req.query('status') || 'published'
     
     const posts = await DB.prepare(`
       SELECT * FROM blog_posts WHERE status = ? ORDER BY published_at DESC
     `).bind(status).all()
     
     return c.json({ posts: posts.results })
   })
   
   // Get single post
   app.get('/api/blog/posts/:slug', async (c) => {
     const { DB } = c.env
     const slug = c.req.param('slug')
     
     const post = await DB.prepare(`
       SELECT * FROM blog_posts WHERE slug = ?
     `).bind(slug).first()
     
     if (!post) {
       return c.json({ error: 'Post not found' }, 404)
     }
     
     // Increment view count
     await DB.prepare(`
       UPDATE blog_posts SET views = views + 1 WHERE slug = ?
     `).bind(slug).run()
     
     return c.json({ post })
   })
   ```

2. **Blog Frontend Page**:
   - List all published posts
   - Single post view
   - Categories filter
   - Search functionality
   - Pagination

---

### 7. Live Chat Widget

**Option A: Tawk.to (Free, Recommended)**

1. **Sign up**: https://www.tawk.to
2. **Get Widget Code**:
   - Dashboard → Administration → Chat Widget
   - Copy the widget code

3. **Add to all pages** (in `src/index.tsx`, add before closing `</body>`):
   ```html
   <!--Start of Tawk.to Script-->
   <script type="text/javascript">
   var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
   (function(){
   var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
   s1.async=true;
   s1.src='https://embed.tawk.to/YOUR_PROPERTY_ID/YOUR_WIDGET_ID';
   s1.charset='UTF-8';
   s1.setAttribute('crossorigin','*');
   s0.parentNode.insertBefore(s1,s0);
   })();
   </script>
   <!--End of Tawk.to Script-->
   ```

**Option B: Custom Chat Solution**

1. Use the `chat_messages` table already created
2. Implement WebSocket connection using Cloudflare Durable Objects
3. Build chat UI with real-time messaging
4. Store chat history in database

---

## Database Schema Reference

All tables are already created via migrations:

### 📊 Analytics Tables:
- `visitor_analytics` - All visitor tracking data
- `page_views` - Aggregated daily page views

### 👥 User Tables:
- `admin_users` - Admin authentication
- `student_users` - Student portal accounts
- `course_progress` - Student progress tracking

### 📧 Communication Tables:
- `email_log` - Email notification history
- `chat_messages` - Live chat history

### 💳 Payment Tables:
- `payment_transactions` - Razorpay payment records

### 📝 Content Tables:
- `blog_posts` - Blog/news content

---

## Security Best Practices

1. **Environment Variables**:
   - Never commit API keys to git
   - Use Cloudflare Pages secrets
   - Use `.dev.vars` for local development

2. **Password Hashing**:
   - Use bcrypt with salt rounds >= 10
   - Never store plain text passwords
   - Implement password reset flow

3. **API Authentication**:
   - Use JWT tokens
   - Set reasonable expiration times
   - Implement token refresh mechanism

4. **Input Validation**:
   - Validate all user inputs
   - Sanitize SQL queries (use prepared statements)
   - Validate email formats
   - Check phone number formats

5. **Rate Limiting**:
   - Implement rate limiting on sensitive endpoints
   - Prevent brute force attacks
   - Limit API calls per IP

---

## Deployment Checklist

### Before Deploying to Production:

- [ ] Apply migrations to production database
- [ ] Set all required environment variables
- [ ] Test payment flow in test mode
- [ ] Verify email sending works
- [ ] Test all authentication flows
- [ ] Check analytics tracking
- [ ] Test on mobile devices
- [ ] Set up error monitoring (Sentry)
- [ ] Configure domain and SSL
- [ ] Set up backups for database

### Commands:

```bash
# Apply production migrations
npx wrangler d1 migrations apply passionbots-enrollments --remote

# Set secrets
npx wrangler pages secret put RESEND_API_KEY --project-name passionbots-internship
npx wrangler pages secret put RAZORPAY_KEY_ID --project-name passionbots-internship
npx wrangler pages secret put RAZORPAY_KEY_SECRET --project-name passionbots-internship

# Deploy
npm run build
npx wrangler pages deploy dist --project-name passionbots-internship
```

---

## Support & Resources

- **Cloudflare D1**: https://developers.cloudflare.com/d1/
- **Hono Framework**: https://hono.dev/
- **Resend Email**: https://resend.com/docs
- **Razorpay**: https://razorpay.com/docs/
- **Tawk.to**: https://help.tawk.to/

For PassionBots-specific questions, refer to README.md or contact admin@passionbots.in.
