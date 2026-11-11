'use client';

import { useState } from 'react';

type Project = {
  title: string;
  category: string;
  role: string;
  stack: string;
  year: string;
  team: string;
  // TODO: isi path gambar project (taruh di /public/images/projects/)
  image: string;
  // TODO: isi kalau sudah ada link demo / GitHub. Kalau kosong, tombol tidak ditampilkan
  href?: string;
};

// TODO: GANTI dengan project aslimu
const PROJECTS: Project[] = [
  {
    title: 'Project One',
    category: 'Fullstack',
    role: 'Fullstack Developer',
    stack: 'Next.js · Express',
    year: '2026',
    team: 'Solo',
    image: '/images/projects/project-one.jpg',
  },
  {
    title: 'Project Two',
    category: 'Fullstack',
    role: 'Fullstack Developer',
    stack: 'Next.js · Prisma',
    year: '2026',
    team: 'Solo',
    image: '/images/projects/project-two.jpg',
  },
  {
    title: 'Project Three',
    category: 'Web App',
    role: 'Frontend Developer',
    stack: 'React',
    year: '2025',
    team: 'Team',
    image: '/images/projects/project-three.jpg',
  },
  {
    title: 'Project Four',
    category: 'Backend',
    role: 'Backend Developer',
    stack: 'Express · PostgreSQL',
    year: '2025',
    team: 'Solo',
    image: '/images/projects/project-four.jpg',
  },
];

function SelectedProjects() {
  // baris yang aktif (membesar di desktop). Default: project pertama
  const [active, setActive] = useState(0);

  return (
    <section
      id="projects"
      className="relative flex min-h-[100svh] w-full flex-col justify-center bg-canvas py-16 lg:pt-32 lg:pb-[calc(164*var(--px))]"
    >
      <div className="relative mx-auto w-full max-w-canvas px-6 sm:px-10 lg:px-margin">
        <h2 className="text-section font-medium text-ink">Selected Projects</h2>

        <div
          aria-hidden
          className="mt-8 h-[1.5px] w-full bg-rule lg:mt-[calc(32*var(--px))]"
        />

        {/* Tinggi tetap di desktop supaya baris bisa saling membesar/mengecil.
            Kalau jumlah project bukan 4, sesuaikan 718 */}
        <ul className="lg:flex lg:h-[calc(718*var(--px))] lg:flex-col">
          {PROJECTS.map((p, i) => {
            const isActive = i === active;

            return (
              <li
                key={p.title}
                className={`lg:relative lg:flex lg:flex-1 lg:flex-col lg:overflow-hidden lg:transition-[min-height] lg:duration-500 motion-reduce:lg:transition-none ${
                  isActive
                    ? 'lg:min-h-[calc(270*var(--px))]'
                    : 'lg:min-h-[calc(112*var(--px))]'
                }`}
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group block py-8 outline-none lg:py-[calc(24*var(--px))]"
                >
                  <div className="grid grid-cols-1 items-start lg:grid-cols-[1fr_calc(330*var(--px))] lg:gap-x-10">
                    {/* JUDUL + TOMBOL */}
                    <div className="min-w-0">
                      <div className="flex flex-col items-start gap-y-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6">
                        <h3
                          className={`text-project font-medium transition-colors duration-300 motion-reduce:transition-none ${
                            isActive ? 'text-accent' : 'text-ink lg:opacity-45'
                          }`}
                        >
                          {p.title}
                        </h3>

                        {p.href && (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group/btn inline-flex shrink-0 items-center gap-3 border px-[calc(15*var(--px))] py-[calc(9*var(--px))] text-body leading-[1.5] font-medium text-ink transition-[background-color,color,border-color] duration-300 hover:border-ink hover:bg-ink hover:text-white [@media(pointer:coarse)]:min-h-[calc(48*var(--px))] ${
                              isActive
                                ? 'border-ink'
                                : 'border-ink/25 lg:opacity-45'
                            }`}
                          >
                            Jump To Project
                            <svg
                              aria-hidden
                              viewBox="0 0 16 16"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:-rotate-45"
                            >
                              <path d="M2 8h12M9 3l5 5-5 5" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* GAMBAR (default: tampil di mobile, di desktop hanya saat aktif) */}
                    <div
                      className={`transition-opacity duration-500 motion-reduce:transition-none lg:col-start-2 ${
                        isActive ? 'opacity-100' : 'lg:opacity-0'
                      }`}
                    >
                      <div className="group/cover relative mt-6 aspect-[16/10] w-full overflow-hidden lg:mt-0 lg:aspect-[3/2] lg:w-[calc(330*var(--px))]">
                        {/* TODO: GANTI box placeholder ini dengan gambar project:
                            <Image
                              src={p.image}
                              alt={p.title}
                              fill
                              sizes="(min-width: 1024px) 330px, 100vw"
                              className="object-cover"
                            />
                            (jangan lupa: import Image from 'next/image') */}
                        <div className="absolute inset-0 grid place-items-center bg-ink/10">
                          <span className="text-label uppercase text-muted">
                            Image
                          </span>
                        </div>

                        {/* Overlay hover (desktop) */}
                        <div
                          className="absolute inset-0 hidden flex-col justify-end opacity-0 transition-opacity duration-300 group-hover/cover:opacity-100 lg:flex"
                          style={{
                            backgroundImage:
                              'linear-gradient(180deg, rgba(4,4,4,0) 19%, rgba(4,4,4,0.94) 100%)',
                          }}
                        >
                          <div className="flex translate-y-1.5 flex-wrap gap-[calc(7*var(--px))] p-[calc(14*var(--px))] transition-transform duration-300 group-hover/cover:translate-y-0">
                            <span className="border border-white/20 bg-black/40 p-[calc(9*var(--px))] text-label leading-none text-white capitalize">
                              {p.title}
                            </span>
                            <span className="max-w-full truncate border border-white/20 bg-black/40 p-[calc(9*var(--px))] text-label leading-none text-white capitalize">
                              {p.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* META (desktop, muncul saat aktif) */}
                  <dl
                    className={`hidden transition-[opacity,transform] duration-500 motion-reduce:transition-none lg:absolute lg:bottom-[calc(24*var(--px))] lg:left-0 lg:flex lg:max-w-[calc(100%-calc(390*var(--px)))] lg:flex-wrap lg:gap-x-12 lg:gap-y-2 ${
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-1.5 opacity-0'
                    }`}
                  >
                    {[
                      ['Role', p.role],
                      ['Stack', p.stack],
                      ['Year', p.year],
                      ['Team', p.team],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-label uppercase text-muted">
                          {label}
                        </dt>
                        <dd className="mt-1 text-body text-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div
                  aria-hidden
                  className="h-[1.5px] w-full bg-rule lg:absolute lg:inset-x-0 lg:bottom-0"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default SelectedProjects;
