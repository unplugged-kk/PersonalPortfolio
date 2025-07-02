# Deploy to GitHub Pages: unplugged-kk.github.io

## 🚀 Ready-to-Deploy Files

Your portfolio has been built and is ready for deployment. Here's what you need to do:

## Step 1: Get the Built Files

The built portfolio is located in the `dist/public/` folder. You need these files:

```
dist/public/
├── index.html           (Main HTML file)
├── assets/
│   ├── index-C0TRIviw.css    (Styles)
│   └── index-Crd2VuBE.js     (JavaScript)
└── images/
    └── README.md        (Photo instructions)
```

## Step 2: Deploy to Your GitHub Repository

### Option A: Direct Upload (Easiest)
1. Go to https://github.com/unplugged-kk/unplugged-kk.github.io
2. Delete all existing files (or backup if needed)
3. Upload these files from `dist/public/`:
   - `index.html`
   - The entire `assets/` folder
   - The entire `images/` folder

### Option B: Git Commands (if you have the repo locally)
```bash
# Clone your repository
git clone https://github.com/unplugged-kk/unplugged-kk.github.io.git
cd unplugged-kk.github.io

# Remove old files (backup first if needed)
rm -rf * 

# Copy new files from this project
cp -r /path/to/this/project/dist/public/* .

# Commit and push
git add .
git commit -m "Deploy new portfolio website"
git push origin main
```

## Step 3: Add Your Profile Photo
1. Add your photo as `images/profile-photo.jpg` in your GitHub repository
2. The website will automatically display it

## Step 4: Test Your Deployment
1. Visit https://unplugged-kk.github.io
2. Check that all sections load properly
3. Test the contact form (it will open your email client)

## 🎯 What's Included in Your Portfolio

- Professional hero section with your intro
- About section highlighting your leadership experience
- Skills organized by technology categories
- Experience timeline from Maersk, Salesforce, and SAP
- Achievements and awards section
- Working contact form
- Dark/light mode toggle
- Fully responsive design
- SEO optimized

## 📱 Contact Form Functionality

The contact form works immediately:
- Collects visitor information
- Opens their email client with pre-filled message
- No server setup required
- Perfect for GitHub Pages

Your portfolio is production-ready and will showcase your 11+ years of DevOps expertise professionally!