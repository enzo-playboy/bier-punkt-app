import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, CreditCard, QrCode, Receipt, Package, Truck, Store } from 'lucide-react';
import { useCart } from '@/context/CartContext';

type Step = 'delivery' | 'payment' | 'confirmation';
type PaymentMethod = 'pix' | 'card' | 'boleto';
type ShippingMethod = 'pac' | 'sedex' | 'pickup';

const shippingOptions = [
  { id: 'pac' as ShippingMethod, label: 'PAC', price: 15.90, time: '5-8 dias úteis', icon: Truck },
  { id: 'sedex' as ShippingMethod, label: 'SEDEX', price: 28.50, time: '2-4 dias úteis', icon: Package },
  { id: 'pickup' as ShippingMethod, label: 'Retirada na loja', price: 0, time: 'Disponível em 24h', icon: Store },
];

export default function Checkout() {
  const { items, total, clear } = useCart();
  const [step, setStep] = useState<Step>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('pac');
  const [formData, setFormData] = useState({
    email: '', phone: '', cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '',
  });

  const shippingCost = shippingOptions.find(s => s.id === shippingMethod)?.price || 0;
  const finalTotal = total + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleConfirmOrder = () => {
    setStep('confirmation');
    clear();
  };

  // Redirect if cart is empty and not on confirmation
  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="py-20 text-center">
        <p className="text-on-surface-variant text-lg mb-4">Seu carrinho está vazio.</p>
        <Link to="/shop" className="btn-primary">Voltar para a Loja</Link>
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
            <Link to="/cart" className="hover:text-primary transition-colors">Carrinho</Link>
            <span className="mx-2">/</span>
            <span>Checkout</span>
          </div>
          <h1 className="font-serif text-4xl font-bold text-on-surface mt-2">Finalizar Compra</h1>

          {/* Step Indicator */}
          <div className="flex justify-center gap-8 mt-8">
            {([
              { key: 'delivery' as Step, label: 'Entrega', num: 1 },
              { key: 'payment' as Step, label: 'Pagamento', num: 2 },
              { key: 'confirmation' as Step, label: 'Confirmação', num: 3 },
            ]).map((s, i) => {
              const isActive = step === s.key;
              const isCompleted = (
                step === 'payment' && s.key === 'delivery' ||
                step === 'confirmation' && (s.key === 'delivery' || s.key === 'payment')
              );
              return (
                <div key={s.key} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    isActive ? 'bg-primary text-white' :
                    isCompleted ? 'bg-success text-white' :
                    'bg-surface-container text-on-surface-variant border border-outline-variant'
                  }`}>
                    {isCompleted ? <Check size={16} /> : s.num}
                  </div>
                  <span className={`text-sm font-semibold hidden sm:block ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}>
                    {s.label}
                  </span>
                  {i < 2 && <ChevronRight size={16} className="text-outline ml-2 hidden sm:block" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form Content */}
      <section className="py-12 px-4 md:px-6 lg:px-8 max-w-4xl mx-auto">
        {step === 'delivery' && (
          <div className="space-y-8">
            {/* Contact */}
            <div className="bg-surface-container-lowest rounded-xl p-6">
              <h3 className="font-serif text-lg font-semibold mb-4">Informações de Contato</h3>
              <div className="space-y-4">
                <input
                  type="email" name="email" placeholder="E-mail"
                  value={formData.email} onChange={handleInputChange}
                  className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <input
                  type="tel" name="phone" placeholder="Telefone"
                  value={formData.phone} onChange={handleInputChange}
                  className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Address */}
            <div className="bg-surface-container-lowest rounded-xl p-6">
              <h3 className="font-serif text-lg font-semibold mb-4">Endereço de Entrega</h3>
              <div className="space-y-4">
                <input
                  type="text" name="cep" placeholder="CEP (00000-000)"
                  value={formData.cep} onChange={handleInputChange}
                  className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text" name="street" placeholder="Rua"
                    value={formData.street} onChange={handleInputChange}
                    className="col-span-2 bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <input
                    type="text" name="number" placeholder="Número"
                    value={formData.number} onChange={handleInputChange}
                    className="bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <input
                  type="text" name="complement" placeholder="Complemento (opcional)"
                  value={formData.complement} onChange={handleInputChange}
                  className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <input
                  type="text" name="neighborhood" placeholder="Bairro"
                  value={formData.neighborhood} onChange={handleInputChange}
                  className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text" name="city" placeholder="Cidade"
                    value={formData.city} onChange={handleInputChange}
                    className="bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <select
                    name="state" value={formData.state} onChange={handleInputChange}
                    className="bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Estado</option>
                    <option value="SP">SP</option>
                    <option value="RJ">RJ</option>
                    <option value="MG">MG</option>
                    <option value="RS">RS</option>
                    <option value="PR">PR</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-surface-container-lowest rounded-xl p-6">
              <h3 className="font-serif text-lg font-semibold mb-4">Forma de Envio</h3>
              <div className="space-y-3">
                {shippingOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setShippingMethod(opt.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                      shippingMethod === opt.id
                        ? 'border-primary bg-primary/5'
                        : 'border-outline-variant hover:border-outline'
                    }`}
                  >
                    <opt.icon size={24} className={shippingMethod === opt.id ? 'text-primary' : 'text-on-surface-variant'} />
                    <div className="flex-1">
                      <p className="font-semibold">{opt.label}</p>
                      <p className="text-sm text-on-surface-variant">{opt.time}</p>
                    </div>
                    <span className="font-bold">
                      {opt.price === 0 ? 'Grátis' : `R$ ${opt.price.toFixed(2).replace('.', ',')}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep('payment')}
              className="w-full btn-primary"
            >
              Continuar para Pagamento
            </button>
          </div>
        )}

        {step === 'payment' && (
          <div className="space-y-8">
            {/* Payment method tabs */}
            <div className="bg-surface-container-lowest rounded-xl p-6">
              <h3 className="font-serif text-lg font-semibold mb-4">Forma de Pagamento</h3>
              <div className="flex gap-2 mb-6">
                {([
                  { key: 'pix' as PaymentMethod, label: 'PIX', icon: QrCode },
                  { key: 'card' as PaymentMethod, label: 'Cartão', icon: CreditCard },
                  { key: 'boleto' as PaymentMethod, label: 'Boleto', icon: Receipt },
                ]).map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setPaymentMethod(m.key)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 font-semibold transition-all ${
                      paymentMethod === m.key
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-outline-variant text-on-surface-variant hover:border-outline'
                    }`}
                  >
                    <m.icon size={18} /> {m.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'pix' && (
                <div className="text-center py-8">
                  <div className="w-48 h-48 bg-surface-container-high rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <QrCode size={80} className="text-on-surface-variant" />
                  </div>
                  <p className="text-sm text-on-surface-variant">Escaneie o QR code ou use "Copia e Cola"</p>
                  <button className="mt-4 text-primary font-semibold text-sm hover:underline">
                    Copiar código PIX
                  </button>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <input type="text" placeholder="Número do cartão" className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Validade (MM/AA)" className="bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                    <input type="text" placeholder="CVV" className="bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <input type="text" placeholder="Nome no cartão" className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  <select className="w-full bg-white border border-outline rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                    <option>1x de R$ {finalTotal.toFixed(2).replace('.', ',')} sem juros</option>
                    <option>2x de R$ {(finalTotal / 2).toFixed(2).replace('.', ',')} sem juros</option>
                    <option>3x de R$ {(finalTotal / 3).toFixed(2).replace('.', ',')} sem juros</option>
                    <option>6x de R$ {(finalTotal / 6).toFixed(2).replace('.', ',')} sem juros</option>
                  </select>
                </div>
              )}

              {paymentMethod === 'boleto' && (
                <div className="text-center py-8">
                  <div className="bg-surface-container-high rounded-xl p-6 mx-auto max-w-md">
                    <Receipt size={48} className="text-on-surface-variant mx-auto mb-4" />
                    <p className="font-mono text-sm break-all mb-4">
                      34191.79001 01043.510047 91020.150008 8 946700{finalTotal.toFixed(2).replace('.', '')}
                    </p>
                    <button className="text-primary font-semibold text-sm hover:underline">
                      Copiar código de barras
                    </button>
                  </div>
                  <p className="text-sm text-on-surface-variant mt-4">Vencimento em 3 dias úteis</p>
                </div>
              )}
            </div>

            {/* Order summary */}
            <div className="bg-surface-container-lowest rounded-xl p-6">
              <h3 className="font-serif text-lg font-semibold mb-4">Resumo do Pedido</h3>
              <div className="space-y-2 text-sm">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.quantity}x {item.name}</span>
                    <span>R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                  </div>
                ))}
                <div className="border-t border-outline-variant/30 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frete ({shippingOptions.find(s => s.id === shippingMethod)?.label})</span>
                    <span>{shippingCost === 0 ? 'Grátis' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}</span>
                  </div>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2">
                  <span>Total</span>
                  <span className="text-primary">R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('delivery')}
                className="flex-1 py-4 rounded-lg font-bold border-2 border-outline-variant hover:border-outline transition-colors"
              >
                Voltar
              </button>
              <button
                onClick={handleConfirmOrder}
                className="flex-1 btn-primary"
              >
                Confirmar Pagamento
              </button>
            </div>
          </div>
        )}

        {step === 'confirmation' && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-success" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-on-surface mb-4">Pedido Confirmado!</h2>
            <p className="text-primary font-semibold mb-2">#BP-2026-00154</p>
            <p className="text-on-surface-variant max-w-md mx-auto mb-8">
              Seu pedido foi processado com sucesso. Você receberá um e-mail com os detalhes e atualizações de envio.
            </p>
            <div className="bg-surface-container-lowest rounded-xl p-6 max-w-md mx-auto mb-8 text-left space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Total</span>
                <span className="font-bold">R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Pagamento</span>
                <span className="font-bold capitalize">{paymentMethod === 'pix' ? 'PIX' : paymentMethod === 'card' ? 'Cartão de Crédito' : 'Boleto'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Entrega estimada</span>
                <span className="font-bold">{shippingOptions.find(s => s.id === shippingMethod)?.time}</span>
              </div>
            </div>
            <Link to="/shop" className="btn-primary">
              Voltar para a Loja
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
