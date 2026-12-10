import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import projectRouter from './route/projectRouter.js';
import authRouter from './route/authRouter.js';
import chatRouter from './route/chatRouter.js';
import workspaceRouter from './route/workspaceRouter.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

const envOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((u) => u.trim().replace(/\/+$/, ''))
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

// Allow requests from configured frontend origin and Vercel deployments
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || envOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

// Mount routers
app.use('/api/auth', authRouter);
app.use('/api/projects', projectRouter);
app.use('/api/chat', chatRouter);
app.use('/api/workspace', workspaceRouter);

// Centralized error handler
app.use(errorHandler);

export default app;
