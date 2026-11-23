import type { Metadata } from 'next';
import { Funnel_Display, Archivo } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/ui/SmoothScroll';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TransitionProvider from '@/components/transition/TransitionProvider';

const funnelDisplay = Funnel_Display({
  subsets: ['latin'],
  variable: '--font-funnel',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FARHAN.DEV',
  description: 'My Portofolio website to show my projects.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${funnelDisplay.variable} ${archivo.variable} h-full antialiased scrollbar-gutter-stable`}
    >
      <body className="flex min-h-dvh w-full flex-col bg-canvas text-ink">
        <TransitionProvider>
          <Navbar />
          <SmoothScroll>{children}</SmoothScroll>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
