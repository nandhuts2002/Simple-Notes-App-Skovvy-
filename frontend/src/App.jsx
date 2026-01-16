import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Notes from './pages/Notes';

/**
 * Protected Route Component
 * Checks authentication and redirects if needed
 */
function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

/**
 * Main App Component
 * 
 * Features:
 * - React Router configuration
 * - Protected route for Notes page
 * - Redirect to login if not authenticated
 */
function App() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />

                {/* Protected Route */}
                <Route
                    path="/notes"
                    element={
                        <ProtectedRoute>
                            <Notes />
                        </ProtectedRoute>
                    }
                />

                {/* Default Route */}
                <Route
                    path="/"
                    element={
                        localStorage.getItem('token') ?
                            <Navigate to="/notes" replace /> :
                            <Navigate to="/login" replace />
                    }
                />

                {/* 404 Route */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
