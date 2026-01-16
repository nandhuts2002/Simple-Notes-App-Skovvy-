import { useState, useEffect } from 'react';
import { createNote, updateNote } from '../services/api';

/**
 * Note Form Component
 * 
 * Features:
 * - Create new note
 * - Edit existing note
 * - Form validation
 * - Cancel editing
 */
function NoteForm({ editingNote, onNoteCreated, onCancelEdit }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [loading, setLoading] = useState(false);

    // Populate form when editing
    useEffect(() => {
        if (editingNote) {
            setTitle(editingNote.title);
            setContent(editingNote.content);
        } else {
            setTitle('');
            setContent('');
        }
        setErrors({});
        setTouched({});
    }, [editingNote]);

    // Validate individual field
    const validateField = (name, value) => {
        switch (name) {
            case 'title':
                if (!value.trim()) return 'Title is required';
                if (value.trim().length < 3) return 'Title must be at least 3 characters';
                return '';

            case 'content':
                if (!value.trim()) return 'Content is required';
                if (value.trim().length < 10) return 'Content must be at least 10 characters';
                return '';

            default:
                return '';
        }
    };

    // Handle field blur
    const handleBlur = (field) => {
        setTouched({ ...touched, [field]: true });
        const value = field === 'title' ? title : content;
        const error = validateField(field, value);
        setErrors({ ...errors, [field]: error });
    };

    // Handle field change
    const handleChange = (field, value) => {
        // Update value
        if (field === 'title') setTitle(value);
        else if (field === 'content') setContent(value);

        // Validate if field was touched
        if (touched[field]) {
            const error = validateField(field, value);
            setErrors({ ...errors, [field]: error });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Mark all fields as touched
        setTouched({ title: true, content: true });

        // Validate all fields
        const newErrors = {
            title: validateField('title', title),
            content: validateField('content', content)
        };

        setErrors(newErrors);

        // Check if there are any errors
        if (Object.values(newErrors).some(error => error)) {
            return;
        }

        setLoading(true);

        try {
            if (editingNote) {
                // Update existing note
                await updateNote(editingNote._id, title.trim(), content.trim());
            } else {
                // Create new note
                await createNote(title.trim(), content.trim());
            }

            // Reset form
            setTitle('');
            setContent('');
            setTouched({});
            setErrors({});
            onNoteCreated();
        } catch (err) {
            setErrors({ submit: err.response?.data?.message || 'Failed to save note. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setTitle('');
        setContent('');
        setErrors({});
        setTouched({});
        onCancelEdit();
    };

    return (
        <div className="note-form-container">
            <h2 className="form-title">
                {editingNote ? '✏️ Edit Note' : '➕ Create New Note'}
            </h2>

            <form onSubmit={handleSubmit} className="note-form">
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        onBlur={() => handleBlur('title')}
                        placeholder="Enter note title..."
                        disabled={loading}
                        className={touched.title && errors.title ? 'error' : ''}
                    />
                    {touched.title && errors.title && (
                        <span className="field-error">{errors.title}</span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="content">Content</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => handleChange('content', e.target.value)}
                        onBlur={() => handleBlur('content')}
                        placeholder="Enter note content..."
                        rows="6"
                        disabled={loading}
                        className={touched.content && errors.content ? 'error' : ''}
                    />
                    {touched.content && errors.content && (
                        <span className="field-error">{errors.content}</span>
                    )}
                </div>

                {errors.submit && <div className="error-message">{errors.submit}</div>}

                <div className="form-actions">
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Saving...' : editingNote ? 'Update Note' : 'Create Note'}
                    </button>

                    {editingNote && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="btn-secondary"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default NoteForm;
