import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 'furniture',
    icon: '🪑',
    title: 'Furniture',
    desc: 'Handcrafted sofas, chairs, tables & more',
    count: '480+ items',
    gradient: 'from-amber-50 to-amber-100',
    accent: '#B8972A',
  },
  {
    id: 'marble',
    icon: '🏛️',
    title: 'Marble Tiles',
    desc: 'Premium Italian and Spanish marble',
    count: '120+ variants',
    gradient: 'from-gray-50 to-gray-100',
    accent: '#6B7280',
  },
  {
    id: 'decor',
    icon: '🌿',
    title: 'Home Decor',
    desc: 'Curated art, plants, lighting & accessories',
    count: '640+ pieces',
    gradient: 'from-emerald-50 to-emerald-100',
    accent: '#059669',
  },
  {
    id: 'customizer',
    icon: '✨',
    title: 'Custom Tile Design',
    desc: 'Design and preview your own majestic tiles',
    count: 'Unlimited',
    gradient: 'from-blue-50 to-blue-100',
    accent: '#2563EB',
  },
];

export default function CategoriesSection({ onTabChange }) {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs text-gold-DEFAULT font-medium tracking-widest uppercase mb-3">Browse By Category</div>
          <h2 className="font-serif text-4xl md:text-5xl text-dark-DEFAULT">
            Everything For Your <span className="italic text-gradient-gold">Dream Home</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => onTabChange(cat.id === 'customizer' ? 'customizer' : 'shop')}
              className={`group relative bg-gradient-to-br ${cat.gradient} rounded-3xl p-8 text-left card-hover overflow-hidden border border-white`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-5xl mb-5 block group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>

              <h3 className="font-serif text-2xl text-dark-DEFAULT mb-2">{cat.title}</h3>
              <p className="text-sm text-stone-muted mb-4 leading-relaxed">{cat.desc}</p>

              <div className="flex items-center justify-between">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/60 text-stone-muted">
                  {cat.count}
                </span>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: cat.accent }}
                >
                  <ArrowRight size={14} className="text-white" />
                </div>
              </div>

              {/* Decorative circle */}
              <div
                className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-10 transition-all duration-300 group-hover:opacity-20 group-hover:scale-110"
                style={{ backgroundColor: cat.accent }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
