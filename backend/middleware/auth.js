const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized. No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized. Invalid or expired token.' });
  }
};

exports.requireCustomer = (req, res, next) => {
  if (req.user.user_type !== 'customer') {
    return res.status(403).json({ message: 'Forbidden. Customer access only.' });
  }
  next();
};

exports.requireArtisan = (req, res, next) => {
  if (req.user.user_type !== 'artisan') {
    return res.status(403).json({ message: 'Forbidden. Artisan access only.' });
  }
  next();
};
