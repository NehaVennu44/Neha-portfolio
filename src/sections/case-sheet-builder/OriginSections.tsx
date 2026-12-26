import { useRef } from 'react';
import arrowRight from '@/assets/icons/arrow-right.svg';
import documentIcon from '@/assets/icons/document.svg';
import { CheckList } from '@/components/case-study/CheckList';
import { Chips } from '@/components/case-study/Chips';
import { FlowSteps } from '@/components/case-study/FlowSteps';
import { Prose } from '@/components/case-study/Prose';
import { PullQuote } from '@/components/case-study/PullQuote';
import { Section } from '@/components/layout/Section';
import { HandNote } from '@/components/ui/HandNote';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  biggerQuestion,
  origin,
  templates,
  understanding,
} from '@/content/case-studies/case-sheet-builder';
import { gsap, useGSAP } from '@/lib/gsap';
import { DESKTOP_MOTION } from '@/lib/motion';

/** The five source documents. The originals are private, so they appear as icons. */
function DocumentStrip() {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
      {templates.map((name) => (
        <li
          key={name}
          data-rise
          className="flex flex-col gap-8 rounded-card border border-white bg-white/90 p-5 text-[18px] leading-6 font-medium text-ink shadow-raised lg:p-6"
        >
          <Icon src={documentIcon} size={40} />
          {name}
        </li>
      ))}
    </ul>
  );
}

/** Image 03: five loose forms gather into one builder. */
function FormsToBuilder() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 25%', scrub: 0.6 },
          })
          .from('[data-form]', {
            x: (index) => (index % 2 ? 26 : -26),
            y: (index) => (index - 2) * 14,
            rotation: (index) => [-9, 7, -5, 8, -7][index],
          })
          .from('[data-arrow]', { scale: 0, rotation: -90 }, '-=0.2')
          .from('[data-template]', { x: -60, autoAlpha: 0, stagger: 0.08 }, '-=0.2');
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="grid items-center gap-8 rounded-card border border-white bg-white/90 p-6 text-ink shadow-raised lg:grid-cols-[1fr_auto_1fr] lg:gap-10 lg:p-12"
    >
      <div>
        <ul className="flex flex-wrap gap-3">
          {templates.map((name) => (
            <li
              key={name}
              data-form
              className="flex h-[124px] w-[96px] flex-col justify-between rounded-[10px] border border-moss/15 bg-white p-2.5 text-[14px] leading-[18px] font-medium shadow-card"
            >
              <Icon src={documentIcon} size={24} />
              {name}
            </li>
          ))}
        </ul>
      </div>

      <span
        data-arrow
        aria-hidden
        className="flex size-14 rotate-90 items-center justify-center justify-self-center rounded-full border border-brand/20 bg-brand/8 lg:rotate-0"
      >
        <Icon src={arrowRight} size={24} />
      </span>

      <div>
        <div className="rounded-2xl bg-brand p-5 text-white shadow-raised">
          <p className="pb-4 text-[18px] leading-6 font-semibold">Case Sheet Builder</p>
          <ul className="flex flex-col gap-2">
            {templates.map((name) => (
              <li key={name} data-template className="rounded-lg bg-white/14 px-3.5 py-2 text-[16px] leading-5">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Sections 02 to 04: where the project began and how the question changed. */
export function OriginSections() {
  return (
    <>
      <Section id="five-case-sheets" className="gap-8">
        <SectionHeading
          id="five-case-sheets-title"
          lines={origin.heading}
          aside={<HandNote text={origin.note} arrow />}
        />
        <Prose text={origin.body} />
        <DocumentStrip />
        <PullQuote>{origin.question}</PullQuote>
        <Prose text={origin.outcome} />
      </Section>

      <Section id="bigger-question" className="gap-8">
        <SectionHeading id="bigger-question-title" lines={biggerQuestion.heading} />
        <Prose text={biggerQuestion.body} />
        <Chips items={biggerQuestion.abilities} />
        <FormsToBuilder />
        <Prose text={biggerQuestion.outcome} />
      </Section>

      <Section id="understanding" className="gap-10">
        <SectionHeading id="understanding-title" lines={understanding.heading} />
        <Prose text={understanding.body} />
        <div data-rise className="rounded-card border border-white bg-white/90 p-6 shadow-card lg:p-10">
          <CheckList items={understanding.observations} className="md:grid-cols-2 lg:grid-cols-3 lg:gap-y-7" />
        </div>
        <Prose text={understanding.outcome} />
        <FlowSteps steps={understanding.steps} />
      </Section>
    </>
  );
}
