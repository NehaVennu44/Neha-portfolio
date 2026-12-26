import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { FINE_POINTER } from '@/lib/motion';

const MAX_TILT = 4;

/**
 * Tilts a card towards the cursor. A child marked `data-card-icon`
 * gives a small nudge each time the pointer enters.
 */
export function useCardHover<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(FINE_POINTER, () => {
      const icon = el.querySelector('[data-card-icon]');
      gsap.set(el, { transformPerspective: 900 });

      const rotateX = gsap.quickTo(el, 'rotationX', { duration: 0.5 });
      const rotateY = gsap.quickTo(el, 'rotationY', { duration: 0.5 });

      const onEnter = () => {
        if (!icon) return;
        gsap.fromTo(
          icon,
          { rotation: -14, scale: 1.2 },
          { rotation: 0, scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: true },
        );
      };
      const onMove = (event: PointerEvent) => {
        const box = el.getBoundingClientRect();
        rotateY(((event.clientX - box.left) / box.width - 0.5) * MAX_TILT * 2);
        rotateX(((event.clientY - box.top) / box.height - 0.5) * -MAX_TILT * 2);
      };
      const onLeave = () => {
        rotateX(0);
        rotateY(0);
      };

      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    });
  });

  return ref;
}
