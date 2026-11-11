'use client';
import Image from 'next/image';
import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';

// TODO: isi href dengan link profilmu
const SOCIALS = [
  { label: 'Instagram', icon: '/icons/Instagram.svg', href: '#' },
  { label: 'GitHub', icon: '/icons/Github.svg', href: '#' },
  { label: 'LinkedIn', icon: '/icons/Linkedin.svg', href: '#' },
];

function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  // 0 = panel selebar container, 1 = panel selebar layar
  const p = useTransform(scrollYProgress, [0.2, 1], [0, 1]);

  // jarak panel ke tepi kiri/kanan: mengecil dari "sejajar container" ke 0
  const gap = useTransform(p, [0, 1], reduce ? [0, 0] : [1, 0]);
  const inset = useMotionTemplate`calc(max(1.5rem, (100% - var(--container-canvas, 86.5rem)) / 2) * ${gap})`;
  const radius = useTransform(p, [0, 1], reduce ? [0, 0] : [24, 0]);

  return (
    <footer ref={ref} className="relative min-h-98 w-full text-canvas">
      <motion.div
        aria-hidden
        style={{
          left: inset,
          right: inset,
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
        }}
        className="pointer-events-none absolute inset-y-0 bg-night"
      />

      <div className="relative z-10 mx-auto flex min-h-98 w-full max-w-canvas flex-col justify-between gap-10 px-6 pt-10 pb-8 sm:px-10 lg:px-margin lg:pt-12 lg:pb-12">
        <Image
          src="/icons/Logo.svg"
          alt="FARHAN.DEV"
          width={605}
          height={118}
          className="h-auto w-full max-w-[calc(605*var(--px))] brightness-0 invert"
        />

        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          {/* TODO: samakan bahasa dengan seluruh situs (Inggris/Indonesia) */}
          <p className="font-funnel text-2xl">Membuat website sepenuh hati</p>

          <ul className="flex flex-row gap-4">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="-m-2 block p-2 opacity-90 transition-opacity duration-300 hover:opacity-100"
                >
                  <Image
                    src={s.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="brightness-0 invert"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/20 pt-4 text-label text-night-muted">
          © {new Date().getFullYear()} Farhan Risdianto. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
