import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { nav } from '@/content/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useMagnetic } from '@/hooks/useMagnetic';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MOTION_OK } from '@/lib/motion';
import { useSectionLink } from '@/lib/navigation';

const SECTION_IDS = [...nav.links, nav.contact].map(({ id }) => id);

export function Navbar() {
  const header = useRef<HTMLElement>(null);
  const contact = useMagnetic<HTMLAnchorElement>();
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const goToSection = useSectionLink();

  useGSAP(
    () => {
      ScrollTrigger.create({
        start: 10,
        end: 'max',
        onToggle: ({ isActive }) => setScrolled(isActive),
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-nav-item]', { y: -16, autoAlpha: 0, stagger: 0.06, delay: 0.2 });

        // Step aside while reading down, and return on the way up.
        const slide = gsap.quickTo(header.current, 'yPercent', { duration: 0.45 });
        ScrollTrigger.create({
          start: 500,
          end: 'max',
          onUpdate: ({ direction }) => slide(direction === 1 ? -100 : 0),
          onLeaveBack: () => slide(0),
        });
      });
    },
    { scope: header },
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const go = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    setOpen(false);
    goToSection(id);
  };

  const solid = scrolled || open;

  return (
    <header
      ref={header}
      onFocus={() => gsap.to(header.current, { yPercent: 0, duration: 0.2 })}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[padding,background-color,border-color] duration-300 ${
        solid
          ? 'border-white/15 bg-night/50 py-3 shadow-[inset_0_1px_0_#ffffff1f] backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent pt-6 lg:pt-12'
      }`}
    >
      <nav aria-label="Main" className="page-container">
        <div className="flex items-start justify-between">
          <div data-nav-item>
            <a
              href="#home"
              onClick={go('home')}
              className={`type-serif block text-[24px] leading-7 font-medium tracking-[-0.1px] text-white transition-transform duration-300 ${solid ? 'translate-y-2' : 'max-lg:translate-y-2'}`}
            >
              Neha
            </a>
          </div>

          <div className="hidden items-center gap-8 lg:flex">
            <ul className="glass relative flex items-center gap-8 rounded-3xl bg-white/8 px-6 py-2 text-[18px] leading-7 font-semibold tracking-[-0.1px] xl:gap-12">
              {nav.links.map(({ id, label }) => (
                <li key={id} data-nav-item>
                  <a
                    href={`#${id}`}
                    onClick={go(id)}
                    aria-current={active === id ? 'location' : undefined}
                    className="group relative block text-white"
                  >
                    {label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-current transition-transform duration-300 group-hover:scale-x-100 group-aria-[current]:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <div data-nav-item>
              <a
                ref={contact}
                href={`#${nav.contact.id}`}
                onClick={go(nav.contact.id)}
                className="block rounded-3xl bg-brand px-4 py-2 text-[14px] leading-[18px] font-semibold tracking-[-0.1px] text-white transition-colors hover:bg-[#0d37c9]"
              >
                {nav.contact.label}
              </a>
            </div>
          </div>

          <button
            type="button"
            data-nav-item
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="relative -mr-2.5 size-11 lg:hidden"
          >
            {['-translate-y-1', 'translate-y-1'].map((offset, index) => (
              <span
                key={offset}
                className={`absolute top-1/2 left-2.5 -mt-px h-0.5 w-6 rounded-full bg-white transition-transform duration-300 ${
                  open ? (index === 0 ? 'rotate-45' : '-rotate-45') : offset
                }`}
              />
            ))}
          </button>
        </div>

        <ul
          id="mobile-menu"
          className={`flex-col gap-1 pt-4 pb-3 text-[22px] font-semibold lg:hidden ${open ? 'flex' : 'hidden'}`}
        >
          {[...nav.links, nav.contact].map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={go(id)} className="block py-2 text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
