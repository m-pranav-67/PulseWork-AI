import React, { useState } from 'react';
import axios from 'axios';
import { Button } from './ui/button';

// 2. Define the allowed domain
const allowedDomain = 'https://jsonplaceholder.typicode.com';

// 3. Create Axios instance with baseURL
const api = axios.create({
  baseURL: allowedDomain,
});

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/posts');
      setProjects(response.data.slice(0, 6));
    } catch (err) {
      console.error('Failed to fetch projects:', err);
      setError(err.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Available Projects
          </h2>
          <p className="text-gray-600 text-sm mt-0.5">
            Explore sample website and software development projects.
          </p>
        </div>
        <Button
          onClick={getProjects}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
        >
          {loading ? 'Fetching...' : 'Get Projects'}
        </Button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                  Project ID: #{project.id}
                </span>
                <h3 className="text-base font-bold text-gray-900 capitalize mt-2 mb-1 line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-3">
                  {project.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
