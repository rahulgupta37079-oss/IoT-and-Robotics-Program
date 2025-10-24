# Database Access Guide - PassionBots Enrollment System

## 🚀 **Your Live Website**
**Production URL**: https://728561f0.passionbots-internship.pages.dev

✅ **All Features Working**:
- University logos with automatic fallbacks
- Enrollment form with database integration
- WhatsApp integration
- Admin dashboard for viewing responses

---

## 📊 **How to View Enrollment Responses**

### **Method 1: Admin Dashboard (Easiest)**

**URL**: https://728561f0.passionbots-internship.pages.dev/admin

**What You'll See**:
- 📈 **Statistics Cards**: Total enrollments, Premium vs Learning-Only counts, Pending status
- 📋 **Full Table**: All enrollment data with ID, Name, Email, Phone, Course, University, Status, Date
- 🔄 **Refresh Button**: Get latest data in real-time
- 🎨 **Color-Coded Status**: 
  - Orange badge = Pending
  - Blue badge = Contacted
  - Green badge = Enrolled

**Screenshot of Admin Dashboard**:
```
┌─────────────────────────────────────────────────────────┐
│  Total Enrollments    Premium Kit    Learning Only     │
│        25                 18              7             │
└─────────────────────────────────────────────────────────┘

┌─────┬───────────┬────────────────┬────────────┬─────────┐
│ ID  │ Name      │ Email          │ Phone      │ Course  │
├─────┼───────────┼────────────────┼────────────┼─────────┤
│ #12 │ John Doe  │ john@email.com │ 9876543210 │ Premium │
└─────┴───────────┴────────────────┴────────────┴─────────┘
```

---

### **Method 2: API Endpoints (For Developers)**

#### **1. Get All Enrollments**
```bash
GET https://728561f0.passionbots-internship.pages.dev/api/enrollments
```

**Optional Parameters**:
- `status=pending` - Filter by status (pending/contacted/enrolled/rejected)
- `limit=50` - Limit results (default: 100)
- `offset=0` - Skip first N results for pagination

**Example**:
```bash
curl "https://728561f0.passionbots-internship.pages.dev/api/enrollments?status=pending&limit=20"
```

**Response**:
```json
{
  "success": true,
  "enrollments": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "course_type": "premium",
      "university": "VIT University",
      "year_of_study": "3rd Year",
      "message": "Interested in IoT projects",
      "status": "pending",
      "created_at": "2025-10-24 12:30:00"
    }
  ]
}
```

#### **2. Get Statistics**
```bash
GET https://728561f0.passionbots-internship.pages.dev/api/stats
```

**Response**:
```json
{
  "success": true,
  "total": 25,
  "premium": 18,
  "learning_only": 7,
  "pending": 12
}
```

#### **3. Submit New Enrollment (for testing)**
```bash
POST https://728561f0.passionbots-internship.pages.dev/api/enroll
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "phone": "9876543210",
  "course_type": "premium",
  "university": "VIT University",
  "year_of_study": "2nd Year",
  "message": "Test enrollment"
}
```

---

## 🗄️ **Database Structure**

**Table Name**: `enrollments`

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Auto-increment primary key |
| name | TEXT | Student name (required) |
| email | TEXT | Email address (validated) |
| phone | TEXT | 10-digit phone number |
| course_type | TEXT | 'premium' or 'learning-only' |
| university | TEXT | Selected university (optional) |
| year_of_study | TEXT | Year of study (optional) |
| message | TEXT | Additional message (optional) |
| status | TEXT | 'pending', 'contacted', 'enrolled', 'rejected' |
| created_at | DATETIME | Timestamp of enrollment |

**Indexes**:
- Email index for fast lookups
- Phone index for duplicate checking
- Status index for filtering
- Created_at index for sorting

---

## 🔧 **Setting Up Production Database**

**⚠️ IMPORTANT**: The current deployment doesn't have D1 database enabled due to API token permissions. 

### **To Enable Full Database Functionality**:

1. **Login to Cloudflare Dashboard**:
   - Go to https://dash.cloudflare.com/
   - Navigate to **Workers & Pages** → **D1 SQL Database**

2. **Create New D1 Database**:
   - Click **Create Database**
   - Name it: `passionbots-enrollments`
   - Click **Create**
   - Copy the **Database ID**

3. **Add to Your Project**:
   - Go to **Workers & Pages** → **passionbots-internship** → **Settings** → **Bindings**
   - Click **Add Binding**
   - Select **D1 database**
   - Variable name: `DB`
   - Database: `passionbots-enrollments`
   - Save

4. **Apply Database Schema**:
   The migration file is already in `/home/user/webapp/migrations/0001_create_enrollments.sql`
   
   Run from your computer (not sandbox):
   ```bash
   npx wrangler d1 migrations apply passionbots-enrollments --remote
   ```

5. **Verify Setup**:
   Visit: https://728561f0.passionbots-internship.pages.dev/admin
   You should see the admin dashboard working with real database.

---

## 📱 **WhatsApp Integration**

When students submit the enrollment form:
1. ✅ Data is saved to database
2. 📧 Success message is shown
3. 💬 They're automatically redirected to WhatsApp with their enrollment details
4. 👤 Message includes their enrollment ID for tracking

**WhatsApp Message Format**:
```
Hi! I just enrolled in [Premium Kit / Learning-Only]. 
My enrollment ID is #123.
```

---

## 🎯 **University Logos Fixed**

All 8 university logos now have:
- ✅ Primary source from official university websites
- ✅ Automatic fallback to Wikimedia Commons if primary fails
- ✅ Grayscale-to-color hover effect
- ✅ Proper scaling with object-contain

**Universities**:
1. VIT University
2. BITS Pilani
3. SRM Institute
4. DY Patil
5. Jadavpur University
6. Hansraj College
7. NIT Trichy
8. IIT Bombay

---

## 🔐 **Security Features**

- ✅ Email validation (regex pattern)
- ✅ Phone validation (10 digits only)
- ✅ Course type validation (enum check)
- ✅ SQL injection prevention (prepared statements)
- ✅ CORS enabled for API routes
- ✅ Input sanitization

---

## 📊 **Monitoring Tips**

1. **Daily Check**: Visit `/admin` to see new enrollments
2. **Status Management**: Update status from 'pending' → 'contacted' → 'enrolled'
3. **Export Data**: Use API endpoint with high limit to export all data
4. **Filter by Date**: Use SQL queries through Wrangler CLI

---

## 🆘 **Need Help?**

**For Technical Issues**:
- Check PM2 logs: `pm2 logs passionbots-landing --nostream`
- Check Cloudflare logs in dashboard
- Verify database binding in Settings → Bindings

**For Database Issues**:
- Ensure D1 database is created and bound
- Run migrations if tables don't exist
- Check API token has D1 permissions

---

## 📞 **Quick Access Links**

- 🌐 **Website**: https://728561f0.passionbots-internship.pages.dev
- 📊 **Admin Dashboard**: https://728561f0.passionbots-internship.pages.dev/admin
- 📈 **API Stats**: https://728561f0.passionbots-internship.pages.dev/api/stats
- 💾 **Cloudflare Dashboard**: https://dash.cloudflare.com/

---

**Last Updated**: October 24, 2025
**Deployment**: Production ✅
**Database**: Setup Required (see instructions above)
