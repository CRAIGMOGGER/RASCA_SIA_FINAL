const { getAuth } = require('firebase-admin/auth');

// Public requests are limited to GET. Every other API method requires a valid
// Firebase Authentication ID token in: Authorization: Bearer <token>.
const requireFirebaseAuth = async (req, res, next) => {
    const authorization = req.headers.authorization || '';
    const match = authorization.match(/^Bearer\s+(.+)$/i);

    if (!match) {
        return res.status(401).json({
            message: 'Authentication required. Please log in.',
            error: 'Missing or invalid Authorization Bearer token.'
        });
    }

    try {
        const decodedToken = await getAuth().verifyIdToken(match[1]);
        req.user = decodedToken;
        return next();
    } catch (error) {
        return res.status(401).json({
            message: 'Authentication required. Please log in again.',
            error: 'Invalid or expired Firebase ID token.'
        });
    }
};

module.exports = requireFirebaseAuth;
