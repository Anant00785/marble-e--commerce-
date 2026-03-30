import marbleImg from '../assets/marble_tiles_showcase.png';

const tiles = [
  { name: 'Carrara White', origin: 'Italy', finish: 'Polished', price: '₹8,500/slab', bg: 'bg-gray-100', veins: true, light: true },
  { name: 'Black Marquina', origin: 'Spain', finish: 'Glossy', price: '₹9,800/slab', bg: 'bg-gray-900', veins: true, light: false },
  { name: 'Calacatta Gold', origin: 'Italy', finish: 'Polished', price: '₹12,500/slab', bg: 'bg-stone-100', veins: true, light: true },
  { name: 'Verde Alpi', origin: 'Italy', finish: 'Satin', price: '₹11,000/slab', bg: 'bg-emerald-800', veins: false, light: false },
  { name: 'Emperador Brown', origin: 'Spain', finish: 'Honed', price: '₹7,200/slab', bg: 'bg-amber-900', veins: false, light: false },
  { name: 'Arabescato', origin: 'Italy', finish: 'Polished', price: '₹10,200/slab', bg: 'bg-slate-100', veins: true, light: true },
];

function TileCard({ tile }) {
  return (
    <div className={`group relative ${tile.bg} rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer card-hover border border-white/20`}>
      {/* Faux marble texture via CSS */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: tile.veins
          ? 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.15) 20px, rgba(255,255,255,0.15) 21px)'
          : 'none',
      }} />

      {/* Info overlay */}
      <div className={`absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t ${tile.light ? 'from-black/50' : 'from-black/70'} to-transparent`}>
        <div className={`text-xs font-medium tracking-widest uppercase mb-1 ${tile.light ? 'text-white/70' : 'text-white/60'}`}>
          {tile.origin} · {tile.finish}
        </div>
        <div className="font-serif text-lg text-white leading-tight">{tile.name}</div>
        <div className="text-gold-light text-sm font-medium mt-1">{tile.price}</div>
        <button className="mt-3 bg-white/10 backdrop-blur-sm text-white text-xs py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gold-DEFAULT">
          View Details
        </button>
      </div>
    </div>
  );
}

export default function MarbleTilesShowcase({ onTabChange }) {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <div className="text-xs text-gold-DEFAULT font-medium tracking-widest uppercase mb-3">Premium Collection</div>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-DEFAULT mb-6">
              Marble & Tile<br />
              <span className="italic text-gradient-gold">Masterpieces</span>
            </h2>
            <p className="text-stone-muted text-lg leading-relaxed mb-8">
              Sourced from the finest quarries in Italy, Spain and India — 
              our marble and tile collection transforms any space into a 
              work of art. Polished, honed, or satin finish available.
            </p>
            <div className="flex gap-6 mb-8">
              {[['30+', 'Varieties'], ['6', 'Countries'], ['500+', 'Projects']].map(([n, l]) => (
                <div key={l}>
                  <div className="font-serif text-2xl text-dark-DEFAULT font-semibold">{n}</div>
                  <div className="text-xs text-stone-muted uppercase tracking-widest mt-1">{l}</div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onTabChange('shop')}
              className="bg-dark-DEFAULT text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-gold-DEFAULT transition-all duration-300 hover:scale-105"
            >
              Browse All Tiles
            </button>
          </div>

          {/* Main showcase image */}
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
            <img src={marbleImg} alt="Marble tiles showcase" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-dark-DEFAULT/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-4">
              <div className="text-white text-sm font-medium">Luxury Marble Flooring</div>
              <div className="text-white/70 text-xs mt-0.5">Carrara White · Polished Finish</div>
            </div>
          </div>
        </div>

        {/* Tile catalog grid */}
        <h3 className="font-serif text-2xl text-dark-DEFAULT mb-8">Our Marble Catalog</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {tiles.map(tile => (
            <TileCard key={tile.name} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
