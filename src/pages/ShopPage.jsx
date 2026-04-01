import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, Search } from 'lucide-react';

const CATS = ['All', 'Deity', 'Sacred', 'Nature', 'Templates'];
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(p => (
            <div key={p.id} className="group bg-white rounded-[2rem] border border-stone-light overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={p.img} 
                  alt={p.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {p.badge && (
                  <div className={`absolute top-4 left-4 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest z-10 ${p.badge === 'Sale' ? 'bg-red-500 text-white' : 'bg-blue-900 text-white'}`}>
                    {p.badge}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <div className="text-xs text-blue-900 font-bold uppercase tracking-[0.2em] mb-2">{p.group}</div>
                <h3 className="font-serif text-2xl text-blue-900 font-bold mb-3">{p.name}</h3>
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(p.rating) ? 'text-blue-900 fill-blue-900' : 'text-stone-200'} />
                  ))}
                  <span className="text-sm text-stone-400 ml-2 font-medium">({p.rev} reviews)</span>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-sm text-stone-400 line-through">₹{(p.price * 1.2).toFixed(0)}</span>
                    <span className="font-serif text-3xl font-bold text-blue-900">₹{p.price.toLocaleString('en-IN')}</span>
                  </div>
                  <button
                    onClick={() => handleAdd(p)}
                    className="flex items-center gap-3 bg-blue-900 text-white px-6 py-4 rounded-2xl text-sm font-bold hover:bg-blue-800 transition-all duration-300 shadow-lg shadow-blue-900/20 active:scale-95"
                  >
                    <ShoppingCart size={18} />
                    <span>Add to Cart</span>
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
