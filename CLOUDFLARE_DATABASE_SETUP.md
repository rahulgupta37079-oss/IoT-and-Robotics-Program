# 🗄️ Cloudflare D1 Database Setup Guide

## 📋 **What You Need to Do**

Your website is deployed and working, but the enrollment form needs a database connection to save student data. Follow these steps to connect the database.

---

## 🚀 **Step-by-Step Setup (5 Minutes)**

### **Step 1: Login to Cloudflare Dashboard**

1. Open your browser and go to: **https://dash.cloudflare.com/**
2. Login with your Cloudflare account (rahulgupta37079@gmail.com)

---

### **Step 2: Create D1 Database**

1. In the left sidebar, click **"Workers & Pages"**
2. Click the **"D1 SQL Database"** tab at the top
3. Click **"Create database"** button (blue button on the right)
4. Enter database name: **`passionbots-enrollments`**
5. Click **"Create"** button

✅ **Your database is now created!**

---

### **Step 3: Get Database ID**

After creating the database, you'll see a page with database details:

1. Look for **"Database ID"** - it will look like: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
2. **Copy this ID** - you'll need it in the next step

---

### **Step 4: Bind Database to Your Project**

Now we need to connect this database to your website:

1. Go back to **"Workers & Pages"** in the sidebar
2. Click on your project: **"passionbots-internship"**
3. Click the **"Settings"** tab at the top
4. Scroll down and click **"Bindings"** in the left menu
5. Scroll to **"D1 database bindings"** section
6. Click **"Add binding"** button

**Fill in the form**:
- **Variable name**: `DB` (must be exactly "DB" in capitals)
- **D1 database**: Select **"passionbots-enrollments"** from dropdown

7. Click **"Save"** button

✅ **Database is now connected to your project!**

---

### **Step 5: Apply Database Schema**

Now we need to create the tables in the database. You have two options:

#### **Option A: Using Cloudflare Dashboard Console** (Easiest)

1. Go to **"Workers & Pages"** → **"D1 SQL Database"**
2. Click on **"passionbots-enrollments"**
3. Click the **"Console"** tab
4. Copy and paste this SQL code:

```sql
-- Create enrollments table
CREATE TABLE IF NOT EXISTS enrollments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    course_type TEXT NOT NULL CHECK(course_type IN ('premium', 'learning-only')),
    university TEXT,
    year_of_study TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'contacted', 'enrolled', 'rejected'))
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_enrollments_email ON enrollments(email);
CREATE INDEX IF NOT EXISTS idx_enrollments_phone ON enrollments(phone);
CREATE INDEX IF NOT EXISTS idx_enrollments_created_at ON enrollments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enrollments_status ON enrollments(status);
```

5. Click **"Execute"** button

✅ **Done! Your database tables are created!**

#### **Option B: Using Wrangler CLI** (From Your Computer)

If you have Node.js installed on your computer:

1. Open terminal/command prompt
2. Navigate to your project folder
3. Run:
```bash
npx wrangler d1 migrations apply passionbots-enrollments --remote
```

---

### **Step 6: Update wrangler.jsonc** (I'll do this for you)

After you get the Database ID from Step 3, I need to update the configuration file with your actual database ID.

**Send me the Database ID** and I'll update the file, or you can do it manually:

Edit `/home/user/webapp/wrangler.jsonc` and add this section:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "passionbots-internship",
  "compatibility_date": "2025-10-24",
  "pages_build_output_dir": "./dist",
  "compatibility_flags": [
    "nodejs_compat"
  ],
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "passionbots-enrollments",
      "database_id": "YOUR-DATABASE-ID-HERE"
    }
  ]
}
```

Replace `YOUR-DATABASE-ID-HERE` with your actual database ID from Step 3.

---

### **Step 7: Test the Connection**

After completing all steps:

1. **Visit your website**: https://728561f0.passionbots-internship.pages.dev
2. **Click "Enroll Now"** button
3. **Fill the form** with test data:
   - Name: Test Student
   - Email: test@example.com
   - Phone: 9876543210
   - Course: Premium Kit
   - University: VIT University
4. **Submit the form**
5. **Check admin dashboard**: https://728561f0.passionbots-internship.pages.dev/admin

You should see your test enrollment in the table!

---

## 📸 **Visual Guide**

### **Finding D1 Database Section**:
```
Cloudflare Dashboard
  ├── Workers & Pages (sidebar)
  │   ├── Overview
  │   ├── D1 SQL Database ← Click here
  │   └── R2
  └── Create database button
```

### **Binding Configuration**:
```
passionbots-internship Project
  ├── Deployments
  ├── Settings ← Click here
  │   ├── General
  │   ├── Environment variables
  │   ├── Bindings ← Click here
  │   │   ├── KV namespace bindings
  │   │   ├── D1 database bindings ← Add here
  │   │   └── R2 bucket bindings
  │   └── Functions
```

---

## 🔧 **Alternative: Quick Dashboard Links**

**Direct Links** (after logging in):

1. **D1 Databases**: https://dash.cloudflare.com/?to=/:account/workers/d1
2. **Your Project Settings**: https://dash.cloudflare.com/?to=/:account/pages/view/passionbots-internship/settings
3. **Project Bindings**: Click Settings → Bindings in left menu

---

## ❓ **Troubleshooting**

### **Problem: "DB is not defined" error**
**Solution**: Make sure the variable name is exactly `DB` (capital letters) when adding the binding.

### **Problem: "Table doesn't exist" error**
**Solution**: You need to run the SQL schema from Step 5. Go to D1 Console and execute the CREATE TABLE commands.

### **Problem: Can't find the database**
**Solution**: Make sure you created it with the exact name: `passionbots-enrollments` (with hyphen, not underscore)

### **Problem: Binding not working after adding**
**Solution**: 
1. Go to project **Settings** → **Bindings**
2. Click **"Save"** or **"Deploy"** to apply changes
3. Wait 1-2 minutes for changes to propagate
4. Try testing again

---

## 📊 **After Setup - What You Can Do**

Once database is connected, you can:

### **1. View All Enrollments**
Visit: https://728561f0.passionbots-internship.pages.dev/admin

See stats like:
- Total enrollments
- Premium vs Learning-Only breakdown
- Pending vs Contacted vs Enrolled status
- Full table with all student data

### **2. Export Data**
Use API to get all enrollments:
```bash
curl https://728561f0.passionbots-internship.pages.dev/api/enrollments > enrollments.json
```

### **3. Filter by Status**
```bash
curl "https://728561f0.passionbots-internship.pages.dev/api/enrollments?status=pending"
```

### **4. Get Quick Stats**
```bash
curl https://728561f0.passionbots-internship.pages.dev/api/stats
```

---

## 🎯 **Database Schema Reference**

**Table Name**: `enrollments`

| Column | Type | Description | Required |
|--------|------|-------------|----------|
| id | INTEGER | Auto-increment ID | Auto |
| name | TEXT | Student name | ✅ Yes |
| email | TEXT | Email address | ✅ Yes |
| phone | TEXT | 10-digit phone | ✅ Yes |
| course_type | TEXT | 'premium' or 'learning-only' | ✅ Yes |
| university | TEXT | Selected university | ❌ Optional |
| year_of_study | TEXT | Year of study | ❌ Optional |
| message | TEXT | Additional message | ❌ Optional |
| status | TEXT | pending/contacted/enrolled/rejected | Auto (pending) |
| created_at | DATETIME | Enrollment timestamp | Auto (now) |

---

## 🔐 **Security Notes**

- ✅ Admin dashboard has no authentication (you may want to add password protection)
- ✅ All SQL queries use prepared statements (SQL injection protection)
- ✅ Email and phone validation on both client and server side
- ✅ CORS enabled only for `/api/*` routes

**Recommended**: Add basic auth to `/admin` route if you want to keep it private.

---

## 📞 **Need Help?**

If you encounter any issues:

1. **Check Cloudflare Dashboard**:
   - Verify database exists in D1 section
   - Verify binding is added in project settings
   - Check deployment logs for errors

2. **Test Database Connection**:
   - Go to D1 console
   - Run: `SELECT * FROM enrollments LIMIT 5;`
   - Should return empty table or your test data

3. **Check API Endpoint**:
   - Visit: https://728561f0.passionbots-internship.pages.dev/api/stats
   - Should return: `{"success":true,"total":0}`

---

## ✅ **Checklist**

Before testing, make sure you've completed:

- [ ] Created D1 database named `passionbots-enrollments`
- [ ] Added binding with variable name `DB`
- [ ] Executed SQL schema (created tables)
- [ ] Updated wrangler.jsonc with database ID
- [ ] Waited 1-2 minutes for changes to propagate
- [ ] Tested enrollment form submission
- [ ] Verified admin dashboard shows data

---

## 🎉 **Once Setup is Complete**

Your enrollment system will be **fully functional**:

✅ Students can submit enrollment forms
✅ Data is saved to Cloudflare D1 database
✅ You can view all responses in admin dashboard
✅ WhatsApp integration redirects with enrollment ID
✅ Email/phone validation prevents bad data
✅ Status tracking (pending → contacted → enrolled)

**Your PassionBots internship landing page will be complete!**

---

**Created**: October 24, 2025
**For Project**: passionbots-internship
**Support**: See DATABASE_ACCESS_GUIDE.md for API documentation
