import { deleteNote } from '../services/api';

/**
 * Note List Component
 * 
 * Features:
 * - Display all notes
 * - Show title and content preview (first 100 characters)
 * - Show last updated time
 * - Edit and delete actions
 * - Delete confirmation
 */
function NoteList({ notes, onEdit, onDelete }) {
    const handleDelete = async (id, title) => {
        // Confirmation dialog
        const confirmed = window.confirm(
            `Are you sure you want to delete the note "${title}"?\n\nThis action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            await deleteNote(id);
            onDelete();
        } catch (error) {
            alert('Failed to delete note. Please try again.');
            console.error('Delete error:', error);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMs = now - date;
        const diffInMins = Math.floor(diffInMs / 60000);
        const diffInHours = Math.floor(diffInMs / 3600000);
        const diffInDays = Math.floor(diffInMs / 86400000);

        if (diffInMins < 1) return 'Just now';
        if (diffInMins < 60) return `${diffInMins} min${diffInMins > 1 ? 's' : ''} ago`;
        if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
        if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;

        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getPreview = (content) => {
        if (content.length <= 100) return content;
        return content.substring(0, 100) + '...';
    };

    if (notes.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No notes yet</h3>
                <p>Create your first note to get started!</p>
            </div>
        );
    }

    return (
        <div className="note-list">
            {notes.map((note) => (
                <div key={note._id} className="note-card">
                    <div className="note-content">
                        <h3 className="note-title">{note.title}</h3>
                        <p className="note-preview">{getPreview(note.content)}</p>
                        <div className="note-meta">
                            <span className="note-date">
                                🕒 Updated {formatDate(note.updatedAt)}
                            </span>
                        </div>
                    </div>

                    <div className="note-actions">
                        <button
                            onClick={() => onEdit(note)}
                            className="btn-edit"
                            title="Edit note"
                        >
                            ✏️ Edit
                        </button>
                        <button
                            onClick={() => handleDelete(note._id, note.title)}
                            className="btn-delete"
                            title="Delete note"
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default NoteList;
