'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/Icons';

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    if (response.ok) {
      router.push('/auth/signin');
    } else {
      const data = await response.json();
      setError(data.error || 'Sign up failed');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <Link href="/" className="text-zinc-400 hover:text-white text-sm mb-4 inline-flex items-center gap-1.5">
          <Icon.ChevronLeft className="w-3 h-3" /> Back to Course Builder
        </Link>
        <h1 className="text-2xl font-bold mb-2">Create account</h1>
        <p className="text-zinc-400 text-sm mb-6">Start tracking progress and personalized recommendations.</p>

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
            {isLoading ? 'Creating…' : 'Create account'}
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
