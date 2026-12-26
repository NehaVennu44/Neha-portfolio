import { useRef, useState } from 'react';
import mailIcon from '@/assets/icons/mail.svg';
import { SignatureBar } from '@/components/layout/SignatureBar';
import { ActionLink } from '@/components/ui/ActionLink';
import { Icon } from '@/components/ui/Icon';
import { Lines } from '@/components/ui/Lines';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contact } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { MOTION_OK, prefersReducedMotion } from '@/lib/motion';

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const subject = contact.options.find(({ value }) => value === selected)?.subject;
  const mailto = `mailto:${contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-option]', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: '[data-options]', start: 'top 92%', once: true },
        });
        gsap.from('[data-contact-card]', {
          y: 60,
          autoAlpha: 0,
          duration: 1,
          scrollTrigger: { trigger: '[data-contact-card]', start: 'top 88%', once: true },
        });
      });
    },
    { scope: root },
  );

  // Choosing an option nudges the envelope, because it sets the email subject
  const choose = contextSafe((value: string) => {
    setSelected(value);
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      '[data-mail-icon]',
      { rotation: -16, scale: 1.25 },
      { rotation: 0, scale: 1, duration: 1, ease: 'elastic.out(1, 0.35)', overwrite: true },
    );
  });

  return (
    <footer
      ref={root}
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="page-container mt-10 flex flex-col gap-12 pt-12 outline-none lg:mt-25"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 art:h-[484px]">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <SectionHeading id="contact-title" eyebrow={contact.eyebrow} lines={contact.heading} className="[&_[data-support]]:mb-2" />

          <fieldset data-options className="w-full max-w-[659px]">
            <legend className="pb-4 text-[16px] leading-[18px] font-semibold text-mist">
              {contact.question}
            </legend>
            <div className="grid gap-4 sm:grid-cols-2 art:grid-rows-[116px_104px]">
              {contact.options.map(({ value, title, hint }) => (
                <div key={value} data-option className="flex">
                  <label className="group relative flex w-full cursor-pointer items-center rounded-2xl border border-sand-line bg-sand p-4 pr-14 transition duration-300 hover:-translate-y-1 hover:shadow-raised has-checked:border-sand-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-white">
                    <input
                      type="radio"
                      name="inquiry"
                      value={value}
                      checked={selected === value}
                      onChange={() => choose(value)}
                      className="peer sr-only"
                    />
                    <span className="flex flex-col gap-1">
                      <span className="text-[24px] leading-[30px] font-medium tracking-[-0.2px] text-sand-ink">
                        <Lines text={title} />
                      </span>
                      <span className="text-[14px] leading-[18px] text-sand-text">
                        <Lines text={hint} />
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="absolute top-4 right-4 flex size-5 items-center justify-center rounded-full border border-sand-ring transition-colors group-hover:border-sand-ink"
                    >
                      <span className="size-2.5 scale-0 rounded-full bg-sand-ink transition-transform duration-300 ease-[cubic-bezier(.34,1.8,.64,1)] group-has-checked:scale-100" />
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
        </div>

        <div
          data-contact-card
          className="flex flex-col gap-12 rounded-card border border-white bg-white/90 p-6 text-ink shadow-raised lg:col-span-5 lg:gap-[98px] lg:p-8"
        >
          <div className="flex flex-col gap-2">
            <p className="text-eyebrow text-brand">{contact.emailLabel}</p>
            <a
              href={mailto}
              className="flex items-center justify-between gap-3 rounded-full border border-brand/27 bg-white px-6 py-4 text-[15px] leading-[22px] transition-colors hover:border-brand focus-visible:outline-brand"
            >
              {contact.email}
              <span data-mail-icon>
                <Icon src={mailIcon} />
              </span>
            </a>
          </div>
          <div className="flex flex-col gap-2 border-t border-moss/10 pt-2">
            <p className="text-eyebrow text-brand">{contact.linksLabel}</p>
            <div className="flex flex-wrap gap-2">
              {contact.links.map((link) => (
                <ActionLink key={link.label} variant="plain" {...link} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <SignatureBar />
    </footer>
  );
}
