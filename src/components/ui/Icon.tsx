interface IconProps {
  src: string;
  size?: 15 | 20 | 24 | 40;
  /** Lets the parent card animate this icon on hover. */
  animated?: boolean;
}

/** Decorative icon. The text beside it always carries the meaning. */
export function Icon({ src, size = 24, animated = false }: IconProps) {
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      className="shrink-0"
      data-card-icon={animated || undefined}
    />
  );
}
