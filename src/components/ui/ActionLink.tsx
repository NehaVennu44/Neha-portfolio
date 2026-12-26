import { useRef, useState } from 'react';
import { Link } from 'wouter';
import { useMagnetic } from '@/hooks/useMagnetic';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { Icon } from './Icon';

interface ActionLinkProps {
  label: string;
  icon: string;
  href: string | null;
  /** Extra context for screen readers when several links share a label. */
  context?: string;
  variant?: 'brand' | 'plain';
}

const VARIANTS = {
  brand:
    'gap-2 border-brand/20 bg-brand/8 text-[14px] text-brand hover:border-brand/50 hover:bg-brand/15',
  plain: 'gap-1 border-moss/20 bg-white text-[13px] text-ink hover:border-moss/50',
};

/** Pill link. Without an href it answers a click with a short "Coming soon". */
export function ActionLink({ label, icon, href, context, variant = 'brand' }: ActionLinkProps) {
  const magnet = useMagnetic<HTMLSpanElement>();
  const rolling = useRef<HTMLSpanElement>(null);
  const noticeText = useRef<HTMLSpanElement>(null);
  const [notice, setNotice] = useState(false);
  const { contextSafe } = useGSAP();

  const showNotice = contextSafe(() => {
    if (notice) return;
    setNotice(true);
    // Roll to the notice while the pill resizes to fit it, then roll back
    const duration = prefersReducedMotion() ? 0 : 0.4;
    const labelWidth = rolling.current!.offsetWidth;
    const noticeWidth = noticeText.current!.offsetWidth;
    gsap
      .timeline({ defaults: { duration }, onComplete: () => setNotice(false) })
      .to(rolling.current, { yPercent: -100, width: noticeWidth })
      .to(rolling.current, { yPercent: 0, width: labelWidth, clearProps: 'width' }, '+=1.6');
  });

  const className = `group inline-flex items-center rounded-full border px-4 py-2 font-medium leading-[18px] whitespace-nowrap transition-colors focus-visible:outline-brand ${VARIANTS[variant]}`;

  const icons = (
    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
      <Icon src={icon} size={15} />
    </span>
  );

  // Case studies open inside the site, and everything else in a new tab
  if (href?.startsWith('/work/')) {
    return (
      <span ref={magnet} className="inline-flex shrink-0">
        <Link href={href} className={className}>
          {label}
          {context && <span className="sr-only">: {context}</span>}
          {icons}
        </Link>
      </span>
    );
  }

  return (
    <span ref={magnet} className="inline-flex shrink-0">
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className={className}>
          {label}
          {context && <span className="sr-only">: {context}</span>}
          {icons}
        </a>
      ) : (
        <button type="button" onClick={showNotice} className={className}>
          <span className="block h-[18px] overflow-hidden text-left">
            <span ref={rolling} className="relative block">
              <span className="block">
                {label}
                {context && <span className="sr-only">: {context}</span>}
              </span>
              <span ref={noticeText} className="absolute top-full left-0" aria-hidden>
                Coming soon
              </span>
            </span>
          </span>
          <span className="sr-only" role="status">
            {notice ? 'Coming soon' : ''}
          </span>
          {icons}
        </button>
      )}
    </span>
  );
}
