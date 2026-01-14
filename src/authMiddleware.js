const jwt = require('jsonwebtoken');

module.exports = function authMiddleware(requiredScope) {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ error: 'Missing token' });
        }

        const token = authHeader.split(' ')[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
                algorithms: ['RS256']
            });

            if (requiredScope && !decoded.scopes?.includes(requiredScope)) {
                return res.status(403).json({ error: 'Forbidden' });
            }

            // Attach trusted identity
            req.identity = decoded;
            next();
        } catch (err) {
            return res.status(401).json({ error: 'Invalid token' });
        }
    };
};
