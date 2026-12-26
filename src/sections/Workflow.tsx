import { useRef } from 'react';
import { Section } from '@/components/layout/Section';
import { Card } from '@/components/ui/Card';
import { HandNote } from '@/components/ui/HandNote';
import { Icon } from '@/components/ui/Icon';
import { Lines } from '@/components/ui/Lines';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { workflow } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

export function Workflow() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Cards are dealt out from a slight tilt, in the order of the process
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((card, index) => {
          gsap.from(card, {
            y: 70,
            rotation: index % 2 ? 3 : -3,
            autoAlpha: 0,
            duration: 0.9,
            delay: (index % 3) * 0.12,
            scrollTrigger: { trigger: card.parentElement, start: 'top 88%', once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <Section ref={root} id="workflow" className="gap-6 lg:pb-20">
      <SectionHeading
        id="workflow-title"
        lines={workflow.heading}
        aside={<HandNote text={workflow.note} arrow />}
      />
      <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 art:grid-rows-[262px_284px]">
        {workflow.steps.map(({ title, icon, body, aside }, index) => (
          <li key={title}>
            <Card className="flex h-full flex-col gap-4 p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-ink px-3 py-1 text-[13px] leading-[18px] font-medium text-white">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon src={icon} animated />
              </div>
              <h3 className="text-[22px] leading-7 font-medium tracking-[-0.25px]">{title}</h3>
              <p className="text-[15px] leading-[22px] text-moss/85">
                <Lines text={body} />
              </p>
              <p className="mt-auto text-[15px] leading-[22px] text-moss/80">
                <Lines text={aside} />
              </p>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
