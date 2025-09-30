const jwt = require("jsonwebtoken");

// User Authentication Middleware
const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  //  Check for Bearer token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token is required" });
  }

  const token = authHeader.split(" ")[1];

  try { 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.userId && decoded.role !== "admin") {
  return res.status(400).json({ message: "Invalid token payload" });
}

    // Ensure token has userId or fallback to _id
    const userId = decoded.userId || decoded._id;
    if (!userId) {
      return res.status(400).json({ message: "Invalid token payload" });
    }

    //  Attach userId to req object
    req.userId = userId;

    //  Attach full decoded token for admin check
    req.user = decoded;

    //  Continue to next middleware/route
    next();

  } catch (error) {
    console.error("❌ Token verification failed:", error.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

//  Admin Protection Middleware
const protectAdmin = (req, res, next) => {
  if (req.user?.role === "admin") {
    return next();
  }
  return res.status(403).json({ message: "Access denied: Admins only" });
};

module.exports = {
  auth,
  protectAdmin,
};
