import express from 'express';
import ai from '../config/gemini.js';
import sanitizeOutput from '../utils/sanitizeOutput.js';
import aiRateLimiter from '../middleware/aiRateLimiter.js';

const router = express.Router();

const askGemini = async (req, res, next) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== 'string' || !question.trim()) {
      return res.status(400).json({ message: 'Enter the question' });
    }
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: question.trim(),
    });
    const ans = sanitizeOutput(response.text || '');
    return res.status(200).json({ success: true, ans });
  } catch (error) {
    next(error);
  }
};

router.post('/', aiRateLimiter, askGemini);

export default router;
