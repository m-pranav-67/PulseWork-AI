import express from 'express';
import {
  getAllProjects,
  createProject,
  getProjectById,
  updateProjectById,
  deleteProjectById,
  registerVendor,
} from '../controller/projectController.js';
import validateSchema from '../middleware/validateSchema.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getAllProjects);
router.post('/', upload.single('image'), validateSchema, createProject);
router.get('/:id', getProjectById);
router.put('/:id', upload.single('image'), validateSchema, updateProjectById);
router.delete('/:id', deleteProjectById);
router.post('/register', registerVendor);

export default router;
