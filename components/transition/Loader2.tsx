'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion } from 'motion/react';

const LETTERS = 'FARHAN.DEV'.split('');
const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#$%&*+=';

const EASE = [0.76, 0, 0.24, 1] as const; // untuk tirai
const FIRST_LOCK = 500; // ms, huruf pertama terkunci
const LOCK_STEP = 120; // ms jeda antar huruf terkunci
const SWAP_EVERY = 45; // ms, seberapa cepat huruf acak berganti
const COUNT_DURATION = 1.8; // detik, counter dan garis progress
const EXIT_AT = 2400; // ms, tirai mulai naik
const STORAGE_KEY = 'farhan-loader-seen';

const BOUNCE: Keyframe[] = [
  { transform: 'translateY(0)' },
  { transform: 'translateY(-14%)', offset: 0.45 },
  { transform: 'translateY(0)' },
];

export default function Loader2() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);
  const slotsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = document.documentElement;

    // sudah pernah tampil di sesi ini (atau reduced motion): CSS sudah menyembunyikan
    if (root.dataset.loader === 'skip') return;

    // scramble: tulis langsung ke DOM, tanpa re-render React
    const slots = slotsRef.current;
    const t0 = performance.now();
    let lastSwap = 0;
    let raf = 0;

    const tick = (now: number) => {
      const t = now - t0;
      const swap = now - lastSwap >= SWAP_EVERY;
      if (swap) lastSwap = now;

      let pending = false;

      slots.forEach((el, i) => {
        if (!el) return;
        const char = LETTERS[i];

        if (t >= FIRST_LOCK + i * LOCK_STEP) {
          if (el.dataset.locked) return;
          el.dataset.locked = '1';
          el.textContent = char;
          el.style.color = char === '.' ? 'var(--color-accent)' : 'inherit';
          if (char === '.')
            el.animate(BOUNCE, { duration: 450, easing: 'ease-out' });
        } else {
          pending = true;
          if (swap) {
            el.textContent = POOL[Math.floor(Math.random() * POOL.length)];
          }
        }
      });

      if (pending) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    const counter = animate(0, 100, {
      duration: COUNT_DURATION,
      ease: 'easeInOut',
      onUpdate: (v) => {
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.round(v)).padStart(
            3,
            '0'
          );
        }
      },
    });

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {}
      root.dataset.loader = 'done'; // buka scroll dan jalankan animasi hero
      setExiting(true);
    }, EXIT_AT);

    return () => {
      cancelAnimationFrame(raf);
      counter.stop();
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      data-loader-root
      aria-hidden
      initial={false}
      animate={{ y: exiting ? '-100%' : '0%' }}
      transition={{ duration: 0.9, ease: EASE }}
      onAnimationComplete={() => {
        if (exiting) setVisible(false);
      }}
      className="fixed inset-0 z-200 touch-none bg-night text-background"
    >
      <div className="flex h-full flex-col justify-between px-6 py-6 sm:px-10 lg:px-margin lg:py-10">
        <div className="flex justify-between text-label uppercase text-night-muted">
          <span>(Portfolio — 2026)</span>
          <span>Fullstack Web Developer</span>
        </div>

        {/* isi awal "_" sama di server dan client, jadi tidak ada hydration mismatch
            dan teks akhir tidak sempat terlihat sebelum scramble mulai */}
        <div className="flex justify-center font-mono text-[clamp(2rem,9vw,8rem)] font-medium leading-none">
          {LETTERS.map((_, i) => (
            <span
              key={i}
              ref={(el) => {
                slotsRef.current[i] = el;
              }}
              className="inline-block text-night-muted"
            >
              _
            </span>
          ))}
        </div>

        <div>
          <div className="flex items-end justify-between">
            <span className="text-label uppercase text-night-muted">
              Loading
            </span>
            <span
              ref={counterRef}
              className="font-funnel text-subhead font-medium tabular-nums"
            >
              000
            </span>
          </div>

          <div className="mt-4 h-[1.5px] w-full bg-night-muted/30">
            <motion.div
              className="h-full origin-left bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: COUNT_DURATION, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
