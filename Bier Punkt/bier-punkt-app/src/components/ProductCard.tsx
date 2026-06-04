import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      spec: product.spec,
      categoryTag: product.categoryTag,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all group">
      <Link to={`/product/${product.id}`}>
        {/* Image area */}
        <div className="relative h-64 bg-surface-variant flex items-center justify-center p-8">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex gap-2 mb-2">
          <span className="bg-secondary-fixed text-on-secondary-fixed text-[10px] px-2 py-0.5 rounded font-bold">
            {product.categoryTag}
          </span>
          <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] px-2 py-0.5 rounded font-bold">
            {product.spec}
          </span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold mb-1 text-on-surface hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-on-surface-variant text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-on-surface">R$ {product.price.toFixed(2).replace('.', ',')}</span>
            {product.comparePrice && (
              <span className="text-on-surface-variant text-sm line-through">
                R$ {product.comparePrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className={`p-2 rounded-lg transition-colors ${
              added
                ? 'bg-success text-white'
                : 'bg-primary text-white hover:bg-primary-container'
            }`}
            aria-label="Adicionar ao carrinho"
          >
            {added ? <Check size={18} /> : <ShoppingCart size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
