'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion } from 'motion/react';

const LETTERS = 'FARHAN.DEV'.split('');

const EASE = [0.76, 0, 0.24, 1] as const; // sama dengan easing roll-up dan slide-up
const STAGGER = 0.06; // detik antar huruf
const COUNT_DURATION = 1.8; // detik, counter dan garis progress
const EXIT_AT = 2100; // ms, kapan tirai mulai naik
const STORAGE_KEY = 'farhan-loader-seen';

function Char({ char, index }: Readonly<{ char: string; index: number }>) {
  const isDot = char === '.';
  const delay = 0.15 + index * STAGGER;

  return (
    // mask: huruf naik dari bawah garis, terpotong sebelum masuk
    <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em]">
      <motion.span
        className={`inline-block ${isDot ? 'text-accent' : ''}`}
        initial={{ y: '110%' }}
        animate={{ y: isDot ? ['110%', '0%', '-14%', '0%'] : '0%' }}
        transition={
          isDot
            ? { duration: 1, delay, times: [0, 0.5, 0.75, 1], ease: 'easeOut' }
            : { duration: 0.8, delay, ease: EASE }
        }
      >
        {char}
      </motion.span>
    </span>
  );
}

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;

    // sudah pernah tampil di sesi ini (atau reduced motion): CSS sudah menyembunyikan
    if (root.dataset.loader === 'skip') return;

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

        <div className="flex justify-center font-funnel text-[clamp(2.5rem,10vw,9rem)] font-medium tracking-tight">
          {LETTERS.map((char, i) => (
            <Char key={i} char={char} index={i} />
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
