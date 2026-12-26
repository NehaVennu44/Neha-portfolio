import { Link } from 'wouter';
import { projects } from '@/content/site';

interface MoreProjectsProps {
  /** Name of the project this page is about, which is left out. */
  current: string;
}

/** The other two case studies, each as an image and a name. */
export function MoreProjects({ current }: MoreProjectsProps) {
  const others = projects.items.filter(({ name }) => name !== current);

  return (
    <nav aria-label="More case studies" className="mt-10 grid gap-8 md:grid-cols-2">
      {others.map(({ name, href, image }) => (
        <Link key={name} href={href} data-rise className="group block rounded-card">
          <span className="block aspect-video overflow-hidden rounded-card">
            <img
              src={image}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </span>
          <span className="type-serif block pt-4 text-[24px] leading-8 font-medium text-snow lg:text-[28px]">
            {name}
          </span>
        </Link>
      ))}
    </nav>
  );
}
