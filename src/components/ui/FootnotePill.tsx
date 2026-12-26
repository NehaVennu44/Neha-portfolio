import type { Footnote } from '@/content/types';
import { Icon } from './Icon';

export function FootnotePill({ icon, text }: Footnote) {
  return (
    <p
      data-reveal
      className="inline-flex max-w-full items-center gap-2 self-start rounded-[28px] border border-moss/15 bg-white/75 px-6 py-2 text-[16px] leading-[22px] text-ink"
    >
      <Icon src={icon} />
      {text}
    </p>
  );
}
