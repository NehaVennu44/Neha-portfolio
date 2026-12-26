import { useRef } from 'react';
import type { CaseStudyHeroContent } from '@/content/case-studies/types';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';
import { ImageSlot } from './ImageSlot';

/** Opening section shared by every case study. */
export function CaseStudyHero({ hero }: { hero: CaseStudyHeroContent }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ delay: 0.1 })
          .from('[data-hero-line]', { yPercent: 135, duration: 1.1, stagger: 0.12, ease: 'power4.out' })
          .from('[data-hero-text]', { y: 24, autoAlpha: 0, stagger: 0.1 }, '-=0.8');
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="case-title"
      className="page-container flex flex-col gap-10 pt-32 lg:gap-14 lg:pt-44"
    >
      <div className="flex flex-col gap-6">
        <p data-hero-text className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[16px] leading-6 text-mist">
          <span className="glass relative rounded-full bg-white/10 px-4 py-1.5 font-semibold text-snow">
            {hero.project}
          </span>
          {hero.category}
        </p>

        <h1
          id="case-title"
          className="text-[clamp(32px,8.6vw,60px)] leading-[1.18] tracking-[-0.03125em] text-snow [font-variation-settings:'opsz'_40] lg:text-[clamp(46px,4.2vw,60px)]"
        >
          {hero.heading.map((line) => (
            <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[calc(0.18em+4px)]">
              <span data-hero-line className="block">
                {line}{' '}
              </span>
            </span>
          ))}
          <span className="-mb-[0.18em] block overflow-hidden pb-[calc(0.18em+4px)]">
            <span data-hero-line className="type-serif block font-semibold tracking-[-0.02em]">
              {hero.headingEnd}
            </span>
          </span>
        </h1>

        <div className="grid gap-4 text-[18px] leading-[1.5] text-mist lg:grid-cols-2 lg:gap-12 lg:text-[20px]">
          {hero.intro.map((paragraph) => (
            <p key={paragraph} data-hero-text>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <dl
        data-hero-text
        className="grid grid-cols-1 gap-x-8 gap-y-5 rounded-card border border-white bg-white/90 p-6 text-ink shadow-card sm:grid-cols-2 lg:grid-cols-4 lg:p-8"
      >
        {hero.details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[14px] leading-5 font-medium text-brand">{label}</dt>
            <dd className="text-[18px] leading-7 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mx-auto w-full lg:w-[90%]">
        <ImageSlot image={hero.image} />
      </div>
    </section>
  );
}
