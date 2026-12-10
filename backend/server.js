import http from 'http';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';
import app from './app.js';
import connectDB from './config/db.js';
import logger from './config/logger.js';
import Vendor from './model/Vendor.js';

dotenv.config();

const PORT = process.env.PORT || 5000;
const getJwtSecret = () => process.env.JWT_SECRET || 'freelancers_hub_secret_key';

const server = http.createServer(app);

const envOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((u) => u.trim().replace(/\/+$/, ''))
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      if (!origin || envOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  },
});

app.set('io', io);

// Parse cookie string helper
const parseCookies = (cookieHeader = '') => {
  const cookies = {};
  cookieHeader.split(';').forEach((part) => {
    const [key, ...val] = part.trim().split('=');
    if (key) cookies[key] = decodeURIComponent(val.join('='));
  });
  return cookies;
};

// Socket.io JWT HttpOnly cookie authentication middleware
io.use(async (socket, next) => {
  try {
    const cookies = parseCookies(socket.handshake.headers.cookie);
    const token = cookies.token;

    if (!token) {
      logger.warn('Unauthorized Socket.io access attempt: missing token');
      return next(new Error('Authentication error: No token provided'));
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await Vendor.findById(decoded.id);

    if (!user) {
      logger.warn('Unauthorized Socket.io access attempt: user not found');
      return next(new Error('Authentication error: User not found'));
    }

    socket.user = user;
    next();
  } catch (error) {
    logger.warn('Unauthorized Socket.io access attempt: invalid token', {
      error: error.message,
    });
    return next(new Error('Authentication error: Invalid token'));
  }
});

io.on('connection', (socket) => {
  logger.info('User connected to Socket.io', {
    event: 'connection',
    userId: socket.user._id,
  });

  socket.on('joinRoom', (projectId) => {
    if (projectId) {
      socket.join(projectId);
      logger.info('User joined workspace room', {
        event: 'joinRoom',
        userId: socket.user._id,
        projectId,
      });
    }
  });

  socket.on('disconnect', () => {
    logger.info('User disconnected from Socket.io', {
      event: 'disconnect',
      userId: socket.user._id,
    });
  });
});

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
