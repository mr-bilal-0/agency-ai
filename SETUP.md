# Quick Setup Guide

## Prerequisites
- Node.js v18+ installed
- MongoDB installed locally OR MongoDB Atlas account
- Cloudinary account (free tier is sufficient)

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm run install-all
```

This will install dependencies for both backend and frontend.

### 2. Configure Environment Variables

Create `.env` in the root directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/digital-store
JWT_SECRET=your_random_secret_key_minimum_32_characters_long
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Get Cloudinary Credentials

1. Sign up at https://cloudinary.com/
2. After logging in, go to Dashboard
3. Copy your:
   - Cloud Name
   - API Key
   - API Secret
4. Paste them in your `.env` file

### 4. MongoDB Setup

**Option A: Local MongoDB**
- Make sure MongoDB is running: `mongod`
- Use URI: `mongodb://localhost:27017/digital-store`

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Click "Connect" and get your connection string
4. Replace `<password>` with your database user password
5. Use this URI in your `.env` file

### 5. Create Admin Account
```bash
npm run create-admin
```

Default credentials (CHANGE AFTER FIRST LOGIN):
- Username: admin
- Password: admin123
- Email: bilalmr418@gmail.com
- WhatsApp: +1234567890

### 6. Start Development Server
```bash
npm run dev
```

This will start:
- Backend API at http://localhost:5000
- Frontend at http://localhost:5173

### 7. Access the Application

**Customer View:**
- Homepage: http://localhost:5173
- Products: http://localhost:5173/products

**Admin Panel:**
- Login: http://localhost:5173/admin/login
- Dashboard: http://localhost:5173/admin/dashboard

## Testing the Setup

1. Visit http://localhost:5173 - You should see the homepage
2. Go to http://localhost:5173/admin/login
3. Login with username: `admin`, password: `admin123`
4. You should be redirected to the admin dashboard
5. Try adding a product with a thumbnail and file

## Common Issues

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your MONGODB_URI is correct
- If using Atlas, ensure your IP is whitelisted

### Cloudinary Upload Error
- Verify your Cloudinary credentials are correct
- Check that you've copied Cloud Name, API Key, and API Secret correctly

### Port Already in Use
- Change PORT in `.env` to a different port (e.g., 5001)
- Change VITE_API_URL in `client/.env` accordingly

### Cannot Access Admin Dashboard
- Clear browser local storage
- Try logging in again
- Check browser console for errors

## Production Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
```
Deploy the `client/dist` folder and set `VITE_API_URL` environment variable.

### Backend (Heroku/Railway/Render)
1. Push code to Git repository
2. Connect to your hosting platform
3. Set all environment variables from `.env`
4. Deploy

## Need Help?

Contact: bilalmr418@gmail.com
GitHub: https://github.com/mr-bilal-0/digital-store
