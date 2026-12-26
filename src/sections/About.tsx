import { useRef } from 'react';
import { Section } from '@/components/layout/Section';
import { Icon } from '@/components/ui/Icon';
import { Lines } from '@/components/ui/Lines';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { about } from '@/content/site';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // The story lights up word by word, at the reader's own scroll speed
        const split = SplitText.create('[data-story] p', { type: 'words', aria: 'none' });
        gsap.from(split.words, {
          opacity: 0.25,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '[data-story]', start: 'top 85%', end: 'bottom 62%', scrub: 0.5 },
        });

        gsap.from('[data-fact]', {
          scale: 0.8,
          autoAlpha: 0,
          stagger: 0.1,
          ease: 'back.out(1.8)',
          scrollTrigger: { trigger: '[data-facts]', start: 'top 92%', once: true },
        });

        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <Section ref={root} id="about" className="gap-6">
      <p className="text-[12px] leading-4 font-bold text-snow">{about.eyebrow}</p>
      <SectionHeading id="about-title" lines={about.heading} />

      <div data-story className="flex flex-col gap-4 text-[18px] leading-[26px] text-mist lg:text-[20px]">
        {about.paragraphs.map(({ text, width }) => (
          <p key={text} style={{ maxWidth: width }}>
            {text}
          </p>
        ))}
      </div>

      <ul data-facts className="flex flex-wrap gap-3">
        {about.facts.map(({ icon, text }) => (
          <li
            key={text}
            data-fact
            className="glass relative flex items-center gap-2 rounded-full bg-white/10 px-[15px] py-[9px] text-[14px] leading-[18px] font-medium text-snow"
          >
            <Icon src={icon} />
            <span>
              <Lines text={text} always />
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
