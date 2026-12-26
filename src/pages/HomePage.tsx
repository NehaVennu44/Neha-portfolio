import { useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollReset } from '@/components/layout/ScrollReset';
import { useHomeScrollPosition } from '@/lib/navigation';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Experience } from '@/sections/Experience';
import { Exploring } from '@/sections/Exploring';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';
import { Workflow } from '@/sections/Workflow';

export function HomePage() {
  useHomeScrollPosition();

  useEffect(() => {
    document.title = 'Neha Vennu | UI/UX Designer';
  }, []);

  return (
    <div className="page-gradient overflow-x-clip pb-12">
      <ScrollReset />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Workflow />
        <Projects />
        <Skills />
        <Exploring />
      </main>
      <Contact />
    </div>
  );
}
