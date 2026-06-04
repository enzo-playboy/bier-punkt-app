import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const navLinks = [
  { label: 'Shop', path: '/shop' },
  { label: 'Recipes', path: '/recipes' },
  { label: 'Brewing Kits', path: '/shop' },
  { label: 'Equipment', path: '/shop' },
];

export default function TopNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const location = useLocation();
  const { itemCount, setDrawerOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/shop') return location.pathname === '/shop' || location.pathname.startsWith('/product');
    return location.pathname === path;
  };

  return (
    <header className={`w-full sticky top-0 z-50 bg-surface-bright transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="flex justify-between items-center w-full px-4 md:px-6 lg:px-8 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="font-serif text-2xl font-bold text-primary tracking-tight">
          Bier Punkt
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={`text-sm font-semibold pb-1 transition-colors duration-200 ml-6 ${
                isActive(link.path)
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary border-b-2 border-transparent'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Search - Desktop */}
          <div className={`hidden md:flex items-center bg-surface-container-low rounded-full px-4 py-2 transition-all duration-300 ${searchFocused ? 'w-60' : 'w-44'}`}>
            <Search className="text-on-surface-variant mr-2 flex-shrink-0" size={18} />
            <input
              className="bg-transparent border-none focus:ring-0 outline-none text-sm w-full"
              placeholder="Search supplies..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>

          {/* Cart */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="relative text-primary active:scale-95 transition-transform"
            aria-label="Carrinho"
          >
            <ShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary-container text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          {/* Account */}
          <button className="text-primary active:scale-95 transition-transform hidden sm:block" aria-label="Conta">
            <User size={22} />
          </button>

          {/* Mobile menu */}
          <button
            className="md:hidden text-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-bright border-t border-outline-variant/30 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 text-sm font-semibold ${
                isActive(link.path) ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
