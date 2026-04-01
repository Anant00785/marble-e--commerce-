import { ArrowRight, Sparkles, Wand2 } from 'lucide-react';

export default function HeroSection({ onTabChange }) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #1e3a8a 1px, transparent 0)', backgroundSize: '40px 40px' }}
      />

      {/* Blue accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-900 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-blue-50 px-5 py-2.5 rounded-full mb-8 shadow-sm">
              <Sparkles size={16} className="text-blue-900" />
              <span className="text-sm font-bold text-blue-900 tracking-widest uppercase">Style Space Customization</span>
            </div>

            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-[1.1] mb-8 text-blue-900 font-bold">
              Design Your <br />
              <span className="text-blue-700 italic">Own Style</span>
            </h1>

            <p className="text-stone-500 text-xl mb-12 max-w-lg leading-relaxed font-medium">
              Customize and order your own unique products. From divine murals to minimalist structures, bring your unique vision to life with artisan perfection.
            </p>

            <div className="flex flex-wrap gap-6 text-lg">
              <button
                onClick={() => onTabChange('shop')}
                className="group flex items-center gap-4 bg-blue-900 text-white px-10 py-5 rounded-2xl font-bold transition-all duration-500 hover:bg-blue-800 hover:scale-[1.05] hover:shadow-2xl shadow-blue-900/30"
              >
                Explore Shop
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <button
                onClick={() => onTabChange('customizer')}
                className="group flex items-center gap-4 border-2 border-blue-900 text-blue-900 px-10 py-5 rounded-2xl font-bold transition-all duration-500 hover:bg-blue-50 hover:scale-[1.05]"
              >
                <Wand2 size={20} />
                Start Creating
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-12 mt-16 pt-12 border-t border-stone-100">
              {[
                { num: '500+', label: 'Templates' },
                { num: '4.9★', label: 'Rating' },
                { num: 'Worldwide', label: 'Shipping' },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-serif text-3xl font-bold text-blue-900">{s.num}</div>
                  <div className="text-xs text-stone-400 mt-2 font-bold tracking-widest uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Hero Image */}
          <div className="relative animate-fade-in group">
            <div className="relative rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(30,58,138,0.25)] aspect-[4/5] border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1600607686527-6fb886090705?w=1200&q=80"
                alt="Divine Marble Custom Design"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Premium Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-6 -right-6 bg-white text-blue-900 rounded-[2rem] p-6 shadow-2xl animate-float border border-blue-50">
              <div className="text-xs font-bold opacity-60 uppercase tracking-tighter mb-1">Starts at</div>
              <div className="text-3xl font-serif font-bold">₹299</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
