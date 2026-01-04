# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All admin routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register Admin
**POST** `/api/auth/register`

Create a new admin account.

**Request Body:**
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "password123",
  "whatsappNumber": "+1234567890"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "username": "admin",
  "email": "admin@example.com",
  "whatsappNumber": "+1234567890",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Login Admin
**POST** `/api/auth/login`

Login to admin account.

**Request Body:**
```json
{
  "username": "admin",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "username": "admin",
  "email": "admin@example.com",
  "whatsappNumber": "+1234567890",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Get Admin Profile
**GET** `/api/auth/profile`

Get current admin profile (requires auth).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "username": "admin",
  "email": "admin@example.com",
  "whatsappNumber": "+1234567890",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

### Update Admin Profile
**PUT** `/api/auth/profile`

Update admin profile (requires auth).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "username": "newusername",
  "email": "newemail@example.com",
  "whatsappNumber": "+9876543210",
  "password": "newpassword123"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "username": "newusername",
  "email": "newemail@example.com",
  "whatsappNumber": "+9876543210",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Get WhatsApp Number
**GET** `/api/auth/whatsapp`

Get admin's WhatsApp number (public endpoint).

**Response:**
```json
{
  "whatsappNumber": "+1234567890"
}
```

---

## Product Endpoints

### Get All Products
**GET** `/api/products`

Get all products with optional filters.

**Query Parameters:**
- `search` (string): Search in title, description, and tags
- `category` (string): Filter by category
- `sort` (string): Sort order (newest, oldest, price-low, price-high)

**Example:**
```
GET /api/products?category=AI Prompts&sort=price-low
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Premium AI Prompts Pack",
      "description": "Collection of 100+ AI prompts",
      "price": 29.99,
      "category": "AI Prompts",
      "thumbnail": "https://res.cloudinary.com/...",
      "fileUrl": "https://res.cloudinary.com/...",
      "fileName": "ai-prompts.zip",
      "fileSize": 1024000,
      "featured": true,
      "tags": ["ai", "chatgpt", "prompts"],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Featured Products
**GET** `/api/products/featured`

Get all featured products.

**Response:**
```json
{
  "success": true,
  "count": 3,
  "products": [...]
}
```

---

### Get Single Product
**GET** `/api/products/:id`

Get product by ID.

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Premium AI Prompts Pack",
  "description": "Collection of 100+ AI prompts",
  "price": 29.99,
  "category": "AI Prompts",
  "thumbnail": "https://res.cloudinary.com/...",
  "fileUrl": "https://res.cloudinary.com/...",
  "fileName": "ai-prompts.zip",
  "fileSize": 1024000,
  "featured": true,
  "tags": ["ai", "chatgpt", "prompts"],
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

### Get Related Products
**GET** `/api/products/:id/related`

Get products in the same category.

**Response:**
```json
{
  "success": true,
  "count": 4,
  "products": [...]
}
```

---

### Create Product
**POST** `/api/products`

Create a new product (requires auth).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `title` (string, required): Product title
- `description` (string, required): Product description
- `price` (number, required): Product price
- `category` (string, required): Product category
- `tags` (string, optional): Comma-separated tags
- `featured` (boolean, optional): Mark as featured
- `thumbnail` (file, required): Thumbnail image
- `file` (file, required): Product file

**Example using FormData:**
```javascript
const formData = new FormData();
formData.append('title', 'My Product');
formData.append('description', 'Product description');
formData.append('price', '29.99');
formData.append('category', 'AI Prompts');
formData.append('tags', 'ai, prompts, chatgpt');
formData.append('featured', 'true');
formData.append('thumbnail', thumbnailFile);
formData.append('file', productFile);
```

**Response:**
```json
{
  "success": true,
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "My Product",
    ...
  }
}
```

---

### Update Product
**PUT** `/api/products/:id`

Update a product (requires auth).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
Same as Create Product, but all fields are optional. Only include files if you want to replace them.

**Response:**
```json
{
  "success": true,
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Updated Product",
    ...
  }
}
```

---

### Delete Product
**DELETE** `/api/products/:id`

Delete a product (requires auth).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## Error Responses

All endpoints may return error responses in this format:

```json
{
  "message": "Error message here",
  "stack": "Error stack trace (development only)"
}
```

### Common Error Codes:
- **400** - Bad Request (validation errors)
- **401** - Unauthorized (invalid/missing token)
- **404** - Not Found (resource doesn't exist)
- **500** - Internal Server Error

---

## Categories

Valid product categories:
- `Editing Packs`
- `AI Prompts`
- `APK Files`
- `Templates`
- `Graphics`
- `Other`

---

## File Upload Limits

- **Thumbnail**: Max 10MB, formats: JPEG, PNG, GIF, WEBP
- **Product File**: Max 100MB, formats: ZIP, RAR, APK, PDF, DOC, DOCX, XLS, XLSX, PSD, AI, EPS

---

## Rate Limiting

Currently no rate limiting is implemented. Consider adding rate limiting for production use.

---

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Get Products
```bash
curl http://localhost:5000/api/products
```

### Create Product (with files)
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "title=My Product" \
  -F "description=Product description" \
  -F "price=29.99" \
  -F "category=AI Prompts" \
  -F "thumbnail=@/path/to/thumbnail.jpg" \
  -F "file=@/path/to/product.zip"
```
