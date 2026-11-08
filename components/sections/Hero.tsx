import type { CSSProperties } from 'react';

const skills = ['React', 'NextJs', 'ExpressJs', 'Docker', 'Git'];

// delay animasi masuk bertahap, dibaca oleh utility animate-hero-in
const delay = (ms: number) => ({ '--h3d': `${ms}ms` }) as CSSProperties;

function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-canvas lg:h-dvh lg:min-h-[calc(680*var(--px))]"
    >
      {/* Container sengaja TIDAK relative di lg, supaya foto menempel ke <section> */}
      <div className="mx-auto flex w-full max-w-canvas flex-col pt-27.75 lg:h-full lg:pt-0">
        {/* FOTO
            < 1024px : Hero_1, di atas teks
            >= 1024px: Hero_2, full background section */}
        <div
          style={delay(0)}
          className="animate-hero-in motion-reduce:animate-none relative mx-6 aspect-[787/904] max-h-[68vh] overflow-hidden sm:mx-10 lg:absolute lg:inset-0 lg:mx-0 lg:aspect-auto lg:max-h-none"
        >
          <picture>
            <source media="(min-width: 1024px)" srcSet="/images/Hero_2.jpeg" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/Hero_1.jpeg"
              alt="Farhan Risdianto"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top lg:object-center"
            />
          </picture>
        </div>

        {/* TEKS */}
        <div className="relative z-10 mt-10 flex flex-1 flex-col px-6 sm:px-10 lg:mt-0 lg:justify-center lg:px-margin">
          <h1
            style={delay(140)}
            className="animate-hero-in motion-reduce:animate-none -ml-[0.06em] w-full font-funnel text-display font-medium text-ink"
          >
            <span className="block">Farhan</span>
            <span className="block">Risdianto</span>
          </h1>

          <p
            style={delay(340)}
            className="animate-hero-in motion-reduce:animate-none mt-[calc(5*var(--px))] text-body-lg text-ink lg:mt-[calc(9*var(--px))] lg:max-w-[40%]"
          >
            <span className="block">If at first you don&apos;t succeed, call it version 1.0.</span>
            <span className="block">Sleep, eat, coding, training and repeat.</span>
          </p>

          <ul
            style={delay(520)}
            className="animate-hero-in motion-reduce:animate-none mt-6 flex flex-wrap gap-[calc(10*var(--px))] min-[368px]:max-w-[calc(400*var(--px))] lg:mt-[calc(35*var(--px))] lg:max-w-[min(40%,calc(400*var(--px)))]"
          >
            {skills.map((skill) => (
              <li
                key={skill}
                className="border-[1.2px] border-chip px-4 py-[calc(9*var(--px))] font-archivo text-label font-medium text-ink"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        {/* Garis pembatas bawah */}
        <div
          aria-hidden
          className="relative z-10 mx-6 mt-12 h-[1.5px] bg-rule sm:mx-10 lg:mx-margin lg:mt-0"
        />
      </div>
    </section>
  );
}

export default Hero;