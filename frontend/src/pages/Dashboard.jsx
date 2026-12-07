import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  MessageSquare,
  ArrowRight,
  Clock,
  FolderKanban,
} from 'lucide-react';
import { getAllProjects, getWorkspaceActivities } from '../services/ProjectApi';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar } from '../components/ui/avatar';
import { Skeleton } from '../components/ui/skeleton';
import { EmptyState } from '../components/ui/empty-state';

const Dashboard = ({ user, unreadCount = 0 }) => {
  const [projects, setProjects] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [projData, actData] = await Promise.all([
          getAllProjects(),
          getWorkspaceActivities('general'),
        ]);
        setProjects(Array.isArray(projData) ? projData : []);
        setActivities(Array.isArray(actData) ? actData : []);
      } catch (error) {
        console.error('Dashboard load error:', error);
      }
      setLoading(false);
    };
    loadDashboard();
  }, []);

  const activeCount = projects.filter((p) => p.status !== 'Completed').length;
  const completedCount = projects.filter((p) => p.status === 'Completed').length;

  return (
    <div className="animate-fade-up space-y-8">
      {/* Editorial Welcome Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#D8D2C5] pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C66A47]">
            Studio Overview
          </p>
          <h1 className="font-serif-display text-3xl tracking-tight text-[#252820] sm:text-4xl">
            Welcome back, {user?.name || 'Vendor'}.
          </h1>
          <p className="text-sm leading-relaxed text-[#8C887F]">
            Curate your website and software development briefs, review active milestones, and collaborate with freelancers in your live workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/workspace">
            <Button variant="outline">
              <MessageSquare className="h-4 w-4" />
              Open Workspace
            </Button>
          </Link>
          <Link to="/post-project">
            <Button>
              <Plus className="h-4 w-4" />
              Post a Project
            </Button>
          </Link>
        </div>
      </div>

      {/* Editorial Statistics Strip */}
      <div className="grid grid-cols-2 divide-y divide-[#D8D2C5] rounded-xl border border-[#D8D2C5] bg-[#FAF8F3] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8C887F]">
            Total Projects
          </p>
          {loading ? (
            <Skeleton className="mt-2 h-8 w-12" />
          ) : (
            <p className="font-serif-display mt-1 text-3xl text-[#252820]">
              {projects.length}
            </p>
          )}
        </div>

        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8C887F]">
            Active Briefs
          </p>
          {loading ? (
            <Skeleton className="mt-2 h-8 w-12" />
          ) : (
            <p className="font-serif-display mt-1 text-3xl text-[#526B56]">
              {activeCount}
            </p>
          )}
        </div>

        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8C887F]">
            Completed
          </p>
          {loading ? (
            <Skeleton className="mt-2 h-8 w-12" />
          ) : (
            <p className="font-serif-display mt-1 text-3xl text-[#252820]">
              {completedCount}
            </p>
          )}
        </div>

        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8C887F]">
            Unread Alerts
          </p>
          {loading ? (
            <Skeleton className="mt-2 h-8 w-12" />
          ) : (
            <p className="font-serif-display mt-1 text-3xl text-[#C66A47]">
              {unreadCount}
            </p>
          )}
        </div>
      </div>

      {/* Asymmetric Two-Column Composition */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left 7 Cols: Recent Projects */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#D8D2C5] pb-3">
            <h2 className="font-serif-display text-xl text-[#252820]">
              Recent Projects
            </h2>
            <Link
              to="/browse-projects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#526B56] hover:underline"
            >
              Browse all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : projects.length === 0 ? (
            <EmptyState
              icon={FolderKanban}
              title="No projects posted yet"
              description="Create your first project brief to start collaborating with freelancers."
              action={
                <Link to="/post-project">
                  <Button size="sm">Post a Project</Button>
                </Link>
              }
            />
          ) : (
            <div className="divide-y divide-[#D8D2C5] rounded-xl border border-[#D8D2C5] bg-[#FAF8F3]">
              {projects.slice(0, 5).map((project) => (
                <Link
                  key={project._id}
                  to={`/projects/${project._id}`}
                  className="group flex items-center justify-between p-4 transition-colors hover:bg-[#EAE4D8]/45"
                >
                  <div className="min-w-0 pr-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="truncate text-sm font-bold text-[#252820] group-hover:text-[#526B56]">
                        {project.title}
                      </h3>
                      <Badge variant={project.status === 'Completed' ? 'success' : 'default'}>
                        {project.status || 'Open'}
                      </Badge>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#8C887F]">
                      {project.category} · {project.vendorName}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-[#252820]">
                      ₹{Number(project.budget).toLocaleString()}
                    </p>
                    <p className="text-[11px] text-[#8C887F]">Budget</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right 5 Cols: Workspace Activity Timeline */}
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#D8D2C5] pb-3">
            <h2 className="font-serif-display text-xl text-[#252820]">
              Workspace Activity
            </h2>
            <Link
              to="/workspace"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#526B56] hover:underline"
            >
              Open feed <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-xl border border-[#D8D2C5] bg-[#EAE4D8]/45 p-5">
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : activities.length === 0 ? (
              <p className="py-10 text-center text-xs text-[#8C887F]">
                No workspace activity recorded yet.
              </p>
            ) : (
              <div className="relative space-y-5 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-[#D8D2C5]">
                {activities.slice(-5).reverse().map((act) => (
                  <div key={act._id} className="relative flex items-start gap-3.5 pl-0.5">
                    <Avatar
                      name={act.userName || 'U'}
                      size="sm"
                      className="relative z-10 h-6 w-6 bg-[#526B56] text-[10px] text-[#F7F4ED] border-none ring-4 ring-[#F7F4ED]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#252820]">{act.message}</p>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#8C887F]">
                        <span>{act.userName}</span>
                        <span>·</span>
                        <Clock className="h-3 w-3" />
                        <span>{new Date(act.createdAt).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
