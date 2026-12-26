import { useLayoutEffect, useRef, useState } from 'react';
import { journey } from '@/content/case-studies/heydu';
import { gsap, useGSAP } from '@/lib/gsap';
import { DESKTOP_MOTION } from '@/lib/motion';

const { root: rootLabel, sections, openSection, topics, stages } = journey.map;

const nodeClass = 'rounded-[14px] px-5 py-3 text-[17px] leading-6 font-medium xl:text-[18px]';
const plainNode = `${nodeClass} border border-white bg-white/90 text-ink`;

/**
 * How C-RAP is organised: sections, topics and stages. On desktop the nodes are joined
 * by curves measured from the layout. On smaller screens the groups stack, with a short label.
 */
export function JourneyMap() {
  const container = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);

  useLayoutEffect(() => {
    const el = container.current;
    if (!el) return;

    const measure = () => {
      // offset values ignore the transforms used by the entrance animation
      const box = (name: string) => {
        const node = el.querySelector<HTMLElement>(`[data-node="${name}"]`)!;
        return {
          left: node.offsetLeft,
          right: node.offsetLeft + node.offsetWidth,
          y: node.offsetTop + node.offsetHeight / 2,
        };
      };
      const connect = (from: string, to: string) => {
        const start = box(from);
        const end = box(to);
        const middle = (start.right + end.left) / 2;
        return `M${start.right} ${start.y}C${middle} ${start.y} ${middle} ${end.y} ${end.left} ${end.y}`;
      };

      setPaths([
        ...sections.map((section) => connect('root', section)),
        ...topics.map((topic) => connect(openSection, topic)),
        ...topics.map((topic) => connect(topic, 'stages')),
      ]);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    // Labels change width when the web font loads, even if the container does not
    el.querySelectorAll('[data-node]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const measured = paths.length > 0;

  useGSAP(
    () => {
      if (!measured) return;
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const lines = gsap.utils.toArray<SVGPathElement>('path', container.current);
        const pick = (group: string) => container.current!.querySelectorAll(`[data-group="${group}"]`);
        const toSections = lines.slice(0, sections.length);
        const toTopics = lines.slice(sections.length, sections.length + topics.length);
        const toStages = lines.slice(sections.length + topics.length);
        const node = { autoAlpha: 0, scale: 0.85, duration: 0.5, stagger: 0.06, ease: 'back.out(1.8)' };
        const line = { drawSVG: '0%', duration: 0.6, stagger: 0.06, ease: 'power2.inOut' };

        gsap
          .timeline({ scrollTrigger: { trigger: container.current, start: 'top 70%', once: true } })
          .from(pick('root'), node)
          .from(toSections, line, '-=0.2')
          .from(pick('sections'), node, '-=0.5')
          .from(toTopics, line, '-=0.1')
          .from(pick('topics'), node, '-=0.5')
          .from(toStages, line, '-=0.1')
          .from(pick('stages'), node, '-=0.4');
      });
    },
    { scope: container, dependencies: [measured] },
  );

  return (
    <div
      ref={container}
      className="relative grid gap-5 lg:grid-cols-[auto_auto_auto_auto] lg:items-center lg:justify-between lg:py-6"
    >
      <svg aria-hidden className="pointer-events-none absolute inset-0 hidden size-full lg:block">
        {paths.map((d, index) => (
          <path key={index} d={d} fill="none" stroke="#f2f2f2" strokeOpacity="0.6" strokeWidth="1.5" />
        ))}
      </svg>

      <p
        data-node="root"
        data-group="root"
        className="type-serif w-fit rounded-card bg-white px-6 py-4 text-[28px] leading-none font-semibold text-brand"
      >
        {rootLabel}
      </p>

      <ul className="flex flex-col gap-3 lg:gap-4">
        {sections.map((section) => (
          <li key={section} data-node={section} data-group="sections" className={plainNode}>
            {section}
          </li>
        ))}
      </ul>

      <div>
        <p className="pt-2 pb-3 text-[16px] leading-6 text-mist lg:sr-only">Topics in {openSection}</p>
        <ul className="flex flex-col gap-3 lg:gap-4">
          {topics.map((topic) => (
            <li key={topic} data-node={topic} data-group="topics" className={plainNode}>
              {topic}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="pt-2 pb-3 text-[16px] leading-6 text-mist lg:sr-only">Learning stages</p>
        <ol
          data-node="stages"
          data-group="stages"
          className="glass relative flex flex-col gap-3 rounded-card bg-white/10 p-4"
        >
          {stages.map((stage) => (
            <li key={stage} className={`${nodeClass} bg-brand text-white`}>
              {stage}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
