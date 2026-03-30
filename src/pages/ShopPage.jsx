import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, Search } from 'lucide-react';

const CATS = ['All', 'Furniture', 'Marble', 'Tiles', 'Sofas', 'Chairs', 'Tables'];
const SHAPE_EMOJIS = { sofa: '🛋️', chair: '🪑', table: '🪵', marble: '🏛️', tiles: '⬡' };
const GROUP_BG = { furniture: 'from-amber-50 to-orange-50', marble: 'from-gray-50 to-slate-100', tiles: 'from-stone-50 to-stone-100' };

export default function ShopPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('relevance');
  const [toast, setToast] = useState('');
  const { addToCart } = useCart();

  const filtered = products
    .filter(p => {
      const q = filter.toLowerCase();
      if (q === 'all') return true;
      return p.cat === q || p.group === q;
    })
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating-desc') return b.rating - a.rating;
      return 0;
    });

  const handleAdd = (p) => {
    addToCart(p);
    setToast(`${p.name} added to cart!`);
    setTimeout(() => setToast(''), 2000);
  };

  return (
    <div className="pt-16 min-h-screen bg-stone-cream">
      <div className="max-w-7xl mx-auto section-padding">
        <h2 className="font-serif text-4xl md:text-5xl text-dark-DEFAULT mb-10">
          Our <span className="italic text-gradient-gold">Collection</span>
        </h2>

        {/* Filters row */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c === 'All' ? 'all' : c.toLowerCase())}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === (c === 'All' ? 'all' : c.toLowerCase())
                  ? 'bg-dark-DEFAULT text-white'
                  : 'bg-white text-stone-muted border border-stone-light hover:border-gold-DEFAULT hover:text-gold-DEFAULT'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Search + sort */}
        <div className="flex gap-3 mb-10">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-muted" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              type="search"
              placeholder="Search products…"
              className="w-full pl-10 pr-4 py-3 rounded-full border border-stone-light bg-white text-sm focus:outline-none focus:border-gold-DEFAULT transition-colors"
            />
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="px-4 py-3 rounded-full border border-stone-light bg-white text-sm text-dark-DEFAULT focus:outline-none focus:border-gold-DEFAULT cursor-pointer"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating-desc">Top Rated</option>
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(p => (
            <div key={p.id} className="group bg-white rounded-3xl border border-stone-light overflow-hidden card-hover shadow-sm">
              <div className={`relative bg-gradient-to-br ${GROUP_BG[p.group] || 'from-stone-cream to-stone-light'} aspect-square flex items-center justify-center`}>
                <span className="text-8xl group-hover:scale-110 transition-transform duration-500 select-none">
                  {SHAPE_EMOJIS[p.shape] || '📦'}
                </span>
                {p.badge && (
                  <div className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide ${p.badge === 'sale' ? 'bg-red-500 text-white' : 'bg-gold-DEFAULT text-white'}`}>
                    {p.badge}
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="text-xs text-stone-muted uppercase tracking-widest mb-1">{p.group}</div>
                <h3 className="font-serif text-xl text-dark-DEFAULT mb-2">{p.name}</h3>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={12} className={i < Math.floor(p.rating) ? 'text-gold-DEFAULT fill-gold-DEFAULT' : 'text-stone-light'} />
                  ))}
                  <span className="text-xs text-stone-muted ml-1">({p.rev})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-serif text-xl font-semibold text-dark-DEFAULT">₹{p.price.toLocaleString('en-IN')}</span>
                    {p.old && <span className="text-sm text-stone-muted line-through ml-2">₹{p.old.toLocaleString('en-IN')}</span>}
                  </div>
                  <button
                    onClick={() => handleAdd(p)}
                    className="flex items-center gap-2 bg-dark-DEFAULT text-white px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gold-DEFAULT transition-all duration-200"
                  >
                    <ShoppingCart size={14} /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-stone-muted">
            <div className="text-4xl mb-4">🔍</div>
            <div className="font-serif text-xl">No products found</div>
            <div className="text-sm mt-2">Try clearing your search or changing the filter</div>
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-dark-DEFAULT text-white px-6 py-3 rounded-full text-sm font-medium shadow-xl toast-enter z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
