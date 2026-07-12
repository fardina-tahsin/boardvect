import '@/app/globals.css';
import AuthInitializer from '@/components/auth/AuthInitializer';
import AppShell from '@/components/layout/AppShell';

export const metadata = {
  title: 'BoardVect',
  description: 'Linear Task Engineering & Vector Image Annotation Studio',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-sapphire-deep text-[#fafafa] antialiased">
        <AuthInitializer>
          <AppShell>
            {children}
          </AppShell>
        </AuthInitializer>
      </body>
    </html>
  );
}
