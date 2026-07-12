'use client';

import { useAuthStore } from '@/store/auth-store';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  const showShell = isInitialized && isAuthenticated;

  return (
    <>
      {showShell && <Navbar />}
      <div className={showShell ? "flex pt-14 min-h-screen" : ""}>
        {showShell && <Sidebar />}
        <main className={showShell ? "flex-1 pl-0 lg:pl-70 min-w-0" : "w-full"}>
          {children}
        </main>
      </div>
    </>
  );
}
