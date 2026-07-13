'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

export default function ProtectedRouteGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useAuthStore((s) => s.isAuthenticated);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  useEffect(() => {
    if (isInitialized && !token) {
      router.replace('/');
    }
  }, [token, isInitialized, router]);

  if (!isInitialized) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-sapphire-deep">
        <div className="flex flex-col items-center gap-3">
          <span className="h-2 w-2 animate-ping rounded-full bg-solar-flare" />
          <p className="font-mono text-[10px] tracking-widest text-blue-200/40 uppercase">
            Verifying Core Session...
          </p>
        </div>
      </div>
    );
  }

  return token ? <>{children}</> : null;
}
