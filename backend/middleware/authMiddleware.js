import jwt from 'jsonwebtoken';
import Vendor from '../model/Vendor.js';

const getJwtSecret = () => process.env.JWT_SECRET || 'freelancers_hub_secret_key';

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, no token provided',
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await Vendor.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, user not found',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, invalid token',
    });
  }
};

export default authMiddleware;
