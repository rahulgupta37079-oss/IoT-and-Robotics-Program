# 🌐 Domain Connection Guide - passionbots.co.in

## Complete Guide to Connect Your Custom Domain to Cloudflare Pages

---

## 📋 **Prerequisites**

- ✅ Domain registered: `passionbots.co.in`
- ✅ Access to domain registrar (where you bought the domain)
- ✅ Cloudflare account (logged in as rahulgupta37079@gmail.com)
- ✅ Cloudflare API Token configured

---

## 🚀 **Step-by-Step Instructions**

### **Step 1: Add Domain to Cloudflare** (Required First!)

Your domain `passionbots.co.in` is **NOT yet in your Cloudflare account**. You must add it first:

1. **Go to Cloudflare Dashboard**
   - Visit: https://dash.cloudflare.com
   - Login with: rahulgupta37079@gmail.com

2. **Add Site**
   - Click **"Add a Site"** button (top right)
   - Enter domain: **`passionbots.co.in`**
   - Click **"Add site"**

3. **Select Plan**
   - Choose **"Free"** plan (recommended)
   - Click **"Continue"**

4. **DNS Records Scan**
   - Cloudflare will scan existing DNS records
   - Review and import records (if any)
   - Click **"Continue"**

5. **Update Nameservers**
   - Cloudflare will show you 2 nameservers, like:
     ```
     adam.ns.cloudflare.com
     bella.ns.cloudflare.com
     ```
   - **IMPORTANT:** Copy these nameservers!

6. **Update at Domain Registrar**
   - Login to where you bought `passionbots.co.in` (e.g., GoDaddy, Namecheap, Google Domains, etc.)
   - Find **"Nameservers"** or **"DNS Settings"**
   - Replace existing nameservers with Cloudflare's nameservers
   - Save changes

7. **Wait for Activation**
   - Propagation time: **5-30 minutes** (can take up to 24 hours)
   - You'll receive an email when domain is active
   - Check status in Cloudflare dashboard

---

### **Step 2: Connect Domain to Cloudflare Pages**

Once your domain shows as **"Active"** in Cloudflare dashboard:

#### **Option A: Using Script (Automated)**

Run this command from the project directory:

```bash
cd /home/user/webapp
./connect-domain.sh
```

This will:
- Add `passionbots.co.in` to your Pages project
- Show DNS records you need to add
- Provision SSL certificate automatically

#### **Option B: Manual via API**

```bash
cd /home/user/webapp

# Add custom domain
curl -X POST "https://api.cloudflare.com/client/v4/accounts/1e68c8783130a13e82b2bcc76fa109f1/pages/projects/passionbots-internship/domains" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  -H "Content-Type: application/json" \
  --data '{"name":"passionbots.co.in"}'
```

#### **Option C: Manual via Cloudflare Dashboard**

1. Go to: https://dash.cloudflare.com
2. Click **"Workers & Pages"** in left sidebar
3. Find and click **"passionbots-internship"** project
4. Click **"Custom domains"** tab
5. Click **"Set up a custom domain"**
6. Enter: **`passionbots.co.in`**
7. Click **"Continue"**
8. Follow DNS setup instructions

---

### **Step 3: Add DNS Records**

After connecting domain to Pages, add these DNS records in Cloudflare:

1. **Go to DNS Settings**
   - Dashboard → passionbots.co.in → DNS → Records

2. **Add Root Domain Record**
   - **Type:** CNAME
   - **Name:** `@` (or `passionbots.co.in`)
   - **Target:** `passionbots-internship.pages.dev`
   - **Proxy status:** ✅ Proxied (Orange cloud)
   - **TTL:** Auto
   - Click **"Save"**

3. **Add WWW Subdomain Record**
   - **Type:** CNAME
   - **Name:** `www`
   - **Target:** `passionbots-internship.pages.dev`
   - **Proxy status:** ✅ Proxied (Orange cloud)
   - **TTL:** Auto
   - Click **"Save"**

---

### **Step 4: Wait for SSL Certificate**

- **Time:** 2-10 minutes
- **Status:** Check in Pages → Custom domains
- **When ready:** Certificate status shows "Active"

---

### **Step 5: Verify Domain is Working**

Test your domain:

```bash
# Test main domain
curl -I https://passionbots.co.in

# Test www subdomain
curl -I https://www.passionbots.co.in

# Test specific pages
curl -I https://passionbots.co.in/checkout
curl -I https://passionbots.co.in/gallery
```

Visit in browser:
- https://passionbots.co.in
- https://www.passionbots.co.in
- https://passionbots.co.in/checkout
- https://passionbots.co.in/gallery

---

## 🎯 **Expected DNS Configuration**

After setup, your DNS records should look like this:

| Type | Name | Target | Proxy | TTL |
|------|------|--------|-------|-----|
| CNAME | @ | passionbots-internship.pages.dev | ✅ Proxied | Auto |
| CNAME | www | passionbots-internship.pages.dev | ✅ Proxied | Auto |

---

## 📊 **Current Status**

### ✅ **Already Configured:**
- Cloudflare account active
- Cloudflare API token configured
- Pages project deployed: `passionbots-internship`
- Current URL: https://passionbots-internship.pages.dev

### ⏳ **Pending Actions:**
1. Add `passionbots.co.in` to Cloudflare account (update nameservers)
2. Wait for domain to become "Active"
3. Connect domain to Pages project
4. Add DNS CNAME records
5. Wait for SSL certificate

---

## 🔧 **Troubleshooting**

### **Issue: Domain not in Cloudflare account**
**Solution:** Complete Step 1 first - add domain to Cloudflare and update nameservers at registrar

### **Issue: Nameservers not updating**
**Solution:** 
- Check registrar dashboard for nameserver update confirmation
- Wait 24 hours for full propagation
- Use https://dnschecker.org to check propagation status

### **Issue: SSL certificate pending**
**Solution:**
- Wait 10-15 minutes
- Ensure DNS records are correct
- Ensure Proxy is enabled (Orange cloud)

### **Issue: 522 or 525 errors**
**Solution:**
- Check that CNAME target is correct: `passionbots-internship.pages.dev`
- Ensure Proxy status is ON (Orange cloud)
- Wait a few minutes for DNS propagation

### **Issue: "Domain already in use"**
**Solution:**
- Domain might be connected to another Pages project
- Remove it from other project first
- Or contact Cloudflare support

---

## 📞 **Support Resources**

- **Cloudflare Dashboard:** https://dash.cloudflare.com
- **Cloudflare Support:** https://support.cloudflare.com
- **DNS Checker:** https://dnschecker.org
- **SSL Checker:** https://www.sslshopper.com/ssl-checker.html

---

## 🎊 **After Domain is Live**

Once everything is working:

1. **Update URLs in your site** (if any hardcoded URLs)
2. **Test all pages:**
   - Home: https://passionbots.co.in
   - Checkout: https://passionbots.co.in/checkout
   - Gallery: https://passionbots.co.in/gallery
   - Admin: https://passionbots.co.in/admin
   - Analytics: https://passionbots.co.in/admin/analytics
   - ROS 2: https://passionbots.co.in/ros2-course
   - Drone: https://passionbots.co.in/drone-course

3. **Update README.md** with new domain
4. **Update social media links**
5. **Update business cards/marketing materials**

---

## 📝 **Quick Reference Commands**

```bash
# Check Cloudflare authentication
npx wrangler whoami

# List Pages projects
npx wrangler pages project list

# Connect domain (after adding to Cloudflare)
./connect-domain.sh

# Check DNS propagation
dig passionbots.co.in
dig www.passionbots.co.in

# Test HTTPS
curl -I https://passionbots.co.in
```

---

## ⏱️ **Timeline Estimate**

| Step | Time Required |
|------|---------------|
| Add domain to Cloudflare | 5 minutes |
| Nameserver propagation | 5-30 minutes (up to 24 hours) |
| Connect to Pages | 2 minutes |
| SSL certificate | 2-10 minutes |
| DNS propagation | 1-5 minutes |
| **Total** | **15-50 minutes** |

---

## ✅ **Completion Checklist**

- [ ] Domain added to Cloudflare account
- [ ] Nameservers updated at registrar
- [ ] Domain status shows "Active" in Cloudflare
- [ ] Domain connected to Pages project
- [ ] CNAME records added (@ and www)
- [ ] SSL certificate active
- [ ] https://passionbots.co.in loads correctly
- [ ] https://www.passionbots.co.in loads correctly
- [ ] All pages working (checkout, gallery, admin, etc.)
- [ ] No SSL warnings in browser
- [ ] Mobile responsive working

---

## 🎯 **Final Result**

Once complete, your site will be accessible at:

- ✅ **https://passionbots.co.in** (main domain)
- ✅ **https://www.passionbots.co.in** (www subdomain)
- ✅ **https://passionbots-internship.pages.dev** (still works as fallback)

All with:
- 🔒 Free SSL/TLS certificate
- 🌍 Global CDN (fast worldwide)
- 🛡️ DDoS protection
- 📊 Cloudflare analytics
- ⚡ Edge optimization

---

**Need Help?** Contact Cloudflare support or check the troubleshooting section above.
