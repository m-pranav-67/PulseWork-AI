import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { IndianRupee, User, Mail, Layers, FileText, Loader2, CheckCircle2 } from 'lucide-react';
import projectSchema from '../lib/projectSchema';
import { createProject } from '../services/ProjectApi';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const PostProject = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState({ text: '', type: '' });
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      vendorName: '',
      email: '',
      projectTitle: '',
      category: 'Web Development',
      budget: '',
      description: '',
    },
  });

  const liveValues = watch();

  const onSubmit = async (data) => {
    if (submitting) return;
    setSubmitting(true);
    setMessage({ text: '', type: '' });
    try {
      await createProject({
        vendorName: data.vendorName,
        email: data.email,
        title: data.projectTitle,
        category: data.category,
        budget: Number(data.budget),
        description: data.description,
      });
      setMessage({ text: 'Project posted successfully! Redirecting...', type: 'success' });
      reset();
      setSubmitting(false);
      setTimeout(() => navigate('/browse-projects'), 1100);
    } catch (error) {
      setMessage({
        text: error.response?.data?.message || error.message || 'Failed to post project',
        type: 'error',
      });
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-up space-y-8">
      <div className="border-b border-[#D8D2C5] pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C66A47]">
          Project Brief
        </p>
        <h1 className="font-serif-display mt-1 text-3xl tracking-tight text-[#252820]">
          Post a Project
        </h1>
        <p className="mt-1 text-sm text-[#8C887F]">
          Outline your website or software requirements and preview how freelancers will see your brief.
        </p>
      </div>

      {message.text && (
        <div
          className={`animate-fade-in flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-medium ${
            message.type === 'error'
              ? 'border-rose-300 bg-rose-50 text-rose-800'
              : 'border-[#526B56]/30 bg-[#526B56]/10 text-[#526B56]'
          }`}
        >
          {message.type === 'success' && <CheckCircle2 className="h-4 w-4 text-[#526B56]" />}
          <span>{message.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Side — Form (7 cols) */}
        <div className="rounded-xl border border-[#D8D2C5] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="vendorName" className="text-[#252820]">Vendor Name</Label>
                <Input
                  id="vendorName"
                  placeholder="e.g. ABC Technologies"
                  className="h-10 rounded-lg border-[#D8D2C5] bg-white focus-visible:border-[#526B56] focus-visible:ring-1 focus-visible:ring-[#526B56]"
                  {...register('vendorName')}
                />
                {errors.vendorName && (
                  <p className="text-xs font-medium text-[#C66A47]">{errors.vendorName.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[#252820]">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="vendor@example.com"
                  className="h-10 rounded-lg border-[#D8D2C5] bg-white focus-visible:border-[#526B56] focus-visible:ring-1 focus-visible:ring-[#526B56]"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-xs font-medium text-[#C66A47]">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="projectTitle" className="text-[#252820]">Project Title</Label>
              <Input
                id="projectTitle"
                placeholder="e.g. E-commerce Website Development"
                className="h-10 rounded-lg border-[#D8D2C5] bg-white focus-visible:border-[#526B56] focus-visible:ring-1 focus-visible:ring-[#526B56]"
                {...register('projectTitle')}
              />
              {errors.projectTitle && (
                <p className="text-xs font-medium text-[#C66A47]">{errors.projectTitle.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="category" className="text-[#252820]">Category</Label>
                <select
                  id="category"
                  {...register('category')}
                  className="flex h-10 w-full rounded-lg border border-[#D8D2C5] bg-white px-3 py-2 text-sm text-[#252820] focus:border-[#526B56] focus:outline-none"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Software Development">Software Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                </select>
                {errors.category && (
                  <p className="text-xs font-medium text-[#C66A47]">{errors.category.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="budget" className="text-[#252820]">Project Budget (₹)</Label>
                <div className="relative">
                  <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C887F]" />
                  <Input
                    id="budget"
                    type="number"
                    placeholder="15000"
                    className="h-10 rounded-lg border-[#D8D2C5] bg-white pl-9 focus-visible:border-[#526B56] focus-visible:ring-1 focus-visible:ring-[#526B56]"
                    {...register('budget')}
                  />
                </div>
                {errors.budget && (
                  <p className="text-xs font-medium text-[#C66A47]">{errors.budget.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description" className="text-[#252820]">Project Description</Label>
              <textarea
                id="description"
                rows={4}
                placeholder="Describe your project goals, features, and timeline (minimum 20 characters)..."
                {...register('description')}
                className="flex w-full rounded-lg border border-[#D8D2C5] bg-white px-3.5 py-2.5 text-sm text-[#252820] placeholder:text-[#8C887F] focus:border-[#526B56] focus:outline-none"
              />
              {errors.description && (
                <p className="text-xs font-medium text-[#C66A47]">{errors.description.message}</p>
              )}
            </div>

            <div className="pt-2">
              <Button type="submit" size="lg" disabled={submitting} className="w-full">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting Project...
                  </>
                ) : (
                  'Publish Project Brief'
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Right Side — Live Project Preview (5 cols) */}
        <div className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8C887F]">
              Live Brief Preview
            </span>
            <span className="text-xs font-medium text-[#526B56]">
              Updates as you type
            </span>
          </div>

          <div className="rounded-xl border border-[#D8D2C5] bg-[#EAE4D8]/45 p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="neutral" className="gap-1">
                <Layers className="h-3 w-3" />
                {liveValues.category || 'Web Development'}
              </Badge>
              <Badge variant="warning">New Project</Badge>
            </div>

            <h3 className="font-serif-display mt-4 text-xl text-[#252820]">
              {liveValues.projectTitle?.trim() || 'Your Project Title'}
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-[#D8D2C5] bg-[#F7F4ED] p-3.5 text-xs">
              <div className="flex items-center gap-2">
                <User className="h-3.5 w-3.5 text-[#8C887F]" />
                <div className="min-w-0">
                  <p className="text-[10px] text-[#8C887F]">Vendor</p>
                  <p className="truncate font-semibold text-[#252820]">
                    {liveValues.vendorName?.trim() || 'Vendor Name'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <IndianRupee className="h-3.5 w-3.5 text-[#8C887F]" />
                <div className="min-w-0">
                  <p className="text-[10px] text-[#8C887F]">Budget</p>
                  <p className="truncate font-bold text-[#526B56]">
                    {liveValues.budget ? `₹${Number(liveValues.budget).toLocaleString()}` : '₹0'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#252820]">
                <FileText className="h-3.5 w-3.5 text-[#8C887F]" />
                <span>Description</span>
              </div>
              <p className="min-h-[72px] whitespace-pre-line text-xs leading-relaxed text-[#8C887F]">
                {liveValues.description?.trim() ||
                  'Your project description will appear here as you type...'}
              </p>
            </div>

            {liveValues.email && (
              <div className="mt-4 flex items-center gap-1.5 border-t border-[#D8D2C5] pt-3 text-[11px] text-[#8C887F]">
                <Mail className="h-3 w-3" />
                <span>{liveValues.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostProject;
