# GitHub Pages Deployment Guide

## Preparing Your Portfolio for GitHub Pages

### Step 1: Build the Project
```bash
npm run build
```
This creates a `dist` folder with your built website.

### Step 2: GitHub Pages Setup
Since you already have a GitHub Pages repository at `unplugged-kk.github.io`, you have two options:

#### Option A: Replace Current Site (Recommended)
1. Copy all files from the `dist/public` folder
2. Replace the content in your `unplugged-kk.github.io` repository
3. Commit and push changes

#### Option B: Deploy to a Subfolder
1. Create a new branch or folder in your existing repository
2. Copy the built files there
3. Configure GitHub Pages to serve from that location

### Step 3: Add Your Profile Photo
1. Add your photo as `images/profile-photo.jpg` in the built files
2. Or add it to the `client/public/images/` folder before building

### Step 4: Configure EmailJS (Optional)
1. Follow the EmailJS setup guide
2. Add environment variables to your build process
3. Or use the fallback email client method (works without setup)

### Step 5: Test Your Deployment
1. Visit your GitHub Pages URL
2. Test the contact form
3. Verify all sections display correctly

## Current Features Ready for Deployment:
- ✅ Responsive design for all devices
- ✅ Dark/light mode toggle
- ✅ Professional sections (About, Skills, Experience, etc.)
- ✅ Contact form with email fallback
- ✅ SEO optimized
- ✅ Fast loading and optimized

## Files to Update After Deployment:
- Add your profile photo to `/images/profile-photo.jpg`
- Set up EmailJS credentials (optional)
- Update any LinkedIn/GitHub links if needed

Your portfolio is now ready for professional deployment!