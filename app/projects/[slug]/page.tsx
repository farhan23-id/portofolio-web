import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PROJECTS, PUBLISHED } from '@/data/projects';
import type {
  Project,
  ProjectArchitecture,
  ProjectDevelopment,
  ProjectFeature,
  ProjectOverview,
  ProjectTechnology,
} from '@/data/projects';

import PageReveal from '@/components/transition/PageReveal';

type Params = Promise<{ slug: string }>;

// slug di luar PUBLISHED langsung 404
// export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: Readonly<{ params: Params }>): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project?.href) return {};

  const title = `${project.title} — Farhan`;

  return {
    title,
    description: project.summary,
    openGraph: {
      title,
      description: project.summary,
      images: [project.image],
    },
  };
}

// ======================================================
// HELPERS
// ======================================================

const pad = (n: number) => String(n).padStart(2, '0');

function Label({ children }: Readonly<{ children: ReactNode }>) {
  return <p className="text-label uppercase text-muted">{children}</p>;
}

type SectionDef = {
  id: string;
  label: string;
  title: string;
  content: ReactNode;
};

function Section({
  id,
  number,
  label,
  title,
  children,
}: Readonly<{
  id: string;
  number: number;
  label: string;
  title: string;
  children: ReactNode;
}>) {
  return (
    <section
      id={id}
      className="mt-24 scroll-mt-24 border-t-[1.5px] border-rule pt-8"
    >
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <Label>
            ({pad(number)} — {label})
          </Label>

          <h2 className="mt-4 font-funnel text-project font-medium leading-[0.95] tracking-tight text-ink">
            {title}
          </h2>
        </header>

        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

// ======================================================
// SECTION CONTENT
// ======================================================

function OverviewContent({ data }: Readonly<{ data: ProjectOverview }>) {
  const blocks = [
    { label: 'Background', text: data.background },
    { label: 'The problem', text: data.problem },
    { label: 'The solution', text: data.solution },
  ].filter((b) => b.text);

  return (
    <div className="space-y-10">
      {blocks.map((b) => (
        <div key={b.label}>
          <Label>{b.label}</Label>
          <p className="mt-3 max-w-190 text-body-lg leading-relaxed text-ink">
            {b.text}
          </p>
        </div>
      ))}

      {data.objectives?.length ? (
        <div>
          <Label>Objectives</Label>
          <ul className="mt-4">
            {data.objectives.map((objective) => (
              <li
                key={objective}
                className="border-b border-rule py-3 text-body-lg"
              >
                {objective}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function TechnologiesContent({
  data,
}: Readonly<{ data: ProjectTechnology[] }>) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {data.map((tech) => (
        <article
          key={tech.name}
          className="grid gap-2 py-5 sm:grid-cols-[1fr_1.5fr] sm:gap-8"
        >
          <div>
            <Label>{tech.category}</Label>
            <h3 className="mt-1 text-heading font-medium text-ink">
              {tech.name}
            </h3>
          </div>

          {tech.description && (
            <p className="text-body leading-relaxed text-muted">
              {tech.description}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

function ArchitectureContent({
  data,
}: Readonly<{ data: ProjectArchitecture }>) {
  return (
    <div>
      {data.description && (
        <p className="max-w-190 text-body-lg leading-relaxed text-ink">
          {data.description}
        </p>
      )}

      {data.components?.length ? (
        <ol className="mt-8 border-t border-rule">
          {data.components.map((component, i) => (
            <li
              key={component}
              className="flex gap-5 border-b border-rule py-4"
            >
              <span className="text-label text-muted">{pad(i + 1)}</span>
              <span className="text-body-lg">{component}</span>
            </li>
          ))}
        </ol>
      ) : null}

      {data.image && (
        <figure className="mt-10">
          <div className="relative aspect-video w-full overflow-hidden bg-ink/5">
            <Image
              src={data.image}
              alt="Diagram arsitektur sistem"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-contain"
            />
          </div>
          <figcaption className="mt-3 text-label text-muted">
            System architecture overview
          </figcaption>
        </figure>
      )}
    </div>
  );
}

function FeaturesContent({ data }: Readonly<{ data: ProjectFeature[] }>) {
  return (
    <div className="space-y-16">
      {data.map((feature, i) => (
        <article key={feature.title} className="border-t border-rule pt-6">
          <Label>Feature {pad(i + 1)}</Label>

          <h3 className="mt-3 font-funnel text-heading font-medium text-ink">
            {feature.title}
          </h3>

          <p className="mt-3 max-w-190 text-body-lg leading-relaxed text-muted">
            {feature.description}
          </p>

          {feature.details?.length ? (
            <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {feature.details.map((detail) => (
                <li key={detail} className="flex gap-3 text-body">
                  <span aria-hidden className="text-accent">
                    +
                  </span>
                  {detail}
                </li>
              ))}
            </ul>
          ) : null}

          {feature.image && (
            <div className="relative mt-8 aspect-video overflow-hidden bg-ink/5">
              <Image
                src={feature.image}
                alt={`Tampilan ${feature.title}`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function DevelopmentContent({
  data,
}: Readonly<{ data: ProjectDevelopment }>) {
  return (
    <div className="space-y-16">
      {data.workflow?.length ? (
        <div>
          <Label>Workflow</Label>
          <div className="mt-4">
            {data.workflow.map((step, i) => (
              <article
                key={step.title}
                className="grid gap-x-6 gap-y-2 border-t border-rule py-6 sm:grid-cols-[2.5rem_1fr_1.6fr]"
              >
                <span className="text-label text-muted">{pad(i + 1)}</span>
                <h4 className="font-medium text-ink">{step.title}</h4>

                <div>
                  <p className="text-body leading-relaxed text-muted">
                    {step.content}
                  </p>

                  {step.image && (
                    <div className="relative mt-5 aspect-video overflow-hidden bg-ink/5">
                      <Image
                        src={step.image}
                        alt={`Proses ${step.title}`}
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {data.challenges?.length ? (
        <div>
          <Label>Challenges &amp; solutions</Label>
          <div className="mt-4">
            {data.challenges.map((item, i) => (
              <article
                key={item.problem}
                className="grid gap-4 border-t border-rule py-6 md:grid-cols-2 md:gap-10"
              >
                <div>
                  <Label>Problem {pad(i + 1)}</Label>
                  <p className="mt-3 text-body leading-relaxed text-muted">
                    {item.problem}
                  </p>
                </div>

                <div>
                  <Label>Solution</Label>
                  <p className="mt-3 text-body leading-relaxed text-ink">
                    {item.solution}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {data.learnings?.length ? (
        <div>
          <Label>Key takeaways</Label>
          <ul className="mt-4 border-t border-rule">
            {data.learnings.map((learning, i) => (
              <li
                key={learning}
                className="flex gap-5 border-b border-rule py-4"
              >
                <span className="text-label text-muted">{pad(i + 1)}</span>
                <span className="text-body">{learning}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function GalleryContent({
  data,
}: Readonly<{ data: NonNullable<Project['gallery']> }>) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {data.map((img, i) => (
        <figure key={img.src}>
          <div className="relative aspect-video overflow-hidden bg-ink/5">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 640px) 30vw, 100vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          <figcaption className="mt-3 flex justify-between gap-4 text-label text-muted">
            <span>{img.alt}</span>
            <span>{pad(i + 1)}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function NextProject({ project }: Readonly<{ project: Project }>) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group mt-24 block border-t-[1.5px] border-rule pt-8"
    >
      <Label>(Next project)</Label>

      <div className="mt-6 flex items-end justify-between gap-8">
        <h2 className="font-funnel text-display font-medium text-ink transition-colors duration-300 group-hover:text-accent">
          {project.title}
        </h2>

        <span
          aria-hidden
          className="text-project transition-transform duration-500 group-hover:translate-x-2"
        >
          →
        </span>
      </div>

      <p className="mt-4 text-label text-muted">
        {project.category} · {project.year}
      </p>
    </Link>
  );
}

// ======================================================
// PAGE
// ======================================================

export default async function ProjectPage({
  params,
}: Readonly<{ params: Params }>) {
  const { slug } = await params;

  const index = PUBLISHED.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PUBLISHED[index];
  const next =
    PUBLISHED.length > 1 ? PUBLISHED[(index + 1) % PUBLISHED.length] : null;

  const { overview, technologies, architecture, features, development, gallery } =
    project;

  // section hanya masuk kalau datanya ada; nomor dihitung otomatis
  const sections: SectionDef[] = [];

  if (
    overview &&
    (overview.background ||
      overview.problem ||
      overview.solution ||
      overview.objectives?.length)
  ) {
    sections.push({
      id: 'overview',
      label: 'Overview',
      title: 'About the project',
      content: <OverviewContent data={overview} />,
    });
  }

  if (technologies?.length) {
    sections.push({
      id: 'technologies',
      label: 'Technologies',
      title: 'Built with',
      content: <TechnologiesContent data={technologies} />,
    });
  }

  if (
    architecture &&
    (architecture.description ||
      architecture.image ||
      architecture.components?.length)
  ) {
    sections.push({
      id: 'architecture',
      label: 'Architecture',
      title: 'How it fits together',
      content: <ArchitectureContent data={architecture} />,
    });
  }

  if (features?.length) {
    sections.push({
      id: 'features',
      label: 'Features',
      title: 'Features & implementation',
      content: <FeaturesContent data={features} />,
    });
  }

  if (
    development &&
    (development.workflow?.length ||
      development.challenges?.length ||
      development.learnings?.length)
  ) {
    sections.push({
      id: 'development',
      label: 'Development',
      title: 'Behind the process',
      content: <DevelopmentContent data={development} />,
    });
  }

  if (gallery?.length) {
    sections.push({
      id: 'gallery',
      label: 'Gallery',
      title: 'Project visuals',
      content: <GalleryContent data={gallery} />,
    });
  }

  return (
    <PageReveal>
      <main className="min-h-svh w-full bg-canvas">
        <div className="mx-auto w-full max-w-canvas px-6 pb-20 pt-24 sm:px-10 lg:px-margin">
          <Link
            href="/#projects"
            className="text-label uppercase text-muted transition-colors hover:text-ink"
          >
            ← Back to projects
          </Link>

          {/* HEADER */}
          <header className="mt-12">
            <Label>({project.category})</Label>

            <h1 className="mt-3 max-w-6xl font-funnel text-display font-medium text-ink">
              {project.title}
            </h1>

            {project.summary && (
              <p className="mt-8 max-w-[calc(760*var(--px))] text-body-lg leading-relaxed text-muted">
                {project.summary}
              </p>
            )}

            {sections.length > 1 && (
              <nav
                aria-label="On this page"
                className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
              >
                {sections.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="text-label uppercase text-muted transition-colors hover:text-ink"
                  >
                    {pad(i + 1)} {s.label}
                  </a>
                ))}
              </nav>
            )}

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t-[1.5px] border-rule pt-6 sm:grid-cols-3 lg:grid-cols-5">
              <div>
                <dt className="text-label uppercase text-muted">Year</dt>
                <dd className="mt-2 text-body">{project.year}</dd>
              </div>

              <div>
                <dt className="text-label uppercase text-muted">Role</dt>
                <dd className="mt-2 text-body">{project.role}</dd>
              </div>

              <div>
                <dt className="text-label uppercase text-muted">Team</dt>
                <dd className="mt-2 text-body">{project.team}</dd>
              </div>

              <div>
                <dt className="text-label uppercase text-muted">Stack</dt>
                <dd className="mt-2 text-body">{project.stack}</dd>
              </div>

              <div>
                <dt className="text-label uppercase text-muted">Links</dt>
                <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-body underline underline-offset-4 hover:text-accent"
                    >
                      Live ↗
                    </a>
                  )}

                  {project.links?.repo && (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-body underline underline-offset-4 hover:text-accent"
                    >
                      Repo ↗
                    </a>
                  )}

                  {!project.links?.live && !project.links?.repo && (
                    <span className="text-body text-muted">—</span>
                  )}
                </dd>
              </div>
            </dl>
          </header>

          {/* COVER */}
          <div className="relative mt-12 aspect-video w-full overflow-hidden bg-ink/5">
            <Image
              src={project.image}
              alt={`Tampilan ${project.title}`}
              fill
              priority
              sizes="(min-width: 1384px) 1384px, 100vw"
              className="object-cover"
            />
          </div>

          {/* HIGHLIGHTS */}
          {project.highlights?.length ? (
            <ul className="mt-16 grid gap-8 border-t-[1.5px] border-rule pt-8 md:grid-cols-3">
              {project.highlights.map((highlight, i) => (
                <li key={highlight}>
                  <span className="text-label text-muted">{pad(i + 1)}</span>
                  <p className="mt-3 text-body-lg">{highlight}</p>
                </li>
              ))}
            </ul>
          ) : null}

          {/* SECTIONS */}
          {sections.map((s, i) => (
            <Section
              key={s.id}
              id={s.id}
              number={i + 1}
              label={s.label}
              title={s.title}
            >
              {s.content}
            </Section>
          ))}

          {next && <NextProject project={next} />}
        </div>
      </main>
    </PageReveal>
  );
}