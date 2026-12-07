import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  getActivities,
  createActivity,
  getMessages,
  sendMessage,
} from '../controller/workspaceController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/activities/:projectId', getActivities);
router.post('/activities/:projectId', createActivity);
router.get('/messages/:projectId', getMessages);
router.post('/messages/:projectId', sendMessage);

export default router;
