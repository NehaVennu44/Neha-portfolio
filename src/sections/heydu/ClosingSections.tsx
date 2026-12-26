import leaf from '@/assets/icons/leaf.svg';
import { CheckList } from '@/components/case-study/CheckList';
import { ImageSlot } from '@/components/case-study/ImageSlot';
import { MoreProjects } from '@/components/case-study/MoreProjects';
import { Prose } from '@/components/case-study/Prose';
import { Section } from '@/components/layout/Section';
import { FootnotePill } from '@/components/ui/FootnotePill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { closing, contribution, together } from '@/content/case-studies/heydu';

/** The full picture, Neha's contribution and a closing note. */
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
          <CheckList items={contribution.items} className="md:grid-cols-2 lg:grid-cols-3 lg:gap-y-7" />
        </div>
      </Section>

      <Section id="closing" className="gap-8">
        <SectionHeading id="closing-title" lines={closing.heading} />
        <Prose text={closing.body} />
        <FootnotePill icon={leaf} text={closing.status} />
        <MoreProjects current="Heydu" />
      </Section>
    </>
  );
}
