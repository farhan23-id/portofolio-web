export type Project = {
  slug: string;
  title: string;
  category: string;
  role: string;
  stack: string;
  year: string;
  team: string;
  image: string;
  href?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: 'project-one',
    title: 'Project One',
    category: 'Fullstack',
    role: 'Fullstack Developer',
    stack: 'Next.js · Express',
    year: '2026',
    team: 'Solo',
    image: '/images/projects/project-one.jpg',
    href: true,
  },
  {
    slug: 'project-two',
    title: 'Project Two',
    category: 'Fullstack',
    role: 'Fullstack Developer',
    stack: 'Next.js · Prisma',
    year: '2026',
    team: 'Solo',
    image: '/images/projects/project-two.jpg',
    href: true,
  },
  {
    slug: 'project-three',
    title: 'Project Three',
    category: 'Web App',
    role: 'Frontend Developer',
    stack: 'React',
    year: '2025',
    team: 'Team',
    image: '/images/projects/project-three.jpg',
    href: true,
  },
  {
    slug: 'project-four',
    title: 'Project Four',
    category: 'Backend',
    role: 'Backend Developer',
    stack: 'Express · PostgreSQL',
    year: '2025',
    team: 'Solo',
    image: '/images/projects/project-four.jpg',
    href: true,
  },
];
