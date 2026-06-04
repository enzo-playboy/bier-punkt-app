import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import RecipeCard from '@/components/RecipeCard';
import { recipes } from '@/data/recipes';

const styles = ['Todos os estilos', 'IPA', 'Stout', 'Witbier', 'Lager', 'Pilsner', 'Pale Ale'];
const difficulties = ['Todas', 'Fácil', 'Médio', 'Difícil'];
const sortOptions = [
  { label: 'Mais recentes', value: 'recent' },
  { label: 'Mais populares', value: 'popular' },
  { label: 'Menor tempo', value: 'time' },
];

export default function Recipes() {
  const [search, setSearch] = useState('');
  const [style, setStyle] = useState('Todos os estilos');
  const [difficulty, setDifficulty] = useState('Todas');
  const [sortBy, setSortBy] = useState('recent');
  const [showFilters, setShowFilters] = useState(false);

  const filteredRecipes = useMemo(() => {
    let result = [...recipes];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.style.toLowerCase().includes(q)
      );
    }

    if (style !== 'Todos os estilos') {
      result = result.filter(r => r.style.toLowerCase().includes(style.toLowerCase()));
    }

    if (difficulty !== 'Todas') {
      result = result.filter(r => r.difficulty === difficulty);
    }

    switch (sortBy) {
      case 'time':
        result.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
        break;
      case 'popular':
        result.sort((a, b) => b.ibu - a.ibu);
        break;
    }

    return result;
  }, [search, style, difficulty, sortBy]);

  const activeFilters = useMemo(() => {
    const filters: { label: string; onRemove: () => void }[] = [];
    if (search) filters.push({ label: `Busca: "${search}"`, onRemove: () => setSearch('') });
    if (style !== 'Todos os estilos') filters.push({ label: style, onRemove: () => setStyle('Todos os estilos') });
    if (difficulty !== 'Todas') filters.push({ label: difficulty, onRemove: () => setDifficulty('Todas') });
    return filters;
  }, [search, style, difficulty]);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-surface-container-low py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm text-on-surface-variant mb-2">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span>Receitas</span>
          </div>
          <h1 className="font-serif text-4xl font-bold text-on-surface mt-2">Receitas da Comunidade</h1>
          <p className="text-lg text-on-surface-variant mt-2">
            Descubra receitas testadas e aprovadas por cervejeiros artesanais.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-4 px-4 md:px-6 lg:px-8 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar receitas..."
              className="w-full bg-surface-container-low rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 border border-transparent focus:border-primary"
            />
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden flex items-center gap-2 text-sm font-semibold"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} /> Filtros
          </button>

          {/* Desktop filters */}
          <div className={`${showFilters ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row flex-wrap gap-4 w-full lg:w-auto`}>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
            >
              {styles.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
            >
              {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
            >
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {/* Active filter pills */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center w-full lg:w-auto">
              {activeFilters.map((filter, i) => (
                <span key={i} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  {filter.label}
                  <button onClick={filter.onRemove} className="hover:text-error"><X size={14} /></button>
                </span>
              ))}
              <button
                onClick={() => { setSearch(''); setStyle('Todos os estilos'); setDifficulty('Todas'); }}
                className="text-sm text-primary hover:underline"
              >
                Limpar
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="py-12 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-on-surface-variant text-lg">Nenhuma receita encontrada.</p>
            <button
              onClick={() => { setSearch(''); setStyle('Todos os estilos'); setDifficulty('Todas'); }}
              className="text-primary font-semibold mt-2 hover:underline"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
