interface ChipsProps {
  items: string[];
}

export function Chips({ items }: ChipsProps) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          data-rise
          className="glass relative rounded-full bg-white/10 px-4 py-2.5 text-[16px] leading-5 font-medium text-snow"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
