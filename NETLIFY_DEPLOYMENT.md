# Netlify Deployment Guide

## 🚀 Three Ways to Deploy

---

## Method 1: GitHub Integration (RECOMMENDED)

### Prerequisites
✅ Code pushed to GitHub repository

### Steps
1. Go to https://app.netlify.com
2. Sign in with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Choose **GitHub** as the provider
5. Authorize Netlify to access your repositories
6. Select **passionbots-internship** repository
7. Configure build settings:
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18.0.0 (auto-detected)
8. Click **"Deploy site"**

### Result
- ✅ Automatic deployments on every push
- ✅ Deploy previews for pull requests
- ✅ Custom domain support
- ✅ Free SSL certificate

---

## Method 2: Netlify CLI (FAST)

### Prerequisites
✅ Node.js installed locally
✅ Built dist/ folder

### Steps
```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Navigate to project
cd /path/to/passionbots-internship

# Build the project
npm run build

# Deploy to production
netlify deploy --prod

# Follow the prompts:
# - Create a new site (or link existing)
# - Choose your team
# - Publish directory: dist
```

### Quick Deploy Command
```bash
netlify deploy --prod --dir=dist
```

---

## Method 3: Drag & Drop (EASIEST)

### Prerequisites
✅ Built dist/ folder

### Steps
1. Build the project:
   ```bash
   npm run build
   ```

2. Zip the `dist/` folder:
   ```bash
   cd dist
   zip -r passionbots-dist.zip .
   cd ..
   ```

3. Go to https://app.netlify.com/drop
4. Drag the **dist/** folder (or zip file) to the upload area
5. Wait for deployment to complete
6. Get your site URL (e.g., `https://random-name-123.netlify.app`)

### Result
- ✅ Instant deployment
- ❌ No auto-updates (manual redeploy needed)
- ✅ Good for testing

---

## Configuration Details

### Netlify Configuration File
✅ `netlify.toml` already created and configured:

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

### Build Settings
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 18.0.0
- **Package Manager**: npm

---

## Post-Deployment Setup

### 1. Custom Domain (Optional)
```bash
# Add custom domain
netlify domains:add yourdomain.com

# Or in Netlify Dashboard:
# Site settings → Domain management → Add custom domain
```

### 2. Environment Variables (If Needed)
```bash
# Set environment variable
netlify env:set API_KEY your-api-key-here

# Or in Netlify Dashboard:
# Site settings → Environment variables → Add variable
```

### 3. Contact Forms (If Added Later)
Netlify automatically handles forms with `netlify` attribute:
```html
<form name="contact" method="POST" data-netlify="true">
  <!-- form fields -->
</form>
```

---

## Netlify Features You Get

✅ **Continuous Deployment** - Auto-deploy on git push
✅ **Deploy Previews** - Test before merging PRs
✅ **Instant Rollbacks** - One-click revert to previous deploy
✅ **Free SSL/HTTPS** - Automatic HTTPS certificate
✅ **CDN Distribution** - Fast global delivery
✅ **Form Handling** - Built-in form submissions
✅ **Serverless Functions** - Add backend functionality
✅ **Analytics** - Built-in visitor analytics
✅ **Split Testing** - A/B test deployments

---

## Troubleshooting

### Build Fails
```bash
# Check Node version
node --version  # Should be 18+

# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Site Not Loading
1. Check build logs in Netlify dashboard
2. Verify `dist/` folder contains `index.html` and `_worker.js`
3. Check redirects in `netlify.toml`

### 404 on Refresh
This is normal for SPAs. The redirect rule in `netlify.toml` handles this:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Expected Results

### Production URL
You'll get a URL like:
- `https://passionbots-internship.netlify.app` (custom name)
- `https://eloquent-curie-a1b2c3.netlify.app` (random name)

### Build Time
- First build: ~2-3 minutes
- Subsequent builds: ~1-2 minutes

### Deploy Time
- Total deployment: ~3-5 minutes
- CDN propagation: Instant

---

## Monitoring & Analytics

### Netlify Dashboard
- Build status and logs
- Deploy history
- Traffic analytics
- Form submissions
- Function logs

### URLs to Check
- Production: `https://your-site.netlify.app`
- Deploy logs: `https://app.netlify.com/sites/your-site/deploys`
- Settings: `https://app.netlify.com/sites/your-site/settings`

---

## Cost
✅ **FREE TIER** includes:
- Unlimited sites
- 100 GB bandwidth/month
- 300 build minutes/month
- Automatic HTTPS
- Deploy previews
- Form handling (100 submissions/month)

💰 **Pro Plan** ($19/month):
- More bandwidth
- More build minutes
- Priority support

---

## Next Steps After Deployment

1. ✅ Test all pages and features
2. ✅ Test on mobile devices
3. ✅ Check all links (WhatsApp, email, phone)
4. ✅ Test pricing section CTAs
5. ✅ Verify contact information
6. ✅ Set up custom domain (optional)
7. ✅ Enable Netlify Analytics (optional)
8. ✅ Add to Google Search Console
9. ✅ Share with team/students

---

## Support Resources

- **Netlify Docs**: https://docs.netlify.com
- **Netlify Community**: https://answers.netlify.com
- **Status Page**: https://www.netlifystatus.com

---

## Quick Reference

```bash
# Build locally
npm run build

# Deploy with CLI
netlify deploy --prod

# Check deploy status
netlify status

# Open site in browser
netlify open:site

# Open admin dashboard
netlify open:admin
```

---

🎉 **Your PassionBots site is ready to deploy to Netlify!**
