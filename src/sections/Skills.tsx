import { useRef } from 'react';
import { Section } from '@/components/layout/Section';
import { Card } from '@/components/ui/Card';
import { FootnotePill } from '@/components/ui/FootnotePill';
import { HandNote } from '@/components/ui/HandNote';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { skills } from '@/content/site';
import type { Toolbox } from '@/content/types';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

const SPANS: Record<Toolbox['span'], string> = {
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  6: 'lg:col-span-6',
};

export function Skills() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        items.forEach((item) => {
          // Each box opens, then its tools drop in one after another
          const tools = item.querySelectorAll('[data-tool]');
          const timeline = gsap.timeline({ paused: true });
          timeline.from(item, { y: 40, autoAlpha: 0, duration: 0.7 });
          if (tools.length) {
            timeline.from(
              tools,
              { y: -26, scale: 0.6, autoAlpha: 0, stagger: 0.05, duration: 0.6, ease: 'back.out(2.2)' },
              '-=0.35',
            );
          }
          ScrollTrigger.create({
            trigger: item,
            start: 'top 95%',
            once: true,
            onEnter: () => timeline.play(),
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <Section ref={root} id="skills">
      <SectionHeading
        id="skills-title"
        eyebrow={skills.eyebrow}
        lines={skills.heading}
        aside={<HandNote text={skills.note} />}
      />
      <div className="grid gap-6 lg:grid-cols-6">
        {skills.toolboxes.map(({ title, icon, tools, span }) => (
          <Card
            key={title}
            tilt={false}
            className={`flex flex-col gap-4 p-6 ${SPANS[span]}`}
          >
            <div className="flex items-center gap-2">
              <Icon src={icon} />
              <h3 className="text-[14px] leading-4 font-semibold tracking-[1.4px] uppercase">{title}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li key={tool} data-tool>
                  <span className="block rounded-full bg-white px-3.5 py-1.5 text-[16px] leading-[18px] font-medium transition duration-300 hover:-translate-y-1 hover:bg-brand hover:text-white">
                    {tool}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <FootnotePill {...skills.footnote} />
    </Section>
  );
}
