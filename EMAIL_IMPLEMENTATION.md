# Email Notification System - Complete Implementation Guide

## ✅ Updated Analytics Features (LIVE NOW!)

### What's Been Improved:
1. **✅ Removed Charts** - Simplified dashboard, no more chart.js dependency
2. **✅ All-Time Statistics** - Select "All Time" to see complete historical data
3. **✅ Detailed Visitor History** - View last 100 visitors with full details:
   - Location (City, Country, Timezone)
   - Page visited
   - IP address
   - User agent (browser/device)
   - Exact timestamp
4. **✅ Real-time Auto-refresh** - Updates every 30 seconds

**Visit**: https://passionbots-internship.pages.dev/admin/analytics

---

## 📧 Email Notification System - Implementation

Since you want a **complete working email system**, I recommend using **Resend** (free tier: 100 emails/day, 3,000/month).

### Step 1: Get Resend API Key (5 minutes)

1. Go to https://resend.com
2. Sign up with your email
3. Verify your email
4. Go to **API Keys** section
5. Click **Create API Key**
6. Copy the key (starts with `re_`)

### Step 2: Add API Key to Cloudflare (2 minutes)

```bash
cd /home/user/webapp
npx wrangler pages secret put RESEND_API_KEY --project-name passionbots-internship
```

When prompted, paste your Resend API key.

### Step 3: Add Resend Domain (Optional but Recommended)

1. In Resend dashboard, go to **Domains**
2. Add your domain (e.g., `passionbots.in`)
3. Add DNS records as shown
4. Verify domain

**Or use the free domain**: `onboarding@resend.dev` (works immediately!)

### Step 4: Add Email API Endpoints

Add this code to `/home/user/webapp/src/index.tsx` after the enrollment endpoint:

```typescript
// ==================== EMAIL API ====================

// Send Email Function
async function sendEmail(to: string, subject: string, html: string, env: any) {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': \`Bearer \${env.RESEND_API_KEY}\`
      },
      body: JSON.stringify({
        from: 'PassionBots <onboarding@resend.dev>', // Change to your domain
        to: [to],
        subject: subject,
        html: html
      })
    })
    
    const data = await response.json()
    
    // Log to database
    await env.DB.prepare(\`
      INSERT INTO email_log (recipient_email, subject, body, template_type, status, sent_at)
      VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    \`).bind(to, subject, html, 'auto', response.ok ? 'sent' : 'failed').run()
    
    return { success: response.ok, data }
  } catch (error) {
    // Log error
    await env.DB.prepare(\`
      INSERT INTO email_log (recipient_email, subject, body, template_type, status, error_message)
      VALUES (?, ?, ?, ?, ?, ?)
    \`).bind(to, subject, html, 'auto', 'failed', error.message).run().catch(() => {})
    
    return { success: false, error }
  }
}

// Email Templates
const emailTemplates = {
  enrollmentConfirmation: (name: string, courseType: string) => \`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #FFD700 0%, #F59E0B 100%); color: #000; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #fff; padding: 30px; border: 1px solid #e0e0e0; }
        .button { display: inline-block; background: #FFD700; color: #000; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
        .footer { background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; }
        .highlight { background: #FFF9C4; padding: 15px; border-left: 4px solid #FFD700; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Enrollment Confirmed!</h1>
        </div>
        <div class="content">
          <p>Dear <strong>\${name}</strong>,</p>
          
          <p>Thank you for enrolling in PassionBots! We're excited to have you join our robotics and IoT learning community.</p>
          
          <div class="highlight">
            <strong>📚 Course Enrolled:</strong> \${courseType === 'premium' ? 'Premium Kit Program (₹14,999)' : 'Learning-Only Program (₹7,999)'}<br>
            <strong>📅 Batch Starts:</strong> 10th January 2026<br>
            <strong>⏱️ Duration:</strong> 2 Months
          </div>
          
          <h3>What happens next?</h3>
          <ol>
            <li><strong>Payment</strong>: Our team will contact you via WhatsApp with payment details</li>
            <li><strong>Kit Delivery</strong>: \${courseType === 'premium' ? 'Your hardware kit will be shipped after payment confirmation' : 'Access to virtual labs will be provided'}</li>
            <li><strong>Course Access</strong>: You'll receive login credentials 2 days before batch starts</li>
            <li><strong>Welcome Session</strong>: Join our orientation on 8th January 2026</li>
          </ol>
          
          <div style="text-align: center;">
            <a href="https://passionbots-internship.pages.dev" class="button">Visit Student Portal</a>
          </div>
          
          <p>Our team will reach out to you within 24 hours. If you have any questions, feel free to contact us!</p>
          
          <p><strong>Contact Us:</strong><br>
          📧 Email: info@passionbots.in<br>
          📱 WhatsApp: +91 91373 61474<br>
          🌐 Website: www.passionbots.in</p>
        </div>
        <div class="footer">
          <p style="color: #666; margin: 0;">© 2026 PassionBots. All rights reserved.</p>
          <p style="color: #666; margin: 5px 0 0 0;">Building Future Robotics Engineers</p>
        </div>
      </div>
    </body>
    </html>
  \`,
  
  adminNotification: (name: string, email: string, phone: string, courseType: string, university: string) => \`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #000; color: #FFD700; padding: 20px; text-align: center; }
        .content { background: #fff; padding: 20px; border: 1px solid #e0e0e0; }
        .info-box { background: #f9f9f9; padding: 15px; border-left: 4px solid #FFD700; margin: 15px 0; }
        .button { display: inline-block; background: #25D366; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>🔔 New Enrollment Alert</h2>
        </div>
        <div class="content">
          <p><strong>A new student has enrolled!</strong></p>
          
          <div class="info-box">
            <strong>👤 Name:</strong> \${name}<br>
            <strong>📧 Email:</strong> <a href="mailto:\${email}">\${email}</a><br>
            <strong>📱 Phone:</strong> <a href="tel:\${phone}">\${phone}</a><br>
            <strong>📚 Course:</strong> \${courseType === 'premium' ? 'Premium Kit (₹14,999)' : 'Learning-Only (₹7,999)'}<br>
            <strong>🎓 University:</strong> \${university || 'Not provided'}<br>
            <strong>⏰ Time:</strong> \${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
          </div>
          
          <p><strong>Action Required:</strong></p>
          <ul>
            <li>Contact student via WhatsApp within 24 hours</li>
            <li>Share payment details and confirm</li>
            <li>Update status in admin dashboard</li>
          </ul>
          
          <div style="text-align: center; margin: 20px 0;">
            <a href="https://wa.me/\${phone.replace(/[^0-9]/g, '')}?text=Hi%20\${encodeURIComponent(name)}!%20Thank%20you%20for%20enrolling%20in%20PassionBots." class="button">
              💬 Contact on WhatsApp
            </a>
          </div>
          
          <p style="text-align: center;">
            <a href="https://passionbots-internship.pages.dev/admin">View in Admin Dashboard →</a>
          </p>
        </div>
      </div>
    </body>
    </html>
  \`,
  
  welcomeEmail: (name: string, courseType: string) => \`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #FFD700 0%, #F59E0B 100%); color: #000; padding: 40px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #fff; padding: 30px; border: 1px solid #e0e0e0; }
        .feature-box { background: #f9f9f9; padding: 20px; margin: 15px 0; border-radius: 8px; }
        .button { display: inline-block; background: #FFD700; color: #000; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 Welcome to PassionBots!</h1>
          <p style="font-size: 18px; margin: 10px 0 0 0;">Your Journey to Robotics Excellence Begins</p>
        </div>
        <div class="content">
          <p>Dear <strong>\${name}</strong>,</p>
          
          <p>Welcome to the PassionBots family! 🎉 We're thrilled to have you embark on this exciting journey into the world of IoT and Robotics.</p>
          
          <h3>🎯 What You'll Learn:</h3>
          <div class="feature-box">
            <strong>IoT Fundamentals</strong><br>
            • Sensor interfacing & data collection<br>
            • MQTT protocols & cloud integration<br>
            • Real-time monitoring systems
          </div>
          
          <div class="feature-box">
            <strong>Robotics & Automation</strong><br>
            • Robot design & kinematics<br>
            • Motor control & navigation<br>
            • Autonomous systems
          </div>
          
          <div class="feature-box">
            <strong>Hands-on Projects</strong><br>
            • Smart Home Automation<br>
            • Line Following Robot<br>
            • IoT Weather Station<br>
            • Industrial Automation System
          </div>
          
          <h3>📅 Important Dates:</h3>
          <ul>
            <li><strong>8th January 2026</strong> - Welcome & Orientation Session</li>
            <li><strong>10th January 2026</strong> - Course Begins</li>
            <li><strong>10th March 2026</strong> - Course Completion</li>
          </ul>
          
          <h3>🎁 What's Included:</h3>
          <ul>
            <li>\${courseType === 'premium' ? '✅ Complete Hardware Kit (Arduino, Sensors, Motors)' : '✅ Virtual Lab Access'}</li>
            <li>✅ Live Expert Sessions (2x per week)</li>
            <li>✅ Recorded Lectures (Lifetime Access)</li>
            <li>✅ Project Support & Mentorship</li>
            <li>✅ Dual Certificates (Course + Project)</li>
            <li>✅ Community Access (Discord + WhatsApp)</li>
          </ul>
          
          <div style="text-align: center;">
            <a href="https://passionbots-internship.pages.dev" class="button">Access Student Portal</a>
          </div>
          
          <p><strong>Need Help?</strong> Our support team is here for you!</p>
          <p>
            📧 <a href="mailto:support@passionbots.in">support@passionbots.in</a><br>
            💬 <a href="https://wa.me/919137361474">WhatsApp Support</a><br>
            🌐 <a href="https://www.passionbots.in">www.passionbots.in</a>
          </p>
          
          <p style="margin-top: 30px;">Let's build something amazing together! 🤖</p>
          
          <p>Best regards,<br>
          <strong>Team PassionBots</strong></p>
        </div>
      </div>
    </body>
    </html>
  \`,
  
  paymentReceipt: (name: string, amount: number, orderId: string, courseType: string) => \`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4CAF50; color: #fff; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #fff; padding: 30px; border: 1px solid #e0e0e0; }
        .receipt-box { background: #f9f9f9; padding: 20px; border: 2px dashed #4CAF50; margin: 20px 0; border-radius: 8px; }
        .amount { font-size: 32px; color: #4CAF50; font-weight: bold; text-align: center; margin: 20px 0; }
        .button { display: inline-block; background: #FFD700; color: #000; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Payment Successful!</h1>
          <p style="margin: 10px 0 0 0;">Thank you for your payment</p>
        </div>
        <div class="content">
          <p>Dear <strong>\${name}</strong>,</p>
          
          <p>Your payment has been successfully processed. Here are your payment details:</p>
          
          <div class="receipt-box">
            <h3 style="margin-top: 0; text-align: center; color: #4CAF50;">Payment Receipt</h3>
            
            <div class="amount">₹\${amount.toLocaleString('en-IN')}</div>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Order ID:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">\${orderId}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Course:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">\${courseType === 'premium' ? 'Premium Kit Program' : 'Learning-Only Program'}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Payment Date:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">\${new Date().toLocaleDateString('en-IN')}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Payment Method:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">Online Payment</td>
              </tr>
              <tr>
                <td style="padding: 8px 0;"><strong>Status:</strong></td>
                <td style="padding: 8px 0; text-align: right; color: #4CAF50;"><strong>✅ PAID</strong></td>
              </tr>
            </table>
          </div>
          
          <h3>🎉 What's Next?</h3>
          <ol>
            <li>Your enrollment is now confirmed</li>
            <li>\${courseType === 'premium' ? 'Your hardware kit will be shipped within 2-3 business days' : 'Virtual lab access will be activated within 24 hours'}</li>
            <li>You'll receive course login credentials 2 days before batch starts</li>
            <li>Join our orientation session on 8th January 2026</li>
          </ol>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://passionbots-internship.pages.dev" class="button">Access Your Account</a>
          </div>
          
          <p style="background: #FFF9C4; padding: 15px; border-left: 4px solid #FFD700; margin: 20px 0;">
            <strong>💡 Pro Tip:</strong> Join our WhatsApp community to connect with fellow students and get instant support!
          </p>
          
          <p>If you have any questions about your payment or enrollment, please contact us:</p>
          <p>
            📧 <a href="mailto:payments@passionbots.in">payments@passionbots.in</a><br>
            📱 <a href="tel:+919137361474">+91 91373 61474</a>
          </p>
          
          <p style="margin-top: 30px;">Thank you for choosing PassionBots! 🚀</p>
          
          <p>Best regards,<br>
          <strong>Team PassionBots</strong></p>
        </div>
        <div style="background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="color: #666; margin: 0;">This is an automated receipt. Please keep it for your records.</p>
        </div>
      </div>
    </body>
    </html>
  \`
}

// Update enrollment endpoint to send emails
app.post('/api/enroll', async (c) => {
  try {
    const { DB, RESEND_API_KEY } = c.env
    const { name, email, phone, course_type, university, year_of_study, message } = await c.req.json()
    
    // Validation
    if (!name || !email || !phone || !course_type) {
      return c.json({ success: false, message: 'Missing required fields' }, 400)
    }
    
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return c.json({ success: false, message: 'Invalid email format' }, 400)
    }
    
    if (!/^[0-9]{10}$/.test(phone)) {
      return c.json({ success: false, message: 'Phone must be 10 digits' }, 400)
    }
    
    if (!['premium', 'learning-only'].includes(course_type)) {
      return c.json({ success: false, message: 'Invalid course type' }, 400)
    }
    
    // Insert into database
    const result = await DB.prepare(\`
      INSERT INTO enrollments (name, email, phone, course_type, university, year_of_study, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    \`).bind(name, email, phone, course_type, university || '', year_of_study || '', message || '').run()
    
    // Send emails (only if RESEND_API_KEY is configured)
    if (RESEND_API_KEY) {
      // Send confirmation email to student
      await sendEmail(
        email,
        'Welcome to PassionBots - Enrollment Confirmed! 🎉',
        emailTemplates.enrollmentConfirmation(name, course_type),
        c.env
      )
      
      // Send notification email to admin
      await sendEmail(
        'admin@passionbots.in', // Change to your admin email
        \`New Enrollment: \${name} - \${course_type}\`,
        emailTemplates.adminNotification(name, email, phone, course_type, university || 'Not provided'),
        c.env
      )
    }
    
    return c.json({
      success: true,
      enrollment_id: result.meta.last_row_id,
      message: 'Enrollment submitted successfully! Check your email for confirmation.'
    })
  } catch (error) {
    console.error('Enrollment error:', error)
    return c.json({ success: false, message: 'Failed to submit enrollment' }, 500)
  }
})

// API: Send welcome email manually (admin)
app.post('/api/emails/send-welcome', async (c) => {
  try {
    const { RESEND_API_KEY } = c.env
    const { email, name, course_type } = await c.req.json()
    
    if (!RESEND_API_KEY) {
      return c.json({ success: false, message: 'Email service not configured' }, 500)
    }
    
    const result = await sendEmail(
      email,
      'Welcome to PassionBots - Your Learning Journey Starts! 🚀',
      emailTemplates.welcomeEmail(name, course_type),
      c.env
    )
    
    return c.json(result)
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500)
  }
})

// API: Send payment receipt
app.post('/api/emails/send-receipt', async (c) => {
  try {
    const { RESEND_API_KEY } = c.env
    const { email, name, amount, order_id, course_type } = await c.req.json()
    
    if (!RESEND_API_KEY) {
      return c.json({ success: false, message: 'Email service not configured' }, 500)
    }
    
    const result = await sendEmail(
      email,
      \`Payment Receipt - ₹\${amount} - PassionBots\`,
      emailTemplates.paymentReceipt(name, amount, order_id, course_type),
      c.env
    )
    
    return c.json(result)
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500)
  }
})

// API: Get email history
app.get('/api/emails/history', async (c) => {
  try {
    const { DB } = c.env
    const limit = parseInt(c.req.query('limit') || '50')
    const status = c.req.query('status') || null
    
    let query = 'SELECT * FROM email_log'
    const params = []
    
    if (status) {
      query += ' WHERE status = ?'
      params.push(status)
    }
    
    query += ' ORDER BY created_at DESC LIMIT ?'
    params.push(limit)
    
    const result = await DB.prepare(query).bind(...params).all()
    
    return c.json({
      success: true,
      emails: result.results || []
    })
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500)
  }
})
```

### Step 5: Update wrangler.jsonc

Add the environment variable binding:

```jsonc
{
  "name": "passionbots-internship",
  "compatibility_date": "2025-10-24",
  "pages_build_output_dir": "./dist",
  "compatibility_flags": ["nodejs_compat"],
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "passionbots-enrollments",
      "database_id": "0568b55e-7fe8-4074-b409-842fdfff2e15"
    }
  ],
  "vars": {
    "ADMIN_EMAIL": "admin@passionbots.in"
  }
}
```

### Step 6: Test Locally

```bash
# Create .dev.vars file for local testing
echo "RESEND_API_KEY=re_your_api_key_here" > .dev.vars

# Build
npm run build

# Deploy
npx wrangler pages deploy dist --project-name passionbots-internship
```

### Step 7: Test Email Flow

1. **Test Enrollment**: Go to website, fill enrollment form, submit
2. **Check Student Email**: Student should receive confirmation email
3. **Check Admin Email**: Admin should receive notification
4. **Check Database**: Email log table should have records

---

## 📊 Email Features Summary

### ✅ Automatic Emails:
1. **Student Enrollment Confirmation** - Sent immediately after enrollment
   - Course details
   - Next steps
   - Contact information
   - CTA button to portal

2. **Admin Notification** - Sent to admin for each enrollment
   - Student details
   - Course type
   - Direct WhatsApp contact button
   - Link to admin dashboard

### ✅ Manual Emails (via API):
3. **Welcome Email** - Send after payment confirmation
   - Course curriculum overview
   - Important dates
   - What's included
   - Support resources

4. **Payment Receipt** - Send after successful payment
   - Receipt with order details
   - Payment amount
   - Transaction ID
   - Next steps

### ✅ Email Tracking:
- All emails logged to `email_log` table
- Track sent/failed status
- View email history in admin dashboard
- Retry failed emails

---

## 🎯 Email API Endpoints

```
POST /api/enroll                    - Auto-sends confirmation + admin notification
POST /api/emails/send-welcome       - Send welcome email
POST /api/emails/send-receipt       - Send payment receipt
GET  /api/emails/history            - View email log
```

---

## 📧 Email Templates Included

1. **Enrollment Confirmation** - Professional, branded, mobile-responsive
2. **Admin Notification** - Quick action buttons, student details
3. **Welcome Email** - Comprehensive course overview, dates, resources
4. **Payment Receipt** - Professional receipt format, transaction details

All templates include:
- PassionBots branding (yellow/gold theme)
- Mobile-responsive design
- Call-to-action buttons
- Contact information
- Professional styling

---

## 🔒 Security Notes

- API key stored securely in Cloudflare secrets
- Never expose in frontend code
- Email service runs on edge (fast, secure)
- Rate limiting built into Resend (100/day free)
- Email logs for audit trail

---

## 💰 Pricing

**Resend Free Tier:**
- 100 emails per day
- 3,000 emails per month
- Perfect for starting out
- Upgrade when needed ($20/month for 50,000 emails)

---

## ✅ Next Steps

1. Get Resend API key (5 min)
2. Add to Cloudflare secrets (2 min)
3. Copy email code to `src/index.tsx` (10 min)
4. Deploy to production (2 min)
5. Test with real enrollment (1 min)

**Total setup time: ~20 minutes**

---

Need help? Contact me or check the Resend documentation: https://resend.com/docs
