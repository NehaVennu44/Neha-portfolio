import { useRef } from 'react';
import check from '@/assets/icons/check.svg';
import { Section } from '@/components/layout/Section';
import { Card } from '@/components/ui/Card';
import { HandNote } from '@/components/ui/HandNote';
import { Icon } from '@/components/ui/Icon';
import { Lines } from '@/components/ui/Lines';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { experience } from '@/content/site';
import type { ExperienceItem } from '@/content/types';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

function ExperienceCard({ badge, company, role, period, summary, skills, spacing }: ExperienceItem) {
  const roomy = spacing === 'roomy';

  return (
    <li className="flex items-center gap-4">
      <span
        data-dot
        aria-hidden
        className="z-10 ml-1 size-3 shrink-0 rounded-full bg-brand ring-4 ring-white/60 lg:ml-0"
      />
      <Card
        elevation="raised"
        className={`flex min-w-0 flex-1 flex-col self-stretch backdrop-blur-[4px] lg:min-h-[321px] ${
          roomy ? 'gap-6 p-6 lg:p-8' : 'gap-4 p-6'
        }`}
      >
        <div className={`flex flex-col items-start ${roomy ? 'gap-2' : 'gap-1'}`}>
          <p className="rounded-full border border-white/90 bg-white/10 px-[11px] py-[3px] text-[13px] leading-[18px] font-medium text-ink-soft shadow-[inset_1px_1px_3px_#0000000f]">
            {badge}
          </p>
          <h3
            className={`text-[clamp(26px,7vw,32px)] leading-10 font-semibold tracking-[-0.75px] [font-variation-settings:'opsz'_32] ${roomy ? '' : 'pt-1'}`}
          >
            {company}
          </h3>
          <p className="text-[15px] leading-[22px] text-moss/80">
            {role}
            <span className="px-2">·</span>
            <span className="inline-block">{period}</span>
          </p>
        </div>

        <p className="text-[15px] leading-[22px] text-moss/85">
          <Lines text={summary} />
        </p>

        <ul className="flex flex-wrap gap-4 border-t border-moss/10 pt-4 text-[13px] leading-[18px] font-medium">
          {skills.map((skill) => (
            <li key={skill} data-skill className="flex items-center gap-1">
              <Icon src={check} size={15} />
              {skill}
            </li>
          ))}
        </ul>
      </Card>
    </li>
  );
}

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, desktop: '(min-width: 1024px)' }, ({ conditions }) => {
        if (!conditions?.motion) return;

        // The line travels through the timeline, and each stop appears as it arrives
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: '[data-timeline]', start: 'top 78%', once: true },
        });
        timeline.from('[data-track]', {
          ...(conditions.desktop ? { scaleX: 0 } : { scaleY: 0 }),
          duration: 1.6,
          ease: 'power2.inOut',
        });
        gsap.utils.toArray<HTMLElement>('[data-timeline] > li').forEach((stop, index) => {
          const at = index * 0.6;
          timeline
            .from(stop.querySelector('[data-dot]'), { scale: 0, duration: 0.6, ease: 'back.out(3)' }, at)
            .from(stop.querySelector('[data-reveal]'), { x: 48, autoAlpha: 0 }, at + 0.1)
            .from(stop.querySelectorAll('[data-skill]'), { autoAlpha: 0, x: -10, stagger: 0.1, duration: 0.5 }, at + 0.5);
        });
      });
    },
    { scope: root },
  );

  return (
    <Section ref={root} id="experience" className="gap-8 lg:pb-[78px]">
      <SectionHeading
        id="experience-title"
        lines={experience.heading}
        subtitle={experience.subtitle}
        subtitleIcon={<Icon src={experience.subtitleIcon} size={20} />}
        aside={<HandNote text={experience.note} arrow />}
      />
      <div className="relative lg:py-2">
        <span
          data-track
          aria-hidden
          className="absolute top-0 left-[9.5px] h-full w-px origin-top bg-white/80 lg:top-1/2 lg:left-0 lg:h-px lg:w-full lg:origin-left"
        />
        <ol data-timeline className="grid gap-6 lg:grid-cols-2 lg:gap-[3px]">
          {experience.items.map((item) => (
            <ExperienceCard key={item.company} {...item} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
