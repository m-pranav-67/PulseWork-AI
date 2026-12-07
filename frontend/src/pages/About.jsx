import React from 'react';
import { Layers, Users, ShieldCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';

const About = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          About Freelancer’s Hub
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Empowering freelancers and vendors through transparent collaboration.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-slate-200 shadow-xs">
          <CardHeader className="pb-2">
            <div className="mb-2 w-fit rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <Layers className="h-4 w-4" />
            </div>
            <CardTitle className="text-sm font-semibold text-slate-900">
              Post Projects
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-slate-600">
            Vendors submit clear project requirements, categories, and budgets in seconds.
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-xs">
          <CardHeader className="pb-2">
            <div className="mb-2 w-fit rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <Users className="h-4 w-4" />
            </div>
            <CardTitle className="text-sm font-semibold text-slate-900">
              Live Workspace
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-slate-600">
            Real-time Socket.io activity feed and notification chat keep everyone aligned.
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-xs">
          <CardHeader className="pb-2">
            <div className="mb-2 w-fit rounded-lg bg-amber-50 p-2 text-amber-600">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <CardTitle className="text-sm font-semibold text-slate-900">
              Secure & Audited
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-slate-600">
            Protected by HttpOnly JWT cookies, bcrypt hashing, and Winston audit logs.
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
