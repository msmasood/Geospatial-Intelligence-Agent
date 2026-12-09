'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff, KeyRound, Lock, Mail } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fillDemoCredentials = () => {
    setEmail('demo@visiontact.com');
    setPassword('test@123456');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email address and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        token?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Authentication failed. Check your credentials.');
        setLoading(false);
        return;
      }

      if (data.token) {
        try {
          window.sessionStorage.setItem('vt_geoint_token', data.token);
          window.localStorage.setItem('vt_geoint_token', data.token);
        } catch {
          // Ignore storage restrictions if cookie handles session
        }
      }

      router.replace('/platform');
      router.refresh();
    } catch {
      setError('Unable to reach authentication service. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-8">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-slate-950 inline-block mb-6"
        >
          VisionTact
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
          Sign in to the GeoInt console
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Authenticate with your VisionTact demonstration credentials to access all six
          interactive geospatial intelligence modules.
        </p>
      </div>

      {/* Quick Demo Access Helper */}
      <div className="mb-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
            <KeyRound className="w-4 h-4 text-cyan-700 shrink-0" aria-hidden="true" />
            <span>Demo Access Credentials</span>
          </div>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="text-xs font-semibold text-cyan-700 hover:text-cyan-900 underline underline-offset-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            Fill Credentials
          </button>
        </div>
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-700">
          <div>
            <span className="text-slate-500">Email: </span>
            <span className="select-all">demo@visiontact.com</span>
          </div>
          <div>
            <span className="text-slate-500">Password: </span>
            <span className="select-all">test@123456</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Work Email
          </label>
          <div className="relative">
            <Mail
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@visiontact.com"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-600/20"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full pl-10 pr-11 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-600/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-950 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
        >
          <span>{loading ? 'Verifying Session...' : 'Sign In to Platform'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900 transition-colors">
          Back to overview
        </Link>
        <span>Signed HttpOnly Demo Session</span>
      </div>
    </div>
  );
}
