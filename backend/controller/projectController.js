import mongoose from 'mongoose';
import Project from '../model/Project.js';

// 1. getAllProjects
export const getAllProjects = async (req, res, next) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (error) {
    next(error);
  }
};

// 2. createProject
export const createProject = async (req, res, next) => {
  try {
    const { vendorName, email, title, description, category, budget, status } = req.body;
    const project = await Project.create({
      vendorName,
      email,
      title,
      description,
      category,
      budget,
      status: status || 'Open',
    });
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

// 3. getProjectById
export const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

// 4. updateProjectById
export const updateProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }
    const { vendorName, email, title, description, category, budget, status } = req.body;
    const updateData = { vendorName, email, title, description, category, budget };
    if (status) updateData.status = status;

    const project = await Project.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

// 5. deleteProjectById
export const deleteProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }
    const project = await Project.findByIdAndDelete(id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    next(error);
  }
};
