const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const accessToken = authHeader?.split(" ")[1];

  if (!accessToken) {
    return tryRefreshToken(req, res, next);
  }

  jwt.verify(accessToken, process.env.JWT_SECRET, (err, decoded) => {
    if (!err) {
      req.user = { userId: decoded.userId };
      return next();
    }

    if (err.name === "TokenExpiredError") {
      return tryRefreshToken(req, res, next);
    }

    return res.status(401).json({ message: "Invalid token" });
  });
};

const tryRefreshToken = (req, res, next) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ message: "Please login again" });
  }

  jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET,(err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "Refresh token expired" });
      }

      const newAccessToken = jwt.sign(
        { userId: decoded.userId },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
      );

      res.setHeader("x-access-token", newAccessToken);

      req.user = { userId: decoded.userId };
      next();
    }
  );
};

module.exports = authMiddleware;