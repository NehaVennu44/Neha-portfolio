import { useRef } from 'react';
import { Portrait } from '@/components/ui/Portrait';
import { hero } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { DESKTOP_MOTION, MOTION_OK } from '@/lib/motion';
import { HeroCanvas } from '@/three/HeroCanvas';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ delay: 0.15 })
          .from('[data-hero-line]', { yPercent: 110, duration: 1.1, ease: 'power4.out' })
          .from('[data-hero-text]', { y: 24, autoAlpha: 0 }, '-=0.7')
          .from(portrait.current, { y: 60, autoAlpha: 0, duration: 1.2 }, 0.2);
      });

      // Text and portrait leave at different speeds, which gives the hero some depth.
      mm.add(DESKTOP_MOTION, () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
          })
          .to('[data-hero-copy]', { yPercent: 14 }, 0)
          .to('[data-hero-portrait]', { yPercent: -5 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="home"
      tabIndex={-1}
      aria-labelledby="home-title"
      className="relative isolate outline-none"
    >
      <HeroCanvas portraitRef={portrait} />

      <div className="page-container pt-20 lg:pt-[84px] lg:pb-6">
        <div className="mx-auto w-full max-w-[520px] lg:w-[56vw] lg:max-w-[634px]">
          <div data-hero-portrait>
            <Portrait ref={portrait} />
          </div>

          {/* The name crosses the portrait where it fades out. Hovering the portrait still works. */}
          <div
            data-hero-copy
            className="pointer-events-none relative z-20 -mt-[21%] flex flex-col items-center gap-2 text-center lg:gap-3"
          >
            <h1
              id="home-title"
              className="type-serif overflow-hidden text-[clamp(34px,10.6vw,72px)] leading-[1.15] font-semibold whitespace-nowrap text-snow lg:text-[clamp(88px,8.9vw,128px)]"
            >
              <span data-hero-line className="block">
                {hero.name}
              </span>
            </h1>
            <p data-hero-text className="text-[clamp(20px,5.6vw,28px)] leading-[1.3] text-snow lg:text-[32px]">
              {hero.role}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
