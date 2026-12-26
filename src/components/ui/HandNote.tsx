import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';
import { Lines } from './Lines';

interface HandNoteProps {
  text: string;
  /** Adds the looping arrow that points at the cards below. */
  arrow?: boolean;
}

/** Tilted glass note beside a section heading. It swings in, then the arrow draws itself. */
export function HandNote({ text, arrow = false }: HandNoteProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
        });
        timeline.from('[data-note]', {
          rotation: 10,
          scale: 0.7,
          autoAlpha: 0,
          duration: 1,
          ease: 'back.out(2)',
        });
        if (arrow) {
          timeline
            .from('[data-arrow="tail"]', { drawSVG: '0%', duration: 0.9, ease: 'power2.inOut' }, '-=0.4')
            .from('[data-arrow="head"]', { drawSVG: '50% 50%', duration: 0.3 });
        }
      });
    },
    { scope: root },
  );

  const note = (
    <p
      data-note
      className={`glass relative -rotate-3 rounded-[28px] bg-white/12 px-4 py-2 text-[22px] leading-7 font-medium tracking-[-0.25px] whitespace-nowrap text-snow italic ${arrow ? 'my-1 text-center' : 'text-right'}`}
    >
      <span className={arrow ? 'block' : 'block rotate-1'}>
        <Lines text={text} always />
      </span>
    </p>
  );

  if (!arrow) {
    return (
      <div ref={root} className="hidden shrink-0 pb-1.5 lg:block">
        {note}
      </div>
    );
  }

  return (
    <div ref={root} className="hidden h-36 w-48 shrink-0 lg:block">
      <div className="-mt-1 flex flex-col items-center pr-8">
        {note}
        <svg
          width="80"
          height="64"
          viewBox="0 0 80 64"
          fill="none"
          aria-hidden
          className="-mt-2 -translate-x-5 stroke-snow"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            data-arrow="tail"
            d="M55.1094 6.21875C60.4427 20.441 47.9983 32.8854 37.3316 29.3299C30.2205 26.6632 31.9983 16.8854 39.9983 18.6632C46.2205 20.441 42.6649 36.441 23.1094 43.5521C15.9983 46.2187 10.6649 47.1076 7.10938 47.1076"
          />
          <path data-arrow="head" d="M14.2227 40L6.22266 47.1111L15.1115 53.3333" />
        </svg>
      </div>
    </div>
  );
}
