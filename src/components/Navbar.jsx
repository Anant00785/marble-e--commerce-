import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';

const tabs = [
  { id: 'customizer', label: 'Customizer' },
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'orders', label: 'Orders' },
];

export default function Navbar({ currentTab, onTabChange, darkMode, onToggleDark }) {
  const { cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => onTabChange('home')}
          className="font-serif text-xl font-semibold tracking-widest text-dark-DEFAULT hover:text-gold-DEFAULT transition-colors"
        >
          MARBLÉ CASA
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => onTabChange(t.id)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                currentTab === t.id
                  ? 'bg-dark-DEFAULT text-white shadow-md'
                  : 'text-dark-2 hover:text-gold-DEFAULT hover:bg-stone-cream'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleDark}
            className="p-2 rounded-full text-dark-2 hover:bg-stone-cream transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => onTabChange('orders')}
            className="relative flex items-center gap-2 bg-dark-DEFAULT text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-dark-2 transition-colors"
          >
            <ShoppingCart size={15} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold-DEFAULT text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden p-2 rounded-full text-dark-2 hover:bg-stone-cream transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-stone-light py-3 px-4">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => { onTabChange(t.id); setMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors mb-1 ${
                currentTab === t.id ? 'bg-dark-DEFAULT text-white' : 'text-dark-2 hover:bg-stone-cream'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
