import { Fragment, useRef, type ReactNode } from 'react';
import type { HeadingContent } from '@/content/types';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';
import { Lines } from './Lines';

interface SectionHeadingProps {
  id: string;
  lines: HeadingContent;
  eyebrow?: string;
  subtitle?: string;
  subtitleIcon?: ReactNode;
  /** Usually a HandNote, aligned to the bottom right on desktop. */
  aside?: ReactNode;
  className?: string;
}

const TRACKING = {
  default: '',
  slab: 'tracking-[-0.02083em]',
  tight: 'tracking-[-0.03125em]',
  // Skills opens with an untracked line, set at the text optical size
  normal: "tracking-normal [font-variation-settings:'opsz'_14]",
};

/** Two-line section heading. Each line rises out of its own mask on scroll. */
export function SectionHeading({
  id,
  lines,
  eyebrow,
  subtitle,
  subtitleIcon,
  aside,
  className = '',
}: SectionHeadingProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const timeline = gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 82%', once: true } })
          .from('[data-line]', { yPercent: 135, duration: 1, stagger: 0.12, ease: 'power4.out' });

        const support = gsap.utils.toArray('[data-support]', root.current);
        if (support.length) timeline.from(support, { autoAlpha: 0, y: 14, stagger: 0.1 }, '-=0.6');
      });
    },
    { scope: root },
  );

  return (
    <header ref={root} className={`flex w-full items-end justify-between gap-8 ${className}`}>
      <div className="flex max-w-[804px] flex-col gap-4">
        {eyebrow && (
          <p data-support className="text-eyebrow text-snow">
            {eyebrow}
          </p>
        )}
        <h2 id={id} className="text-display flex flex-col gap-3 text-snow">
          {lines.map((segments) => (
            <span
              key={segments.map((segment) => segment.text).join(' ')}
              className="-my-2.5 block overflow-hidden py-2.5"
            >
              <span data-line className="flex flex-wrap gap-x-3">
                {segments.map(({ text, slab, tracking }, index) => (
                  <Fragment key={text}>
                    {index > 0 && ' '}
                    <span
                      className={`whitespace-pre-wrap ${slab ? 'type-serif font-medium' : ''} ${TRACKING[tracking ?? (slab ? 'slab' : 'default')]}`}
                    >
                      {text}
                    </span>
                  </Fragment>
                ))}
              </span>
            </span>
          ))}
        </h2>
        {subtitle && (
          <p
            data-support
            className="text-[18px] leading-7 tracking-[-0.1px] text-white"
          >
            <Lines text={subtitle} />
            {subtitleIcon && <span className="ml-2 inline-block align-[-4px]">{subtitleIcon}</span>}
          </p>
        )}
      </div>
      {aside}
    </header>
  );
}
