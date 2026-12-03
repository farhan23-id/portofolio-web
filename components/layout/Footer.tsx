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
import HoverWaveLink from '../ui/HoverWaveLink';
import { SOCIALS, EMAIL } from '@/data/contact';

function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  // 0 = panel kecil (sejajar container), 1 = panel penuh layar
  const p = useTransform(scrollYProgress, [0.2, 1], [0, 1]);

  // kiri/kanan: mengecil dari "sejajar container" ke hampir 0
  const gap = useTransform(p, [0, 1], reduce ? [0, 0] : [1, 0.01]);
  const inset = useMotionTemplate`calc(max(1.5rem, (100% - var(--container-canvas, 86.5rem)) / 2) * ${gap})`;

  // atas: 40px jarak awal, naik sampai 0.5px
  const top = useTransform(p, [0, 1], reduce ? [0, 0] : [40, 0.5]);

  const radius = useTransform(p, [0, 1], reduce ? [0, 0] : [24, 0]);

  return (
    <footer
      ref={ref}
      data-cursor-invert="true"
      className="relative w-full text-white"
    >
      <motion.div
        aria-hidden
        style={{
          left: inset,
          right: inset,
          top,
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
        }}
        className="pointer-events-none absolute bottom-0 bg-night"
      />

      <div className="relative z-10 mx-auto w-full max-w-canvas px-6 pt-16 pb-8 sm:px-10 lg:px-margin lg:pt-[calc(104*var(--px))] lg:pb-[calc(24*var(--px))]">
        {/* Logo */}
        <Image
          src="/icons/Logo.svg"
          alt="FARHAN.DEV"
          loading="eager"
          width={605}
          height={64}
          className="h-auto w-full brightness-0 invert"
        />

        {/* Baris tengah: tagline kiri, email + sosmed + link kanan */}
        <div className="mt-12 flex flex-col gap-8 lg:mt-[calc(72*var(--px))] lg:flex-row lg:items-end lg:gap-0">
          <p className="text-subhead font-medium uppercase text-white leading-[1.3] lg:shrink-0 lg:pr-10">
            Turning ideas into
            <br className="hidden lg:block" /> fast, clean websites.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 lg:min-w-0 lg:flex-1 lg:justify-end">
            <HoverWaveLink href={`mailto:${EMAIL}`} label={EMAIL} />

            <ul className="contents" aria-label="Profiles">
              {SOCIALS.map((s) => (
                <li key={s.label} className="mx-[calc(-10*var(--px))]">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex h-[calc(40*var(--px))] w-[calc(40*var(--px))] items-center justify-center text-white transition-colors duration-200 hover:text-accent pointer-coarse:h-[calc(48*var(--px))] pointer-coarse:w-[calc(48*var(--px))]"
                  >
                    {/* mask supaya SVG ikut warna text (currentColor) */}
                    <span
                      aria-hidden="true"
                      className="block h-[calc(20*var(--px))] w-[calc(20*var(--px))] bg-current"
                      style={{
                        WebkitMask: `url(${s.icon}) center / contain no-repeat`,
                        mask: `url(${s.icon}) center / contain no-repeat`,
                      }}
                    />
                  </a>
                </li>
              ))}
            </ul>

            <HoverWaveLink href="/privacy" label="Privacy" />
            <HoverWaveLink href="/terms" label="Terms" />
          </div>
        </div>

        {/* Baris bawah: copyright dan kredit desain */}
        <div className="mt-12 flex flex-col gap-2 text-body-lg text-white lg:mt-[calc(60*var(--px))] lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
          <p>© 2026 Farhan Risdianto. All rights reserved.</p>
          <p>Design IB: Pamidor studio by Dor Sharaby</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
