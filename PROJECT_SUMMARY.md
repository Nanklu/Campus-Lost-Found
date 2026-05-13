# Campus Lost & Found Portal - Project Summary

## Overview
A full-stack web application for managing lost and found items on campus, built with Node.js/Express backend and React frontend.

## Features Implemented

### Core Features ✅
- **Post Items**: Submit lost/found items with all required fields
- **View Items**: Browse all items in responsive card layout
- **Search & Filter**: Search by title/description, filter by category, location, status
- **Item Details**: Detailed view with contact information
- **Image Upload**: Upload and display item images
- **Claim Items**: Mark items as claimed
- **Responsive Design**: Works on desktop and mobile devices

### Optional Features ✅
- **User Authentication**: JWT-based login/register system
- **Admin Panel**: Manage and delete items (admin only)
- **Form Validation**: Client-side validation for all forms
- **Status Badges**: Visual indicators for Lost/Found/Claimed status
- **Category Icons**: Visual category representation

## Tech Stack

### Backend
- **Node.js** with Express.js
- **SQLite** database (easily replaceable with PostgreSQL)
- **Multer** for image upload handling
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React 18** with functional components and hooks
- **React Router** for navigation
- **Axios** for API calls
- **Modern CSS** with responsive design
- **Gradient UI** with modern styling

## Project Structure

```
campus-lost-found-portal/
├── server.js                 # Express server and API routes
├── package.json              # Backend dependencies
├── lostfound.db             # SQLite database (auto-created)
├── uploads/                  # Image uploads directory
├── client/                   # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── ItemCard.js
│   │   │   └── SearchBar.js
│   │   ├── pages/          # Page components
│   │   │   ├── Home.js
│   │   │   ├── PostItem.js
│   │   │   ├── ItemDetail.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── AdminPanel.js
│   │   ├── services/       # API service functions
│   │   │   └── api.js
│   │   ├── styles/         # CSS files
│   │   └── App.js          # Main App component
│   └── package.json        # Frontend dependencies
└── README.md
```

## API Endpoints

### Items
- `GET /api/items` - Get all items (with query params: search, category, location, status)
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item (multipart/form-data)
- `PATCH /api/items/:id/claim` - Mark item as claimed
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item (admin only)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

## Database Schema

### Items Table
- `id` (INTEGER, PRIMARY KEY, AUTOINCREMENT)
- `title` (TEXT, NOT NULL)
- `description` (TEXT)
- `category` (TEXT, NOT NULL) - Phone, Wallet, ID Card, Electronics, Other
- `location` (TEXT, NOT NULL)
- `date` (TEXT, NOT NULL)
- `status` (TEXT, NOT NULL) - 'Lost' or 'Found'
- `image_path` (TEXT)
- `contact` (TEXT, NOT NULL) - Email or phone
- `is_claimed` (BOOLEAN, DEFAULT 0)
- `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

### Users Table
- `id` (INTEGER, PRIMARY KEY, AUTOINCREMENT)
- `username` (TEXT, UNIQUE, NOT NULL)
- `email` (TEXT, UNIQUE, NOT NULL)
- `password` (TEXT, NOT NULL) - Hashed with bcrypt
- `role` (TEXT, DEFAULT 'user') - 'user' or 'admin'
- `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

## Key Features Demonstration

### CRUD Operations ✅
- **Create**: POST /api/items - Post new items
- **Read**: GET /api/items - View all items, GET /api/items/:id - View single item
- **Update**: PUT /api/items/:id - Update item, PATCH /api/items/:id/claim - Claim item
- **Delete**: DELETE /api/items/:id - Delete item (admin)

### Image Handling ✅
- Multer middleware for file uploads
- Local storage in `uploads/` directory
- Cloud-ready (can easily switch to S3/Cloudinary)
- Image preview in forms
- Responsive image display

### REST APIs ✅
- RESTful API design
- Proper HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Query parameters for filtering
- Error handling and status codes
- JSON responses

### Search Functionality ✅
- Full-text search by title/description
- Filter by category
- Filter by location
- Filter by status (Lost/Found)
- Combined filters
- Reset functionality

### UI Design ✅
- Modern gradient design
- Responsive grid layout
- Card-based item display
- Status badges and icons
- Form validation with error messages
- Loading states
- Error handling
- Mobile-friendly navigation

## Getting Started

1. Install dependencies: `npm install && npm run client-install`
2. Start backend: `npm start` or `npm run dev`
3. Start frontend: `npm run client` (in new terminal)
4. Access: http://localhost:3000

## Deployment Notes

For production deployment:
- Use PostgreSQL instead of SQLite
- Store images in cloud storage (AWS S3, Cloudinary)
- Set strong JWT_SECRET
- Enable HTTPS
- Configure CORS properly
- Use environment variables for all secrets

## Portfolio Highlights

This project demonstrates:
- Full-stack development skills
- RESTful API design
- Database design and management
- Authentication and authorization
- File upload handling
- Responsive web design
- Modern React patterns
- Error handling and validation
- Clean code organization

Perfect for a third-year CSE portfolio project!
