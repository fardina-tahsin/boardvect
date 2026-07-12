'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Layers, Image, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useUiStore } from '@/store/ui-store';

const items = [
  { name: 'Kanban Board', href: '/tasks', icon: Layers },
  { name: 'Canvas Studio', href: '/annotate', icon: Image },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const sidebarOpen = useUiStore(s => s.sidebarOpen);
  const closeSidebar = useUiStore(s => s.closeSidebar);

  if (pathname === '/login' || pathname === '/') return null;

  const linkClass = (href: string) =>
    `flex items-center gap-3 rounded-4xl px-6 py-1.5 text-sm font-medium transition-all duration-150 ${
      pathname === href
        ? 'bg-solar-flare text-dark-sapphire shadow-sm'
        : 'text-glaucous-light hover:bg-canvas/15'
    }`;

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={closeSidebar} />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-15 w-70 bg-sapphire-deep p-4 flex flex-col z-40 transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? '' : '-translate-x-full'
        }`}
      >
        <nav className="space-y-3">
          {items.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href} onClick={closeSidebar} className={linkClass(link.href)}>
                <Icon className="h-4 w-4" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-solar-flare/50 pt-4">
          <button
            onClick={() => { logout(); router.push('/login'); }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-0.5 text-sm font-medium text-red-300 cursor-pointer hover:bg-canvas/15 hover:text-red-400 transition-all text-left"
          >
            <LogOut className="h-4 w-4" />
            Disconnect
          </button>
        </div>
      </aside>
    </>
  );
}
