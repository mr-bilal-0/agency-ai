# Troubleshooting Guide

Common issues and their solutions when setting up and running the Digital Store application.

---

## Installation Issues

### npm install fails

**Problem**: Dependencies fail to install

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and lock files
rm -rf node_modules package-lock.json
rm -rf client/node_modules client/package-lock.json

# Reinstall
npm install
cd client && npm install
```

### Module not found errors

**Problem**: Import errors after installation

**Solution**:
```bash
# Make sure all dependencies are installed
npm run install-all

# Check if node_modules exists in both root and client
ls -la node_modules
ls -la client/node_modules
```

---

## MongoDB Connection Issues

### Cannot connect to MongoDB

**Problem**: `MongooseError: connect ECONNREFUSED`

**Solutions**:

1. **Check if MongoDB is running**:
```bash
# On Linux/Mac
mongod --version
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

2. **Check connection string**:
```bash
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/digital-store

# MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digital-store
```

3. **For MongoDB Atlas**:
   - Verify your IP address is whitelisted
   - Check username and password are correct
   - Ensure network access is configured

### Database authentication failed

**Problem**: `MongoServerError: Authentication failed`

**Solution**:
- Check MongoDB username and password
- Ensure user has read/write permissions
- Create a new database user if needed

---

## Cloudinary Issues

### File upload fails

**Problem**: `Error: Invalid cloud_name`

**Solutions**:

1. **Verify Cloudinary credentials**:
   - Log in to Cloudinary dashboard
   - Go to Dashboard > Account Details
   - Copy exact values (case-sensitive)
   - Update `.env` file

2. **Check environment variables are loaded**:
```javascript
// Add to server.js temporarily for debugging
console.log('Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME);
console.log('API Key:', process.env.CLOUDINARY_API_KEY);
```

3. **Ensure .env file is in root directory**:
```bash
ls -la .env
# Should show .env in root folder
```

---

## JWT Authentication Issues

### Token invalid or expired

**Problem**: `401 Unauthorized` errors

**Solutions**:

1. **Clear browser storage**:
```javascript
// In browser console
localStorage.clear();
sessionStorage.clear();
```

2. **Login again** to get a fresh token

3. **Check JWT_SECRET** is set in `.env`:
```env
JWT_SECRET=your_secret_key_minimum_32_characters
```

4. **Verify token is being sent**:
```javascript
// Check in browser Network tab
// Headers should include: Authorization: Bearer <token>
```

---

## File Upload Issues

### File too large

**Problem**: `413 Payload Too Large`

**Solution**: Files are limited to 100MB by default. If you need larger files:

```javascript
// In server/middleware/upload.js
limits: {
  fileSize: 200 * 1024 * 1024, // 200MB
}
```

### Invalid file type

**Problem**: `Error: Invalid file type`

**Solution**: Check file extensions. Allowed types:

- **Thumbnails**: JPEG, PNG, GIF, WEBP
- **Products**: ZIP, RAR, APK, PDF, DOC, DOCX, XLS, XLSX, PSD, AI, EPS

To add more file types:
```javascript
// In server/middleware/upload.js
const allowedFileTypes = /zip|rar|apk|pdf|doc|docx|newtype/;
```

---

## React/Frontend Issues

### Blank page after build

**Problem**: Production build shows blank page

**Solutions**:

1. **Check browser console** for errors

2. **Verify API URL** in production:
```env
# client/.env.production
VITE_API_URL=https://your-api-domain.com/api
```

3. **Check base path** in vite.config.js if deploying to subdirectory

### Dark mode not working

**Problem**: Theme doesn't toggle

**Solutions**:

1. **Clear browser storage**:
```javascript
localStorage.removeItem('theme');
```

2. **Check Tailwind dark mode** is configured:
```javascript
// Should see in index.css
@custom-variant dark (&:where(.dark, .dark *));
```

### Images not loading

**Problem**: Product thumbnails show broken images

**Solutions**:

1. **Check Cloudinary URLs** are complete and accessible
2. **Verify CORS** is enabled on Cloudinary
3. **Check browser console** for 403/404 errors

---

## Port Issues

### Port already in use

**Problem**: `Error: listen EADDRINUSE: address already in use`

**Solutions**:

1. **Kill process on port**:
```bash
# Find process
lsof -i :5000  # or :5173

# Kill process
kill -9 <PID>
```

2. **Use different port**:
```env
# In .env
PORT=5001
```

```env
# In client/.env
VITE_API_URL=http://localhost:5001/api
```

---

## Admin Access Issues

### Cannot create admin account

**Problem**: `Admin already exists` error

**Solution**: Admin account already created. Use existing credentials or:

```bash
# Connect to MongoDB and delete admin
mongosh
use digital-store
db.admins.deleteMany({})
```

Then run `npm run create-admin` again.

### Forgot admin password

**Problem**: Can't login to admin panel

**Solution**: Create new admin or reset password:

```javascript
// Create reset script: server/scripts/resetPassword.js
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import dotenv from 'dotenv';

dotenv.config();

const resetPassword = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  
  const admin = await Admin.findOne({ username: 'admin' });
  admin.password = 'newpassword123';
  await admin.save();
  
  console.log('Password reset successfully');
  process.exit(0);
};

resetPassword();
```

Run: `node server/scripts/resetPassword.js`

---

## CORS Issues

### API requests blocked

**Problem**: `CORS policy: No 'Access-Control-Allow-Origin' header`

**Solutions**:

1. **Verify CORS is enabled** in server.js:
```javascript
import cors from 'cors';
app.use(cors());
```

2. **For production**, specify allowed origins:
```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

---

## Production Issues

### Environment variables not working in production

**Problem**: Variables are undefined

**Solutions**:

1. **Set environment variables** in hosting platform:
   - Vercel: Project Settings > Environment Variables
   - Railway: Project > Variables
   - Heroku: Settings > Config Vars

2. **Don't commit .env files** to Git (they're in .gitignore)

3. **Check variable names** match exactly (case-sensitive)

### Build fails

**Problem**: Production build fails

**Solutions**:

1. **Check Node.js version**:
```json
// Add to package.json
"engines": {
  "node": ">=18.0.0",
  "npm": ">=9.0.0"
}
```

2. **Clear build cache**:
```bash
rm -rf client/dist
npm run build
```

3. **Check for ESLint errors**:
```bash
cd client
npm run lint
```

---

## Performance Issues

### Slow page load

**Solutions**:

1. **Optimize images**: Use WebP format and appropriate sizes
2. **Enable CDN**: Use Cloudinary transformations
3. **Add pagination**: Limit products per page
4. **Implement lazy loading**: For images and routes

### Large bundle size

**Solutions**:

1. **Analyze bundle**:
```bash
npm run build
# Check client/dist folder size
```

2. **Remove unused dependencies**
3. **Use code splitting** with React.lazy()

---

## Still Having Issues?

1. **Check all environment variables** are set correctly
2. **Restart development servers** after changing config
3. **Check browser console** for client-side errors
4. **Check terminal** for server-side errors
5. **Clear browser cache and storage**
6. **Try incognito/private mode** to rule out extensions

### Get Help

- Open an issue on [GitHub](https://github.com/mr-bilal-0/digital-store/issues)
- Email: bilalmr418@gmail.com
- Include:
  - Error message (full stack trace)
  - Steps to reproduce
  - Your environment (OS, Node version, etc.)
  - Relevant code snippets

---

## Useful Commands

```bash
# Check versions
node --version
npm --version
mongod --version

# View running processes
ps aux | grep node
ps aux | grep mongod

# Check open ports
lsof -i :5000
lsof -i :5173

# View logs
npm run dev 2>&1 | tee debug.log

# Test MongoDB connection
mongosh "mongodb://localhost:27017/digital-store"

# Test API endpoint
curl http://localhost:5000/api/products

# Check environment variables
printenv | grep MONGO
printenv | grep CLOUDINARY
```

---

**Remember**: Always check the console (both browser and terminal) first - most errors will give you clear hints about what's wrong!
