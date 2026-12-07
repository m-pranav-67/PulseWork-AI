import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Pencil, Trash2, Eye, FolderKanban, RefreshCw } from 'lucide-react';
import {
  getAllProjects,
  createProject,
  updateProjectById,
  deleteProjectById,
} from '../services/ProjectApi';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { EmptyState } from './ui/empty-state';

const initialFormData = {
  vendorName: '',
  email: '',
  title: '',
  description: '',
  category: 'Web Development',
  budget: '',
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Filters & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await getAllProjects();
      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      showMessage(error.response?.data?.message || error.message || 'Failed to fetch projects', 'error');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createProject({ ...formData, budget: Number(formData.budget) });
      await fetchProjects();
      setFormData(initialFormData);
      showMessage('Project created successfully!', 'success');
    } catch (error) {
      showMessage(error.response?.data?.message || error.message || 'Validation or Server Error', 'error');
    }
    setSubmitting(false);
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();
    if (!editId) return;
    setSubmitting(true);
    try {
      await updateProjectById(editId, { ...formData, budget: Number(formData.budget) });
      await fetchProjects();
      setEditId(null);
      setFormData(initialFormData);
      showMessage('Project updated successfully!', 'success');
    } catch (error) {
      showMessage(error.response?.data?.message || error.message || 'Validation or Server Error', 'error');
    }
    setSubmitting(false);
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
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteProjectById(id);
      await fetchProjects();
      if (editId === id) handleCancelEdit();
      showMessage('Project deleted successfully!', 'success');
    } catch (error) {
      showMessage(error.response?.data?.message || error.message || 'Failed to delete project', 'error');
    }
  };

  // Filtered & Sorted list
  const filteredProjects = projects
    .filter((p) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.vendorName?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q);
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || (p.status || 'Open') === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'budget-high') return Number(b.budget) - Number(a.budget);
      if (sortBy === 'budget-low') return Number(a.budget) - Number(b.budget);
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Manage Projects
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Create, update, filter, and manage website and software development projects.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchProjects} disabled={loading}>
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {message.text && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            message.type === 'error'
              ? 'border-rose-200 bg-rose-50 text-rose-700'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Project Form */}
      <Card className="border-slate-200 shadow-xs">
        <CardHeader className="border-b border-slate-100 pb-3">
          <CardTitle className="text-base font-semibold text-slate-900">
            {editId ? 'Edit Project' : 'Post a New Project'}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <form
            onSubmit={editId ? handleUpdateProject : handleAddProject}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="vendorName">Vendor Name</Label>
                <Input
                  id="vendorName"
                  name="vendorName"
                  placeholder="e.g. ABC Technologies"
                  value={formData.vendorName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-1">
                <Label htmlFor="title">Project Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. E-commerce Website"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Software Development">Software Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                </select>
              </div>

              <div className="space-y-1.5">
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

            <div className="space-y-1.5">
              <Label htmlFor="description">Project Description</Label>
              <Input
                id="description"
                name="description"
                placeholder="Describe project requirements..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {editId ? (
                <>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? 'Updating...' : 'Update Project'}
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCancelEdit}>
                    Cancel
                  </Button>
                </>
              ) : (
                <Button type="submit" disabled={submitting}>
                  <Plus className="h-4 w-4" />
                  {submitting ? 'Adding...' : 'Add Project'}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search by title, vendor, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="sm:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <option value="All">All Categories</option>
            <option value="Web Development">Web Development</option>
            <option value="Software Development">Software Development</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Mobile App Development">Mobile App Development</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <option value="newest">Newest</option>
            <option value="budget-high">Budget: High</option>
            <option value="budget-low">Budget: Low</option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-56 w-full" />
          <Skeleton className="h-56 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No matching projects"
          description="Try adjusting your search or filter criteria, or post a new project above."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card
              key={project._id}
              className="flex flex-col justify-between overflow-hidden border-slate-200 transition-all duration-150 hover:border-indigo-200 hover:shadow-md"
            >
              {project.imageUrl && (
                <div className="h-40 w-full border-b border-slate-200 bg-slate-100">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral">{project.category}</Badge>
                  <Badge variant={project.status === 'Completed' ? 'success' : 'default'}>
                    {project.status || 'Open'}
                  </Badge>
                </div>
                <CardTitle className="mt-2 line-clamp-1 text-base font-bold text-slate-900">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-1.5 text-xs text-slate-600">
                <p>
                  <span className="text-slate-400">Vendor:</span>{' '}
                  <span className="font-semibold text-slate-800">{project.vendorName}</span>
                </p>
                <p>
                  <span className="text-slate-400">Email:</span>{' '}
                  <span className="text-slate-700">{project.email}</span>
                </p>
                <p>
                  <span className="text-slate-400">Budget:</span>{' '}
                  <span className="font-semibold text-slate-900">
                    ₹{Number(project.budget).toLocaleString()}
                  </span>
                </p>
                <p className="line-clamp-2 border-t border-slate-100 pt-2 text-slate-500">
                  {project.description}
                </p>
              </CardContent>

              <CardFooter className="flex items-center justify-between border-t border-slate-100 pt-3">
                <Link to={`/projects/${project._id}`}>
                  <Button size="sm" variant="ghost">
                    <Eye className="h-3.5 w-3.5" /> View
                  </Button>
                </Link>
                <div className="flex items-center gap-1.5">
                  <Button size="sm" variant="outline" onClick={() => handleStartEdit(project)}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDeleteProject(project._id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
