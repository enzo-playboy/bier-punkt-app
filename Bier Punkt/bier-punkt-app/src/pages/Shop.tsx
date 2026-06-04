import { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, SlidersHorizontal } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const priceRanges = [
  { label: 'Todos', value: 'all' },
  { label: 'Até R$ 50', value: '0-50' },
  { label: 'R$ 50–100', value: '50-100' },
  { label: 'R$ 100–200', value: '100-200' },
  { label: 'Acima de R$ 200', value: '200+' },
];

const sortOptions = [
  { label: 'Relevância', value: 'relevance' },
  { label: 'Menor preço', value: 'price-asc' },
  { label: 'Maior preço', value: 'price-desc' },
  { label: 'Mais vendidos', value: 'popular' },
];

const allCategories = ['Todos', 'Maltes', 'Lúpulos', 'Leveduras', 'Equipamentos', 'Insumos Gerais', 'Kits de Receitas'];

export default function Shop() {
  const [category, setCategory] = useState('Todos');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (category !== 'Todos') {
      result = result.filter(p => p.category === category);
    }

    // Price filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(v => v === '200+' ? 200 : parseFloat(v));
      if (priceRange === '200+') {
        result = result.filter(p => p.price >= 200);
      } else {
        result = result.filter(p => p.price >= min && p.price <= (max || Infinity));
      }
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return result;
  }, [category, priceRange, sortBy]);

  const activeFilters = useMemo(() => {
    const filters: { label: string; onRemove: () => void }[] = [];
    if (category !== 'Todos') filters.push({ label: category, onRemove: () => setCategory('Todos') });
    if (priceRange !== 'all') {
      const range = priceRanges.find(r => r.value === priceRange);
      if (range) filters.push({ label: range.label, onRemove: () => setPriceRange('all') });
    }
    return filters;
  }, [category, priceRange]);

  // Stagger animation on filter change
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.product-card-wrapper');
    gsap.fromTo(cards,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' }
    );
  }, [filteredProducts]);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-surface-container-low py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm text-on-surface-variant mb-2">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span>Shop</span>
          </div>
          <h1 className="font-serif text-4xl font-bold text-on-surface mt-2">Catálogo de Insumos</h1>
          <p className="text-lg text-on-surface-variant mt-2">
            Explore nossa seleção de maltes, lúpulos, leveduras e equipamentos de alta qualidade.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[73px] z-40 bg-surface border-b border-outline-variant/30 py-4 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-4">
          {/* Mobile filter toggle */}
          <button
            className="lg:hidden flex items-center gap-2 text-sm font-semibold text-on-surface"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} /> Filtros
          </button>

          {/* Desktop filters */}
          <div className={`${showFilters ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row flex-wrap gap-4 w-full lg:w-auto`}>
            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
            >
              {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            {/* Price */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
            >
              {priceRanges.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>

            {/* Sort */}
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
            <div className="flex flex-wrap gap-2 items-center">
              {activeFilters.map((filter, i) => (
                <span
                  key={i}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-1"
                >
                  {filter.label}
                  <button onClick={filter.onRemove} className="hover:text-error">
                    <X size={14} />
                  </button>
                </span>
              ))}
              <button
                onClick={() => { setCategory('Todos'); setPriceRange('all'); }}
                className="text-sm text-primary hover:underline"
              >
                Limpar filtros
              </button>
            </div>
          )}

          <span className="text-sm text-on-surface-variant ml-auto">
            {filteredProducts.length} produtos
          </span>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card-wrapper">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-on-surface-variant text-lg">Nenhum produto encontrado.</p>
            <button
              onClick={() => { setCategory('Todos'); setPriceRange('all'); }}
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
