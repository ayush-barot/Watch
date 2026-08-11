import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Middleware to protect routes that require JWT authentication
 */
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'aurelis_secret_key_2026'
      );

      // Fetch user without password hash
      const user = await User.findById(decoded.id).select('-password');

      if (user) {
        req.user = user;
        return next();
      }

      // Fallback for mock users when DB is running in mock mode
      if (decoded.id === 'usr_admin_1') {
        req.user = {
          _id: 'usr_admin_1',
          name: 'AURELIS Executive',
          email: 'admin@aurelis.com',
          role: 'admin',
        };
        return next();
      }

      return res.status(401).json({ message: 'User authorization failed' });
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

/**
 * Middleware to enforce Admin role privileges
 */
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
};
