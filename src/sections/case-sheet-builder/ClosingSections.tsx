import leaf from '@/assets/icons/leaf.svg';
import { CheckList } from '@/components/case-study/CheckList';
import { MoreProjects } from '@/components/case-study/MoreProjects';
import { Prose } from '@/components/case-study/Prose';
import { Section } from '@/components/layout/Section';
import { FootnotePill } from '@/components/ui/FootnotePill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contribution, reflection } from '@/content/case-studies/case-sheet-builder';

/** Sections 11 and 12: Neha's contribution, what she learned, and the next project. */
export function ClosingSections() {
  return (
    <>
      <Section id="contribution" className="gap-8">
        <SectionHeading id="contribution-title" lines={contribution.heading} />
        <div data-rise className="rounded-card border border-white bg-white/90 p-6 shadow-card lg:p-10">
          <CheckList items={contribution.items} className="md:grid-cols-2 lg:grid-cols-3 lg:gap-y-7" />
        </div>
      </Section>

      <Section id="reflection" className="gap-8">
        <SectionHeading id="reflection-title" lines={reflection.heading} />
        <Prose text={reflection.body} />
        <FootnotePill icon={leaf} text={reflection.status} />

        <MoreProjects current="Case Sheet Builder" />
      </Section>
    </>
  );
}
