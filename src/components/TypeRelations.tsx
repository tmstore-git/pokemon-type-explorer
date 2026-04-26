import type { TypeRelationData } from '../types';
import { TypeBadge } from './TypeBadge';

interface Props {
  relations: TypeRelationData;
  selectedType: string;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface SectionProps {
  label: string;
  emoji: string;
  types: string[];
}

function RelationSection({ label, emoji, types }: SectionProps) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
      <h3 className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">
        {emoji} {label}
      </h3>
      {types.length === 0 ? (
        <p className="text-white/40 text-sm">なし</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <TypeBadge key={t} typeName={t} />
          ))}
        </div>
      )}
    </div>
  );
}

export function TypeRelations({ relations, selectedType }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white/5 rounded-xl px-4 py-2 text-center">
        <p className="text-white/50 text-xs uppercase tracking-widest">選択中タイプ</p>
        <div className="flex justify-center mt-2">
          <TypeBadge typeName={selectedType} size="md" />
        </div>
      </div>
      <RelationSection
        label={`${capitalize(selectedType)} タイプが有利 (×2)`}
        emoji="⚔️"
        types={relations.advantages}
      />
      <RelationSection
        label={`${capitalize(selectedType)} タイプが不利 (×2)`}
        emoji="🛡️"
        types={relations.disadvantages}
      />
    </div>
  );
}
