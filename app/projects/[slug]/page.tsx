import { notFound } from 'next/navigation';
import { PROJECTS } from '@/data/projects';
import PageReveal from '@/components/transition/PageReveal';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <PageReveal>
      <main className="flex min-h-svh w-full items-center justify-center bg-canvas px-6">
        {/* Edit teks atau isi halaman di sini */}
        <h1 className="text-section font-medium text-ink">
          Ini adalah halaman {slug}
          <br />
          {project.category}
        </h1>
      </main>
    </PageReveal>
  );
}
