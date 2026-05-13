# Campus Lost & Found Portal

A full-stack web application for managing lost and found items on campus. Students can post and search for lost or found items with image uploads, filtering, and status tracking.

## Features

- **Post Items**: Submit lost or found items with details (title, category, description, location, date, contact info, image)
- **Search & Filter**: Search by title/description, filter by category, location, or status
- **Item Management**: View all items in card format, see detailed item pages, mark items as claimed
- **Image Upload**: Upload and display images for items
- **User Authentication**: JWT-based login/register system (optional)
- **Admin Panel**: Manage and delete posts (optional)
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- Node.js & Express.js
- SQLite database
- Multer for image uploads
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- Modern CSS with responsive design

## Installation

1. **Install backend dependencies:**
```bash
npm install
```

2. **Install frontend dependencies:**
```bash
npm run client-install
```

3. **Create uploads directory:**
```bash
mkdir uploads
```

4. **Start the backend server:**
```bash
npm start
# or for development with auto-reload:
npm run dev
```

5. **Start the frontend (in a new terminal):**
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Items
- `GET /api/items` - Get all items (supports query params: search, category, location, status)
- `GET /api/items/:id` - Get single item by ID
- `POST /api/items` - Create new item (multipart/form-data with image)
- `PATCH /api/items/:id/claim` - Mark item as claimed
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item (admin only)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

## Database Schema

### Items Table
- `id` (INTEGER, PRIMARY KEY)
- `title` (TEXT, NOT NULL)
- `description` (TEXT)
- `category` (TEXT, NOT NULL)
- `location` (TEXT, NOT NULL)
- `date` (TEXT, NOT NULL)
- `status` (TEXT, NOT NULL - 'Lost' or 'Found')
- `image_path` (TEXT)
- `contact` (TEXT, NOT NULL)
- `is_claimed` (BOOLEAN, DEFAULT 0)
- `created_at` (DATETIME)

### Users Table
- `id` (INTEGER, PRIMARY KEY)
- `username` (TEXT, UNIQUE, NOT NULL)
- `email` (TEXT, UNIQUE, NOT NULL)
- `password` (TEXT, NOT NULL)
- `role` (TEXT, DEFAULT 'user' - 'user' or 'admin')
- `created_at` (DATETIME)

## Project Structure

```
campus-lost-found-portal/
├── server.js              # Express server and API routes
├── package.json           # Backend dependencies
├── lostfound.db          # SQLite database (created automatically)
├── uploads/              # Uploaded images directory
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service functions
│   │   └── App.js        # Main App component
│   └── package.json      # Frontend dependencies
└── README.md
```

## Usage

1. **Post an Item**: Navigate to "Post Item" and fill out the form with item details
2. **Browse Items**: View all items on the home page in card format
3. **Search**: Use the search bar to find items by title or description
4. **Filter**: Use filter options to narrow down by category, location, or status
5. **View Details**: Click on any item card to see full details and contact information
6. **Claim Item**: Mark items as claimed when they are returned/found

## Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Build the React app: `npm run build`
3. The server will serve the built React app automatically
4. For cloud deployment, consider:
   - Using PostgreSQL instead of SQLite
   - Storing images in cloud storage (AWS S3, Cloudinary, etc.)
   - Setting up environment variables for JWT_SECRET and database credentials

## License

MIT
