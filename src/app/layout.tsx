import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { SiteChrome } from '@/components/layout/SiteChrome';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'ONVER — ONE STEP TOWARDS DIGITAL WORLD',
  description:
    'A Digital Identity for Every Business. Managed digital transformation connecting local enterprises with student digital professionals.',
  keywords: [
    'ONVER',
    'Digital Identity',
    'Global Business Directory',
    'Freelancer Marketplace',
    'Student Marketplace',
    'Digital Storefront',
    'QR Code Identity',
    'Local Enterprises',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#111827] font-sans">
        <AuthProvider>
          <SiteChrome>{children}</SiteChrome>
        </AuthProvider>
      </body>
    </html>
  );
}
