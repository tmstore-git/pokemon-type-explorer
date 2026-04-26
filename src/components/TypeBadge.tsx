import { TYPE_COLORS, TYPE_FALLBACK } from '../constants';

interface Props {
  typeName: string;
  size?: 'sm' | 'md';
}

export function TypeBadge({ typeName, size = 'md' }: Props) {
  const colors = TYPE_COLORS[typeName] ?? TYPE_FALLBACK;
  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';
  return (
    <span
      className={`${colors.bg} ${colors.text} ${padding} rounded-full font-semibold capitalize tracking-wide`}
    >
      {typeName}
    </span>
  );
}
