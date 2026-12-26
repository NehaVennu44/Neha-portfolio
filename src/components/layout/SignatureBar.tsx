import { signature } from '@/content/site';

export function SignatureBar() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-card border border-white bg-white/85 px-6 py-6 shadow-card sm:flex-row sm:items-center lg:px-8">
      <p className="flex flex-wrap items-center gap-x-2 text-[15px] leading-[22px] text-black">
        <span className="text-eyebrow text-brand">{signature.name}</span>
        <span aria-hidden className="hidden text-[16px] leading-6 text-moss/40 sm:inline">
          ·
        </span>
        {signature.roles}
      </p>
      <p className="shrink-0 text-[13px] leading-[18px] font-medium text-ink-soft">
        {signature.copyright}
      </p>
    </div>
  );
}
