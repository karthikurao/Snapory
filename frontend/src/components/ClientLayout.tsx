'use client';

import { usePathname } from 'next/navigation';
import Navigation from './Navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // Define paths where navigation should be hidden
    // /event/* pages are for guests viewing photos
    // /login and /register are standalone auth pages
    const isStandalonePage = pathname.startsWith('/event/') || pathname === '/login' || pathname === '/register';

    return (
        <>
            {!isStandalonePage && <Navigation />}
            <main className={`flex-1 ${!isStandalonePage ? 'pt-16' : ''}`}>
                {children}
            </main>
        </>
    );
}
