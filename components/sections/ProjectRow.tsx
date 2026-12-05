import Link from 'next/link';
import type { MouseEvent } from 'react';
import type { Project } from '@/data/projects';

type Props = {
  project: Project;
  isActive: boolean;
  onActivate: () => void;
  onJump: (e: MouseEvent, slug: string) => void;
};

export default function ProjectRow({
  project: p,
  isActive,
  onActivate,
  onJump,
}: Readonly<Props>) {
  return (
    <li
      // Hover dan fokus (dari elemen anak mana pun) mengaktifkan baris.
      // Handler ini hanya pelengkap: elemen interaktifnya adalah <button> di judul.
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`lg:relative lg:flex lg:flex-1 lg:flex-col lg:overflow-hidden lg:transition-[min-height] lg:duration-500 motion-reduce:lg:transition-none ${
        isActive
          ? 'lg:min-h-[calc(270*var(--px))]'
          : 'lg:min-h-[calc(112*var(--px))]'
      }`}
    >
      <div className="py-8 lg:py-[calc(24*var(--px))]">
        <div className="grid grid-cols-1 items-start lg:grid-cols-[1fr_calc(330*var(--px))] lg:gap-x-10">
          {/* JUDUL + TOMBOL */}
          <div className="min-w-0">
            <div className="flex flex-col items-start gap-y-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6">
              <h3
                className={`text-project font-medium transition-colors duration-300 motion-reduce:transition-none ${
                  isActive ? 'text-accent' : 'text-ink lg:opacity-45'
                }`}
              >
                {/* Button native: bisa di-tab, Enter/Space, klik mouse, dan tap.
                    Pseudo-element after meregangkan area klik ke seluruh baris (desktop). */}
                <button
                  type="button"
                  onClick={onActivate}
                  aria-expanded={isActive}
                  className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:after:absolute lg:after:inset-0"
                >
                  {p.title}
                </button>
              </h3>

              {p.href && (
                <Link
                  href={`/projects/${p.slug}`}
                  onClick={(e) => onJump(e, p.slug)}
                  className={`group/btn inline-flex shrink-0 items-center gap-3 border px-[calc(15*var(--px))] py-[calc(9*var(--px))] text-body leading-normal font-medium text-ink transition-[background-color,color,border-color] duration-300 hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent pointer-coarse:min-h-[calc(48*var(--px))] lg:relative lg:z-10 ${
                    isActive ? 'border-ink' : 'border-ink/25 lg:opacity-45'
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
                </Link>
              )}
            </div>
          </div>

          {/* GAMBAR (mobile selalu tampil, desktop hanya saat aktif) */}
          <div
            className={`transition-opacity duration-500 motion-reduce:transition-none lg:col-start-2 ${
              isActive ? 'opacity-100' : 'lg:opacity-0'
            }`}
          >
            <div className="group/cover relative mt-6 aspect-16/10 w-full overflow-hidden lg:z-10 lg:mt-0 lg:aspect-3/2 lg:w-[calc(330*var(--px))]">
              {/* TODO: ganti placeholder dengan <Image src={p.image} ... /> */}
              <div className="absolute inset-0 grid place-items-center bg-ink/10">
                <span className="text-label uppercase text-muted">Image</span>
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
              <dt className="text-label uppercase text-muted">{label}</dt>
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
}