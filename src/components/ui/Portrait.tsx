import { useRef, useState, type CSSProperties, type Ref } from 'react';
import portraitImage from '@/assets/images/portrait.webp';
import { personaTags } from '@/content/site';
import type { PersonaTag } from '@/content/types';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion';

const FRAME = { width: 634, height: 577 };

const toPercent = (value: number, total: number) => `${(value / total) * 100}%`;

function Tag({ label, x, compactX = x, y }: PersonaTag) {
  return (
    <span
      data-tag
      className="glass invisible absolute left-(--compact-x) rounded-[44px] bg-white/10 px-2 py-1.5 text-[11px] leading-[1.3] font-semibold whitespace-nowrap text-white sm:text-[13px] art:left-(--x) art:p-3 art:text-[16px]"
      style={
        {
          '--x': toPercent(x, FRAME.width),
          '--compact-x': toPercent(compactX, FRAME.width),
          top: toPercent(y, FRAME.height),
        } as CSSProperties
      }
    >
      {label}
    </span>
  );
}

/** Portrait with the Figma hover state: six glass tags pop out from behind it. */
export function Portrait({ ref }: { ref: Ref<HTMLDivElement> }) {
  const root = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const box = root.current!.getBoundingClientRect();
      const centerX = box.left + box.width / 2;
      const centerY = box.top + box.height / 2;

      timeline.current = gsap.timeline({ paused: true }).from('[data-tag]', {
        // Every tag starts from the middle of the portrait
        x: (_, tag: HTMLElement) => {
          const tagBox = tag.getBoundingClientRect();
          return (centerX - tagBox.left - tagBox.width / 2) * 0.6;
        },
        y: (_, tag: HTMLElement) => {
          const tagBox = tag.getBoundingClientRect();
          return (centerY - tagBox.top - tagBox.height / 2) * 0.6;
        },
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'back.out(1.5)',
      });
      timeline.current.set('[data-tag]', { visibility: 'visible' }, 0);
    },
    { scope: root },
  );

  const toggle = (next: boolean) => {
    setOpen(next);
    const tl = timeline.current;
    if (!tl) return;
    if (prefersReducedMotion()) tl.progress(next ? 1 : 0).pause();
    else if (next) tl.timeScale(1).play();
    else tl.timeScale(1.8).reverse();
  };

  return (
    <div ref={ref}>
      <button
        ref={root}
        type="button"
        data-hover-only // The mouse has nothing to click here, so the sparkle stays
        aria-pressed={open}
        aria-label="Portrait of Neha. Show a few things about her."
        onPointerEnter={(event) => event.pointerType === 'mouse' && toggle(true)}
        onPointerLeave={(event) => event.pointerType === 'mouse' && toggle(false)}
        onClick={(event) => {
          // Mouse users already get this on hover. Touch and keyboard toggle it.
          const isMouse = (event.nativeEvent as PointerEvent).pointerType === 'mouse';
          if (!isMouse) toggle(!open);
        }}
        className="relative block w-full cursor-default"
        style={{ aspectRatio: `${FRAME.width} / ${FRAME.height}` }}
      >
        {personaTags.filter((tag) => tag.layer === 'back').map((tag) => (
          <Tag key={tag.label} {...tag} />
        ))}
        <img
          src={portraitImage}
          alt=""
          width={622}
          height={577}
          fetchPriority="high"
          className="portrait-fade absolute top-[-0.7%] left-[0.95%] w-[98.1%]"
        />
        {personaTags.filter((tag) => tag.layer === 'front').map((tag) => (
          <Tag key={tag.label} {...tag} />
        ))}
      </button>
    </div>
  );
}
