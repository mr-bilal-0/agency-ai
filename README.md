# Digital Product Store - MERN Stack

A full-featured digital product store built with the MERN stack. Admin can upload and manage digital products (editing packs, AI prompts, APK files, etc.), while customers can browse products and contact via WhatsApp to purchase.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)
![React](https://img.shields.io/badge/react-19.2.0-blue)

## 🚀 Features

### Customer Features
- **Browse Products**: Beautiful product catalog with grid display
- **Search & Filter**: Search products and filter by category
- **Product Details**: Detailed product pages with images and descriptions
- **WhatsApp Integration**: One-click WhatsApp contact for purchases
- **Dark Mode**: Theme toggle with persistent preferences
- **Responsive Design**: Mobile, tablet, and desktop optimized

### Admin Features
- **Secure Login**: JWT-based authentication
- **Product Management**: Full CRUD operations for products
- **File Upload**: Upload digital products and thumbnails to Cloudinary
- **Settings**: Update admin profile and WhatsApp number
- **Dashboard**: Overview of all products with quick actions

## 🛠️ Tech Stack

### Frontend
- React 19 with Vite
- Tailwind CSS v4
- React Router DOM
- Axios for API calls
- React Hot Toast for notifications
- Motion/Framer for animations

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Cloudinary for file storage
- Bcrypt for password hashing
- Multer for file uploads

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas account)
- Cloudinary account (for file storage)
- npm or yarn

## 🔧 Installation

### 1. Clone the repository
```bash
git clone https://github.com/mr-bilal-0/digital-store.git
cd digital-store
```

### 2. Install dependencies

Install backend dependencies:
```bash
npm install
```

Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

Or install all at once:
```bash
npm run install-all
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/digital-store
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digital-store?retryWrites=true&w=majority

# JWT Secret (use a strong random string)
JWT_SECRET=your_super_secret_jwt_key_here

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Set up Cloudinary

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get your Cloud Name, API Key, and API Secret from the dashboard
3. Add them to your `.env` file

### 5. Create Initial Admin Account

You can create an admin account by:

**Option 1: Using the API directly**

Make a POST request to `http://localhost:5000/api/auth/register` with:
```json
{
  "username": "admin",
  "email": "bilalmr418@gmail.com",
  "password": "your_secure_password",
  "whatsappNumber": "+1234567890"
}
```

**Option 2: Using a script**

Create a file `server/scripts/createAdmin.js`:
```javascript
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import dotenv from 'dotenv';

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const admin = await Admin.create({
      username: 'admin',
      email: 'bilalmr418@gmail.com',
      password: 'admin123',
      whatsappNumber: '+1234567890',
    });
    
    console.log('Admin created:', admin);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createAdmin();
```

Run: `node server/scripts/createAdmin.js`

## 🚀 Running the Application

### Development Mode

Run both frontend and backend concurrently:
```bash
npm run dev
```

Or run separately:

Backend only:
```bash
npm run server
```

Frontend only:
```bash
npm run client
```

### Production Mode

Build the frontend:
```bash
npm run build
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📁 Project Structure

```
digital-store/
├── client/                  # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── WhatsAppModal.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   └── admin/
│   │   │       ├── Login.jsx
│   │   │       ├── Dashboard.jsx
│   │   │       ├── ProductForm.jsx
│   │   │       └── Settings.jsx
│   │   ├── context/         # React context
│   │   │   └── AuthContext.jsx
│   │   ├── utils/           # Utility functions
│   │   │   ├── api.js
│   │   │   └── formatPrice.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                  # Express backend
│   ├── config/              # Configuration files
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── controllers/         # Route controllers
│   │   ├── authController.js
│   │   └── productController.js
│   ├── middleware/          # Express middleware
│   │   ├── auth.js
│   │   ├── upload.js
│   │   └── errorHandler.js
│   ├── models/              # Mongoose models
│   │   ├── Admin.js
│   │   └── Product.js
│   ├── routes/              # API routes
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── utils/               # Utility functions
│   │   ├── generateToken.js
│   │   └── cloudinaryUpload.js
│   └── server.js            # Express app entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin
- `POST /api/auth/login` - Admin login
- `GET /api/auth/profile` - Get admin profile (protected)
- `PUT /api/auth/profile` - Update admin profile (protected)
- `GET /api/auth/whatsapp` - Get WhatsApp number (public)

### Products
- `GET /api/products` - Get all products (public)
- `GET /api/products/featured` - Get featured products (public)
- `GET /api/products/:id` - Get single product (public)
- `GET /api/products/:id/related` - Get related products (public)
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

## 💡 Usage

### For Customers
1. Visit the homepage
2. Browse products or search for specific items
3. Click on a product to view details
4. Click "Buy Now" to see WhatsApp contact
5. Contact admin via WhatsApp to complete purchase

### For Admin
1. Go to `/admin/login`
2. Login with your credentials
3. Access the dashboard to manage products
4. Add, edit, or delete products
5. Update settings and WhatsApp number

## 🎨 Categories

The store supports the following product categories:
- Editing Packs
- AI Prompts
- APK Files
- Templates
- Graphics
- Other

## 📸 Screenshots

### Customer View
- Homepage with hero section and featured products
- Product catalog with filters and search
- Detailed product pages with WhatsApp integration

### Admin Dashboard
- Secure login page
- Product management dashboard
- Add/Edit product forms
- Settings page

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Protected routes for admin access
- Input validation on both frontend and backend
- Environment variables for sensitive data
- Secure file upload handling

## 🌐 Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `npm run build --prefix client`
2. Deploy the `client/dist` folder
3. Set environment variable: `VITE_API_URL`

### Backend (Heroku/Railway/Render)
1. Push the repository
2. Set all environment variables
3. Start command: `node server/server.js`

### Database (MongoDB Atlas)
1. Create a cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_URI` in `.env`

## 📞 Contact

- **Author**: Bilal
- **Email**: bilalmr418@gmail.com
- **GitHub**: [mr-bilal-0](https://github.com/mr-bilal-0)
- **Repository**: [digital-store](https://github.com/mr-bilal-0/digital-store)

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if this project helped you!

---

**Default Admin Credentials** (Change immediately after first login):
- Username: admin
- Password: admin123
- Email: bilalmr418@gmail.com
- WhatsApp: +1234567890

**Note**: Make sure to change these credentials after your first login for security purposes.
