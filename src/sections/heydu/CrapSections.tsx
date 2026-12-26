import { ImageSlot } from '@/components/case-study/ImageSlot';
import { Prose } from '@/components/case-study/Prose';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { crap, journey } from '@/content/case-studies/heydu';
import { JourneyMap } from './JourneyMap';

/** Sections 05 and 06: C-RAP and how its learning journey is organised. */
export function CrapSections() {
  return (
    <>
      <Section id="crap" className="gap-10">
        <SectionHeading id="crap-title" lines={crap.heading} />
        <Prose text={crap.body} />
        <ImageSlot image={crap.overview} />
        <Prose text={crap.overviewNote} />
      </Section>

      <Section id="journey" className="gap-10">
        <SectionHeading id="journey-title" lines={journey.heading} />
        <Prose text={journey.body} />
        <JourneyMap />
        <Prose text={journey.outcome} />
      </Section>
    </>
  );
}
