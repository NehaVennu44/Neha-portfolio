import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

interface FlowStepsProps {
  steps: string[];
}

/** Ordered steps on a line that draws itself, echoing the Experience timeline. */
export function FlowSteps({ steps }: FlowStepsProps) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, desktop: '(min-width: 1024px)' }, ({ conditions }) => {
        if (!conditions?.motion) return;
        const from = conditions.desktop ? { scaleX: 0 } : { scaleY: 0 };
        gsap
          .timeline({
            defaults: { duration: 0.5 },
            scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
          })
          .from('[data-step-dot]', { scale: 0, stagger: 0.3, ease: 'back.out(3)' })
          .from('[data-step-text]', { autoAlpha: 0, y: 10, stagger: 0.3 }, 0.1)
          .from('[data-step-line]', { ...from, stagger: 0.3, ease: 'power2.inOut' }, 0.2);
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="flex flex-col lg:flex-row">
      {steps.map((step, index) => (
        <li key={step} className="relative flex-1 pb-8 pl-9 last:pb-0 lg:pt-8 lg:pr-6 lg:pb-0 lg:pl-0">
          {index < steps.length - 1 && (
            <span
              data-step-line
              aria-hidden
              className="absolute top-3 bottom-[-6px] left-[9.5px] w-px origin-top bg-white/60 lg:top-[9.5px] lg:right-0 lg:bottom-auto lg:left-4 lg:h-px lg:w-auto lg:origin-left"
            />
          )}
          <span
            data-step-dot
            aria-hidden
            className="absolute top-1 left-1 size-3 rounded-full bg-brand ring-4 ring-white/60"
          />
          <span data-step-text className="block text-[18px] leading-6 font-medium text-snow lg:text-[20px] lg:leading-7">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
