import { useEffect, useRef, type ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollReset } from '@/components/layout/ScrollReset';
import { SignatureBar } from '@/components/layout/SignatureBar';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';
import type { CaseStudyHeroContent } from '@/content/case-studies/types';
import { CaseStudyHero } from './CaseStudyHero';

interface CaseStudyLayoutProps {
  title: string;
  hero: CaseStudyHeroContent;
  children: ReactNode;
}

/** Page shell for case studies: navigation, hero, scroll reveals and signature. */
export function CaseStudyLayout({ title, hero, children }: CaseStudyLayoutProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = `${title} | Neha Vennu`;
  }, [title]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set('[data-rise]', { y: 36, autoAlpha: 0 });
        ScrollTrigger.batch('[data-rise]', {
          start: 'top 90%',
          once: true,
          onEnter: (items) => gsap.to(items, { y: 0, autoAlpha: 1, stagger: 0.08, overwrite: true }),
        });

        // Screens open up as they are scrolled into view
        gsap.utils.toArray<HTMLElement>('[data-slot]').forEach((slot) => {
          gsap.from(slot, {
            clipPath: 'inset(8% 6% 8% 6% round 20px)',
            ease: 'none',
            scrollTrigger: { trigger: slot, start: 'top bottom', end: 'top 60%', scrub: 0.4 },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="page-gradient overflow-x-clip pb-12">
      <ScrollReset />
      <Navbar />
      <main>
        <CaseStudyHero hero={hero} />
        {children}
      </main>
      <footer className="page-container mt-10 lg:mt-25">
        <SignatureBar />
      </footer>
    </div>
  );
}
