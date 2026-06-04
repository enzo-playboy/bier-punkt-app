import { MapPin, Phone, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Brand */}
        <div>
          <div className="font-serif text-xl font-semibold text-[#ffdcc6] mb-4">Bier Punkt</div>
          <p className="text-white/80 text-base mb-6 leading-relaxed">
            Equipando a revolução da cerveja artesanal com paixão e precisão técnica.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Facebook size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Instagram size={16} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-widest">Nossa Empresa</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-white/80 hover:text-[#ffdcc6] underline transition-all">About Our Craft</a></li>
            <li><a href="#" className="text-white/80 hover:text-[#ffdcc6] underline transition-all">Technical Delivery</a></li>
            <li><a href="#" className="text-white/80 hover:text-[#ffdcc6] underline transition-all">Wholesale</a></li>
            <li><a href="#" className="text-white/80 hover:text-[#ffdcc6] underline transition-all">Contact Support</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-widest">Newsletter</h4>
          <p className="text-white/80 text-sm mb-4">Receba dicas de brassagem e promoções exclusivas.</p>
          <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Seu e-mail"
              className="bg-white/10 border border-white/20 rounded-lg p-2 text-white placeholder:text-white/50 focus:ring-primary focus:border-primary outline-none"
            />
            <button type="submit" className="bg-primary text-white font-bold py-2 rounded-lg active:opacity-80 transition-all">
              Inscrever
            </button>
          </form>
        </div>

        {/* Locations */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-widest">Unidades</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-[#ffdcc6] flex-shrink-0 mt-0.5" />
              <p className="text-white/80 text-sm">Rua das Braçagens, 123<br />São Paulo, SP</p>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-[#ffdcc6] flex-shrink-0 mt-0.5" />
              <p className="text-white/80 text-sm">(11) 4004-BIER</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-16 pt-4 border-t border-white/10 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="text-white/60 text-xs font-medium text-center tracking-wider">
          © 2024 Bier Punkt. Precision Brewing Supplies.
        </p>
      </div>
    </footer>
  );
}
