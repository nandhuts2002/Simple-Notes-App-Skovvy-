import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import notesRoutes from './routes/notes.routes.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors()); // Enable CORS for all origins
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request bodies

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Notes API Server is running',
        version: '1.0.0'
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});

/**
 * Sample API Requests (using cURL):
 * 
 * 1. Signup:
 * curl -X POST http://localhost:5000/api/auth/signup \
 *   -H "Content-Type: application/json" \
 *   -d '{"email":"test@example.com","password":"password123"}'
 * 
 * 2. Login:
 * curl -X POST http://localhost:5000/api/auth/login \
 *   -H "Content-Type: application/json" \
 *   -d '{"email":"test@example.com","password":"password123"}'
 * 
 * 3. Create Note (replace YOUR_JWT_TOKEN):
 * curl -X POST http://localhost:5000/api/notes \
 *   -H "Content-Type: application/json" \
 *   -H "Authorization: Bearer YOUR_JWT_TOKEN" \
 *   -d '{"title":"My First Note","content":"This is the content of my note"}'
 * 
 * 4. Get All Notes:
 * curl -X GET http://localhost:5000/api/notes \
 *   -H "Authorization: Bearer YOUR_JWT_TOKEN"
 * 
 * 5. Update Note (replace NOTE_ID and YOUR_JWT_TOKEN):
 * curl -X PUT http://localhost:5000/api/notes/NOTE_ID \
 *   -H "Content-Type: application/json" \
 *   -H "Authorization: Bearer YOUR_JWT_TOKEN" \
 *   -d '{"title":"Updated Title","content":"Updated content"}'
 * 
 * 6. Delete Note (replace NOTE_ID and YOUR_JWT_TOKEN):
 * curl -X DELETE http://localhost:5000/api/notes/NOTE_ID \
 *   -H "Authorization: Bearer YOUR_JWT_TOKEN"
 */
