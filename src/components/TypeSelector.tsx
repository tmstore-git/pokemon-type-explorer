import { TypeBadge } from './TypeBadge';

interface Props {
  types: string[];
  selected: string | null;
  onSelect: (type: string) => void;
}

export function TypeSelector({ types, selected, onSelect }: Props) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2">
      {types.map((type) => (
        <button
          key={type}
          onClick={() => onSelect(type)}
          className={`rounded-lg transition-all duration-150 p-1 ${
            selected === type
              ? 'ring-2 ring-white scale-105 shadow-lg'
              : 'hover:scale-105 hover:shadow-md opacity-80 hover:opacity-100'
          }`}
        >
          <TypeBadge typeName={type} size="md" />
        </button>
      ))}
    </div>
  );
}
