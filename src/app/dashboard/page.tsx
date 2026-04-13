 'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { Icon } from '@/components/Icons';
import InteractiveHeatmap from '@/components/InteractiveHeatmap';
import { useToast } from '@/components/ui/ToastProvider';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const { showToast } = useToast();
  const [completedLessons, setCompletedLessons] = useState(0);
  const [heatmap, setHeatmap] = useState<Array<{ date: string; count: number }>>([]);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    if (status !== 'authenticated') return;
    Promise.all([
      fetch('/api/progress/summary').then((res) => res.json()),
      fetch('/api/progress/heatmap').then((res) => res.json()),
    ])
      .then(([summary, heat]) => {
        setCompletedLessons(summary.completedLessons || 0);
        setHeatmap(heat.data || []);
      })
      .catch(() => {
        setDbError('Failed to load progress data.');
        showToast('Failed to load dashboard progress data', 'error');
      });
  }, [showToast, status]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="text-sm text-zinc-400">Loading dashboard…</div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center max-w-md">
          <h1 className="text-2xl font-bold mb-2">Sign in required</h1>
          <p className="text-zinc-400 text-sm mb-4">
            Sign in to see your personalized dashboard and learning heatmap.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-medium"
          >
            <Icon.User className="w-4 h-4" /> Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800 animate-fade-in-down">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Link href="/" className="text-zinc-400 hover:text-white text-sm mb-2 inline-flex items-center gap-1.5 transition-hover">
              <Icon.ChevronLeft className="w-3 h-3" /> Back to LearnWave
            </Link>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Icon.ChartLine className="w-7 h-7 text-green-400" /> Dashboard
            </h1>
            <p className="text-zinc-400 mt-2">
              Welcome back, {session?.user?.name || session?.user?.email}.
            </p>
          </div>
          <button
            onClick={() => signOut({ redirect: true, callbackUrl: '/' })}
            className="px-4 py-2 bg-red-900/30 hover:bg-red-900/50 text-red-300 border border-red-800 rounded-lg font-medium color-transition button-hover flex items-center gap-2"
          >
            <Icon.ArrowRight className="w-4 h-4" /> Logout
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-12 space-y-8">
        {dbError && (
          <div className="bg-red-950/40 border border-red-800 rounded-lg p-4 text-sm text-red-200 animate-fade-in-up">
            {dbError}
          </div>
        )}

        {/* User Profile Section */}
        <section className="bg-linear-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-lg p-6 animate-fade-in-up card-enter">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Icon.User className="w-4 h-4 text-blue-400" /> User Profile
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left column - Basic info */}
            <div className="space-y-4">
              <div>
                <p className="text-zinc-500 text-xs font-semibold">Full Name</p>
                <p className="text-white mt-1">{session?.user?.name || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-semibold">Email Address</p>
                <p className="text-white mt-1 truncate">{session?.user?.email || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-semibold">University / Institution</p>
                <p className="text-white mt-1">{session?.user?.profile?.institution || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-semibold">Major / Field of Study</p>
                <p className="text-white mt-1">{session?.user?.profile?.major || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
            </div>

            {/* Right column - Personal details */}
            <div className="space-y-4">
              <div>
                <p className="text-zinc-500 text-xs font-semibold">Location</p>
                <p className="text-white mt-1">{session?.user?.profile?.location || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-semibold">Expected Graduation</p>
                <p className="text-white mt-1">{session?.user?.profile?.graduation_year || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-semibold">Phone Number</p>
                <p className="text-white mt-1">{session?.user?.profile?.phone || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs font-semibold">Bio</p>
                <p className="text-white mt-1 text-sm max-h-16 overflow-y-auto">{session?.user?.profile?.bio || <span className="text-zinc-500 italic">Not provided</span>}</p>
              </div>
            </div>
          </div>

          <Link
            href="/profile"
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm color-transition button-hover"
          >
            <Icon.Edit className="w-4 h-4" /> Edit Profile
          </Link>
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          {[
            { label: 'Lessons Completed', value: String(completedLessons), icon: <Icon.CheckCircle className="w-4 h-4 text-green-400" /> },
            { label: 'Current Streak', value: '0 days', icon: <Icon.Fire className="w-4 h-4 text-red-400" /> },
            { label: 'Hours Learned', value: '0', icon: <Icon.Clock className="w-4 h-4 text-blue-400" /> },
          ].map((stat, index) => (
            <div 
              key={stat.label} 
              className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 animate-fade-in-up card-enter"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-zinc-500 text-xs flex items-center gap-1.5">
                {stat.icon} {stat.label}
              </p>
              <p className="text-2xl font-bold mt-2">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 animate-fade-in-up card-enter">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Icon.Calendar className="w-4 h-4 text-purple-400" /> Learning Heatmap
          </h2>
          
          <InteractiveHeatmap data={heatmap} />

          <p className="text-zinc-500 text-xs mt-6 text-center">
            Activity heatmap based on lesson events in the last 90 days.
          </p>
        </section>
      </main>
    </div>
  );
}
