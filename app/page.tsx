import AboutMe from '@/components/sections/AboutMe';
import ContactMe from '@/components/sections/ContactMe';
import Hero from '@/components/sections/Hero';
import SelectedProjects from '@/components/sections/SelectedProjects';
import Skillset from '@/components/sections/Skillset';

export default function Home() {
  return (
    <main
      id="main"
      data-canvas="home"
      className="relative flex min-h-screen w-full flex-1 flex-col bg-canvas font-funnel text-ink"
    >
      <Hero />
      <AboutMe />
      <SelectedProjects />
      <Skillset />
      <ContactMe />
    </main>
  );
}
