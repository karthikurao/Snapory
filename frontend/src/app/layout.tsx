import './globals.css';
import type { Metadata, Viewport } from 'next';
import { AuthProvider } from '@/lib/auth-context';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'Snapory | Event Photography Platform',
  description: 'The professional platform for instant event photo delivery. AI-powered face matching, secure galleries, and seamless guest experience.',
  keywords: ['event photos', 'wedding photography', 'face recognition', 'QR code photos', 'instant photo delivery', 'photo sharing'],
  authors: [{ name: 'Snapory' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans bg-background text-foreground antialiased min-h-screen flex flex-col`}>
        <AuthProvider>
          <Navigation />
          <main className="flex-1 pt-16">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}

