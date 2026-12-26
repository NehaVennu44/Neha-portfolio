import type { ReactNode } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import { getImage, type ImageSlotContent } from '@/content/case-studies/images';

interface ImageSlotProps {
  image: ImageSlotContent;
  /** Tailwind aspect ratio class for the placeholder. Images keep their own proportions. */
  aspect?: string;
  /** Overlay such as annotation markers. */
  children?: ReactNode;
}

/** Shows a project screen, or a labelled placeholder until its file is supplied. */
export function ImageSlot({ image, aspect = 'aspect-[16/10]', children }: ImageSlotProps) {
  const src = getImage(image.file);

  if (src) {
    return (
      <div data-slot className="relative">
        <img
          src={src}
          alt={image.alt}
          width={image.size?.[0]}
          height={image.size?.[1]}
          loading="lazy"
          // A new file without a size changes the page height when it arrives
          onLoad={image.size ? undefined : () => ScrollTrigger.refresh()}
          className="h-auto w-full rounded-card"
        />
        {children}
      </div>
    );
  }

  return (
    <div data-slot className="overflow-hidden rounded-card border border-white/20 bg-night/40 shadow-raised">
      <div className={`relative ${aspect}`}>
        <div className="absolute inset-3 flex flex-col items-center justify-center gap-1 rounded-[12px] border border-dashed border-white/35 p-4 text-center text-snow">
          <p className="text-[14px] leading-5 text-mist">Image {image.number} placeholder</p>
          <p className="text-[18px] leading-6 font-semibold">{image.title}</p>
          <p className="max-w-[42ch] text-[14px] leading-5 text-mist">{image.needed}</p>
          <p className="mt-1 rounded-full bg-white/12 px-3 py-1 text-[13px] leading-[18px] wrap-anywhere">
            {image.file}
          </p>
        </div>
      </div>
    </div>
  );
}
