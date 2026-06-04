import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, BookOpen, User } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Loja', path: '/shop', icon: ShoppingBag },
  { label: 'Receitas', path: '/recipes', icon: BookOpen },
  { label: 'Perfil', path: '#', icon: User },
];

export default function BottomNavigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/shop') return location.pathname === '/shop' || location.pathname.startsWith('/product');
    return location.pathname === path;
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-bright flex justify-around items-center py-3 z-50 border-t border-outline-variant/30 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const active = isActive(item.path);
        return (
          <Link
            key={item.label}
            to={item.path}
            className={`flex flex-col items-center gap-1 ${active ? 'text-primary' : 'text-on-surface-variant'}`}
          >
            <item.icon size={20} strokeWidth={active ? 2.5 : 1.5} />
            <span className={`text-[10px] ${active ? 'font-bold' : ''}`}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
