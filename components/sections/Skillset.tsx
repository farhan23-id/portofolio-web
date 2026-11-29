'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
  cubicBezier,
  type MotionValue,
} from 'motion/react';

const SKILLS = [
  {
    title: 'Frontend',
    desc: 'React, Next.js, TypeScript, responsive layouts, and scroll-driven interactions.',
  },
  {
    title: 'Backend',
    desc: 'Node.js, Express, Prisma, PostgreSQL, REST APIs, and authentication.',
  },
  {
    title: 'Integrations',
    desc: 'Payment gateways, third-party APIs, and admin dashboards that run a real store.',
  },
  {
    title: 'Tooling',
    desc: 'Git workflows, Docker, and deployment from local setup to production.',
  },
];

const N = SKILLS.length;
const EASE = cubicBezier(0.22, 1, 0.36, 1);

// Jendela progress tiap baris (0..1 dari total scroll saat section freeze).
// LEN = seberapa panjang scroll untuk 1 baris dari 0% ke 100%.
// Antar baris saling tumpang tindih, jadi muncul bertahap tapi tetap mengalir.
const LEN = 0.32;
const STEP = (0.96 - LEN) / (N - 1);
const MAX_BLUR = 8; // px, naikkan kalau mau lebih blur

type RowProps = {
  index: number;
  title: string;
  desc: string;
  progress: MotionValue<number>;
  reduce: boolean;
};

function SkillRow({ index, title, desc, progress, reduce }: Readonly<RowProps>) {
  const start = index * STEP;
  const end = start + LEN;

  const x = useTransform(progress, [start, end], ['28%', '0%'], { ease: EASE });
  const opacity = useTransform(progress, [start, end], [0, 1], { ease: EASE });
  const blur = useTransform(progress, [start, end], [MAX_BLUR, 0], {
    ease: EASE,
  });
  const filter = useMotionTemplate`blur(${blur}px)`;

  // garis menyusul sedikit setelah teks
  const lineStart = start + 0.04;
  const lineEnd = end + 0.04;
  const scaleX = useTransform(progress, [lineStart, lineEnd], [0, 1], {
    ease: EASE,
  });

  return (
    <li>
      <motion.div
        style={
          reduce
            ? undefined
            : { x, opacity, filter, willChange: 'transform, opacity, filter' }
        }
        className="grid grid-cols-1 items-baseline gap-y-3 py-7 lg:h-[calc(160*var(--px))] lg:grid-cols-5 lg:gap-0 lg:py-0 lg:pt-[calc(56*var(--px))]"
      >
        <span className="text-label text-night-muted lg:pt-[calc(10*var(--px))] lg:text-body">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="text-subhead font-medium text-canvas lg:col-span-2 lg:ml-[calc(-152*var(--px))]">
          {title}
        </span>

        <span className="max-w-[46ch] text-body text-night-body lg:col-span-2 lg:max-w-none lg:pt-[calc(12*var(--px))]">
          {desc}
        </span>
      </motion.div>

      <motion.div
        aria-hidden
        style={reduce ? undefined : { scaleX, originX: 1 }}
        className="h-[1.5px] w-full bg-white/20"
      />
    </li>
  );
}

function Skillset() {
  const reduce = useReducedMotion() ?? false;
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  // spring tipis di atas Lenis supaya gerakan terasa "mengalir"
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });

  return (
    <div
      ref={wrapperRef}
      id="skillset"
      // jarak scroll selama freeze; naikkan angka 70 kalau mau lebih panjang/lambat
      style={reduce ? undefined : { height: `${N * 50 + 100}svh` }}
    >
      <section
        data-cursor-invert="true"
        className="sticky top-0 flex h-svh w-full flex-col justify-center overflow-hidden bg-night py-16 lg:py-32"
      >
        <div className="relative mx-auto w-full max-w-canvas px-6 sm:px-10 lg:px-margin">
          <h2 className="text-section font-medium text-canvas">Skillset</h2>

          <div
            aria-hidden
            className="mt-8 h-[1.5px] w-full bg-white/20 lg:mt-[calc(38*var(--px))]"
          />

          <ul className="overflow-hidden">
            {SKILLS.map((s, i) => (
              <SkillRow
                key={s.title}
                index={i}
                title={s.title}
                desc={s.desc}
                progress={progress}
                reduce={reduce}
              />
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Skillset;
