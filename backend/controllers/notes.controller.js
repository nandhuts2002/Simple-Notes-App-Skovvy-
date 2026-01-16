import Note from '../models/Note.js';

/**
 * Create Note Controller
 * 
 * POST /api/notes
 * 
 * Request Body:
 * {
 *   "title": "My Note Title",
 *   "content": "Note content here"
 * }
 * 
 * Requires: JWT Authentication
 */
export const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        const userId = req.user.userId; // From JWT middleware

        // Validate input
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: 'Title and content are required'
            });
        }

        if (title.trim() === '' || content.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Title and content cannot be empty'
            });
        }

        // Create note
        const note = await Note.create({
            userId,
            title: title.trim(),
            content: content.trim()
        });

        res.status(201).json({
            success: true,
            message: 'Note created successfully',
            note
        });
    } catch (error) {
        console.error('Create Note Error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating note',
            error: error.message
        });
    }
};

/**
 * Get All Notes Controller
 * 
 * GET /api/notes
 * 
 * Returns all notes for the authenticated user
 * Sorted by updatedAt (DESC)
 * Includes total count
 * 
 * Requires: JWT Authentication
 */
export const getNotes = async (req, res) => {
    try {
        const userId = req.user.userId; // From JWT middleware

        // Get all notes for this user, sorted by most recently updated
        const notes = await Note.find({ userId })
            .sort({ updatedAt: -1 })
            .select('-__v');

        res.status(200).json({
            success: true,
            count: notes.length,
            notes
        });
    } catch (error) {
        console.error('Get Notes Error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching notes',
            error: error.message
        });
    }
};

/**
 * Get Single Note by ID Controller
 * 
 * GET /api/notes/:id
 * 
 * Returns a single note only if it belongs to the authenticated user
 * 
 * Requires: JWT Authentication
 */
export const getNoteById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId; // From JWT middleware

        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        // Security check: Ensure note belongs to authenticated user
        if (note.userId.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You do not have permission to view this note.'
            });
        }

        res.status(200).json({
            success: true,
            note
        });
    } catch (error) {
        console.error('Get Note By ID Error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while fetching note',
            error: error.message
        });
    }
};

/**
 * Update Note Controller
 * 
 * PUT /api/notes/:id
 * 
 * Request Body:
 * {
 *   "title": "Updated Title",
 *   "content": "Updated content"
 * }
 * 
 * Updates a note only if it belongs to the authenticated user
 * 
 * Requires: JWT Authentication
 */
export const updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const userId = req.user.userId; // From JWT middleware

        // Validate input
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: 'Title and content are required'
            });
        }

        if (title.trim() === '' || content.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Title and content cannot be empty'
            });
        }

        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        // Security check: Ensure note belongs to authenticated user
        if (note.userId.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You do not have permission to update this note.'
            });
        }

        // Update note
        note.title = title.trim();
        note.content = content.trim();
        note.updatedAt = Date.now();
        await note.save();

        res.status(200).json({
            success: true,
            message: 'Note updated successfully',
            note
        });
    } catch (error) {
        console.error('Update Note Error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while updating note',
            error: error.message
        });
    }
};

/**
 * Delete Note Controller
 * 
 * DELETE /api/notes/:id
 * 
 * Deletes a note only if it belongs to the authenticated user
 * 
 * Requires: JWT Authentication
 */
export const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId; // From JWT middleware

        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        // Security check: Ensure note belongs to authenticated user
        if (note.userId.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You do not have permission to delete this note.'
            });
        }

        await Note.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Note deleted successfully'
        });
    } catch (error) {
        console.error('Delete Note Error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while deleting note',
            error: error.message
        });
    }
};
