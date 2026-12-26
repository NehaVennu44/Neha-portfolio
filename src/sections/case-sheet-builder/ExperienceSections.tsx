import { FlowSteps } from '@/components/case-study/FlowSteps';
import { ImageSlot } from '@/components/case-study/ImageSlot';
import { Prose } from '@/components/case-study/Prose';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { finalDesign, twoSides } from '@/content/case-studies/case-sheet-builder';

/** Sections 09 and 10: both sides of the product, then the approved design. */
export function ExperienceSections() {
  return (
    <>
      <Section id="two-sides" className="gap-10">
        <SectionHeading id="two-sides-title" lines={twoSides.heading} />
        <Prose text={twoSides.body} />
        <FlowSteps steps={twoSides.steps} />
        <div className="grid gap-8 lg:grid-cols-2">
          {[twoSides.admin, twoSides.doctor].map(({ label, caption, image }) => (
            <figure key={label} className="flex flex-col gap-4">
              <ImageSlot image={image} />
              <figcaption className="text-[18px] leading-6 text-mist">
                <span className="block text-[22px] leading-7 font-medium text-snow">{label}</span>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="final-design" className="gap-10">
        <SectionHeading id="final-design-title" lines={finalDesign.heading} />
        <Prose text={finalDesign.body} />
        <ImageSlot image={finalDesign.main} />
      </Section>
    </>
  );
}
