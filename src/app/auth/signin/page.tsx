'use client';

import { Suspense, useState } from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Icon } from '@/components/Icons';
import { useToast } from '@/components/ui/ToastProvider';

const hasGoogleOAuth = process.env.NEXT_PUBLIC_GOOGLE_OAUTH === 'true';
const hasGitHubOAuth = process.env.NEXT_PUBLIC_GITHUB_OAUTH === 'true';

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-8">Loading sign in…</div>}>
      <SignInContent />
    </Suspense>
  );
}

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCredentialsSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
        callbackUrl,
      });
      
      if (result?.error) {
        setError('Invalid email or password');
        showToast('Invalid email or password', 'error');
      } else if (result?.ok) {
        // Add a small delay to ensure session is updated before redirect
        await new Promise(resolve => setTimeout(resolve, 500));
        showToast('Signed in successfully', 'success');
        router.push(result.url || callbackUrl);
        router.refresh(); // Refresh to get new session
      }
    } catch (err) {
      setError('An error occurred during sign in');
      console.error('Sign in error:', err);
      showToast('Sign in failed. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-6 animate-fade-in-up">
        <Link href="/" className="text-zinc-400 hover:text-white text-sm mb-4 inline-flex items-center gap-1.5 transition-hover">
          <Icon.ChevronLeft className="w-3 h-3" /> Back to LearnWave
        </Link>
        <h1 className="text-2xl font-bold mb-2">Sign in</h1>
        <p className="text-zinc-400 text-sm mb-6">
          Continue your AI-powered learning plan and progress tracking.
        </p>

        {(hasGoogleOAuth || hasGitHubOAuth) && (
          <div className="space-y-3 mb-6 animate-fade-in-up">
            {hasGoogleOAuth && (
              <button
                onClick={() => signIn('google', { callbackUrl })}
                className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm flex items-center justify-center gap-2 color-transition button-hover"
              >
                <Icon.Globe className="w-4 h-4" /> Continue with Google
              </button>
            )}
            {hasGitHubOAuth && (
              <button
                onClick={() => signIn('github', { callbackUrl })}
                className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm flex items-center justify-center gap-2 color-transition button-hover"
              >
                <Icon.Code className="w-4 h-4" /> Continue with GitHub
              </button>
            )}
          </div>
        )}

        <div className="text-center text-xs text-zinc-500 mb-4">Sign in with email</div>

        {error && (
          <div className="mb-4 text-sm text-red-300 bg-red-900/30 border border-red-800 rounded p-3 animate-fade-in-up">
            {error}
          </div>
        )}

        <form onSubmit={handleCredentialsSignIn} className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-500 form-input-transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-500 form-input-transition"
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 color-transition button-hover disabled:opacity-50"
          >
            {isLoading ? 'Signing in…' : 'Continue to dashboard'}
          </button>
        </form>

        <p className="text-xs text-zinc-500 mt-4">
          New here?{' '}
          <Link href="/auth/signup" className="text-zinc-300 hover:text-white transition-hover">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
