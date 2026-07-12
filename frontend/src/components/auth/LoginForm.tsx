'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { ApiError } from "@/services/api";
import { Eye, EyeOff } from 'lucide-react';

export default function LoginForm() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      router.push('/tasks');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.body?.detail || 'Invalid credentials');
      } else {
        setError('Connection failed. Is the backend running?');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-100">
      {error && (
        <div className="mb-4 rounded-lg bg-red-500/20 border border-red-400/30 px-4 py-2 text-[11px] font-bold text-red-300">
          {error}
        </div>
      )}
      <div className="mb-4">
        <label htmlFor="email" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.18em] text-glaucous-light/90">
          Email
        </label>

        <div className="relative">
          <svg className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-solar-flare" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>

          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="username@gmail.com"
            className="w-full rounded-full border border-white/25 bg-white/10 py-3 pl-10 pr-4 text-[13px] text-canvas placeholder:text-glaucous-light outline-none backdrop-blur-md transition-colors focus:border-solar-flare focus:bg-canvas/15"
          />
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.18em] text-glaucous-light/90">
          Password
        </label>

        <div className="relative">
          <svg className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-solar-flare" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>

          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-full border border-white/25 bg-white/10 py-3 pl-10 pr-10 text-[13px] text-[#fdfdf8] placeholder:text-[#fdfdf8]/50 outline-none backdrop-blur-md transition-colors focus:border-solar-flare focus:bg-white/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword(p => !p)}
            className="absolute right-5.5 top-1/2 -translate-y-1/2 text-glaucous-light font-extrabold hover:text-solar-flare transition-colors cursor-pointer"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="h-6 w-6" /> : <Eye className="h-6 w-6" />}
          </button>
        </div>

        <div className="mt-2.5 flex justify-end">
          <a
            href="#"
            className="text-[10px] font-bold tracking-wider text-solar-flare/80 hover:text-solar-flare transition-colors"
            onClick={(e) => { e.preventDefault(); alert('Redirecting to token reset flow...'); }}
          >
            Forgot Password?
          </a>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-1.5 mx-15 w-70 rounded-full bg-solar-flare py-3 text-[13px] font-bold tracking-wide text-dark-sapphire transition-transform cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(255,247,133,0.55)] disabled:opacity-60"
      >
        {loading ? 'Authenticating...' : 'Login'}
      </button>
    </form>
  );
}
