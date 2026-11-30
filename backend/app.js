import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import projectRouter from './route/projectRouter.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(helmet());

// Allow requests from Vite frontend development origin
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

// Mount project router
app.use('/api/projects', projectRouter);

// Centralized error handler
app.use(errorHandler);

export default app;
