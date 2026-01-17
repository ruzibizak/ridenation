# 🌩️ Cloudinary Setup Guide

## 📋 Step-by-Step Setup

### 1. Create Cloudinary Account
1. Go to [Cloudinary.com](https://cloudinary.com)
2. Click **"Sign up for free"**
3. Sign up with Google/GitHub/email
4. Choose **Free plan** (sufficient for our needs)

### 2. Get Your Credentials
1. After signup, go to **Dashboard**
2. Click **"View API Keys"** or check your dashboard
3. You'll need:
   - **Cloud Name** (e.g., `abc123xyz`)
   - **API Key** (e.g., `123456789012345`)
   - **API Secret** (e.g., `AbCdEfGhIjKlMnOpQrStUvWxYz`)

### 3. Set Environment Variables

#### For Local Development:
Create `.env.local` file:
```bash
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# MongoDB (if using)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rideweb
PORT=5000
```

#### For Production (Vercel):
Add these in Vercel Dashboard → Settings → Environment Variables:
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `MONGODB_URI`
- `REACT_APP_API_URL=https://your-backend-name.onrender.com`

#### For Production (Render):
Add these in Render Dashboard → Environment:
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `MONGODB_URI`
- `NODE_ENV=production`

### 4. Free Plan Limits
✅ **25 credits/month** (generous for images/videos)
✅ **25GB storage**
✅ **25GB bandwidth/month**
✅ **All transformations included**

### 5. What Cloudinary Does for Us
- **Automatic image optimization**
- **Video transcoding and streaming**
- **CDN delivery** (fast globally)
- **Automatic backups**
- **No server storage needed**
- **Perfect for production deployment**

### 6. Test Your Setup
1. Start your backend: `node server.js`
2. Start your frontend: `npm start`
3. Login to admin panel
4. Try uploading a car image or video
5. Check if it appears in the gallery

### 7. Folder Structure in Cloudinary
- **Images**: `rideweb/cars/`
- **Videos**: `rideweb/videos/`

## 🎯 Benefits
- ✅ **No local storage issues**
- ✅ **Production-ready file handling**
- ✅ **Automatic optimization**
- ✅ **Global CDN**
- ✅ **Free tier sufficient**

## 🔧 Troubleshooting
- **Upload fails**: Check environment variables
- **403 errors**: Verify API keys are correct
- **Large files**: Check file size limits (free plan has limits)

Ready to go! 🚀
