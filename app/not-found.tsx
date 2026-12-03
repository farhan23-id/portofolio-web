// app/not-found.tsx
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageReveal from '@/components/transition/PageReveal';

export const metadata: Metadata = {
  title: 'Page not found',
};

// Memecah teks jadi huruf-huruf untuk efek roll-up ([data-hw-char]) di globals.css.
// Kalau kamu sudah punya komponen sendiri untuk efek ini, ganti saja dengan itu.
function RollText({ children }: Readonly<{ children: string }>) {
  return (
    <span data-hw aria-label={children} className="inline-flex">
      {[...children].map((ch, i) => (
        <span
          key={i + '.'}
          aria-hidden="true"
          data-hw-char
          data-ch={ch}
          style={{ '--hwi': i } as CSSProperties}
        />
      ))}
    </span>
  );
}

export default function NotFound() {
  return (
    <PageReveal>
      <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-24 text-center text-ink">
        <div className="relative mx-auto w-full max-w-canvas">
          <div
            className="animate-hero-in relative mx-auto inline-block"
            style={{ '--h3d': '0ms' } as CSSProperties}
          >
            <h1
              className="select-none font-bold"
              style={{
                fontSize: 'clamp(8rem, 26vw, 22rem)',
                lineHeight: 'var(--text-display--line-height)',
                letterSpacing: 'var(--text-display--letter-spacing)',
              }}
            >
              404
            </h1>

            {/* Doodle merah: tergambar sekali saat halaman dibuka */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 200"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-[-6%] top-[-8%] h-[116%] w-[112%]"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="5"
              strokeLinecap="round"
            >
              <path
                className="doodle-draw"
                pathLength="1"
                d="M70 40 C 160 -5, 340 10, 372 75 C 400 140, 300 190, 190 188 C 80 186, 10 150, 28 90 C 38 55, 90 30, 150 24"
              />
            </svg>
          </div>

          <p
            className="animate-hero-in mx-auto mt-12 max-w-md text-body-lg text-muted"
            style={{ '--h3d': '150ms' } as CSSProperties}
          >
            This page doesn’t exist or has moved. Go back to the homepage or
            jump straight to my selected projects.
          </p>

          <div
            className="animate-hero-in mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ '--h3d': '300ms' } as CSSProperties}
          >
            <Link
              href="/"
              className="rounded-full bg-ink px-6 py-3 text-label font-medium text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <RollText>Back to home</RollText>
            </Link>
            <Link
              href="/#projects"
              className="rounded-full border border-ink px-6 py-3 text-label font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <RollText>See selected projects</RollText>
            </Link>
          </div>
        </div>

        <style>{`
        .doodle-draw {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: doodle-draw 1.1s 0.5s ease-out forwards;
        }
        @keyframes doodle-draw { to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .doodle-draw { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>
      </main>
    </PageReveal>
  );
}
