'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';

const DURATION = 700;

type TransitionContext = {
  navigate: (e: MouseEvent, href: string) => boolean;
};

const Ctx = createContext<TransitionContext | null>(null);

export function usePageTransition() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('Bungkus app dengan <TransitionProvider>');
  return ctx;
}

export default function TransitionProvider({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [leaving, setLeaving] = useState(false);
  const [covered, setCovered] = useState(false);

  // URL berubah = halaman baru sudah tampil, hapus layar hitam
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setLeaving(false);
    setCovered(false);
  }

  // Jaga-jaga kalau halaman dipulihkan dari bfcache browser
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => { 
      if (e.persisted) {
        setLeaving(false);
        setCovered(false);
      }
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  const navigate = useCallback(
    (e: MouseEvent, href: string) => {
      // ctrl/cmd/shift-klik tetap normal (buka tab baru)
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return false;
      e.preventDefault();
      if (leaving) return true;

      setLeaving(true);
      // 2 frame supaya transisi CSS jalan dari posisi awal
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setCovered(true))
      );
      setTimeout(() => router.push(href), DURATION);
      return true;
    },
    [leaving, router]
  );

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {leaving && (
        <div
          aria-hidden
          className={`fixed inset-0 z-100 bg-black transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            covered ? 'translate-y-0' : 'translate-y-full'
          }`}
        />
      )}
    </Ctx.Provider>
  );
}
