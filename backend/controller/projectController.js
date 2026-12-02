import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import Project from '../model/Project.js';
import Vendor from '../model/Vendor.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/uploadToCloudinary.js';

// Register Vendor with bcrypt password hashing
export const registerVendor = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const vendor = await Vendor.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      password: hashedPassword,
      role: 'vendor',
    });

    res.status(201).json({
      success: true,
      message: 'Vendor registered successfully',
      vendor: {
        _id: vendor._id,
        name: vendor.name,
        email: vendor.email,
        role: vendor.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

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
  let uploadedPublicId = '';
  try {
    let imageUrl = '';
    let imagePublicId = '';

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
      uploadedPublicId = result.public_id;
    }

    const { vendorName, email, title, description, category, budget, status } = req.body;
    const project = await Project.create({
      vendorName,
      email,
      title,
      description,
      category,
      budget,
      status: status || 'Open',
      imageUrl,
      imagePublicId,
    });
    res.status(201).json(project);
  } catch (error) {
    if (uploadedPublicId) {
      await deleteFromCloudinary(uploadedPublicId);
    }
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
  let newlyUploadedPublicId = '';
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const existingProject = await Project.findById(id);
    if (!existingProject) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const { vendorName, email, title, description, category, budget, status } = req.body;
    const updateData = { vendorName, email, title, description, category, budget };
    if (status) updateData.status = status;

    const previousPublicId = existingProject.imagePublicId;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      updateData.imageUrl = result.secure_url;
      updateData.imagePublicId = result.public_id;
      newlyUploadedPublicId = result.public_id;
    }

    const project = await Project.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (req.file && previousPublicId) {
      await deleteFromCloudinary(previousPublicId);
    }
    res.status(200).json(project);
  } catch (error) {
    if (newlyUploadedPublicId) {
      await deleteFromCloudinary(newlyUploadedPublicId);
    }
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
    if (project.imagePublicId) {
      await deleteFromCloudinary(project.imagePublicId);
    }
    res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    next(error);
  }
};
