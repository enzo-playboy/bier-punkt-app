import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, RotateCcw, Minus, Plus, ShoppingCart, Zap, Leaf } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

type Tab = 'descricao' | 'especificacoes' | 'avaliacoes';

const reviews = [
  { name: 'Carlos M.', date: '15/05/2026', rating: 5, text: 'Excelente malte! Minha Pilsner ficou cristalina com um corpo perfeito. Comprarei novamente.' },
  { name: 'Mariana S.', date: '02/05/2026', rating: 4, text: 'Muito bom poder diastásico. Resultado consistente em todas as brassagens.' },
  { name: 'Pedro L.', date: '18/04/2026', rating: 5, text: 'Chegou bem embalado e fresco. Nota 10 para a Bier Punkt!' },
];

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('descricao');

  const product = useMemo(() => products.find(p => p.id === id), [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <p className="text-on-surface-variant text-lg">Produto não encontrado.</p>
        <Link to="/shop" className="text-primary font-semibold hover:underline mt-2 inline-block">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      spec: product.spec,
      categoryTag: product.categoryTag,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < Math.floor(rating) ? 'text-primary fill-primary' : i < rating ? 'text-primary fill-primary/50' : 'text-outline'}
      />
    ));
  };

  return (
    <div>
      {/* Breadcrumb */}
      <section className="bg-surface py-4 px-4 md:px-6 lg:px-8 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto text-sm text-on-surface-variant">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-on-surface">{product.name}</span>
        </div>
      </section>

      {/* Product Hero */}
      <section className="py-12 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="rounded-2xl bg-surface-variant aspect-square flex items-center justify-center p-12">
              <img
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="flex gap-2 mt-4">
              {[product.image, product.image, product.image].map((img, i) => (
                <button
                  key={i}
                  className={`w-20 h-20 rounded-lg bg-surface-variant border-2 overflow-hidden ${i === 0 ? 'border-primary' : 'border-transparent hover:border-primary'} transition-colors`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain mix-blend-multiply p-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <span className="bg-secondary-fixed text-on-secondary-fixed text-[10px] px-2 py-0.5 rounded font-bold">
              {product.categoryTag}
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-on-surface mt-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex">{renderStars(product.rating)}</div>
              <span className="text-sm font-semibold">{product.rating}</span>
              <span className="text-sm text-on-surface-variant">({product.reviews} avaliações)</span>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-3xl font-bold text-primary">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              {product.comparePrice && (
                <span className="text-lg text-on-surface-variant line-through">
                  R$ {product.comparePrice.toFixed(2).replace('.', ',')}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-base text-on-surface-variant mt-4 leading-relaxed">{product.description}</p>

            {/* Specs */}
            <div className="flex flex-wrap gap-3 mt-4">
              {product.ebc && (
                <span className="bg-tertiary-fixed text-on-tertiary-fixed text-xs px-3 py-1 rounded-full font-semibold">
                  EBC: {product.ebc}
                </span>
              )}
              {product.origin && (
                <span className="bg-tertiary-fixed text-on-tertiary-fixed text-xs px-3 py-1 rounded-full font-semibold">
                  Origem: {product.origin}
                </span>
              )}
              {product.weight && (
                <span className="bg-tertiary-fixed text-on-tertiary-fixed text-xs px-3 py-1 rounded-full font-semibold">
                  Peso: {product.weight}
                </span>
              )}
              {product.inStock && (
                <span className="bg-success/10 text-success text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                  <Leaf size={12} /> Em estoque
                </span>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mt-8">
              <span className="text-sm font-semibold">Quantidade:</span>
              <div className="flex items-center gap-2 bg-surface-container rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded-lg transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(99, quantity + 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded-lg transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-white px-6 py-4 rounded-lg font-bold hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart size={18} /> Adicionar ao Carrinho
              </button>
              <Link
                to="/cart"
                onClick={handleBuyNow}
                className="flex-1 bg-primary-container text-on-primary-container px-6 py-4 rounded-lg font-bold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 text-center"
              >
                <Zap size={18} /> Comprar Agora
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-6 text-sm text-on-surface-variant">
              <span className="flex items-center gap-2"><Truck size={16} /> Entrega em 3-5 dias</span>
              <span className="flex items-center gap-2"><ShieldCheck size={16} /> Garantia de qualidade</span>
              <span className="flex items-center gap-2"><RotateCcw size={16} /> Devolução em 7 dias</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-12 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Tab bar */}
        <div className="flex border-b border-outline-variant/30">
          {([
            { key: 'descricao' as Tab, label: 'Descrição' },
            { key: 'especificacoes' as Tab, label: 'Especificações Técnicas' },
            { key: 'avaliacoes' as Tab, label: `Avaliações (${product.reviews})` },
          ]).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'text-primary border-primary'
                  : 'text-on-surface-variant border-transparent hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="py-8">
          {activeTab === 'descricao' && (
            <div className="max-w-3xl">
              <p className="text-base text-on-surface-variant leading-relaxed mb-4">
                O {product.name} é um ingrediente premium para cervejeiros artesanais que buscam qualidade e consistência em suas brassagens. Selecionado cuidadosamente dos melhores fornecedores, este produto garante resultados excepcionais em cada lote.
              </p>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Ideal para cervejas do estilo {product.category}, oferece características sensoriais únicas que elevam o perfil da sua cerveja. Armazene em local fresco e seco para preservar suas propriedades.
              </p>
            </div>
          )}

          {activeTab === 'especificacoes' && (
            <div className="max-w-2xl">
              <div className="grid grid-cols-2 gap-4">
                {product.ebc && (
                  <><span className="text-sm font-semibold text-on-surface">EBC</span><span className="text-sm text-on-surface-variant">{product.ebc}</span></>
                )}
                {product.origin && (
                  <><span className="text-sm font-semibold text-on-surface">Origem</span><span className="text-sm text-on-surface-variant">{product.origin}</span></>
                )}
                <><span className="text-sm font-semibold text-on-surface">Poder Diastásico</span><span className="text-sm text-on-surface-variant">Alto</span></>
                <><span className="text-sm font-semibold text-on-surface">Umidade</span><span className="text-sm text-on-surface-variant">4.5% máx.</span></>
                <><span className="text-sm font-semibold text-on-surface">Proteína</span><span className="text-sm text-on-surface-variant">10.5-11.5%</span></>
                <><span className="text-sm font-semibold text-on-surface">Uso Recomendado</span><span className="text-sm text-on-surface-variant">{product.category}</span></>
              </div>
            </div>
          )}

          {activeTab === 'avaliacoes' && (
            <div className="max-w-3xl space-y-6">
              {reviews.map((review, i) => (
                <div key={i} className="border-b border-outline-variant/30 pb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-semibold text-sm text-on-surface">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{review.name}</p>
                      <p className="text-xs text-on-surface-variant">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex mb-2">{renderStars(review.rating)}</div>
                  <p className="text-sm text-on-surface-variant">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-surface-container-low py-16">
        <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-on-surface mb-8">Você também pode gostar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
