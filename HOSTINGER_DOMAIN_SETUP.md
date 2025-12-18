# 🌐 Hostinger Domain Setup - passionbots.co.in → Cloudflare Pages

## Complete Guide: Connect Hostinger Domain to Cloudflare Pages

---

## 📋 **What You Have**

✅ Domain registered at: **Hostinger** (hpanel.hostinger.com)  
✅ Domain name: **passionbots.co.in**  
✅ Cloudflare Pages project: **passionbots-internship**  
✅ Current site: https://passionbots-internship.pages.dev  

---

## 🚀 **Complete Setup Process**

### **PART 1: Add Domain to Cloudflare**

#### **Step 1: Login to Cloudflare**
1. Go to: https://dash.cloudflare.com
2. Login with: **rahulgupta37079@gmail.com**

#### **Step 2: Add Site**
1. Click **"Add a Site"** button (top right)
2. Enter domain: **`passionbots.co.in`**
3. Click **"Add site"**

#### **Step 3: Select Plan**
1. Choose **"Free"** plan (it's perfect for your needs!)
2. Click **"Continue"**

#### **Step 4: Review DNS Records**
1. Cloudflare will scan your existing DNS records from Hostinger
2. Review the records (you can import them or skip)
3. Click **"Continue"**

#### **Step 5: Get Cloudflare Nameservers**
Cloudflare will show you **2 nameservers** like this:

```
Nameserver 1: adam.ns.cloudflare.com
Nameserver 2: bella.ns.cloudflare.com
```

**📝 IMPORTANT: Copy these nameservers! You'll need them in the next part.**

The actual nameservers will be different - Cloudflare assigns them randomly. They might look like:
- `alexa.ns.cloudflare.com`
- `bob.ns.cloudflare.com`
- `charlie.ns.cloudflare.com`
- `diana.ns.cloudflare.com`
- etc.

---

### **PART 2: Update Nameservers in Hostinger**

#### **Step 1: Login to Hostinger**
1. Go to: https://hpanel.hostinger.com/
2. Login with your Hostinger account credentials

#### **Step 2: Navigate to Domains**
1. In the **hPanel dashboard**, look for **"Domains"** in the left sidebar
2. Click on **"Domains"**

#### **Step 3: Select Your Domain**
1. Find **passionbots.co.in** in your domains list
2. Click on it to open domain management

#### **Step 4: Change Nameservers**
1. Look for **"Nameservers"** or **"DNS/Nameservers"** section
2. Click **"Change Nameservers"** or **"Edit"**
3. Select **"Custom nameservers"** or **"Use custom nameservers"**

#### **Step 5: Enter Cloudflare Nameservers**
1. **Remove** existing Hostinger nameservers (usually 2-4 nameservers)
2. **Add** the 2 Cloudflare nameservers you copied earlier:
   ```
   Nameserver 1: [paste first Cloudflare nameserver]
   Nameserver 2: [paste second Cloudflare nameserver]
   ```
3. Click **"Save"** or **"Change Nameservers"**

#### **Step 6: Confirm Change**
Hostinger may show a warning like:
> "Changing nameservers will affect your domain's DNS settings"

This is normal! Click **"Confirm"** or **"I understand, continue"**

---

### **PART 3: Wait for Propagation**

#### **What Happens Now:**
- Hostinger will update the nameservers (instant on their side)
- DNS propagation across the internet: **5-30 minutes** (can take up to 24 hours)
- You'll receive an **email from Cloudflare** when domain is active
- Domain status in Cloudflare will change from "Pending" to **"Active"**

#### **Check Propagation Status:**
Use this tool to check if nameservers have propagated:
- https://dnschecker.org/#NS/passionbots.co.in

When you see Cloudflare nameservers showing up worldwide, you're ready for the next step!

---

### **PART 4: Connect Domain to Cloudflare Pages**

Once your domain shows as **"Active"** in Cloudflare dashboard:

#### **Option A: Using Automated Script (Recommended)**

Run this command:

```bash
cd /home/user/webapp
./connect-domain.sh
```

#### **Option B: Manual via Cloudflare Dashboard**

1. **Go to Cloudflare Dashboard**: https://dash.cloudflare.com
2. Click **"Workers & Pages"** in left sidebar
3. Find and click **"passionbots-internship"** project
4. Click **"Custom domains"** tab
5. Click **"Set up a custom domain"**
6. Enter: **`passionbots.co.in`**
7. Click **"Continue"**
8. Cloudflare will automatically:
   - Create DNS records
   - Provision SSL certificate
   - Connect domain to your Pages project

---

### **PART 5: Add DNS Records**

After connecting domain to Pages, verify/add these DNS records:

1. **Go to Cloudflare Dashboard** → Select **passionbots.co.in**
2. Click **"DNS"** → **"Records"**
3. You should see these records (if not, add them):

**Record 1 - Root Domain:**
- **Type:** CNAME
- **Name:** `@` (or root)
- **Target:** `passionbots-internship.pages.dev`
- **Proxy status:** ✅ Proxied (Orange cloud)
- **TTL:** Auto

**Record 2 - WWW Subdomain:**
- **Type:** CNAME
- **Name:** `www`
- **Target:** `passionbots-internship.pages.dev`
- **Proxy status:** ✅ Proxied (Orange cloud)
- **TTL:** Auto

---

### **PART 6: Wait for SSL Certificate**

- **Time:** 2-10 minutes
- **What happens:** Cloudflare automatically provisions a free SSL certificate
- **Check status:** Workers & Pages → passionbots-internship → Custom domains
- **When ready:** Certificate status shows **"Active"**

---

### **PART 7: Test Your Domain**

Once SSL is active, test your domain:

**In Browser:**
- https://passionbots.co.in
- https://www.passionbots.co.in
- https://passionbots.co.in/checkout
- https://passionbots.co.in/gallery
- https://passionbots.co.in/admin

**Command Line:**
```bash
# Test main domain
curl -I https://passionbots.co.in

# Test www subdomain  
curl -I https://www.passionbots.co.in

# Check SSL certificate
curl -vI https://passionbots.co.in 2>&1 | grep "SSL certificate"
```

---

## 📸 **Visual Guide: Hostinger Nameserver Change**

### **What to Look For in Hostinger:**

When you're in hPanel.hostinger.com:

1. **Sidebar:** Domains
2. **Domains List:** passionbots.co.in
3. **Domain Management Page:**
   - Look for section labeled "Nameservers" or "DNS"
   - Current nameservers might show:
     ```
     ns1.dns-parking.com
     ns2.dns-parking.com
     ```
     OR
     ```
     ns1.hostinger.com
     ns2.hostinger.com
     ```
4. **Click "Change" or "Edit"**
5. **Select "Custom nameservers"**
6. **Replace with Cloudflare's nameservers**

---

## ⏱️ **Complete Timeline**

| Step | Time Required | Status |
|------|---------------|--------|
| Add domain to Cloudflare | 5 minutes | Manual |
| Get Cloudflare nameservers | Instant | Automatic |
| Update nameservers in Hostinger | 2 minutes | Manual |
| Nameserver propagation | 5-30 minutes | Automatic |
| Cloudflare activation | Wait for email | Automatic |
| Connect to Pages project | 2 minutes | Manual/Script |
| Add DNS records | 2 minutes | Manual/Auto |
| SSL certificate provisioning | 2-10 minutes | Automatic |
| DNS propagation | 1-5 minutes | Automatic |
| **TOTAL TIME** | **20-60 minutes** | - |

---

## 🎯 **Current Hostinger Nameservers (Probably)**

Your domain is likely using one of these Hostinger nameserver configurations:

**Option 1 - DNS Parking:**
```
ns1.dns-parking.com
ns2.dns-parking.com
```

**Option 2 - Hostinger DNS:**
```
ns1.hostinger.com
ns2.hostinger.com
```

**Option 3 - Hostinger Regional:**
```
ns1.hostinger.in
ns2.hostinger.in
```

You'll replace these with Cloudflare's nameservers.

---

## 🔧 **Troubleshooting**

### **Issue: Can't find Nameservers option in Hostinger**

**Solution:**
1. In hPanel, click on your domain **passionbots.co.in**
2. Look for these tabs/sections:
   - **"DNS / Nameservers"**
   - **"Advanced"** → **"Nameservers"**
   - **"Manage"** → **"Nameservers"**
3. If still can't find, contact Hostinger support chat (they're very helpful!)

### **Issue: Hostinger says nameservers are locked**

**Solution:**
1. Check if domain is in "Transfer Lock" mode
2. Unlock the domain in domain management
3. Try changing nameservers again

### **Issue: Cloudflare says domain already exists**

**Solution:**
- Domain might already be in another Cloudflare account
- Contact Cloudflare support to transfer domain to your account

### **Issue: SSL certificate pending for long time**

**Solution:**
1. Ensure DNS records are correct
2. Ensure Proxy is ON (Orange cloud)
3. Wait up to 24 hours for first-time SSL
4. Check Cloudflare status page: https://www.cloudflarestatus.com

### **Issue: 522 or 525 errors**

**Solution:**
- Wait 5-10 minutes for DNS to fully propagate
- Clear browser cache
- Try in incognito/private browsing mode
- Verify CNAME target is correct: `passionbots-internship.pages.dev`

---

## 📞 **Support Contacts**

### **Hostinger Support:**
- **Live Chat:** Available in hPanel (bottom right corner)
- **Email:** support@hostinger.com
- **Help Center:** https://support.hostinger.com

### **Cloudflare Support:**
- **Dashboard:** https://dash.cloudflare.com
- **Community:** https://community.cloudflare.com
- **Support:** https://support.cloudflare.com

---

## ✅ **Verification Checklist**

Use this checklist to track your progress:

- [ ] Logged into Cloudflare dashboard
- [ ] Clicked "Add a Site"
- [ ] Added passionbots.co.in
- [ ] Selected Free plan
- [ ] Copied 2 Cloudflare nameservers
- [ ] Logged into Hostinger hPanel
- [ ] Found domain: passionbots.co.in
- [ ] Found Nameservers section
- [ ] Changed to Custom nameservers
- [ ] Entered 2 Cloudflare nameservers
- [ ] Saved nameserver changes
- [ ] Waited for propagation (checked dnschecker.org)
- [ ] Domain shows "Active" in Cloudflare
- [ ] Received Cloudflare activation email
- [ ] Connected domain to Pages project
- [ ] Verified DNS CNAME records
- [ ] SSL certificate shows "Active"
- [ ] Tested https://passionbots.co.in
- [ ] Tested https://www.passionbots.co.in
- [ ] All pages working correctly
- [ ] Shopping cart working
- [ ] Checkout page loading
- [ ] Gallery page accessible
- [ ] Admin dashboard accessible
- [ ] No SSL warnings in browser
- [ ] Mobile site working

---

## 🎊 **After Everything is Working**

Once your domain is live at https://passionbots.co.in:

### **1. Update Internal Links (Optional)**
If you have any hardcoded URLs, update them to use the new domain.

### **2. Set Up Redirects (Optional)**
Make www redirect to non-www (or vice versa) in Cloudflare:
- Dashboard → passionbots.co.in → Rules → Redirect Rules

### **3. Update Business Materials**
- Social media profiles
- Email signatures
- Business cards
- Marketing materials
- WhatsApp messages

### **4. Set Up Email (Optional)**
If you want email@passionbots.co.in:
1. Keep Hostinger email service (if you have it)
2. Or use Google Workspace / Microsoft 365
3. Or use Cloudflare Email Routing (free forwarding)

### **5. Monitor Performance**
- **Cloudflare Analytics:** Dashboard → passionbots.co.in → Analytics
- **Your Admin Dashboard:** https://passionbots.co.in/admin/analytics

---

## 🚀 **Expected Final Result**

After completing all steps, you'll have:

✅ **https://passionbots.co.in** (your main domain)  
✅ **https://www.passionbots.co.in** (www subdomain)  
✅ **Free SSL certificate** (automatic HTTPS)  
✅ **Global CDN** (fast loading worldwide)  
✅ **DDoS protection** (security)  
✅ **Cloudflare analytics** (visitor insights)  
✅ **Shopping cart** working with 15% discount  
✅ **Razorpay payments** fully functional  
✅ **All course pages** accessible  
✅ **Admin dashboards** secure and working  

---

## 📧 **Need More Help?**

**If you get stuck at any step:**

1. **Check the main guide:** `DOMAIN_SETUP_GUIDE.md`
2. **Use Hostinger live chat** - They're very responsive!
3. **Check Cloudflare community** - Helpful forums
4. **Contact me with specific error messages**

---

## 🎯 **Quick Start Summary**

**TL;DR - Just do these 5 things:**

1. **Cloudflare:** Add passionbots.co.in → Copy 2 nameservers
2. **Hostinger:** Change nameservers → Paste Cloudflare nameservers
3. **Wait:** 5-30 minutes → Check email from Cloudflare
4. **Cloudflare:** Connect domain to passionbots-internship project
5. **Test:** Visit https://passionbots.co.in → Celebrate! 🎉

---

**Good luck! Your site will be live on your custom domain very soon!** 🚀
