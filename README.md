# Product Management Backend

This is the backend API for the Product Management System.
It provides authentication, product CRUD, and image upload support using Express, MongoDB, and Cloudinary.

## 🚀 Quick start

### Prerequisites

- Node.js v16 or higher
- npm
- MongoDB (local or Atlas)
- Cloudinary account for image uploads

### Install dependencies

```bash
cd backend
npm install
```

### Environment variables

Create a `.env` file in the `backend/` folder with the following values:

```env
PORT=5000
MONGODB_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=<your-cloudinary-cloud-name>
CLOUDINARY_API_KEY=<your-cloudinary-api-key>
CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
```

### Run the backend

```bash
npm run dev
```

The server will start on `http://localhost:5000` by default.

## 📦 Available scripts

- `npm run dev` — start the server with file watching
- `npm start` — start the server normally
- `npm test` — placeholder test script

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login and receive JWT
- `POST /api/auth/logout` — logout user

### Products

- `GET /api/products` — list all products
- `GET /api/products/id/:id` — get product by MongoDB ID
- `GET /api/products/slug/:url` — get product by SEO-friendly slug
- `POST /api/products` — create product (requires auth)
- `PUT /api/products/:id` — update product (requires auth)
- `DELETE /api/products/:id` — delete product (requires auth)

### Uploads

- `POST /api/upload` — upload an image (requires auth)
- `DELETE /api/upload` — delete an image by Cloudinary public ID (requires auth)

## 🧩 Project structure

```
backend/
├── config/          # Database connection
├── controllers/     # Business logic
├── middleware/      # Auth, validation, error handling
├── models/          # Mongoose schemas
├── routes/          # Express route definitions
├── scripts/         # Utility scripts
├── temp/            # Temporary upload storage
├── server.js        # App entry point
├── package.json
└── .env             # Local environment variables
```

## 🔐 Notes

- The backend enforces CORS for `FRONTEND_URL` and `http://localhost:5173`.
- JWT token verification protects product and upload routes.
- Uploaded files are streamed to Cloudinary and temporary files are stored in `temp/`.

## 📌 Health check

- `GET /health` — returns API status
- `GET /api/health` — returns API running status
