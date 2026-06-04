import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Trash2, Tag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function Cart() {
  const { items, removeItem, updateQuantity, total } = useCart();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const discount = couponApplied ? total * 0.1 : 0;
  const finalTotal = total - discount;

  const handleApplyCoupon = () => {
    if (coupon.trim().toLowerCase() === 'bier10') {
      setCouponApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="bg-surface-container-low py-20 rounded-2xl">
          <h1 className="font-serif text-3xl font-bold text-on-surface mb-4">Seu Carrinho</h1>
          <p className="text-on-surface-variant mb-6">Seu carrinho está vazio</p>
          <Link to="/shop" className="btn-primary">
            Continuar Comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-surface-container-low py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm text-on-surface-variant mb-2">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span>Carrinho</span>
          </div>
          <h1 className="font-serif text-4xl font-bold text-on-surface">Seu Carrinho</h1>
          <p className="text-lg text-on-surface-variant mt-1">
            {items.reduce((sum, i) => sum + i.quantity, 0)} {items.length === 1 ? 'item' : 'itens'}
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-12 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-surface-container-lowest rounded-xl p-4 md:p-6 flex gap-4 items-center">
                  {/* Image */}
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-surface-variant flex-shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply p-2" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold truncate">{item.name}</h3>
                    <span className="text-[10px] bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded font-bold">
                      {item.categoryTag}
                    </span>
                    <p className="text-xs text-on-surface-variant mt-1">
                      R$ {item.price.toFixed(2).replace('.', ',')} un
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center bg-surface-container rounded hover:bg-surface-container-high transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center bg-surface-container rounded hover:bg-surface-container-high transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right hidden sm:block flex-shrink-0 min-w-[80px]">
                    <p className="font-bold">
                      R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                    </p>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-on-surface-variant hover:text-error transition-colors flex-shrink-0"
                    aria-label="Remover"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            {/* Continue shopping */}
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-primary font-semibold mt-6 hover:underline"
            >
              <ArrowLeft size={16} /> Continuar comprando
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-surface-container rounded-xl p-6">
              <h3 className="font-serif text-xl font-semibold mb-6">Resumo do Pedido</h3>

              <div className="space-y-3">
                <div className="flex justify-between text-base">
                  <span>Subtotal</span>
                  <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between text-sm text-on-surface-variant">
                  <span>Frete</span>
                  <span>Calculado no checkout</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-sm text-success">
                    <span>Desconto (BIER10)</span>
                    <span>-R$ {discount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-outline-variant/30 my-4" />

              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary">
                  R$ {finalTotal.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-primary-container text-on-primary-container text-center px-8 py-4 rounded-lg font-bold mt-6 hover:scale-[1.02] transition-transform shadow-button"
              >
                Finalizar Compra
              </Link>

              {/* Coupon */}
              <div className="mt-4">
                <label className="text-sm font-semibold mb-2 block">Cupom de desconto</label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Código"
                      className="w-full bg-white border border-outline rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-surface-container-high hover:bg-surface-container text-sm font-semibold px-4 py-2 rounded-lg transition-colors border border-outline-variant"
                  >
                    Aplicar
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-success text-xs mt-1">Cupom aplicado! 10% de desconto.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
