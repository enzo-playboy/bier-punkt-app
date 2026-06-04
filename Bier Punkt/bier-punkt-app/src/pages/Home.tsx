import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Wheat, Sprout, FlaskConical, Settings, Package, Truck, Beer } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import RecipeCard from '@/components/RecipeCard';
import { products } from '@/data/products';
import { recipes } from '@/data/recipes';

gsap.registerPlugin(ScrollTrigger);

const featuredProducts = products.slice(0, 4);
const featuredRecipes = recipes.slice(0, 3);

const bentoCategories = [
  { id: 'maltes', name: 'Maltes', image: '/assets/cat-maltes.jpg', icon: Wheat, span: 'col-span-2 row-span-2' },
  { id: 'lupulos', name: 'Lúpulos', image: '/assets/cat-lupulos.jpg', icon: Sprout, span: '' },
  { id: 'leveduras', name: 'Leveduras', image: '/assets/cat-leveduras.jpg', icon: FlaskConical, span: '' },
  { id: 'equipamentos', name: 'Equipamentos', image: '/assets/cat-equipamentos.jpg', icon: Settings, span: 'col-span-1 md:col-span-2' },
];

const smallCategories = [
  { id: 'insumos', name: 'Insumos Gerais', desc: 'Sais, açúcares e aditivos.', icon: Package },
  { id: 'kits', name: 'Kits de Receitas', desc: 'Prontos para brassagem.', icon: Settings },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement[]>([]);

  // Hero entrance animation
  useEffect(() => {
    if (!heroRef.current) return;
    const els = heroRef.current.querySelectorAll('.hero-animate');
    gsap.fromTo(els,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  // Section reveal animations
  useEffect(() => {
    const triggers: ScrollTrigger[] = [];
    sectionsRef.current.forEach((section) => {
      if (!section) return;
      const items = section.querySelectorAll('.reveal-item');
      const tl = gsap.fromTo(items,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
      if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
    });

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  const addSectionRef = (el: HTMLDivElement | null) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] lg:h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/hero-bg.jpg"
            alt="Cervejaria artesanal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        <div ref={heroRef} className="relative z-10 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl">
            <h1 className="hero-animate font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight opacity-0">
              Insumos para cervejeiros artesanais
            </h1>
            <p className="hero-animate text-lg md:text-xl text-white/90 mb-12 max-w-xl leading-relaxed opacity-0">
              De maltes selecionados a equipamentos de precisão: tudo o que você precisa para criar a cerveja perfeita em casa.
            </p>
            <Link
              to="/shop"
              className="hero-animate btn-primary opacity-0"
            >
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section ref={addSectionRef} className="py-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12 reveal-item">
          <h2 className="font-serif text-3xl font-bold text-on-surface mb-2">Explore por Categoria</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 h-auto md:h-[500px]">
          {bentoCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop`}
              className={`${cat.span} group relative overflow-hidden rounded-2xl shadow-card hover:shadow-card-hover bg-surface-container-high transition-all reveal-item`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6 text-white">
                <cat.icon className={`mb-2 ${cat.span.includes('row-span-2') ? 'w-10 h-10' : 'w-6 h-6'}`} />
                <h3 className={`font-serif font-semibold ${cat.span.includes('row-span-2') ? 'text-2xl' : 'text-sm'}`}>
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Secondary categories row */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          {smallCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-surface-container-low p-8 rounded-2xl flex items-center justify-between border border-outline-variant/30 hover:border-primary transition-all reveal-item cursor-pointer"
            >
              <div>
                <h3 className="font-serif text-xl font-semibold mb-2">{cat.name}</h3>
                <p className="text-on-surface-variant text-base">{cat.desc}</p>
              </div>
              <cat.icon className="text-primary w-12 h-12 opacity-50" />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section ref={addSectionRef} className="bg-surface-container-low py-20">
        <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 reveal-item">
            <div>
              <h2 className="font-serif text-3xl font-bold text-on-surface">Destaques da Semana</h2>
              <p className="text-on-surface-variant mt-1">Os insumos preferidos dos nossos mestres cervejeiros.</p>
            </div>
            <Link to="/shop" className="text-primary font-bold hover:underline flex items-center gap-2 text-sm hidden sm:flex">
              Ver tudo <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="reveal-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recipes Preview */}
      <section ref={addSectionRef} className="py-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12 reveal-item">
          <h2 className="font-serif text-3xl font-bold text-on-surface mb-2">Receitas da Comunidade</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            Domine novas técnicas com nossas receitas detalhadas e kits prontos.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredRecipes.map((recipe) => (
            <div key={recipe.id} className="reveal-item">
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      </section>

      {/* Chopp Delivery CTA */}
      <section className="my-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto" ref={addSectionRef}>
        <div className="relative bg-secondary overflow-hidden rounded-3xl p-12 md:p-20 flex flex-col md:flex-row items-center gap-12 reveal-item">
          {/* Left */}
          <div className="relative z-10 flex-1 text-center md:text-left">
            <span className="bg-primary-container text-on-primary-container px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block uppercase tracking-wider">
              Novo Serviço
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">
              Agende entrega de chopp fresco
            </h2>
            <p className="text-white/90 text-lg mb-12 max-w-lg leading-relaxed">
              Cansado de esperar a brassagem? Peça nosso chopp artesanal fresco entregue direto na sua casa para o final de semana.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-white text-secondary px-8 py-4 rounded-lg font-bold hover:bg-[#ffdcc6] transition-colors flex items-center justify-center gap-2">
                <Truck size={18} /> Agendar agora
              </button>
              <button className="border border-white/50 text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-colors">
                Ver cardápio
              </button>
            </div>
          </div>

          {/* Right - Glass card */}
          <div className="relative z-10 w-full md:w-1/3">
            <div className="glass-card p-6 rounded-2xl shadow-xl animate-float">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-white">
                  <Beer size={20} />
                </div>
                <div>
                  <p className="font-bold text-on-surface">Entrega Expressa</p>
                  <p className="text-xs text-on-surface-variant">Disponível em sua região</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-2 bg-surface-variant rounded-full w-full" />
                <div className="h-2 bg-surface-variant rounded-full w-3/4" />
                <div className="h-2 bg-surface-variant rounded-full w-1/2" />
              </div>
              <div className="mt-4 flex justify-center">
                <img src="/assets/chopp-glass.jpg" alt="Chopp" className="w-24 h-24 rounded-xl object-cover" />
              </div>
            </div>
          </div>

          {/* Decorative */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  );
}
