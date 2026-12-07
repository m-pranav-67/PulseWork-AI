import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Mail, User, IndianRupee, MessageSquare } from 'lucide-react';
import { getProjectById } from '../services/ProjectApi';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Skeleton } from '../components/ui/skeleton';

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getProjectById(id);
        setProject(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Project not found');
      }
      setLoading(false);
    };
    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-3xl space-y-4">
        <Link to="/browse-projects">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Button>
        </Link>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
          {error || 'Project not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/browse-projects">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Button>
        </Link>
        <Link to="/workspace">
          <Button size="sm">
            <MessageSquare className="h-4 w-4" /> Open Workspace
          </Button>
        </Link>
      </div>

      <Card className="overflow-hidden border-slate-200">
        {project.imageUrl && (
          <div className="h-56 w-full border-b border-slate-200 bg-slate-100">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="neutral">{project.category}</Badge>
            <Badge variant={project.status === 'Completed' ? 'success' : 'default'}>
              {project.status || 'Open'}
            </Badge>
          </div>
          <CardTitle className="mt-2 text-2xl font-bold text-slate-900">
            {project.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sm">
              <User className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[11px] text-slate-500">Vendor</p>
                <p className="font-semibold text-slate-900">{project.vendorName}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-sm">
              <Mail className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[11px] text-slate-500">Email</p>
                <p className="font-medium text-slate-900">{project.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-sm">
              <IndianRupee className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[11px] text-slate-500">Budget</p>
                <p className="font-semibold text-slate-900">
                  ₹{Number(project.budget).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Project Description</h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {project.description}
            </p>
          </div>

          {project.createdAt && (
            <div className="flex items-center gap-1.5 border-t border-slate-100 pt-4 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              <span>Posted on {new Date(project.createdAt).toLocaleDateString()}</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectDetails;
