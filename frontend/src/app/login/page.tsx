'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import LoginForm from '@/components/auth/LoginForm';
import HeroIllustration from '@/components/auth/HeroIllustration';

export default function LoginPage() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  useEffect(() => {
    if (isInitialized && isAuthenticated) router.replace('/tasks');
  }, [isAuthenticated, isInitialized, router]);

  if (!isInitialized) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-sapphire-deep">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-sapphire-deep/40 border-t-dark-sapphire/80" />
      </div>
    );
  }

  return (
    <main className="fixed inset-0 z-100 flex items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#FFFBD6_0%,#FFF785_55%,#f2e46a_100%)] px-4">
      <div className="relative aspect-16/10 w-full max-w-5xl overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,#082567_0%,#1c3f8f_38%,#6082B6_100%)] shadow-[0_45px_90px_-25px_rgba(8,37,103,0.55)]">
        <HeroIllustration />

        <div className="absolute inset-0 z-3 flex flex-col items-end justify-center px-10 text-right">
          <div className="mb-7">
            <h1 className="font-sora text-4xl font-extrabold text-solar-flare">
              BoardVect
            </h1>
            <p className="mt-2 text-xs font-medium text-glaucous-light">
              Tasks Structured. Geometry Mapped.
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
