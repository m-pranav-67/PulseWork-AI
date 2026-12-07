import sanitizeHtml from 'sanitize-html';
import Activity from '../model/Activity.js';
import Message from '../model/Message.js';
import logger from '../config/logger.js';

const sanitizeText = (text) =>
  sanitizeHtml(String(text || ''), { allowedTags: [], allowedAttributes: {} }).trim();

// GET /api/workspace/activities/:projectId
export const getActivities = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const activities = await Activity.find({ projectId }).sort({ createdAt: 1 });
    res.status(200).json(activities);
  } catch (error) {
    logger.error('Error fetching activities', {
      userId: req.user?._id,
      projectId: req.params.projectId,
      error: error.message,
    });
    next(error);
  }
};

// POST /api/workspace/activities/:projectId
export const createActivity = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const cleanMessage = sanitizeText(req.body.message);

    if (!cleanMessage) {
      return res.status(400).json({ success: false, message: 'Activity message is required' });
    }

    const activity = await Activity.create({
      projectId,
      userId: req.user._id,
      userName: req.user.name,
      message: cleanMessage,
    });

    const io = req.app.get('io');
    if (io) {
      io.to(projectId).emit('newActivity', activity);
    }

    logger.info('Activity feed event emitted', {
      event: 'newActivity',
      userId: req.user._id,
      projectId,
    });

    res.status(201).json(activity);
  } catch (error) {
    logger.error('Error creating activity', {
      userId: req.user?._id,
      projectId: req.params.projectId,
      error: error.message,
    });
    next(error);
  }
};

// GET /api/workspace/messages/:projectId
export const getMessages = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const messages = await Message.find({ projectId }).sort({ createdAt: 1 });
    res.status(200).json(messages);
  } catch (error) {
    logger.error('Error fetching messages', {
      userId: req.user?._id,
      projectId: req.params.projectId,
      error: error.message,
    });
    next(error);
  }
};

// POST /api/workspace/messages/:projectId
export const sendMessage = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const cleanContent = sanitizeText(req.body.content);

    if (!cleanContent) {
      return res.status(400).json({ success: false, message: 'Message content is required' });
    }

    const message = await Message.create({
      projectId,
      senderId: req.user._id,
      senderName: req.user.name,
      content: cleanContent,
    });

    const io = req.app.get('io');
    if (io) {
      io.to(projectId).emit('newMessage', message);
      io.to(projectId).emit('notification', {
        projectId,
        senderName: req.user.name,
        text: `New message from ${req.user.name}`,
      });
    }

    logger.info('Message sent successfully', {
      event: 'newMessage',
      userId: req.user._id,
      projectId,
    });

    res.status(201).json(message);
  } catch (error) {
    logger.error('Error sending message', {
      userId: req.user?._id,
      projectId: req.params.projectId,
      error: error.message,
    });
    next(error);
  }
};
