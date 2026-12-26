import { useRef } from 'react';
import { Section } from '@/components/layout/Section';
import { Card } from '@/components/ui/Card';
import { FootnotePill } from '@/components/ui/FootnotePill';
import { HandNote } from '@/components/ui/HandNote';
import { Icon } from '@/components/ui/Icon';
import { Lines } from '@/components/ui/Lines';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { exploring } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { DESKTOP_MOTION } from '@/lib/motion';

export function Exploring() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        // Four ideas drift together from their own corners as you scroll
        gsap.from('[data-topic]', {
          x: (index) => (index % 2 ? 70 : -70),
          y: (index) => (index < 2 ? 30 : 80),
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: '[data-topics]', start: 'top 95%', end: 'top 45%', scrub: 0.6 },
        });
      });
    },
    { scope: root },
  );

  return (
    <Section ref={root} id="exploring">
      <SectionHeading
        id="exploring-title"
        eyebrow={exploring.eyebrow}
        lines={exploring.heading}
        aside={<HandNote text={exploring.note} />}
        className="max-w-[1234px]"
      />
      <div data-topics className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {exploring.topics.map(({ title, icon, body }) => (
          <div key={title} data-topic>
            <Card className="flex h-full flex-col gap-4 p-6 lg:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="rounded-full bg-white px-3 py-1 text-[14px] leading-4 font-semibold tracking-[1.4px] uppercase">
                  {title}
                </h3>
                <Icon src={icon} animated />
              </div>
              <p className="text-[18px] leading-7 tracking-[-0.1px] text-moss/90">
                <Lines text={body} />
              </p>
            </Card>
          </div>
        ))}
      </div>
      <FootnotePill {...exploring.footnote} />
    </Section>
  );
}
