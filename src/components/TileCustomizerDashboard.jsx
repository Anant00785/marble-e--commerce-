import { useState, useRef } from 'react';
import { Upload, X, CheckCircle, ChevronDown, Check, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';


const SIZES = [
  { id: '2x2', label: '2x2 ft', ratio: 'aspect-square', basePrice: 399 },
  { id: '2x4', label: '2x4 ft', ratio: 'aspect-[1/2]', basePrice: 599 },
  { id: '4x2', label: '4x2 ft', ratio: 'aspect-[2/1]', basePrice: 599 },
  { id: '10x10', label: '10x10 ft', ratio: 'aspect-square', basePrice: 999 },
  { id: '8x6', label: '8x6 ft', ratio: 'aspect-[4/3]', basePrice: 799 },
  { id: '16x8', label: '16x8 ft', ratio: 'aspect-[2/1]', basePrice: 899 },
];

const TEMPLATES = [
  { id: 't0', name: 'Blank Template', img: null, category: 'Custom' },
  { id: 't1', name: 'Divine Radha Krishna', img: '/src/assets/tiles_stack.png', category: 'Deity' },
  { id: 't2', name: 'Golden Ganesha', img: '/src/assets/ganesha_marble.png', category: 'Deity' },
  { id: 't3', name: 'Goddess Durga', img: '/src/assets/durga_marble.png', category: 'Deity' },
  { id: 't5', name: 'Pure Black Template', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&q=80', category: 'Custom' },
  { id: 't6', name: 'Classic White', img: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=600&q=80', category: 'Custom' },
];

export default function TileCustomizerDashboard() {
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  
  const { addToCart } = useCart();
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
    }
  };

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
    }
  };

  const discountedPrice = selectedSize.basePrice;
  const originalPrice = discountedPrice * 1.25;

  const handleAddToCart = () => {
    setIsAddingToCart(true);
    setTimeout(() => {
      addToCart({
        name: uploadedImage ? 'Custom Design' : selectedTemplate.name,
        size: selectedSize.label,
        image: uploadedImage || selectedTemplate.img || 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80',
        price: discountedPrice
      });
      setIsAddingToCart(false);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 3000);
    }, 600);
  };

  return (
    <div className="pt-24 min-h-screen bg-stone-cream pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="text-center mb-12 animate-fade-up">
          <h1 className="font-serif text-4xl md:text-5xl text-blue-900 mb-4 font-bold">Design Your Style Space</h1>
          <p className="text-stone-muted max-w-2xl mx-auto">Customize premium marble tiles with your unique aesthetic. Choose a pre-made design or upload your own, select dimensions, and see a magical live preview.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          
          {/* LEFT: Live Preview Chamber */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 lg:p-10 shadow-sm border border-stone-light flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden group">
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-blue-900 flex items-center gap-2 z-10">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              LIVE PREVIEW
            </div>
            
            <div className={`shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] rounded-lg overflow-hidden border border-stone-light bg-stone-100 ${selectedSize.ratio} w-full max-w-[450px]`}>
              {(uploadedImage || selectedTemplate.img) ? (
                <img 
                  src={uploadedImage || selectedTemplate.img} 
                  alt="Tile Preview" 
                  className="w-full h-full object-cover transition-transform duration-1000 transform group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-stone-300">
                  <div className="w-20 h-20 border-4 border-dashed border-stone-200 rounded-2xl mb-4" />
                  <span className="text-sm font-bold uppercase tracking-widest">Awaiting Design</span>
                </div>
              )}
            </div>
            
            <div className="mt-8 bg-blue-50/50 backdrop-blur px-6 py-3 rounded-2xl text-sm font-bold text-blue-900 border border-blue-100 shadow-sm transition-all duration-300">
              Active Dimensions: {selectedSize.label}
            </div>
          </div>

          {/* RIGHT: Customization Dashboard */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            
            {/* 1. Size Selection */}
            <div className="bg-white p-6 rounded-3xl border border-stone-light shadow-sm">
              <h3 className="font-serif justify-between text-2xl text-blue-900 mb-4 flex items-center font-bold">
                1. Select Dimensions
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {SIZES.map(size => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`relative py-3 px-1 rounded-2xl border-2 transition-all duration-300 font-bold text-xs sm:text-sm ${
                      selectedSize.id === size.id 
                        ? 'border-blue-900 bg-blue-50 text-blue-900 shadow-md' 
                        : 'border-stone-light text-stone-muted hover:border-blue-900 hover:text-blue-900'
                    }`}
                  >
                    {selectedSize.id === size.id && <Check className="absolute top-2 right-2 w-4 h-4" />}
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Design Selection */}
            <div className="bg-white p-6 rounded-3xl border border-stone-light shadow-sm">
              <h3 className="font-serif text-2xl text-blue-900 mb-4 flex items-center justify-between font-bold">
                <span>2. Choose Design</span>
                {uploadedImage && (
                  <button 
                    onClick={() => setUploadedImage(null)}
                    className="text-sm font-sans flex items-center gap-1 text-red-500 hover:text-red-600 transition-colors"
                  >
                    <X size={14} /> Clear Upload
                  </button>
                )}
              </h3>
              
              <div 
                className={`mb-6 border-2 border-dashed rounded-2xl p-6 text-center transition-colors ${uploadedImage ? 'border-gold-DEFAULT bg-gold-DEFAULT/5 text-gold-dark' : 'border-stone-mid hover:border-gold-light hover:bg-stone-cream text-stone-muted'} cursor-pointer`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                <div className="flex flex-col items-center gap-3">
                  <div className={`p-3 rounded-full ${uploadedImage ? 'bg-gold-DEFAULT/20' : 'bg-stone-100'}`}>
                    {uploadedImage ? <CheckCircle size={24} className="text-gold-DEFAULT" /> : <Upload size={24} />}
                  </div>
                  {uploadedImage ? (
                    <span className="font-medium">Custom Image Uploaded (Click to change)</span>
                  ) : (
                    <>
                      <span className="font-medium text-blue-900">Upload your own design</span>
                      <span className="text-sm">Drag and drop or click to browse</span>
                    </>
                  )}
                </div>
              </div>

              {!uploadedImage && (
                <div className="mt-8">
                  <div className="text-sm uppercase tracking-widest text-stone-muted mb-4 font-bold">Or Pick a Template</div>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {TEMPLATES.map(template => (
                      <div 
                        key={template.id}
                        onClick={() => setSelectedTemplate(template)}
                        className={`group relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                          selectedTemplate.id === template.id && !uploadedImage
                            ? 'border-blue-900 ring-4 ring-blue-900/5 shadow-lg' 
                            : 'border-stone-light hover:border-blue-300'
                        }`}
                      >
                        <div className="aspect-square relative flex items-center justify-center bg-stone-100 p-1">
                          {template.img ? (
                            <img src={template.img} alt={template.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          ) : (
                            <div className="flex flex-col items-center gap-1 opacity-60">
                              <X size={20} className="text-stone-300" />
                              <span className="text-[10px] uppercase font-bold text-stone-400">None</span>
                            </div>
                          )}
                          <div className={`absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors ${selectedTemplate.id === template.id && !uploadedImage ? 'bg-black/0' : ''}`}></div>
                        </div>
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2">
                          <p className="text-white text-xs font-bold truncate tracking-wide">{template.name}</p>
                        </div>
                        {selectedTemplate.id === template.id && !uploadedImage && (
                          <div className="absolute top-2 right-2 bg-blue-900 text-white p-1 rounded-full shadow-lg border border-white/20">
                            <Check size={12} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Pricing & Order */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-stone-light relative overflow-hidden transition-colors">
              {/* Decorative element */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold-DEFAULT rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="text-stone-muted text-sm uppercase tracking-widest font-semibold mb-1">Total Calculation</div>
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-serif text-5xl font-medium text-black border-b-2 border-gold-DEFAULT pr-2">₹{discountedPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-stone-muted line-through text-lg">₹{originalPrice.toFixed(0)}</span>
                    <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-2 py-0.5 rounded text-xs font-bold uppercase">
                      20% OFF
                    </span>
                  </div>
                </div>

                <button 
                  onClick={handleAddToCart}
                  disabled={isAddingToCart || addedToCart}
                  className="bg-gradient-to-r from-gold-light to-gold-DEFAULT text-black px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-gold-DEFAULT/20 hover:text-black flex justify-center items-center gap-2 min-w-[200px]"
                >
                  {isAddingToCart ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
                      Adding...
                    </span>
                  ) : addedToCart ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle size={20} />
                      Added to Cart
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <ShoppingCart size={20} />
                      Add to Cart
                    </span>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* FEATURED: Templates synced with Shop */}
        <div className="mt-24 pt-16 border-t border-stone-light">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-blue-900 mb-3 font-bold">Featured Templates</h2>
            <p className="text-stone-muted max-w-xl mx-auto">Select a divinity or a custom base to begin your unique design quest.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEMPLATES.map((tmpl, i) => (
              <div key={tmpl.id} className="bg-white rounded-3xl p-6 border border-stone-light shadow-sm hover:shadow-xl transition-all duration-300 group animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 border border-stone-light">
                  <img src={tmpl.img} alt={tmpl.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-blue-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">{tmpl.category}</div>
                </div>
                <h3 className="font-serif text-2xl text-blue-900 font-bold leading-tight mb-4">{tmpl.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xl text-stone-900">₹{SIZES[0].basePrice}</span>
                  <button onClick={() => addToCart({ name: tmpl.name, size: SIZES[0].label, image: tmpl.img, price: SIZES[0].basePrice })} className="bg-blue-900 p-4 flex items-center justify-center rounded-2xl text-white hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20 active:scale-95">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
