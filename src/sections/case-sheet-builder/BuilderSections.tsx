import { useRef } from 'react';
import { Chips } from '@/components/case-study/Chips';
import { ImageSlot } from '@/components/case-study/ImageSlot';
import { Prose } from '@/components/case-study/Prose';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  builder,
  fields,
  reuse,
  tables,
} from '@/content/case-studies/case-sheet-builder';
import { getImage, type ImageSlotContent } from '@/content/case-studies/images';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

function Marker({ number }: { number: number }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-[16px] font-semibold text-white ring-4 ring-white/60">
      {number}
    </span>
  );
}

/** Image 05: the builder with three numbered markers and their labels. */
function AnnotatedBuilder() {
  return (
    <div className="mx-auto flex w-full flex-col gap-6 lg:w-[84%]">
      <ImageSlot image={builder.image}>
        {builder.panels.map(({ text, x, y }, index) => (
          <span
            key={text}
            aria-hidden
            className="absolute -translate-1/2 max-sm:scale-50"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <Marker number={index + 1} />
          </span>
        ))}
      </ImageSlot>
      <ol className="grid gap-5 lg:grid-cols-3 lg:gap-8">
        {builder.panels.map(({ text }, index) => (
          <li key={text} data-rise className="flex items-start gap-4 text-[16px] leading-6 text-mist lg:text-[18px]">
            <Marker number={index + 1} />
            {text}
          </li>
        ))}
      </ol>
    </div>
  );
}

function CaptionedSlot({ image, step }: { image: ImageSlotContent; step: string }) {
  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="text-[18px] leading-6 font-semibold text-snow">{step}</figcaption>
      <ImageSlot image={image} aspect="aspect-[4/3]" />
    </figure>
  );
}

/** Pressing Add section in the side panel opens an empty section beside it. */
function AddSection() {
  const root = useRef<HTMLDivElement>(null);
  const { file, alt, size, result } = reuse.addSection;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%', once: true } })
          .from('[data-press]', { scale: 1.5, autoAlpha: 0, duration: 0.5 })
          .from('[data-empty]', { xPercent: -30, autoAlpha: 0, duration: 0.7 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="grid grid-cols-2 gap-4 lg:gap-5">
      <div className="relative">
        <img
          src={getImage(file)}
          alt={alt}
          width={size[0]}
          height={size[1]}
          loading="lazy"
          className="h-auto w-full rounded-card"
        />
        <span
          data-press
          aria-hidden
          className="absolute right-[2%] bottom-[0.5%] h-[11.7%] w-[48%] rounded-full ring-2 ring-white"
        />
      </div>
      <p
        data-empty
        className="flex items-center justify-center rounded-card border border-dashed border-white/50 bg-white/8 p-4 text-center text-[16px] leading-6 text-snow lg:text-[18px]"
      >
        {result}
      </p>
    </div>
  );
}

/** Sections 05 to 08: the builder and the decisions behind it. */
export function BuilderSections() {
  return (
    <>
      <Section id="builder" className="gap-10">
        <SectionHeading id="builder-title" lines={builder.heading} />
        <Prose text={builder.body} />
        <AnnotatedBuilder />
      </Section>

      <Section id="field-types" className="gap-10">
        <SectionHeading id="field-types-title" lines={fields.heading} />
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-20">
          <Prose text={fields.body} />
          <p data-rise className="flex items-center gap-5 text-snow">
            <span className="type-serif text-[96px] leading-none font-semibold lg:text-[128px]">{fields.count}</span>
            <span className="max-w-[18ch] text-[18px] leading-6">{fields.countLabel}</span>
          </p>
        </div>
        {getImage(fields.image.file) && <ImageSlot image={fields.image} />}
      </Section>

      <Section id="tables" className="gap-8">
        <SectionHeading id="tables-title" lines={tables.heading} />
        <Prose text={tables.body} />
        <Chips items={tables.options} />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-16">
          <CaptionedSlot image={tables.configure} step="Configure" />
          <CaptionedSlot image={tables.preview} step="Preview" />
          <svg
            aria-hidden
            viewBox="0 0 40 16"
            fill="none"
            className="absolute top-1/2 left-1/2 hidden w-10 -translate-x-1/2 stroke-snow lg:block"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 8h37M31 1l7 7-7 7" />
          </svg>
        </div>
        <Prose text={tables.outcome} />
      </Section>

      <Section id="reuse" className="gap-10">
        <SectionHeading id="reuse-title" lines={reuse.heading} />
        <Prose text={reuse.body} />
        <div className="grid items-center gap-8 lg:grid-cols-[5fr_7fr]">
          <AddSection />
          <ImageSlot image={reuse.preview} />
        </div>
      </Section>
    </>
  );
}
