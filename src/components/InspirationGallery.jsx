import bedroomImg from '../assets/gallery_bedroom.png';
import kitchenImg from '../assets/gallery_kitchen.png';
import diningImg from '../assets/gallery_dining.png';
import marbleImg from '../assets/marble_tiles_showcase.png';

const galleryItems = [
  { img: bedroomImg, label: 'Minimalist Bedroom', style: 'Scandinavian', span: 'row-span-2' },
  { img: kitchenImg, label: 'Modern Kitchen', style: 'Contemporary', span: '' },
  { img: diningImg, label: 'Open Dining', style: 'Modern', span: '' },
  { img: marbleImg, label: 'Marble Luxury Bath', style: 'Mediterranean', span: '' },
];

export default function InspirationGallery({ onTabChange }) {
  return (
    <section className="section-padding bg-stone-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="text-xs text-gold-DEFAULT font-medium tracking-widest uppercase mb-3">Get Inspired</div>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-DEFAULT">
              Design <span className="italic text-gradient-gold">Inspiration</span>
            </h2>
          </div>
          <button
            onClick={() => onTabChange('customizer')}
            className="hidden md:block text-sm font-medium text-dark-DEFAULT border border-dark-DEFAULT px-6 py-3 rounded-full hover:bg-stone-cream hover:text-black dark:hover:bg-dark-2 dark:hover:text-white transition-all"
          >
            Book a Designer
          </button>
        </div>

        {/* Masonry-inspired grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4" style={{ gridAutoRows: '220px' }}>
          {galleryItems.map((item, i) => (
            <div
              key={item.label}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer ${
                i === 0 ? 'row-span-2' : ''
              }`}
            >
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-DEFAULT/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="text-xs text-gold-light font-medium tracking-widest uppercase mb-1">{item.style}</div>
                <div className="font-serif text-white text-lg">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
