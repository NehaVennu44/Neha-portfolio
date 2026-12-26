import { ImageSlot } from '@/components/case-study/ImageSlot';
import { Prose } from '@/components/case-study/Prose';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getImage } from '@/content/case-studies/images';
import { hub, workflow, type Stage } from '@/content/case-studies/stylo-space';

/** One stage of the workflow. The text stays in view while its screens scroll past. */
function StageRow({ stage, number }: { stage: Stage; number: number }) {
  const images = stage.images.filter(({ file }) => getImage(file));
  const text = <p className="text-[18px] leading-7 text-mist">{stage.text}</p>;

  return (
    <li className="grid gap-6 lg:grid-cols-[4fr_9fr] lg:gap-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div data-rise className="flex flex-col gap-3">
          <span aria-hidden className="type-serif text-[56px] leading-none font-semibold text-snow lg:text-[80px]">
            {number}
          </span>
          <h3 className="text-[24px] leading-8 font-medium tracking-[-0.25px] text-balance text-snow lg:text-[28px] lg:leading-9">
            {stage.name}
          </h3>
          {images.length > 0 && text}
        </div>
      </div>
      {images.length > 0 ? (
        <div className="flex flex-col gap-6">
          {images.map((image) => (
            <ImageSlot key={image.file} image={image} />
          ))}
        </div>
      ) : (
        <div data-rise className="max-w-[620px] self-end">
          {text}
        </div>
      )}
    </li>
  );
}

/** Sections 05 and 06: the Operations Hub and the five stages. */
export function WorkflowSections() {
  return (
    <>
      <Section id="operations-hub" className="gap-10">
        <SectionHeading id="operations-hub-title" lines={hub.heading} />
        <Prose text={hub.body} />
        <ImageSlot image={hub.image} />
      </Section>

      <Section id="stages" className="gap-10">
        <SectionHeading id="stages-title" lines={workflow.heading} />
        <Prose text={workflow.body} />
        <ol className="flex flex-col gap-16 pt-4 lg:gap-24 lg:pt-8">
          {workflow.stages.map((stage, index) => (
            <StageRow key={stage.name} stage={stage} number={index + 1} />
          ))}
        </ol>
      </Section>
    </>
  );
}
