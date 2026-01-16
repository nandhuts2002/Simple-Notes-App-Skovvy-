import express from 'express';
import {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
} from '../controllers/notes.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * Notes Routes (All Protected by JWT Authentication)
 * 
 * POST   /api/notes      - Create new note
 * GET    /api/notes      - Get all notes for authenticated user
 * GET    /api/notes/:id  - Get single note by ID
 * PUT    /api/notes/:id  - Update note by ID
 * DELETE /api/notes/:id  - Delete note by ID
 */

// Apply JWT middleware to all routes
router.use(authMiddleware);

router.post('/', createNote);
router.get('/', getNotes);
router.get('/:id', getNoteById);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

export default router;
