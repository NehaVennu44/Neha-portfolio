import { ImageSlot } from '@/components/case-study/ImageSlot';
import { Prose } from '@/components/case-study/Prose';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { campus, inherited, roles } from '@/content/case-studies/heydu';

/** Sections 02 to 04: the inherited work, the three roles and the campus features. */
export function CampusSections() {
  return (
    <>
      <Section id="inherited" className="gap-8">
        <SectionHeading id="inherited-title" lines={inherited.heading} />
        <Prose text={inherited.body} />
      </Section>

      <Section id="roles" className="gap-10">
        <SectionHeading id="roles-title" lines={roles.heading} />
        <Prose text={roles.body} />
        <div className="grid gap-8 md:grid-cols-3 lg:gap-6">
          {roles.groups.map(({ name, caption, image }) => (
            <figure key={name} className="flex flex-col gap-4">
              <ImageSlot image={image} />
              <figcaption className="text-[18px] leading-6 text-mist">
                <span className="block pb-1 text-[22px] leading-7 font-medium text-snow">{name}</span>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="campus" className="gap-10">
        <SectionHeading id="campus-title" lines={campus.heading} />
        <Prose text={campus.body} />
        {/* Column widths follow the image proportions, so both are the same height */}
        <div className="grid gap-6 md:grid-cols-[1085fr_770fr] lg:mx-auto lg:w-[80%]">
          <ImageSlot image={campus.feed} />
          <ImageSlot image={campus.post} />
        </div>
        <div className="grid items-center gap-8 pt-4 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:pt-10">
          <Prose text={campus.materialsBody} />
          <div className="max-w-[460px] lg:justify-self-end">
            <ImageSlot image={campus.materials} />
          </div>
        </div>
      </Section>
    </>
  );
}
