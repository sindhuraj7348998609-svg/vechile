const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    // This looks for "Bearer <token>"
    const token = authHeader && authHeader.split(' ')[1]; 

    if (!token) {
        return res.status(401).json({ message: "Access Denied" });
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // Should contain { id: ... }
        next();
    } catch (err) {
        // This is the error you are seeing now
        res.status(400).json({ message: "Invalid Token" });
    }
};