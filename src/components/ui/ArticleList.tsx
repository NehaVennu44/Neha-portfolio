import { useRef } from 'react';
import { articles } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';

/** Ruled list of blog posts: title, topic and a link. Each rule draws in on scroll. */
export function ArticleList() {
  const root = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 90%', once: true } })
          .from('[data-article]', { y: 24, autoAlpha: 0, stagger: 0.15 })
          .from('[data-rule]', { scaleX: 0, duration: 1.1, stagger: 0.15, ease: 'power3.inOut' }, 0);
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root} aria-label={articles.label}>
      {articles.items.map(({ title, topic, href }) => (
        <li key={href} className="group relative">
          <div
            data-article
            className="grid gap-x-8 gap-y-2 px-1 py-7 text-[18px] leading-7 text-snow md:grid-cols-[minmax(0,2.3fr)_minmax(0,0.9fr)_minmax(0,1fr)] md:items-center md:px-4 md:py-[38px] lg:text-[20px]"
          >
            <h3 className="transition-transform duration-300 md:group-hover:translate-x-2">{title}</h3>
            <p className="text-[16px] text-mist md:text-[length:inherit]">{topic}</p>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="justify-self-start font-medium text-white underline decoration-2 underline-offset-4 transition-[text-underline-offset] duration-300 hover:underline-offset-8"
            >
              {articles.linkLabel}
              <span className="sr-only">: {title}</span>
            </a>
          </div>
          <span data-rule aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-white/30" />
        </li>
      ))}
    </ul>
  );
}
