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

// Allow requests from Vite frontend development origin
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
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
