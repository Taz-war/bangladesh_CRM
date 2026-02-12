import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/contexts/AppContext';
import { AppShell } from '@/components/AppShell';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: 'LeadOps AI',
    description: 'A modern, all-in-one lead operations and AI employee platform for local businesses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.variable}>
                <AppProvider>
                    <AppShell>{children}</AppShell>
                </AppProvider>
            </body>
        </html>
    );
}
