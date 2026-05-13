# Setup Instructions

## Quick Start

1. **Install Backend Dependencies:**
   ```bash
   npm install
   ```

2. **Install Frontend Dependencies:**
   ```bash
   npm run client-install
   ```

3. **Create Environment File (Optional):**
   ```bash
   # Copy .env.example to .env and update values if needed
   # For now, defaults will work for development
   ```

4. **Start the Backend Server:**
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

5. **Start the Frontend (in a new terminal):**
   ```bash
   npm run client
   ```

6. **Access the Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Creating an Admin User

To create an admin user, you can use the register endpoint and then manually update the database:

1. Register a user through the UI at http://localhost:3000/register
2. Note the user's email
3. Use a SQLite tool or run this SQL command:
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
   ```

Or you can create a simple script to do this programmatically.

## Database

The SQLite database (`lostfound.db`) will be created automatically when you first run the server. The database includes:

- **items** table: Stores all lost/found items
- **users** table: Stores user accounts for authentication

## Image Uploads

Images are stored in the `uploads/` directory. Make sure this directory exists and has write permissions.

## Production Deployment

For production:

1. Set `NODE_ENV=production`
2. Update `JWT_SECRET` in `.env` to a strong random string
3. Build the React app: `npm run build`
4. The server will automatically serve the built React app
5. Consider using PostgreSQL instead of SQLite for production
6. Use cloud storage (AWS S3, Cloudinary) for images instead of local storage

## Troubleshooting

- **Port already in use**: Change the PORT in `.env` or kill the process using port 5000
- **Database errors**: Delete `lostfound.db` and restart the server to recreate it
- **Image upload fails**: Ensure `uploads/` directory exists and has write permissions
- **CORS errors**: Check that the frontend proxy is set correctly in `client/package.json`
