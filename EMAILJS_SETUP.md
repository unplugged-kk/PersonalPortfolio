# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to [https://emailjs.com](https://emailjs.com)
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service
1. Go to "Email Services" in your dashboard
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Note down your **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template content:

```
From: {{from_name}} <{{from_email}}>
To: kishore.kumar.behera@protonmail.com
Subject: Portfolio Contact: {{subject}}

Hi Kishore,

You have received a new message from your portfolio website:

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

Best regards,
Portfolio Contact Form
```

4. Save the template and note down your **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Public Key
1. Go to "Account" > "General"
2. Find your **Public Key** (e.g., `user_def456`)

## Step 5: Configure Environment Variables
1. Copy `.env.example` to `.env`
2. Replace the placeholder values with your actual credentials:

```
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_PUBLIC_KEY=user_def456
```

## Step 6: Test the Form
1. Restart your development server
2. Fill out the contact form on your website
3. Check if emails are being sent to your ProtonMail

## Current Fallback Behavior
- If EmailJS is not configured, the form will open the user's email client
- This works perfectly for GitHub Pages deployment
- No backend server required

## Free Tier Limits
- EmailJS free tier: 200 emails/month
- Perfect for portfolio contact forms