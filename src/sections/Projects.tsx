import { useRef } from 'react';
import { Link } from 'wouter';
import { Section } from '@/components/layout/Section';
import { ActionLink } from '@/components/ui/ActionLink';
import { ArticleList } from '@/components/ui/ArticleList';
import { HandNote } from '@/components/ui/HandNote';
import { Lines } from '@/components/ui/Lines';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/content/site';
import type { Project } from '@/content/types';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

const THEMES: Record<Project['theme'], string> = {
  frost: 'border border-ink bg-white/90 p-3 sm:p-5',
  cream: 'bg-cream p-3 sm:p-5',
};

function ProjectCard({ project, number }: { project: Project; number: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(root.current, {
          y: 90,
          scale: 0.96,
          autoAlpha: 0,
          duration: 1,
          scrollTrigger: { trigger: root.current, start: 'top 92%', once: true },
        });
        // The mockup settles from a close-up into the exact crop of the design
        gsap.from('[data-project-image]', {
          scale: 1.18,
          ease: 'none',
          scrollTrigger: { trigger: '[data-project-media]', start: 'top bottom', end: 'center 55%', scrub: 0.4 },
        });
        gsap.from('[data-project-detail]', {
          y: 18,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.6,
          scrollTrigger: { trigger: '[data-project-details]', start: 'top 92%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <article
      ref={root}
      className={`flex flex-col gap-3 rounded-card text-ink shadow-raised ${THEMES[project.theme]}`}
    >
      <Link
        href={project.href}
        tabIndex={-1} // Keyboard users have the button below
        data-project-media
        className="block aspect-video overflow-hidden rounded-media bg-ink">
        <img
          data-project-image
          src={project.image}
          alt={project.imageAlt}
          width={2540}
          height={1429}
          loading="lazy"
          className="size-full object-cover"
        />
      </Link>

      <div
        data-project-details
        className="flex flex-col items-start justify-between gap-5 py-3 md:flex-row md:items-end"
      >
        <div className="flex flex-col items-start gap-3">
          <h3
            data-project-detail
            className={`rounded-full border border-brand/55 px-3 py-[7px] text-[14px] leading-4 font-semibold tracking-[1.4px] text-ink-soft uppercase ${project.theme === 'cream' ? 'mt-2' : 'mt-1'}`}
          >
            {String(number).padStart(2, '0')} — {project.name}
          </h3>
          <p data-project-detail className="text-[14px] leading-[18px] font-medium text-brand">
            {project.category}
          </p>
          <p
            data-project-detail
            className={`text-[18px] leading-6 text-ink ${project.theme === 'cream' ? 'md:py-3' : ''}`}
          >
            <Lines text={project.summary} />
          </p>
        </div>
        <ActionLink
          label={projects.linkLabel}
          icon={projects.linkIcon}
          href={project.href}
          context={project.name}
        />
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        id="projects-title"
        lines={projects.heading}
        aside={<HandNote text={projects.note} />}
      />
      <div className="flex flex-col gap-8 lg:gap-12">
        {projects.items.map((project, index) => (
          <ProjectCard key={project.name} project={project} number={index + 1} />
        ))}
      </div>
      <ArticleList />
    </Section>
  );
}
