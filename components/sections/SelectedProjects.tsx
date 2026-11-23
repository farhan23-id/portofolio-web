'use client';

import { useRef, useState, type MouseEvent } from 'react';
import { PROJECTS } from '@/data/projects';
import { usePageTransition } from '@/components/transition/TransitionProvider';
import { markReturnTo, useReturnToSection } from '@/hooks/useReturnToSection';
import ProjectRow from './ProjectRow';

function SelectedProjects() {
  const { navigate } = usePageTransition();
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useReturnToSection('projects', sectionRef);

  const handleJump = (e: MouseEvent, slug: string) => {
    if (navigate(e, `/projects/${slug}`)) markReturnTo('projects');
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative flex min-h-svh w-full flex-col justify-center bg-canvas py-16 lg:pt-32 lg:pb-[calc(164*var(--px))]"
    >
      <div className="relative mx-auto w-full max-w-canvas px-6 sm:px-10 lg:px-margin">
        <h2 className="text-section font-medium text-ink">Selected Projects</h2>

        <div
          aria-hidden
          className="mt-8 h-[1.5px] w-full bg-rule lg:mt-[calc(32*var(--px))]"
        />

        <ul
          className="lg:flex lg:h-[calc(718*var(--px))] lg:flex-col"
          onMouseLeave={() => setActive(0)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node))
              setActive(0);
          }}
        >
          {PROJECTS.map((p, i) => (
            <ProjectRow
              key={p.slug}
              project={p}
              isActive={i === active}
              onActivate={() => setActive(i)}
              onJump={handleJump}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default SelectedProjects;
