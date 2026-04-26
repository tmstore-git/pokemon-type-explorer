import { EXCLUDED_TYPES } from './constants';
import type { TypeDetailResponse, PokemonDetailResponse, PokemonInfo, TypeRelationData } from './types';

const BASE = 'https://pokeapi.co/api/v2';

export async function fetchTypeList(): Promise<string[]> {
  const res = await fetch(`${BASE}/type?limit=100`);
  if (!res.ok) throw new Error('Failed to fetch type list');
  const data: { results: { name: string }[] } = await res.json();
  return data.results.map((t) => t.name).filter((n) => !EXCLUDED_TYPES.has(n));
}

export async function fetchTypeDetail(typeName: string): Promise<{
  relations: TypeRelationData;
  pokemonNames: string[];
}> {
  const res = await fetch(`${BASE}/type/${typeName}`);
  if (!res.ok) throw new Error(`Failed to fetch type: ${typeName}`);
  const data: TypeDetailResponse = await res.json();
  return {
    relations: {
      advantages: data.damage_relations.double_damage_to.map((t) => t.name),
      disadvantages: data.damage_relations.double_damage_from.map((t) => t.name),
    },
    pokemonNames: data.pokemon.map((p) => p.pokemon.name),
  };
}

export async function fetchPokemonDetail(nameOrId: string): Promise<PokemonInfo> {
  const res = await fetch(`${BASE}/pokemon/${nameOrId}`);
  if (!res.ok) throw new Error(`Failed to fetch pokemon: ${nameOrId}`);
  const data: PokemonDetailResponse = await res.json();
  return {
    id: data.id,
    name: data.name,
    imageUrl:
      data.sprites.other['official-artwork'].front_default ??
      data.sprites.front_default ??
      '',
    types: data.types.map((t) => t.type.name),
  };
}
