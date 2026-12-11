const express = require('express');
const router = express.Router();
const requireFirebaseAuth = require('../middleware/requireFirebaseAuth');

// Load .env (FIREBASE_WEB_API_KEY) when running on a Node version that supports it.
// If it is unavailable, set FIREBASE_WEB_API_KEY as a normal environment variable instead.
try {
    process.loadEnvFile();
} catch (error) {
    // No .env file found or loadEnvFile not supported - fall back to existing environment variables.
}

const SIGN_IN_URL = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword';

// POST - Verify a registered Firebase email/password and return Firebase tokens.
// Firebase Authentication checks the password; this API never stores or hashes passwords.
router.post('/login', async (req, res) => {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
        return res.status(400).json({
            message: 'Login failed',
            error: 'Both email and password are required.'
        });
    }

    const apiKey = process.env.FIREBASE_WEB_API_KEY;
    if (!apiKey) {
        return res.status(500).json({
            message: 'Login unavailable',
            error: 'Server is missing FIREBASE_WEB_API_KEY.'
        });
    }

    try {
        const response = await fetch(`${SIGN_IN_URL}?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email.trim(), password, returnSecureToken: true })
        });
        const data = await response.json();

        if (!response.ok) {
            const code = (data && data.error && data.error.message) || '';

            if (code.startsWith('TOO_MANY_ATTEMPTS_TRY_LATER')) {
                return res.status(429).json({
                    message: 'Login failed',
                    error: 'Too many failed attempts. Please try again later.'
                });
            }
            if (code === 'USER_DISABLED') {
                return res.status(403).json({
                    message: 'Login failed',
                    error: 'This account has been disabled.'
                });
            }
            if (['EMAIL_NOT_FOUND', 'INVALID_PASSWORD', 'INVALID_LOGIN_CREDENTIALS', 'INVALID_EMAIL'].includes(code)) {
                return res.status(401).json({
                    message: 'Login failed',
                    error: 'Invalid email or password.'
                });
            }
            return res.status(502).json({
                message: 'Login failed',
                error: 'Firebase Authentication rejected the request.',
                firebaseError: code || 'UNKNOWN'
            });
        }

        return res.status(200).json({
            message: 'Login successful',
            accessToken: data.idToken,
            refreshToken: data.refreshToken,
            expiresIn: data.expiresIn
        });
    } catch (error) {
        return res.status(502).json({
            message: 'Login failed',
            error: 'Could not reach Firebase Authentication.'
        });
    }
});

// GET - Return the identity represented by the supplied Firebase ID token.
router.get('/me', requireFirebaseAuth, (req, res) => {
    const { uid, email, name, email_verified } = req.user;
    return res.status(200).json({
        message: 'Authenticated user retrieved successfully',
        user: { uid, email: email || null, name: name || null, emailVerified: Boolean(email_verified) }
    });
});

module.exports = router;
