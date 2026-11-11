'use client';

import { motion, useReducedMotion } from 'motion/react';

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

const EASE = [0.22, 1, 0.36, 1] as const;

function Skillset() {
  const reduce = useReducedMotion();

  return (
    <section
      id="skillset"
      data-cursor-invert="true"
      className="relative flex min-h-svh w-full flex-col justify-center bg-night py-16 lg:py-32"
    >
      <div className="relative mx-auto w-full max-w-canvas px-6 sm:px-10 lg:px-margin">
        <h2 className="text-section font-medium text-canvas">Skillset</h2>

        <div
          aria-hidden
          className="mt-8 h-[1.5px] w-full bg-white/20 lg:mt-[calc(38*var(--px))]"
        />

        {/* overflow-hidden: baris masuk dari kanan, jangan sampai bikin scroll horizontal */}
        <ul className="overflow-hidden">
          {SKILLS.map((s, i) => (
            <li key={s.title}>
              <motion.div
                initial={reduce ? false : { x: '28%', opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                className="grid grid-cols-1 items-baseline gap-y-3 py-7 lg:h-[calc(160*var(--px))] lg:grid-cols-5 lg:gap-0 lg:py-0 lg:pt-[calc(56*var(--px))]"
              >
                <span className="text-label text-night-muted lg:pt-[calc(10*var(--px))] lg:text-body">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="text-subhead font-medium text-canvas lg:col-span-2 lg:-ml-[calc(152*var(--px))]">
                  {s.title}
                </span>

                <span className="max-w-[46ch] text-body text-night-body lg:col-span-2 lg:max-w-none lg:pt-[calc(12*var(--px))]">
                  {s.desc}
                </span>
              </motion.div>

              {/* garis memanjang dari kanan ke kiri */}
              <motion.div
                aria-hidden
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.9,
                  ease: EASE,
                  delay: i * 0.1 + 0.15,
                }}
                style={{ originX: 1 }}
                className="h-[1.5px] w-full bg-white/20"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Skillset;
