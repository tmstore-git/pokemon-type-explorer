export interface NamedResource {
  name: string;
  url: string;
}

export interface TypeDetailResponse {
  damage_relations: {
    double_damage_to: NamedResource[];
    double_damage_from: NamedResource[];
    half_damage_to: NamedResource[];
    half_damage_from: NamedResource[];
  };
  pokemon: Array<{ pokemon: NamedResource; slot: number }>;
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other: {
      'official-artwork': {
        front_default: string | null;
      };
    };
  };
  types: Array<{ type: NamedResource }>;
}

export interface PokemonInfo {
  id: number;
  name: string;
  imageUrl: string;
  types: string[];
}

export interface TypeRelationData {
  advantages: string[];
  disadvantages: string[];
}
