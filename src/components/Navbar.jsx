import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const tabs = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'customizer', label: 'Customize' },
  { id: 'orders', label: 'Orders' },
];

export default function Navbar({ currentTab, onTabChange }) {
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
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => onTabChange('home')}
          className="font-serif text-2xl font-bold tracking-widest text-blue-900 hover:text-blue-800 transition-colors"
        >
          STYLE SPACE
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-2">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => onTabChange(t.id)}
              className={`px-5 py-2 text-base font-semibold rounded-full transition-all duration-200 ${
                currentTab === t.id
                  ? 'bg-blue-900 text-white shadow-md'
                  : 'text-blue-950 hover:text-black hover:bg-gray-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onTabChange('orders')}
            className="relative flex items-center gap-2 bg-gray-100 text-black px-5 py-2 rounded-full text-base font-semibold hover:text-black hover:bg-gray-200 border border-gray-300 transition-colors"
          >
            <ShoppingCart size={18} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden p-2 rounded-full text-black hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-3 px-4 shadow-lg">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => { onTabChange(t.id); setMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors mb-2 ${
                currentTab === t.id 
                  ? 'bg-blue-900 text-white' 
                  : 'text-blue-950 hover:text-black hover:bg-gray-100'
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
