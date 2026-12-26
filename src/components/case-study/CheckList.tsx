import check from '@/assets/icons/check.svg';
import { Icon } from '@/components/ui/Icon';

interface CheckListProps {
  items: string[];
  className?: string;
}

export function CheckList({ items, className = '' }: CheckListProps) {
  return (
    <ul className={`grid gap-x-8 gap-y-4 text-[18px] leading-6 text-ink ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-1 shrink-0">
            <Icon src={check} size={15} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
