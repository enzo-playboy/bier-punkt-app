import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, total, isDrawerOpen, setDrawerOpen } = useCart();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    if (isDrawerOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen, setDrawerOpen]);

  if (!isDrawerOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        onClick={() => setDrawerOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-surface z-50 shadow-2xl animate-in slide-in-from-right duration-300 ease-out flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-outline-variant/30">
          <h2 className="font-serif text-xl font-semibold">Seu Carrinho</h2>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-2 hover:bg-surface-container rounded-lg transition-colors"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-outline mb-4" />
              <p className="text-on-surface-variant text-lg mb-4">Seu carrinho está vazio</p>
              <Link
                to="/shop"
                onClick={() => setDrawerOpen(false)}
                className="text-primary font-semibold hover:underline"
              >
                Continuar comprando
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center bg-surface-container-lowest rounded-xl p-4">
                  {/* Thumbnail */}
                  <div className="w-16 h-16 rounded-lg bg-surface-variant flex-shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply p-1" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold truncate">{item.name}</h4>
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
                      className="w-7 h-7 flex items-center justify-center bg-surface-container rounded hover:bg-surface-container-high transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-7 h-7 flex items-center justify-center bg-surface-container rounded hover:bg-surface-container-high transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Subtotal + Remove */}
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-sm">
                      R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-on-surface-variant hover:text-error transition-colors mt-1"
                      aria-label="Remover"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-outline-variant/30 p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold">Subtotal</span>
              <span className="text-xl font-bold text-primary">
                R$ {total.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <Link
              to="/checkout"
              onClick={() => setDrawerOpen(false)}
              className="block w-full bg-primary-container text-on-primary-container text-center px-8 py-4 rounded-lg font-bold hover:scale-[1.02] transition-transform shadow-button"
            >
              Finalizar Compra
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
