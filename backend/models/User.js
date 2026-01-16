import mongoose from 'mongoose';

/**
 * User Schema
 * 
 * Fields:
 * - firstName: User's first name
 * - lastName: User's last name
 * - email: Unique user email (lowercase, required)
 * - password_hash: Hashed password using bcrypt (required)
 * - createdAt: Account creation timestamp
 */
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
        trim: true
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    password_hash: {
        type: String,
        required: [true, 'Password is required']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create index on email for faster lookups
userSchema.index({ email: 1 });

const User = mongoose.model('User', userSchema);

export default User;
