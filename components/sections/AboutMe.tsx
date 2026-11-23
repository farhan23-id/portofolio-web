'use client';

import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';

const TEXT =
  "Hi, I'm Farhan — a fullstack web developer who bridges complex engineering and thoughtful interfaces. I build reliable systems people can depend on and products that feel effortless to use. From the first component to deployment, the whole experience gets built here.";

const WORDS = TEXT.split(' ');

const GRAY = 'var(--color-muted)'; // sesuaikan dengan token abu-abumu
const RED = 'var(--color-accent)';
const BLACK = 'var(--color-ink)';

// efek selesai di 85% scroll, sisanya teks tetap hitam sebelum section lepas
const END_AT = 0.85;

// lokasi folder gambar di /public
const DIR = '/about_me';

const ROW_1 = [
  { file: 'agile.png', alt: 'Agile' },
  { file: 'clean_code.png', alt: 'Clean Code' },
  { file: 'git_collab.png', alt: 'Git Collaboration' },
  { file: 'global_collaboration.png', alt: 'Global Collaboration' },
  { file: 'IELTS.png', alt: 'IELTS' },
  { file: 'languages.png', alt: 'Languages' },
];

const ROW_2 = [
  { file: 'learner.png', alt: 'Fast Learner' },
  { file: 'pixel_perfect.png', alt: 'Pixel Perfect' },
  { file: 'problem_solver.png', alt: 'Problem Solver' },
  { file: 'responsive.png', alt: 'Responsive Design' },
  { file: 'restAPI.png', alt: 'REST API' },
  { file: 'TDD.png', alt: 'TDD' },
];

function Word({
  active,
  children,
}: Readonly<{ active: boolean; children: string }>) {
  return (
    <motion.span
      initial={{ color: GRAY }}
      animate={{
        color: active ? [null as unknown as string, RED, BLACK] : GRAY,
      }}
      transition={
        active
          ? { duration: 0.7, times: [0, 0.35, 1], ease: 'easeOut' }
          : { duration: 0.25, ease: 'easeOut' }
      }
    >
      {children}{' '}
    </motion.span>
  );
}

type Item = { file: string; alt: string };

function Marquee({
  items,
  duration,
  reverse = false,
}: Readonly<{ items: Item[]; duration: number; reverse?: boolean }>) {
  // item diulang 2x supaya satu grup cukup lebar dan loop tidak bolong di layar lebar
  const group = [...items, ...items];

  return (
    <div className="h-[calc(32*var(--px))] overflow-hidden">
      <div
        className="animate-marquee flex h-full w-max items-center hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={
          {
            '--marquee-duration': `${duration}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
          } as CSSProperties
        }
      >
        {/* dua grup identik, track bergeser -50% lalu mengulang tanpa terlihat putus */}
        {[false, true].map((isCopy) => (
          <div
            key={isCopy ? 'copy' : 'main'}
            aria-hidden={isCopy}
            className="flex h-full shrink-0 items-center gap-[calc(52*var(--px))] pr-[calc(52*var(--px))]"
          >
            {group.map((item, i) => (
              <Image
                key={item.file + i}
                src={`${DIR}/${item.file}`}
                alt={isCopy || i >= items.length ? '' : item.alt}
                width={160}
                height={32}
                style={{ width: 'auto', height: 'auto' }}
                className="h-[calc(32*var(--px))] w-auto shrink-0 opacity-55 transition-opacity duration-300 hover:opacity-100"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutMe() {
  const trackRef = useRef<HTMLElement>(null);
  const [activeCount, setActiveCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const progress = Math.min(1, v / END_AT);
    const n = Math.min(WORDS.length, Math.floor(progress * (WORDS.length + 1)));
    setActiveCount((prev) => (prev === n ? prev : n));
  });

  return (
    <section id="about" ref={trackRef} className="relative h-[250vh] bg-canvas">
      <div className="sticky top-0 h-dvh">
        <div className="mx-auto flex h-full w-full max-w-canvas flex-col justify-center px-6 sm:px-10 lg:px-margin">
          <div className="block">
            {/* foto kecil miring (placeholder, ganti dengan Image milikmu) */}
            <div
              aria-hidden
              className="mb-6 block w-[38%] sm:float-right sm:mb-0 sm:ml-8 sm:mt-2 sm:w-[26%] sm:max-w-[calc(206*var(--px))] lg:ml-10 lg:w-[19%]"
            >
              <div className="relative aspect-square -rotate-6 overflow-hidden bg-ink [box-shadow:0_calc(18*var(--px))_calc(40*var(--px))_calc(-12*var(--px))_rgba(10,10,10,0.28)]">
                {/* <Image src="/images/NAMA_FOTO.jpg" alt="" fill className="object-cover" /> */}
              </div>
            </div>

            <p className="max-w-[calc(1129*var(--px))] font-funnel text-lead font-medium">
              {WORDS.map((word, i) => (
                <Word key={'word' + i} active={i < activeCount}>
                  {word}
                </Word>
              ))}
            </p>
          </div>

          <div
            aria-hidden
            className="mt-12 h-[1.5px] w-full bg-rule lg:mt-[calc(64*var(--px))]"
          />

          <div className="pt-8 lg:flex lg:gap-x-[calc(45*var(--px))] lg:pt-[calc(15*var(--px))]">
            <div className="hidden lg:block lg:w-[calc(305*var(--px))] lg:shrink-0">
              <video
                className="h-auto w-full rounded-xs bg-canvas"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/video/FarhanDev-section.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="min-w-0 lg:flex-1 lg:pt-[calc(35*var(--px))]">
              <p className="text-label uppercase text-muted">
                (Credentials &amp; Capabilities)
              </p>

              <div className="relative mt-6 lg:mt-[calc(18*var(--px))]">
                <div className="flex flex-col gap-6 lg:gap-[calc(24*var(--px))]">
                  <Marquee items={ROW_1} duration={38} />
                  <Marquee items={ROW_2} duration={46} reverse />
                </div>

                {/* fade di sisi kanan, sama seperti referensi */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute top-0 right-0 bottom-0 w-[calc(120*var(--px))] bg-linear-to-r from-transparent to-canvas"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
