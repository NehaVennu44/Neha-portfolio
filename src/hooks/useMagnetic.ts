import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { FINE_POINTER } from '@/lib/motion';

/** Pulls a small element, such as a button, gently towards the cursor. */
export function useMagnetic<T extends HTMLElement>(strength = 0.25) {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(FINE_POINTER, () => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.4 });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4 });

      const onMove = (event: PointerEvent) => {
        const box = el.getBoundingClientRect();
        xTo((event.clientX - box.left - box.width / 2) * strength);
        yTo((event.clientY - box.top - box.height / 2) * strength);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    });
  });

  return ref;
}
