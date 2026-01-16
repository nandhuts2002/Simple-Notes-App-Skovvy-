# 📝 Notes App - Full-Stack Application

A secure, modern full-stack notes application with JWT authentication, built using React, Express, and MongoDB.

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based auth with bcrypt password hashing
- 📝 **Full CRUD Operations** - Create, read, update, and delete notes
- 🎨 **Modern UI** - Dark theme with glassmorphism and smooth animations
- 🔒 **User Isolation** - Each user can only access their own notes
- 📱 **Responsive Design** - Works perfectly on all devices
- ⚡ **Real-time Updates** - Instant feedback on all operations
- 🎯 **Input Validation** - Comprehensive validation on both client and server

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite (Build tool)
- React Router DOM (Routing)
- Axios (HTTP client)
- Modern CSS with animations

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose ODM
- JWT (jsonwebtoken)
- Bcrypt (Password hashing)

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Community Edition) - [Download](https://www.mongodb.com/try/download/community)
- **MongoDB Compass** (Optional, for database visualization) - [Download](https://www.mongodb.com/try/download/compass)
- **npm** or **yarn** (comes with Node.js)

## 🚀 Installation & Setup

### 1. Clone or Extract the Project

```bash
cd d:/skovvy
```

### 2. Set Up MongoDB

**Start MongoDB:**

```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# Or run MongoDB manually
mongod --dbpath "C:\data\db"
```

**Verify MongoDB is running:**
- Open MongoDB Compass and connect to `mongodb://127.0.0.1:27017`
- Or check in terminal: `mongosh`

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
copy .env.example .env

# Edit .env file with your configuration
# Default values work for local development
```

**Backend .env configuration:**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/notes_app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

> ⚠️ **Important**: Change `JWT_SECRET` to a random, secure string in production!

**Start the backend server:**
```bash
npm start
```

You should see:
```
✅ MongoDB Connected: 127.0.0.1
🚀 Server running on port 5000
```

### 4. Frontend Setup

Open a **new terminal window** and run:

```bash
# Navigate to frontend directory
cd d:/skovvy/frontend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
copy .env.example .env

# Edit .env file if needed (default works for local development)
```

**Frontend .env configuration:**
```env
VITE_API_BASE_URL=http://localhost:5000
```

**Start the frontend development server:**
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 5. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 📖 Usage Guide

### 1. **Sign Up**
- Click "Sign up" on the login page
- Enter your email and password (minimum 6 characters)
- Click "Sign Up" button
- You'll be redirected to the login page

### 2. **Log In**
- Enter your registered email and password
- Click "Log In" button
- You'll be redirected to your notes dashboard

### 3. **Create a Note**
- Fill in the "Title" and "Content" fields
- Click "Create Note" button
- Your note will appear in the notes list below

### 4. **Edit a Note**
- Click the "✏️ Edit" button on any note card
- The note will load into the form above
- Modify the title or content
- Click "Update Note" to save changes
- Click "Cancel" to discard changes

### 5. **Delete a Note**
- Click the "🗑️ Delete" button on any note card
- Confirm the deletion in the popup dialog
- The note will be permanently removed

### 6. **Log Out**
- Click the "Logout" button in the top right corner
- You'll be redirected to the login page

## 🔌 API Endpoints

### Authentication

#### Signup
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

# Response includes JWT token
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": "...", "email": "..." }
}
```

### Notes (All require JWT authentication)

#### Create Note
```bash
POST /api/notes
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "My Note Title",
  "content": "Note content here"
}
```

#### Get All Notes
```bash
GET /api/notes
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Single Note
```bash
GET /api/notes/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Update Note
```bash
PUT /api/notes/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### Delete Note
```bash
DELETE /api/notes/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📁 Project Structure

```
d:/skovvy/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── auth.controller.js    # Auth logic (signup/login)
│   │   └── notes.controller.js   # Notes CRUD logic
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Note.js               # Note schema
│   ├── routes/
│   │   ├── auth.routes.js        # Auth endpoints
│   │   └── notes.routes.js       # Notes endpoints
│   ├── .env.example              # Environment variables template
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Express server entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NoteForm.jsx      # Create/edit note form
│   │   │   └── NoteList.jsx      # Display notes list
│   │   ├── pages/
│   │   │   ├── Signup.jsx        # Signup page
│   │   │   ├── Login.jsx         # Login page
│   │   │   └── Notes.jsx         # Main notes dashboard
│   │   ├── services/
│   │   │   └── api.js            # Axios instance & API calls
│   │   ├── App.jsx               # Router & routes
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Global styles
│   ├── index.html                # HTML template
│   ├── vite.config.js            # Vite configuration
│   ├── .env.example              # Environment variables template
│   └── package.json              # Frontend dependencies
│
└── README.md                      # This file
```

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed using bcrypt (10 rounds) before storage
- **JWT Authentication**: Stateless authentication with 1-day token expiry
- **User Isolation**: Users can only access their own notes (enforced at API level)
- **Input Validation**: Both client-side and server-side validation
- **HTTP Status Codes**: Proper error handling with appropriate status codes
  - `401` - Unauthorized (invalid/missing token)
  - `403` - Forbidden (access denied)
  - `404` - Not found
  - `409` - Conflict (duplicate email)

## 🧪 Testing the Application

### Using cURL

**1. Signup:**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

**2. Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

**3. Create Note (replace YOUR_JWT_TOKEN):**
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d "{\"title\":\"My First Note\",\"content\":\"This is my note content\"}"
```

**4. Get All Notes:**
```bash
curl -X GET http://localhost:5000/api/notes \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Using Postman or Thunder Client

1. Import the API endpoints from the documentation above
2. Set up an environment variable for the JWT token
3. Test all endpoints systematically

## 🐛 Troubleshooting

### MongoDB Connection Error

**Problem**: `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution**:
- Ensure MongoDB is running: `net start MongoDB` (Windows)
- Check MongoDB status in Services (Windows) or `brew services list` (Mac)
- Verify connection string in `.env` file

### Port Already in Use

**Problem**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
- Change the port in `backend/.env`: `PORT=5001`
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### CORS Error

**Problem**: `Access-Control-Allow-Origin` error in browser console

**Solution**:
- Ensure backend server is running
- Check `VITE_API_BASE_URL` in frontend `.env` matches backend URL
- Restart both servers

### JWT Token Expired

**Problem**: Automatic logout or 401 errors

**Solution**:
- JWT tokens expire after 1 day
- Simply log in again to get a new token

## 🚀 Production Deployment

### Backend Deployment (Example: Heroku, Railway, Render)

1. Set environment variables in your hosting platform
2. Use a production MongoDB database (MongoDB Atlas recommended)
3. Update `MONGO_URI` to your production database
4. Change `JWT_SECRET` to a strong random string
5. Set `NODE_ENV=production`

### Frontend Deployment (Example: Vercel, Netlify)

1. Build the production bundle: `npm run build`
2. Set `VITE_API_BASE_URL` to your backend production URL
3. Deploy the `dist` folder

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer Notes

- All code is fully commented for easy understanding
- Follows best practices for React and Express development
- Modern ES6+ JavaScript syntax
- Responsive design principles
- Accessible UI with proper ARIA labels

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments in each file
3. Verify all prerequisites are properly installed
4. Ensure MongoDB is running before starting the backend

---

**Happy Note Taking! 📝✨**
