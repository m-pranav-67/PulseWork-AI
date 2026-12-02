import React, { useState, useEffect } from 'react';
import { getAllProjects, createProject,updateProjectById,deleteProjectById,} from '../services/ProjectApi';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';

const initialFormData = { vendorName: '',email: '',title: '',description: '',category: 'Web Development',budget: '',};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const fetchProjects = async () => {
    setLoading(true);
    try {const data = await getAllProjects(); setProjects(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
      showMessage(error.response?.data?.message || error.message || 'Failed to fetch projects', 'error');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Create Operation
  const handleAddProject = async (e) => {
    e.preventDefault();
    setLoading(true);
    try { await createProject({ ...formData, budget: Number(formData.budget),});
      await fetchProjects();
      setFormData(initialFormData);
      showMessage('Project created successfully!', 'success');
      setLoading(false);
    } catch (error) {
      console.error('Failed to create project:', error);
      showMessage(error.response?.data?.message || error.message || 'Validation or Server Error', 'error');
      setLoading(false);
    }
  };

  // Update Operation
  const handleUpdateProject = async (e) => {
    e.preventDefault();
    if (!editId) return;
    setLoading(true);
    try { await updateProjectById(editId, {...formData,budget: Number(formData.budget),});
      await fetchProjects();
      setEditId(null);
      setFormData(initialFormData);
      showMessage('Project updated successfully!', 'success');
      setLoading(false);
    } catch (error) {
      console.error('Failed to update project:', error);
      showMessage(error.response?.data?.message || error.message || 'Validation or Server Error', 'error');
      setLoading(false);
    }
  };

  const handleStartEdit = (project) => {
    setEditId(project._id);
    setFormData({
      vendorName: project.vendorName || '',
      email: project.email || '',
      title: project.title || '',
      description: project.description || '',
      category: project.category || 'Web Development',
      budget: project.budget || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setFormData(initialFormData);
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }
    setLoading(true);
    try {
      await deleteProjectById(id);
      await fetchProjects();
      if (editId === id) {
        handleCancelEdit();
      }
      showMessage('Project deleted successfully!', 'success');
      setLoading(false);
    } catch (error) {
      console.error('Failed to delete project:', error);
      showMessage(error.response?.data?.message || error.message || 'Failed to delete project', 'error');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Manage Projects
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          Create, update, and manage website and software development projects.
        </p>
      </div>

      {message.text && (
        <div
          className={`p-3 rounded-lg text-sm font-medium border ${
            message.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Project Form */}
      <Card className="w-full max-w-2xl border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold text-gray-900">
            {editId ? 'Edit Project' : 'Post a Project'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={editId ? handleUpdateProject : handleAddProject}
            className="space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="vendorName">Vendor Name</Label>
                <Input
                  id="vendorName"
                  name="vendorName"
                  placeholder="e.g. ABC Technologies"
                  value={formData.vendorName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="vendor@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="title">Project Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="e.g. E-commerce Website Development"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Software Development">Software Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                </select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="budget">Budget (₹)</Label>
                <Input
                  id="budget"
                  name="budget"
                  type="number"
                  placeholder="e.g. 15000"
                  value={formData.budget}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="description">Project Description</Label>
              <Input
                id="description"
                name="description"
                placeholder="Describe project requirements..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {editId ? (
                <>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
                  >
                    Update Project
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
                >
                  Add Project
                </Button>
              )}

              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={fetchProjects}
              >
                Get Projects
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Projects List */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-900">
          Projects List ({projects.length})
        </h3>

        {projects.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-xl border border-dashed border-gray-300 text-gray-500 text-sm">
            No projects found. Add a project above!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <Card
                key={project._id}
                className="flex flex-col justify-between hover:shadow-md transition-shadow border-gray-200 overflow-hidden"
              >
                {project.imageUrl && (
                  <div className="h-40 w-full bg-gray-100 border-b border-gray-200">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-medium">
                      {project.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                      {project.status || 'Open'}
                    </span>
                  </div>
                  <CardTitle className="text-base font-bold text-gray-900 mt-2">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-1.5 text-xs text-gray-600">
                  <p>
                    <span className="text-gray-500">Vendor:</span>{' '}
                    <span className="font-semibold text-gray-800">
                      {project.vendorName}
                    </span>
                  </p>
                  <p>
                    <span className="text-gray-500">Email:</span>{' '}
                    <span className="text-gray-800">{project.email}</span>
                  </p>
                  <p>
                    <span className="text-gray-500">Budget:</span>{' '}
                    <span className="font-semibold text-gray-900">
                      ₹{Number(project.budget).toLocaleString()}
                    </span>
                  </p>
                  <p className="text-gray-500 line-clamp-2 pt-1 border-t border-gray-100">
                    {project.description}
                  </p>
                </CardContent>

                <CardFooter className="pt-2 border-t border-gray-100 flex items-center justify-end gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStartEdit(project)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDeleteProject(project._id)}
                  >
                    Delete
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
