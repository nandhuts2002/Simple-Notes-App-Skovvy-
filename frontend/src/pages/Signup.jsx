import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signup } from '../services/api';

/**
 * Signup Page Component
 * 
 * Features:
 * - Email and password form
 * - Form validation
 * - Error/success message display
 * - Redirect to login on success
 */
function Signup() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Validate individual field
    const validateField = (name, value) => {
        switch (name) {
            case 'firstName':
                if (!value.trim()) return 'First name is required';
                if (value.trim().length < 2) return 'First name must be at least 2 characters';
                return '';

            case 'lastName':
                if (!value.trim()) return 'Last name is required';
                if (value.trim().length < 2) return 'Last name must be at least 2 characters';
                return '';

            case 'email':
                if (!value.trim()) return 'Email is required';
                if (!/^\S+@\S+\.\S+$/.test(value)) return 'Please enter a valid email address';
                return '';

            case 'password':
                if (!value) return 'Password is required';
                if (value.length < 6) return 'Password must be at least 6 characters';
                return '';

            default:
                return '';
        }
    };

    // Handle field blur
    const handleBlur = (field) => {
        setTouched({ ...touched, [field]: true });
        // Use the current state value for validation
        let valueToValidate;
        switch (field) {
            case 'firstName': valueToValidate = firstName; break;
            case 'lastName': valueToValidate = lastName; break;
            case 'email': valueToValidate = email; break;
            case 'password': valueToValidate = password; break;
            default: valueToValidate = '';
        }
        const error = validateField(field, valueToValidate);
        setErrors((prevErrors) => ({ ...prevErrors, [field]: error }));
    };

    // Handle field change
    const handleChange = (field, value) => {
        // Update value
        switch (field) {
            case 'firstName': setFirstName(value); break;
            case 'lastName': setLastName(value); break;
            case 'email': setEmail(value); break;
            case 'password': setPassword(value); break;
            default: break;
        }

        // Validate if field was touched
        if (touched[field]) {
            const error = validateField(field, value);
            setErrors((prevErrors) => ({ ...prevErrors, [field]: error }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess('');
        setErrors({}); // Clear previous submission errors

        // Mark all fields as touched
        setTouched({
            firstName: true,
            lastName: true,
            email: true,
            password: true
        });

        // Validate all fields
        const newErrors = {
            firstName: validateField('firstName', firstName),
            lastName: validateField('lastName', lastName),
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
            const data = await signup(firstName, lastName, email, password);
            setSuccess(data.message || 'Account created successfully! Redirecting to login...');

            // Redirect to login after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setErrors({ submit: err.response?.data?.message || 'Signup failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">Create Account</h1>
                <p className="auth-subtitle">Sign up to start taking notes</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input
                            type="text"
                            id="firstName"
                            value={firstName}
                            onChange={(e) => handleChange('firstName', e.target.value)}
                            onBlur={() => handleBlur('firstName')}
                            disabled={loading}
                            autoComplete="given-name"
                            className={touched.firstName && errors.firstName ? 'error' : ''}
                        />
                        {touched.firstName && errors.firstName && (
                            <span className="field-error">{errors.firstName}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input
                            type="text"
                            id="lastName"
                            value={lastName}
                            onChange={(e) => handleChange('lastName', e.target.value)}
                            onBlur={() => handleBlur('lastName')}
                            disabled={loading}
                            autoComplete="family-name"
                            className={touched.lastName && errors.lastName ? 'error' : ''}
                        />
                        {touched.lastName && errors.lastName && (
                            <span className="field-error">{errors.lastName}</span>
                        )}
                    </div>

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
                            autoComplete="new-password"
                            className={touched.password && errors.password ? 'error' : ''}
                        />
                        {touched.password && errors.password && (
                            <span className="field-error">{errors.password}</span>
                        )}
                    </div>

                    {errors.submit && <div className="error-message">{errors.submit}</div>}
                    {success && <div className="success-message">{success}</div>}

                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;
