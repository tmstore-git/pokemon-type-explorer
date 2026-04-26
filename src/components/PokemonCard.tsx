import type { PokemonInfo } from '../types';
import { TypeBadge } from './TypeBadge';

interface Props {
  pokemon: PokemonInfo;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function PokemonCard({ pokemon }: Props) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center gap-4">
      <div className="w-48 h-48 rounded-full bg-white/10 flex items-center justify-center">
        <img
          src={pokemon.imageUrl}
          alt={pokemon.name}
          className="w-44 h-44 object-contain drop-shadow-lg"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>
      <div className="text-center">
        <p className="text-white/50 text-sm">#{String(pokemon.id).padStart(4, '0')}</p>
        <h2 className="text-white text-2xl font-bold">{capitalize(pokemon.name)}</h2>
      </div>
      <div className="flex gap-2 flex-wrap justify-center">
        {pokemon.types.map((t) => (
          <TypeBadge key={t} typeName={t} />
        ))}
      </div>
    </div>
  );
}
