import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllNotes } from '../services/api';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';

/**
 * Notes Page Component (Protected)
 * 
 * Features:
 * - JWT validation on mount
 * - Logout functionality
 * - Total notes count
 * - Create, edit, and delete notes
 */
function Notes() {
    const [notes, setNotes] = useState([]);
    const [editingNote, setEditingNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is authenticated
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        if (!token) {
            navigate('/login');
            return;
        }

        if (userStr) {
            setUser(JSON.parse(userStr));
        }

        // Fetch notes on component mount
        fetchNotes();
    }, [navigate]);

    const fetchNotes = async () => {
        try {
            setLoading(true);
            const data = await getAllNotes();
            setNotes(data.notes || []);
        } catch (error) {
            console.error('Error fetching notes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const handleNoteCreated = () => {
        fetchNotes();
        setEditingNote(null);
    };

    const handleEdit = (note) => {
        setEditingNote(note);
    };

    const handleCancelEdit = () => {
        setEditingNote(null);
    };

    const handleDelete = () => {
        fetchNotes();
    };

    return (
        <div className="notes-container">
            {/* Header */}
            <header className="notes-header">
                <div className="header-content">
                    <div>
                        <h1 className="notes-title">📝 My Notes</h1>
                        {user && <p className="notes-subtitle">Welcome, {user.email}</p>}
                    </div>
                    <button onClick={handleLogout} className="btn-logout">
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="notes-main">
                <div className="notes-content">
                    {/* Note Form */}
                    <NoteForm
                        editingNote={editingNote}
                        onNoteCreated={handleNoteCreated}
                        onCancelEdit={handleCancelEdit}
                    />

                    {/* Notes Count */}
                    <div className="notes-count">
                        Total Notes: <span className="count-number">{notes.length}</span>
                    </div>

                    {/* Notes List */}
                    {loading ? (
                        <div className="loading">Loading notes...</div>
                    ) : (
                        <NoteList
                            notes={notes}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}

export default Notes;
