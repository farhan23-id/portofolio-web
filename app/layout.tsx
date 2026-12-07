import type { Metadata } from 'next';
import { Funnel_Display, Archivo, Geist } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/ui/SmoothScroll';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TransitionProvider from '@/components/transition/TransitionProvider';
import { cn } from '@/lib/utils';
import { Toaster } from 'sonner';
// import Loader from '@/components/transition/Loader';
import Loader2 from '@/components/transition/Loader2';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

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
      className={cn(
        'h-full',
        'antialiased',
        'scrollbar-gutter-stable',
        funnelDisplay.variable,
        archivo.variable,
        'font-sans',
        geist.variable
      )}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh w-full flex-col bg-canvas text-ink">
        <Loader2 />
        <TransitionProvider>
          <Navbar />
          <SmoothScroll>{children}</SmoothScroll>
          <Footer />
          <Toaster position="bottom-right" closeButton />
        </TransitionProvider>
      </body>
    </html>
  );
}
