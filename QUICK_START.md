# Quick Start Guide

Get your Digital Store up and running in 5 minutes!

## Prerequisites

✅ Node.js v18+ installed  
✅ MongoDB running (local or Atlas account)  
✅ Cloudinary account created  

## Step 1: Clone & Install (2 minutes)

```bash
# Clone the repository
git clone https://github.com/mr-bilal-0/digital-store.git
cd digital-store

# Install all dependencies
npm run install-all
```

## Step 2: Configure Environment (2 minutes)

### Root `.env` file:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/digital-store
JWT_SECRET=your_super_secret_key_change_this_in_production
CLOUDINARY_CLOUD_NAME=your_cloud_name_from_cloudinary
CLOUDINARY_API_KEY=your_api_key_from_cloudinary
CLOUDINARY_API_SECRET=your_api_secret_from_cloudinary
```

### Client `.env` file:
```bash
# Create client/.env
echo "VITE_API_URL=http://localhost:5000/api" > client/.env
```

## Step 3: Create Admin Account (30 seconds)

```bash
npm run create-admin
```

**Default Credentials** (change after first login):
- Username: `admin`
- Password: `admin123`

## Step 4: Start Development (30 seconds)

```bash
npm run dev
```

## Step 5: Access Application (now!)

🌐 **Frontend**: http://localhost:5173  
🔧 **Backend API**: http://localhost:5000  
👤 **Admin Panel**: http://localhost:5173/admin/login  

---

## First Steps After Login

1. ✏️ **Change Password**: Go to Settings → Update password
2. 📞 **Set WhatsApp Number**: Update your contact number in Settings
3. 📦 **Add First Product**: Dashboard → Add New Product
4. ⭐ **Mark as Featured**: Edit product → Check "Featured" box
5. 🎉 **View on Homepage**: Visit http://localhost:5173

---

## Common Commands

```bash
# Development
npm run dev              # Start both frontend and backend
npm run server           # Start backend only
npm run client           # Start frontend only

# Admin Management
npm run create-admin     # Create admin account

# Production
npm run build           # Build frontend for production
```

---

## Need Help?

📖 **Full Documentation**: [README.md](README.md)  
🔧 **Setup Guide**: [SETUP.md](SETUP.md)  
🐛 **Troubleshooting**: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)  
📡 **API Docs**: [API.md](API.md)  
📧 **Contact**: bilalmr418@gmail.com  

---

## Quick Links

- **Homepage**: http://localhost:5173
- **Products**: http://localhost:5173/products
- **Admin Login**: http://localhost:5173/admin/login
- **Admin Dashboard**: http://localhost:5173/admin/dashboard
- **API Health**: http://localhost:5000
- **API Products**: http://localhost:5000/api/products

---

## MongoDB Atlas Setup (if not using local)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Create database user
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Replace `<password>` with your password
7. Use in `MONGODB_URI` in `.env`

---

## Cloudinary Setup

1. Go to https://cloudinary.com
2. Sign up for free account
3. Dashboard → Copy:
   - Cloud Name
   - API Key
   - API Secret
4. Paste in `.env` file

---

## That's It! 🎉

Your Digital Store is now running locally. Start by:
- Adding your first product in the admin panel
- Customizing the theme
- Testing the WhatsApp integration
- Exploring all features

Happy building! 🚀
