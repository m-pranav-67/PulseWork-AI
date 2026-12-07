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

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const askAi = async (question) => {
  const response = await api.post('/chat', { question });
  return response.data;
};

export const getWorkspaceActivities = async (projectId) => {
  const response = await api.get(`/workspace/activities/${projectId}`);
  return response.data;
};

export const postWorkspaceActivity = async (projectId, message) => {
  const response = await api.post(`/workspace/activities/${projectId}`, { message });
  return response.data;
};

export const getWorkspaceMessages = async (projectId) => {
  const response = await api.get(`/workspace/messages/${projectId}`);
  return response.data;
};

export const sendWorkspaceMessage = async (projectId, content) => {
  const response = await api.post(`/workspace/messages/${projectId}`, { content });
  return response.data;
};
