import { useState } from 'react';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const SHAPE_EMOJIS = { sofa: '🛋️', chair: '🪑', table: '🪵', marble: '🏛️', tiles: '⬡' };
const GROUP_COLORS = {
  furniture: 'from-amber-50 to-orange-50',
  marble: 'from-gray-50 to-slate-100',
  tiles: 'from-stone-50 to-stone-100',
};

function ProductCard({ product, onAddCart, onView3D }) {
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    onAddCart(product);
    setAdding(true);
    setTimeout(() => setAdding(false), 1500);
  };

  return (
    <div className="group bg-white rounded-3xl border border-stone-light overflow-hidden card-hover shadow-sm">
      {/* Image / 3D preview area */}
      <div className={`relative bg-gradient-to-br ${GROUP_COLORS[product.group] || 'from-stone-cream to-stone-light'} aspect-square flex items-center justify-center`}>
        <span className="text-8xl group-hover:scale-110 transition-transform duration-500 select-none">
          {SHAPE_EMOJIS[product.shape] || '📦'}
        </span>

        {/* Badges */}
        {product.badge && (
          <div className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide ${
            product.badge === 'sale' ? 'bg-red-500 text-white' : 'bg-gold-DEFAULT text-white'
          }`}>
            {product.badge}
          </div>
        )}

        {/* 3D View button */}
        <button
          onClick={() => onView3D(product)}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-dark-DEFAULT text-xs px-3 py-1.5 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-gold-DEFAULT hover:text-black dark:hover:text-white flex items-center gap-1.5"
        >
          <Eye size={12} /> 3D View
        </button>

        {/* Color swatches */}
        <div className="absolute bottom-3 left-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {product.colors.map((c, i) => (
            <div key={i} className="w-4 h-4 rounded-full border-2 border-white shadow-sm" style={{ background: c }} />
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="text-xs text-stone-muted uppercase tracking-widest mb-1 font-medium">{product.group}</div>
        <h3 className="font-serif text-xl text-dark-DEFAULT mb-2 leading-tight">{product.name}</h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              size={12}
              className={i < Math.floor(product.rating) ? 'text-gold-DEFAULT fill-gold-DEFAULT' : 'text-stone-light'}
            />
          ))}
          <span className="text-xs text-stone-muted ml-1">({product.rev})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-serif text-xl font-semibold text-dark-DEFAULT">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.old && (
              <span className="text-sm text-stone-muted line-through ml-2">
                ₹{product.old.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              adding
                ? 'bg-green-500 text-white scale-95'
                : 'bg-dark-DEFAULT text-white hover:bg-gold-DEFAULT hover:scale-105'
            }`}
          >
            <ShoppingCart size={14} />
            {adding ? 'Added!' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts({ onTabChange }) {
  const { addToCart } = useCart();
  const [toast, setToast] = useState('');

  const handleAdd = (product) => {
    addToCart(product);
    setToast(`${product.name} added to cart!`);
    setTimeout(() => setToast(''), 2500);
  };

  const handleView3D = (product) => {
    // scroll to 3D viewer section or open modal
    setToast(`Opening 3D view for ${product.name}`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <section className="section-padding bg-stone-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="text-xs text-gold-DEFAULT font-medium tracking-widest uppercase mb-3">Curated Selection</div>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-DEFAULT">
              Featured <span className="italic text-gradient-gold">Products</span>
            </h2>
          </div>
          <button
            onClick={() => onTabChange('shop')}
            className="hidden md:flex items-center gap-2 text-sm font-medium text-dark-DEFAULT border border-dark-DEFAULT px-6 py-3 rounded-full hover:bg-stone-cream hover:text-black dark:hover:bg-dark-2 dark:hover:text-white transition-all duration-200"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAddCart={handleAdd}
              onView3D={handleView3D}
            />
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <button
            onClick={() => onTabChange('shop')}
            className="border border-dark-DEFAULT px-8 py-3 rounded-full text-sm font-medium hover:bg-stone-cream hover:text-black dark:hover:bg-dark-2 dark:hover:text-white transition-all"
          >
            View All Products
          </button>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-dark-DEFAULT text-white px-6 py-3 rounded-full text-sm font-medium shadow-xl toast-enter z-50">
          {toast}
        </div>
      )}
    </section>
  );
}
