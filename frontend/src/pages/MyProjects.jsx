import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, Plus, Eye } from 'lucide-react';
import { getAllProjects } from '../services/ProjectApi';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Skeleton } from '../components/ui/skeleton';
import { EmptyState } from '../components/ui/empty-state';

const MyProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getAllProjects();
        setProjects(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
      setLoading(false);
    };
    fetchProjects();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Projects
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track and manage all projects posted on Freelancer’s Hub.
          </p>
        </div>
        <Link to="/post-project">
          <Button>
            <Plus className="h-4 w-4" />
            Post a Project
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects found"
          description="You haven't posted any projects yet. Create one to get started."
          action={
            <Link to="/post-project">
              <Button size="sm">Post a Project</Button>
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden border-slate-200 shadow-xs">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-3.5">Project Title</th>
                    <th className="px-6 py-3.5">Category</th>
                    <th className="px-6 py-3.5">Vendor</th>
                    <th className="px-6 py-3.5">Budget</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {projects.map((project) => (
                    <tr
                      key={project._id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {project.title}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <Badge variant="neutral">{project.category}</Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {project.vendorName}
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        ₹{Number(project.budget).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant={
                            project.status === 'Completed' ? 'success' : 'default'
                          }
                        >
                          {project.status || 'Open'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link to={`/projects/${project._id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MyProjects;
