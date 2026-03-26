'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/Icons';
import { useToast } from '@/components/ui/ToastProvider';

export default function SignUpPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (response.ok) {
        showToast('Account created. Please sign in.', 'success');
        router.push('/auth/signin');
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.error || 'Sign up failed');
        showToast(data.error || 'Sign up failed', 'error');
      }
    } catch (err) {
      console.error('Sign up error:', err);
      setError('Network error. Please try again.');
      showToast('Network error. Please try again.', 'error');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <Link href="/" className="text-zinc-400 hover:text-white text-sm mb-4 inline-flex items-center gap-1.5">
          <Icon.ChevronLeft className="w-3 h-3" /> Back to LearnWave
        </Link>
        <h1 className="text-2xl font-bold mb-2">Create account</h1>
        <p className="text-zinc-400 text-sm mb-6">Get your personalized AI study flow in under a minute.</p>

        {error && (
          <div className="mb-4 text-sm text-red-300 bg-red-900/30 border border-red-800 rounded p-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSignUp} className="space-y-3">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-500"
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition-colors"
          >
            {isLoading ? 'Creating…' : 'Create free account'}
          </button>
        </form>

        <p className="text-xs text-zinc-500 mt-4">
          Already have an account?{' '}
          <Link href="/auth/signin" className="text-zinc-300 hover:text-white">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
