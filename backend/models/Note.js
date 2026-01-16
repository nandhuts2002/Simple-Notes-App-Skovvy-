import mongoose from 'mongoose';

/**
 * Note Schema
 * 
 * Fields:
 * - userId: Reference to the user who owns this note (required)
 * - title: Note title (required)
 * - content: Note content (required)
 * - createdAt: Note creation timestamp
 * - updatedAt: Last update timestamp
 */
const noteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Content is required'],
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Create index on userId for faster queries
noteSchema.index({ userId: 1 });

const Note = mongoose.model('Note', noteSchema);

export default Note;
