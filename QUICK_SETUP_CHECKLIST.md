# ✅ Quick Setup Checklist - 5 Minutes

## 🎯 **Goal**: Connect database to your enrollment form

---

## 📋 **Follow These Steps**

### **Step 1: Login**
🌐 **Go to**: https://dash.cloudflare.com/
🔐 **Login with**: rahulgupta37079@gmail.com

---

### **Step 2: Create Database**
1. Click **"Workers & Pages"** (left sidebar)
2. Click **"D1 SQL Database"** tab (top)
3. Click **"Create database"** button
4. Name: **`passionbots-enrollments`**
5. Click **"Create"**

✅ **Database created!**

---

### **Step 3: Copy Database ID**
After creating, you'll see database details page:
- Find **"Database ID"** (looks like: `abc-123-def-456`)
- **Copy it** - you'll need this!

---

### **Step 4: Connect to Project**
1. Go to **"Workers & Pages"** → **"passionbots-internship"**
2. Click **"Settings"** tab
3. Click **"Bindings"** (left menu)
4. Scroll to **"D1 database bindings"**
5. Click **"Add binding"**

**Fill in**:
- Variable name: `DB`
- D1 database: `passionbots-enrollments`

6. Click **"Save"**

✅ **Database connected!**

---

### **Step 5: Create Tables**
1. Go to **"Workers & Pages"** → **"D1 SQL Database"**
2. Click **"passionbots-enrollments"**
3. Click **"Console"** tab
4. Copy-paste this code:

```sql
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

CREATE INDEX IF NOT EXISTS idx_enrollments_email ON enrollments(email);
CREATE INDEX IF NOT EXISTS idx_enrollments_phone ON enrollments(phone);
CREATE INDEX IF NOT EXISTS idx_enrollments_created_at ON enrollments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enrollments_status ON enrollments(status);
```

5. Click **"Execute"**

✅ **Tables created!**

---

### **Step 6: Send Me Database ID**
**Please send me the Database ID you copied in Step 3**, so I can update the configuration file.

Or you can update it yourself:
- Edit `wrangler.jsonc` file
- Add your database ID in the config

---

### **Step 7: Test**
1. Visit: https://728561f0.passionbots-internship.pages.dev
2. Click **"Enroll Now"**
3. Fill form and submit
4. Check admin: https://728561f0.passionbots-internship.pages.dev/admin

✅ **You should see your enrollment in the admin dashboard!**

---

## 🚀 **That's It!**

Once you complete these 7 steps, your enrollment system will be fully working:

✅ Students can enroll
✅ Data is saved to database
✅ You can view all responses in admin dashboard
✅ WhatsApp integration works

---

## 📞 **Questions?**

See detailed guide: `CLOUDFLARE_DATABASE_SETUP.md`

Or just send me:
1. Your Database ID from Step 3
2. Any error messages you see

I'll help you fix it!

---

**Estimated Time**: 5 minutes
**Difficulty**: Easy (just clicking through dashboard)
**Status**: Ready to start!
