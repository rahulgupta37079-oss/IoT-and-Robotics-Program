# GitHub Deployment Instructions

## Quick Setup

### 1. Create GitHub Repository
```bash
# On your local machine or GitHub website
# Create a new repository named: passionbots-internship
```

### 2. Clone This Project
Download the project files or use git to clone from sandbox.

### 3. Initialize and Push
```bash
cd passionbots-internship

# If not already initialized
git init

# Add remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/passionbots-internship.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Repository Settings
- Set repository to Public (for Netlify free tier)
- Add description: "PassionBots IoT & Robotics Internship Landing Page"
- Add topics: passionbots, iot, robotics, internship, landing-page

## Files Already Committed
All files are committed and ready to push:
- ✅ 9 commits in history
- ✅ All features implemented
- ✅ Optimized animations
- ✅ Pricing section included
- ✅ Contact information updated

## What's Included
- Source code (src/)
- Public assets (public/)
- Configuration files
- Netlify configuration (netlify.toml)
- README.md with full documentation

## After Pushing to GitHub
Proceed to Netlify deployment (see NETLIFY_DEPLOYMENT.md)
