import { useRef } from 'react';
import { FlowSteps } from '@/components/case-study/FlowSteps';
import { Prose } from '@/components/case-study/Prose';
import { PullQuote } from '@/components/case-study/PullQuote';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { challenge, context, process, workflow } from '@/content/case-studies/stylo-space';
import { gsap, useGSAP } from '@/lib/gsap';
import { DESKTOP_MOTION } from '@/lib/motion';

// Where each part starts before it is organised: x and y in px, then rotation
const SCATTER = [
  [40, 96, -11],
  [-70, -64, 8],
  [90, 74, 13],
  [-90, -84, -7],
  [60, 92, 9],
  [-50, -56, -13],
];

/** Loose project parts straighten into one row, which is the whole idea of the product. */
function ProjectParts() {
  const root = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap.from('[data-part]', {
          x: (index) => SCATTER[index][0],
          y: (index) => SCATTER[index][1],
          rotation: (index) => SCATTER[index][2],
          ease: 'power2.inOut',
          stagger: 0.04,
          scrollTrigger: { trigger: root.current, start: 'top 82%', end: 'top 42%', scrub: 0.6 },
        });
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:my-20 lg:grid-cols-6 lg:gap-4">
      {context.parts.map((part) => (
        <li
          key={part}
          data-part
          className="flex min-h-20 items-center justify-center rounded-card border border-white bg-white/90 px-3 py-4 text-center text-[17px] leading-6 font-medium text-ink shadow-raised lg:min-h-28 lg:text-[18px]"
        >
          {part}
        </li>
      ))}
    </ul>
  );
}

/** Sections 02 to 04: the moving parts, the challenge and the steps before the screens. */
export function StructureSections() {
  return (
    <>
      <Section id="context" className="gap-8">
        <SectionHeading id="context-title" lines={context.heading} />
        <Prose text={context.body} />
        <ProjectParts />
      </Section>

      <Section id="challenge" className="gap-8">
        <SectionHeading id="challenge-title" lines={challenge.heading} />
        <Prose text={challenge.body} />
        <PullQuote>{challenge.question}</PullQuote>
        <FlowSteps steps={workflow.stages.map(({ name }) => name)} />
      </Section>

      <Section id="process" className="gap-10">
        <SectionHeading id="process-title" lines={process.heading} />
        <Prose text={process.body} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {process.steps.map((step, index) => (
            <li
              key={step}
              data-rise
              className="flex flex-col items-start gap-5 rounded-card border border-white bg-white/90 p-6 text-[18px] leading-6 font-medium text-ink shadow-card"
            >
              <span className="rounded-full bg-ink px-3 py-1 text-[13px] leading-[18px] text-white">
                {String(index + 1).padStart(2, '0')}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
