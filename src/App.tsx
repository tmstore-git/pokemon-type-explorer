import { useEffect, useState } from 'react';
import { fetchTypeList, fetchTypeDetail, fetchPokemonDetail } from './api';
import type { PokemonInfo, TypeRelationData } from './types';
import { TypeSelector } from './components/TypeSelector';
import { PokemonCard } from './components/PokemonCard';
import { TypeRelations } from './components/TypeRelations';
import { LoadingSpinner } from './components/LoadingSpinner';

export default function App() {
  const [types, setTypes] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pokemon, setPokemon] = useState<PokemonInfo | null>(null);
  const [relations, setRelations] = useState<TypeRelationData | null>(null);

  useEffect(() => {
    fetchTypeList()
      .then(setTypes)
      .catch(() => setError('タイプ一覧の取得に失敗したで'));
  }, []);

  useEffect(() => {
    if (!selectedType) return;
    setLoading(true);
    setError(null);
    setPokemon(null);
    setRelations(null);

    (async () => {
      try {
        const { relations: rel, pokemonNames } = await fetchTypeDetail(selectedType);
        const randomName = pokemonNames[Math.floor(Math.random() * pokemonNames.length)];
        const pokemonData = await fetchPokemonDetail(randomName);
        setRelations(rel);
        setPokemon(pokemonData);
      } catch {
        setError('データの取得に失敗したで。もう一回試してみてな');
      } finally {
        setLoading(false);
      }
    })();
  }, [selectedType]);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-yellow-400">ポケモン</span> タイプ図鑑
          </h1>
          <p className="text-white/50 text-sm mt-1">タイプを選ぶとランダムにポケモンが出てくるで！</p>
        </header>

        {types.length === 0 && !error && <LoadingSpinner />}

        {types.length > 0 && (
          <section className="mb-8">
            <TypeSelector types={types} selected={selectedType} onSelect={setSelectedType} />
          </section>
        )}

        {error && (
          <p className="text-red-400 text-center py-8">{error}</p>
        )}

        {loading && <LoadingSpinner />}

        {!loading && pokemon && relations && selectedType && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PokemonCard pokemon={pokemon} />
            <TypeRelations relations={relations} selectedType={selectedType} />
          </div>
        )}
      </div>
    </div>
  );
}
