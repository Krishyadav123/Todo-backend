const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if header exists
    if (!authHeader)
      return res.status(401).json({ message: 'No token, authorization denied' });

    // Format: Bearer TOKEN
    const token = authHeader.split(' ')[1];

    if (!token)
      return res.status(401).json({ message: 'Token missing' });

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // console.log("decoded -", decoded)

    // Attach user info to request
    req.user = decoded;


    // console.log("req-user --",req.user)

    next(); // move to next function

  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = authMiddleware;
