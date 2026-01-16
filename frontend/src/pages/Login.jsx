import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';

/**
 * Login Page Component
 * 
 * Features:
 * - Email and password form
 * - Form validation
 * - JWT storage in localStorage
 * - Redirect to notes page on success
 */
function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Validate individual field
    const validateField = (name, value) => {
        switch (name) {
            case 'email':
                if (!value.trim()) return 'Email is required';
                if (!/^\S+@\S+\.\S+$/.test(value)) return 'Please enter a valid email address';
                return '';

            case 'password':
                if (!value) return 'Password is required';
                return '';

            default:
                return '';
        }
    };

    // Handle field blur
    const handleBlur = (field) => {
        setTouched({ ...touched, [field]: true });
        const valueToValidate = field === 'email' ? email : password;
        const error = validateField(field, valueToValidate);
        setErrors({ ...errors, [field]: error });
    };

    // Handle field change
    const handleChange = (field, value) => {
        // Update value
        if (field === 'email') setEmail(value);
        else if (field === 'password') setPassword(value);

        // Validate if field was touched
        if (touched[field]) {
            const error = validateField(field, value);
            setErrors({ ...errors, [field]: error });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Mark all fields as touched
        setTouched({ email: true, password: true });

        // Validate all fields
        const newErrors = {
            email: validateField('email', email),
            password: validateField('password', password)
        };

        setErrors(newErrors);

        // Check if there are any errors
        if (Object.values(newErrors).some(error => error)) {
            return;
        }

        setLoading(true);

        try {
            const data = await login(email, password);

            console.log('Login successful:', data);

            // Store JWT token and user info in localStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            console.log('Token stored:', localStorage.getItem('token'));

            // Redirect to notes page
            console.log('Redirecting to /notes...');
            navigate('/notes');
        } catch (err) {
            console.error('Login error:', err);
            setErrors({ submit: err.response?.data?.message || 'Login failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">Welcome Back</h1>
                <p className="auth-subtitle">Log in to access your notes</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            onBlur={() => handleBlur('email')}
                            disabled={loading}
                            autoComplete="email"
                            className={touched.email && errors.email ? 'error' : ''}
                        />
                        {touched.email && errors.email && (
                            <span className="field-error">{errors.email}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => handleChange('password', e.target.value)}
                            onBlur={() => handleBlur('password')}
                            placeholder="••••••••"
                            disabled={loading}
                            autoComplete="current-password"
                            className={touched.password && errors.password ? 'error' : ''}
                        />
                        {touched.password && errors.password && (
                            <span className="field-error">{errors.password}</span>
                        )}
                    </div>

                    {errors.submit && <div className="error-message">{errors.submit}</div>}

                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Logging in...' : 'Log In'}
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
