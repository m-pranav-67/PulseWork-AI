import api from '../lib/api';

export const getAllProjects = async () => {
  const response = await api.get('/projects');
  return response.data;
};

export const createProject = async (projectData) => {
  const response = await api.post('/projects', projectData);
  return response.data;
};

export const getProjectById = async (id) => {
  const response = await api.get(`/projects/${id}`);
  return response.data;
};

export const updateProjectById = async (id, projectData) => {
  const response = await api.put(`/projects/${id}`, projectData);
  return response.data;
};

export const deleteProjectById = async (id) => {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
};

export const registerVendor = async (vendorData) => {
  const response = await api.post('/projects/register', vendorData);
  return response.data;
};
