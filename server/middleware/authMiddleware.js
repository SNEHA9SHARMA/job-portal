const { verifyToken } = require("../config/jwt");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token missing" });
  }

  const token = authHeader.split(" ")[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  // Attach user info to request
  req.user = {
    id: decoded.userId,
    role: decoded.role,
    recruiterId: decoded.recruiterId || null,
  };

  next();
}

module.exports = authMiddleware;
