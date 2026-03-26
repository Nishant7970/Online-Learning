const jwt = require('jsonwebtoken');

const SECRET_KEY = "mysecretkey"; // later move to .env

const authMiddleware = (req, res, next) => {
  try {
    // 1. Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Format: Bearer <token>
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Invalid token format" });
    }

    // 2. Verify token
    const decoded = jwt.verify(token, SECRET_KEY);

    // 3. Attach user to request
    req.user = decoded;

    // 4. Continue
    next();

  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: "Unauthorized access" });
  }
};

module.exports = authMiddleware;