import { CheckList } from '@/components/case-study/CheckList';
import { ImageSlot } from '@/components/case-study/ImageSlot';
import { MoreProjects } from '@/components/case-study/MoreProjects';
import { Prose } from '@/components/case-study/Prose';
import { PullQuote } from '@/components/case-study/PullQuote';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contribution, reflection, together } from '@/content/case-studies/stylo-space';

/** Sections 07 to 09: the full workflow, Neha's contribution and what she took away. */
export function ClosingSections() {
  return (
    <>
      <Section id="together" className="gap-10">
        <SectionHeading id="together-title" lines={together.heading} />
        <Prose text={together.body} />
        <ImageSlot image={together.image} />
      </Section>

      <Section id="contribution" className="gap-8">
        <SectionHeading id="contribution-title" lines={contribution.heading} />
        <div data-rise className="rounded-card border border-white bg-white/90 p-6 shadow-card lg:p-10">
          <CheckList items={contribution.items} className="md:grid-cols-2 lg:gap-y-6" />
        </div>
      </Section>

      <Section id="reflection" className="gap-8">
        <SectionHeading id="reflection-title" lines={reflection.heading} />
        <Prose text={reflection.body} />
        <PullQuote>{reflection.takeaway}</PullQuote>
        <MoreProjects current="Stylo Space" />
      </Section>
    </>
  );
}
