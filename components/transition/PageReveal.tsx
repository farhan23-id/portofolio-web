'use client';

import { useLayoutEffect, useState } from 'react';

export default function PageReveal({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [done, setDone] = useState(false);

  // Halaman slug selalu mulai dari paling atas
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    // overflow-clip (bukan overflow-hidden) supaya isi tidak bisa digeser paksa oleh Next.js
    <div className={`bg-black ${done ? 'min-h-svh' : 'h-svh overflow-clip'}`}>
      <div
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setDone(true);
        }}
        className="animate-slide-up motion-reduce:animate-none"
      >
        {children}
      </div>
    </div>
  );
}