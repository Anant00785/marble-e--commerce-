import { ArrowRight, Sparkles } from 'lucide-react';
import heroImg from '../assets/hero_living_room.png';

export default function HeroSection({ onTabChange }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #1A1916 1px, transparent 0)', backgroundSize: '40px 40px' }}
      />

      {/* Gold accent bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-DEFAULT to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-stone-cream px-4 py-2 rounded-full mb-6">
              <Sparkles size={14} className="text-gold-DEFAULT" />
              <span className="text-xs font-medium text-stone-muted tracking-widest uppercase">Premium Home Interiors</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-none mb-6 text-dark-DEFAULT">
              Design Your<br />
              <span className="text-gradient-gold italic">Dream Home</span><br />
              <span className="text-4xl md:text-5xl lg:text-6xl font-light">With Elegance</span>
            </h1>

            <p className="text-stone-muted text-lg mb-10 max-w-md leading-relaxed">
              Explore premium marble, handcrafted furniture and home décor. 
              Bring your vision to life with our expert interior services.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onTabChange('shop')}
                className="group flex items-center gap-3 bg-dark-DEFAULT text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-dark-2 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Explore Furniture
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onTabChange('customizer')}
                className="group flex items-center gap-3 border-2 border-gold-DEFAULT text-gold-DEFAULT px-8 py-4 rounded-full font-medium text-sm hover:bg-gold-DEFAULT hover:text-white transition-all duration-300 hover:scale-105"
              >
                Customize Tiles
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-14 pt-10 border-t border-stone-light">
              {[
                { num: '2,400+', label: 'Products' },
                { num: '12k+', label: 'Happy Clients' },
                { num: '4.9★', label: 'Avg Rating' },
                { num: '340+', label: 'Contractors' },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-serif text-2xl font-semibold text-dark-DEFAULT">{s.num}</div>
                  <div className="text-xs text-stone-muted mt-1 tracking-wide uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — hero image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src={heroImg}
                alt="Premium modern living room"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-DEFAULT/40 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-gold-DEFAULT text-white rounded-2xl p-4 shadow-xl animate-float">
              <div className="text-xs font-medium opacity-80">Free Delivery</div>
              <div className="text-lg font-serif">₹50k+</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
