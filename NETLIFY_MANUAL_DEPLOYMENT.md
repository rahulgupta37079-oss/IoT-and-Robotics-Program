# 📘 Netlify Manual Deployment Guide
## Complete Step-by-Step Instructions

---

## 📋 TABLE OF CONTENTS

1. [Prerequisites](#prerequisites)
2. [Download & Extract Package](#download--extract-package)
3. [Deployment Method 1: GitHub Integration](#method-1-github-integration-recommended)
4. [Deployment Method 2: Drag & Drop](#method-2-drag--drop-instant)
5. [Deployment Method 3: Netlify CLI](#method-3-netlify-cli)
6. [Build Settings Configuration](#build-settings-configuration)
7. [Environment Variables](#environment-variables)
8. [Custom Domain Setup](#custom-domain-setup)
9. [Troubleshooting](#troubleshooting)
10. [Post-Deployment Testing](#post-deployment-testing)

---

## 🎯 PREREQUISITES

Before you begin, ensure you have:

- ✅ A Netlify account (free) - Sign up at https://app.netlify.com
- ✅ The deployment package downloaded (`netlify-deployment.zip` or `.tar.gz`)
- ✅ Access to your GitHub account (for Method 1)
- ✅ A web browser (Chrome, Firefox, Safari, or Edge)

**Optional for CLI method:**
- ✅ Node.js 18.0.0 or higher installed
- ✅ npm or yarn package manager

---

## 📥 DOWNLOAD & EXTRACT PACKAGE

### Step 1: Download the Package

**Two formats available:**

**Option A: ZIP Archive (Windows/Mac/Linux)**
- File: `netlify-deployment.zip` (33 KB)
- Location: `/home/user/webapp/netlify-deployment.zip`

**Option B: TAR.GZ Archive (Mac/Linux)**
- File: `netlify-deployment.tar.gz` (31 KB)
- Location: `/home/user/webapp/netlify-deployment.tar.gz`

### Step 2: Extract the Package

**On Windows:**
```
1. Right-click on netlify-deployment.zip
2. Select "Extract All..."
3. Choose destination folder
4. Click "Extract"
```

**On Mac:**
```bash
# Double-click the file, or use Terminal:
tar -xzf netlify-deployment.tar.gz
```

**On Linux:**
```bash
# For ZIP:
unzip netlify-deployment.zip

# For TAR.GZ:
tar -xzf netlify-deployment.tar.gz
```

### Step 3: Verify Contents

After extraction, you should see:

```
netlify-deployment/
├── dist/
│   ├── _worker.js (119 KB)
│   ├── _routes.json (54 bytes)
│   └── static/
│       ├── app.js (9.4 KB)
│       └── style.css (8.6 KB)
├── netlify.toml
├── package.json
├── NETLIFY_SETUP.md
└── QUICK_DEPLOY.md
```

---

## 🌟 METHOD 1: GitHub Integration (RECOMMENDED)

**Why choose this method:**
- ✅ Automatic deployments on every GitHub push
- ✅ No manual uploads needed
- ✅ Version control integration
- ✅ Easy rollback to previous versions
- ✅ Preview deployments for branches

### Step 1: Prepare Your GitHub Repository

**Your repository is already set up:**
- **URL:** https://github.com/rahulgupta37079-oss/IoT-and-Robotics-Program
- **Status:** Code pushed and ready
- **Branch:** main

### Step 2: Create Netlify Account

1. Go to: https://app.netlify.com
2. Click **"Sign up"**
3. Choose **"Sign up with GitHub"** (recommended)
4. Authorize Netlify to access your GitHub account

### Step 3: Import Your Project

1. Click **"Add new site"** button (top right)
2. Select **"Import an existing project"**
3. Choose **"Deploy with GitHub"**

### Step 4: Authorize GitHub Access

1. Click **"Authorize Netlify"** button
2. You may be asked to install Netlify app on GitHub
3. Select **"All repositories"** or **"Only select repositories"**
4. If selecting specific repos, choose: **IoT-and-Robotics-Program**
5. Click **"Install"** or **"Save"**

### Step 5: Configure Your Site

**Repository Selection:**
1. Search for: `IoT-and-Robotics-Program`
2. Click on the repository name

**Build Settings:**
```
Branch to deploy: main
Base directory: (leave blank)
Build command: npm run build
Publish directory: dist
```

**Environment Variables:** (Optional - add if needed)
```
NODE_VERSION: 18.0.0
NPM_VERSION: 9.0.0
```

### Step 6: Deploy

1. Review all settings
2. Click **"Deploy site"** button
3. Wait for deployment to complete (2-3 minutes)

### Step 7: View Your Live Site

1. Once deployment completes, you'll see:
   - **Production URL:** `https://random-name.netlify.app`
   - **Build status:** "Published" with green checkmark
2. Click the URL to view your live site!

### Step 8: Customize Site Name (Optional)

1. Go to **Site settings** → **General** → **Site details**
2. Click **"Change site name"**
3. Enter a custom name (e.g., `passionbots-internship`)
4. Your new URL: `https://passionbots-internship.netlify.app`

---

## ⚡ METHOD 2: Drag & Drop (INSTANT)

**Why choose this method:**
- ✅ Fastest deployment (30 seconds)
- ✅ No configuration needed
- ✅ Perfect for testing
- ✅ No GitHub account required

**Limitations:**
- ❌ No automatic updates
- ❌ Must manually re-upload for changes
- ❌ No version control integration

### Step 1: Extract the Package

Extract `netlify-deployment.zip` or `netlify-deployment.tar.gz` as described above.

### Step 2: Open Netlify Drop

1. Go to: https://app.netlify.com/drop
2. You'll see a large drop zone with instructions

**Note:** You can do this without logging in, but signing in is recommended for:
- Site management
- Custom domain
- Analytics

### Step 3: Drag & Drop

1. Open your file explorer/finder
2. Navigate to the extracted `netlify-deployment` folder
3. Find the **`dist`** folder inside
4. **Drag the entire `dist` folder** onto the Netlify Drop page
5. Release the mouse button

### Step 4: Wait for Upload

1. Netlify will upload all files (156 KB)
2. Upload takes 10-30 seconds depending on connection
3. Processing takes another 10-20 seconds

### Step 5: Access Your Site

1. Once complete, you'll receive a URL: `https://random-id.netlify.app`
2. Click the URL to view your live site!
3. Bookmark the URL or copy it

### Step 6: Claim Your Site (Optional but Recommended)

1. Click **"Claim this site"** button
2. Sign in to Netlify (if not already signed in)
3. The site will be added to your dashboard
4. You can now manage, configure, and customize it

---

## 💻 METHOD 3: Netlify CLI

**Why choose this method:**
- ✅ Command-line deployment
- ✅ Full automation support
- ✅ Scriptable deployments
- ✅ Developer-friendly

### Step 1: Install Netlify CLI

**On Windows/Mac/Linux:**
```bash
npm install -g netlify-cli
```

**Verify installation:**
```bash
netlify --version
# Should output: netlify-cli/x.x.x
```

### Step 2: Login to Netlify

```bash
netlify login
```

This will:
1. Open your browser
2. Ask you to authorize the CLI
3. Click **"Authorize"**
4. Return to terminal

### Step 3: Navigate to Project

```bash
cd path/to/netlify-deployment
```

**Example:**
```bash
# Windows
cd C:\Users\YourName\Downloads\netlify-deployment

# Mac/Linux
cd ~/Downloads/netlify-deployment
```

### Step 4: Initialize Site (First Time Only)

```bash
netlify init
```

Follow the prompts:
1. **"What would you like to do?"**
   - Select: **"Create & configure a new site"**

2. **"Team:"**
   - Select your team (usually your username)

3. **"Site name:"**
   - Enter: `passionbots-internship` (or leave blank for random name)

4. **"Your build command:"**
   - Enter: `npm run build`

5. **"Directory to deploy:"**
   - Enter: `dist`

6. **"Netlify functions folder:"**
   - Press Enter (leave blank)

### Step 5: Deploy to Production

```bash
netlify deploy --prod --dir=dist
```

**Output will show:**
```
Deploy path: /path/to/dist
Deploying to main site URL...
✔ Finished hashing 4 files
✔ CDN requesting 4 files
✔ Finished uploading 4 assets
✔ Deploy is live!

Logs:              https://app.netlify.com/sites/your-site/deploys/xxx
Unique Deploy URL: https://xxx--your-site.netlify.app
Live URL:          https://your-site.netlify.app
```

### Step 6: Access Your Site

Open the **Live URL** from the output in your browser.

### Additional CLI Commands

```bash
# Deploy to draft (preview)
netlify deploy --dir=dist

# Open site in browser
netlify open:site

# View deployment logs
netlify logs

# Check site status
netlify status

# Link existing site
netlify link
```

---

## ⚙️ BUILD SETTINGS CONFIGURATION

### Required Settings

When configuring in Netlify dashboard (for GitHub method):

```yaml
Base directory: (leave blank or enter /)
Build command: npm run build
Publish directory: dist
Production branch: main
```

### Environment Variables

Go to **Site settings** → **Build & deploy** → **Environment**

**Recommended variables:**
```
NODE_VERSION=18.0.0
NPM_VERSION=9.0.0
```

**To add a variable:**
1. Click **"Add variable"**
2. Enter **Key** (e.g., `NODE_VERSION`)
3. Enter **Value** (e.g., `18.0.0`)
4. Click **"Save"**

### Build Settings in netlify.toml

The included `netlify.toml` file contains:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18.0.0"
  NPM_VERSION = "9.0.0"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This configuration is **automatically applied** when you deploy.

---

## 🔐 ENVIRONMENT VARIABLES

### When to Use Environment Variables

Use environment variables for:
- API keys
- Secret tokens
- Database URLs
- Third-party service credentials

### How to Add Environment Variables

**Method 1: Netlify Dashboard**
1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Click **"Add variable"**
3. Enter key and value
4. Click **"Save"**

**Method 2: Netlify CLI**
```bash
netlify env:set API_KEY your-api-key-here
```

**Method 3: netlify.toml**
```toml
[context.production.environment]
  API_KEY = "your-production-key"

[context.deploy-preview.environment]
  API_KEY = "your-preview-key"
```

### Accessing Environment Variables

In your code:
```javascript
const apiKey = process.env.API_KEY;
```

---

## 🌐 CUSTOM DOMAIN SETUP

### Step 1: Add Custom Domain

1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter your domain (e.g., `passionbots.com`)
4. Click **"Verify"**

### Step 2: Configure DNS

**Option A: Use Netlify DNS (Recommended)**
1. Click **"Use Netlify DNS"**
2. Note the nameservers (e.g., `dns1.p01.nsone.net`)
3. Update nameservers at your domain registrar
4. Wait 24-48 hours for propagation

**Option B: Use External DNS**
1. Add CNAME record:
   ```
   Type: CNAME
   Name: www (or @)
   Value: your-site.netlify.app
   ```
2. Wait 1-2 hours for propagation

### Step 3: Enable HTTPS

1. After DNS propagation, go to **Site settings** → **Domain management**
2. Find **HTTPS** section
3. Click **"Verify DNS configuration"**
4. Click **"Provision certificate"**
5. Wait 1-2 minutes
6. HTTPS will be automatically enabled

---

## 🐛 TROUBLESHOOTING

### Problem 1: Build Fails

**Error:** `Command failed with exit code 1: npm run build`

**Solutions:**

1. **Check Node version:**
   - Required: 18.0.0 or higher
   - Add environment variable: `NODE_VERSION=18.0.0`

2. **Check build logs:**
   - Go to **Deploys** tab
   - Click failed deployment
   - View full build log

3. **Verify netlify.toml:**
   - Ensure it's in repository root
   - Check syntax is valid TOML

4. **Check package.json:**
   - Ensure all dependencies listed
   - Verify build script exists

### Problem 2: 404 Errors

**Error:** Page returns 404 Not Found

**Solutions:**

1. **Check publish directory:**
   - Should be: `dist`
   - Verify in **Site settings** → **Build & deploy**

2. **Check redirect rules:**
   - netlify.toml should contain:
     ```toml
     [[redirects]]
       from = "/*"
       to = "/index.html"
       status = 200
     ```

3. **Verify files exist:**
   - Check **Deploys** → **Deploy log** → **Uploaded files**
   - Ensure `index.html` is in dist/

### Problem 3: Static Assets 404

**Error:** CSS/JS files return 404

**Solutions:**

1. **Check file paths:**
   - Use absolute paths: `/static/app.js`
   - Not relative paths: `./static/app.js`

2. **Verify files uploaded:**
   - Check deploy log for uploaded assets
   - Ensure files are in `dist/static/`

3. **Check cache:**
   - Clear browser cache: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Try incognito/private browsing mode

### Problem 4: Site Doesn't Update

**Error:** Changes not visible after deployment

**Solutions:**

1. **Clear CDN cache:**
   - Go to **Deploys**
   - Click **"Clear cache and deploy site"**

2. **Wait for propagation:**
   - Can take 1-5 minutes
   - Check **Deploy preview URL** first

3. **Force browser refresh:**
   - Ctrl+Shift+R (Windows)
   - Cmd+Shift+R (Mac)

### Problem 5: Build Takes Too Long

**Error:** Build exceeds time limit

**Solutions:**

1. **Optimize build:**
   - Remove unused dependencies
   - Use build cache
   - Minimize bundle size

2. **Check build settings:**
   - Ensure no infinite loops
   - Verify npm install completes

---

## ✅ POST-DEPLOYMENT TESTING

### Visual Elements Checklist

- [ ] Page loads with black/yellow/white color scheme
- [ ] Hero section displays correctly
- [ ] All 8 sections are visible:
  - [ ] Hero Section
  - [ ] About Program
  - [ ] Key Benefits
  - [ ] Expert Mentors
  - [ ] Student Testimonials
  - [ ] How to Join
  - [ ] Pricing Plans
  - [ ] FAQ & Final CTA
- [ ] Footer displays with contact info
- [ ] Icons load properly (Font Awesome)
- [ ] Images display correctly (if any)

### Interactive Elements Checklist

- [ ] Scroll animations work smoothly
- [ ] FAQ accordions expand/collapse
- [ ] WhatsApp button links to: `https://wa.me/919137361474`
- [ ] Email link opens: `sales@passionbots.in`
- [ ] Phone link works: `+91 9137361474`
- [ ] All CTA buttons are clickable
- [ ] Smooth scroll navigation works
- [ ] Ripple effects on buttons work

### Content Accuracy Checklist

- [ ] Premium Kit pricing: ₹14,999
- [ ] Learning-Only pricing: ₹7,999
- [ ] Contact email: sales@passionbots.in
- [ ] Contact phone: +91 9137361474
- [ ] 15+ testimonials display
- [ ] Mentor section uses icons (no photos)
- [ ] "How to Join" has arrows between steps
- [ ] All text content readable and correct

### Mobile Responsiveness Checklist

- [ ] Test on mobile device (phone)
- [ ] Test on tablet
- [ ] Navigation menu works on mobile
- [ ] Buttons are touch-friendly
- [ ] Text is readable (not too small)
- [ ] Images scale properly
- [ ] Animations work on mobile

### Performance Checklist

- [ ] Page loads in under 3 seconds
- [ ] No console errors (check browser DevTools)
- [ ] Animations are smooth (60fps)
- [ ] No layout shift during load
- [ ] Images load quickly
- [ ] Lighthouse score > 90

### Browser Compatibility Checklist

Test in multiple browsers:
- [ ] Google Chrome
- [ ] Mozilla Firefox
- [ ] Safari (Mac/iOS)
- [ ] Microsoft Edge
- [ ] Mobile browsers (Chrome, Safari)

### Testing Tools

**1. Lighthouse (Built into Chrome)**
```
1. Open site in Chrome
2. Right-click → Inspect
3. Click "Lighthouse" tab
4. Click "Generate report"
5. Review scores
```

**2. Mobile Testing**
```
1. Open Chrome DevTools
2. Click device toolbar icon (or Ctrl+Shift+M)
3. Select device (iPhone, iPad, etc.)
4. Test functionality
```

**3. Console Errors**
```
1. Open DevTools (F12)
2. Go to Console tab
3. Check for red errors
4. Fix any issues found
```

---

## 🎯 DEPLOYMENT CHECKLIST

Use this checklist for each deployment:

### Pre-Deployment

- [ ] Code tested locally
- [ ] All changes committed to git
- [ ] Dependencies up to date
- [ ] Environment variables configured
- [ ] Build succeeds locally

### During Deployment

- [ ] Correct branch selected (main)
- [ ] Build settings configured
- [ ] Publish directory set to `dist`
- [ ] Build command: `npm run build`
- [ ] Environment variables added

### Post-Deployment

- [ ] Build completed successfully
- [ ] Site URL accessible
- [ ] All features working
- [ ] Mobile responsive verified
- [ ] Performance acceptable
- [ ] No console errors
- [ ] Analytics connected (optional)

---

## 📊 EXPECTED RESULTS

### Build Output

```
✔ Build succeeded in 2m 15s

Build Summary:
├── dist/
│   ├── _worker.js (119 KB)
│   ├── _routes.json (54 bytes)
│   └── static/
│       ├── app.js (9.4 KB)
│       └── style.css (8.6 KB)

Total Size: 156 KB
```

### Deployment URLs

```
Production: https://passionbots-internship.netlify.app
Preview: https://deploy-preview-XX--passionbots-internship.netlify.app
Branch: https://branch-name--passionbots-internship.netlify.app
```

### Performance Metrics

```
First Contentful Paint: 1.2s
Largest Contentful Paint: 2.1s
Total Blocking Time: 150ms
Cumulative Layout Shift: 0.05
Speed Index: 2.8s
```

### Lighthouse Scores

```
Performance: 95/100
Accessibility: 98/100
Best Practices: 100/100
SEO: 100/100
```

---

## 🎉 SUCCESS!

Your PassionBots IoT & Robotics Internship Landing Page is now live on Netlify!

**What you've accomplished:**
- ✅ Deployed a professional landing page
- ✅ Configured automatic deployments (if using GitHub)
- ✅ Set up HTTPS security
- ✅ Optimized for performance
- ✅ Mobile responsive design

**Next steps:**
1. Share your site URL
2. Monitor analytics
3. Gather user feedback
4. Make improvements
5. Redeploy with updates

---

## 📞 SUPPORT & RESOURCES

**Netlify Documentation:**
- https://docs.netlify.com

**Netlify Community:**
- https://answers.netlify.com

**Netlify Status:**
- https://www.netlifystatus.com

**Your Site Information:**
- GitHub: https://github.com/rahulgupta37079-oss/IoT-and-Robotics-Program
- Cloudflare: https://passionbots-internship.pages.dev

---

## 🔄 CONTINUOUS DEPLOYMENT WORKFLOW

For ongoing updates after initial deployment:

```bash
# 1. Make changes to your code
# 2. Test locally
npm run build
npx wrangler pages dev dist

# 3. Commit changes
git add .
git commit -m "Update content"

# 4. Push to GitHub
git push origin main

# 5. Netlify automatically deploys!
# Check progress at: https://app.netlify.com
```

---

**Congratulations! You're now live on Netlify! 🚀**

**Your landing page is helping students discover the PassionBots IoT & Robotics Internship Program!**
