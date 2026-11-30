import express from 'express';
import {
  getAllProjects,
  createProject,
  getProjectById,
  updateProjectById,
  deleteProjectById,
} from '../controller/projectController.js';
import validateSchema from '../middleware/validateSchema.js';

const router = express.Router();

router.get('/', getAllProjects);
router.post('/', validateSchema, createProject);
router.get('/:id', getProjectById);
router.put('/:id', validateSchema, updateProjectById);
router.delete('/:id', deleteProjectById);

export default router;
