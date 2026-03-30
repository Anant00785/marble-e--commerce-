import { useState, useRef } from 'react';
import { Upload, X, CheckCircle, ChevronDown, Check, ShoppingCart } from 'lucide-react';
import tilesStack from '../assets/tiles_stack.png';
import coffeeKitchen from '../assets/coffee_kitchen_tiles.png';
import buddhaMarble from '../assets/buddha_marble.png';
import durgaMarble from '../assets/durga_marble.png';
import ganeshaMarble from '../assets/ganesha_marble.png';

const SIZES = [
  { id: '2x2', label: '2x2 ft', ratio: 'aspect-square w-1/3', multiplier: 1 },
  { id: '2x4', label: '2x4 ft', ratio: 'transition-all aspect-[1/2] w-[25%]', multiplier: 2 },
  { id: '4x2', label: '4x2 ft', ratio: 'transition-all aspect-[2/1] w-2/3', multiplier: 2 },
  { id: '10x10', label: '10x10 ft', ratio: 'transition-all aspect-square w-full', multiplier: 25 },
];

const FINISHED_PRODUCTS = [
  { id: 'f1', name: 'Premium Texture Tile Set', img: tilesStack, price: 12000 },
  { id: 'f2', name: 'Coffee Theme Kitchen Tile', img: coffeeKitchen, price: 5500 },
  { id: 'f3', name: 'Golden Bodhi Buddha Relief', img: buddhaMarble, price: 25000 },
  { id: 'f4', name: 'Goddess Durga Ornate Mural', img: durgaMarble, price: 45000 },
  { id: 'f5', name: 'Lord Ganesha Jeweled Mural', img: ganeshaMarble, price: 42000 },
];

const TEMPLATES = [
  { id: 't1', name: 'Classic Carrara', img: 'https://images.unsplash.com/photo-1596414777322-9fd60eb4d7ec?q=80&w=600&auto=format&fit=crop', basePrice: 8000, discountPercent: 50 },
  { id: 't2', name: 'Onyx Elegance', img: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=600&auto=format&fit=crop', basePrice: 12000, discountPercent: 40 },
  { id: 't3', name: 'Royal Calacatta', img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=600&auto=format&fit=crop', basePrice: 15000, discountPercent: 45 },
  { id: 't4', name: 'Black Marquina', img: 'https://images.unsplash.com/photo-1634633276532-6dd860aa0a5c?q=80&w=600&auto=format&fit=crop', basePrice: 11000, discountPercent: 30 },
  { id: 't5', name: 'Verde Alpi', img: 'https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?q=80&w=600&auto=format&fit=crop', basePrice: 14000, discountPercent: 35 },
  { id: 't6', name: 'Emperador Dark', img: 'https://images.unsplash.com/photo-1629824647900-3162b7fe23f5?q=80&w=600&auto=format&fit=crop', basePrice: 9500, discountPercent: 20 },
];

export default function TileCustomizerDashboard() {
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  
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

  const currentMultiplier = selectedSize.multiplier;
  const originalPrice = selectedTemplate.basePrice * currentMultiplier;
  const discountedPrice = originalPrice * (1 - selectedTemplate.discountPercent / 100);

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    // Simulate backend processing
    setTimeout(() => {
      setIsPlacingOrder(false);
      setOrderComplete(true);
    }, 1500);
  };

  if (orderComplete) {
    return (
      <div className="pt-24 min-h-screen bg-stone-cream flex flex-col items-center justify-center p-4 animate-fade-in">
        <div className="bg-white p-10 rounded-3xl max-w-md w-full text-center shadow-lg border border-stone-light">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-serif text-dark-DEFAULT mb-2">Order Confirmed!</h2>
          <p className="text-stone-muted mb-6">Your custom tile order has been placed successfully. You will receive a confirmation email shortly.</p>
          <div className="bg-stone-cream p-4 rounded-xl mb-6 text-left">
            <p className="flex justify-between mb-2"><span className="text-dark-2 font-medium">Design:</span> <span className="text-stone-muted">{uploadedImage ? 'Custom Design' : selectedTemplate.name}</span></p>
            <p className="flex justify-between mb-2"><span className="text-dark-2 font-medium">Dimensions:</span> <span className="text-stone-muted">{selectedSize.label}</span></p>
            <p className="flex justify-between font-bold border-t border-stone-light pt-2 mt-2"><span className="text-dark-DEFAULT">Total Paid:</span> <span className="text-gold-DEFAULT">₹{discountedPrice.toLocaleString()}</span></p>
          </div>
          <button 
            onClick={() => setOrderComplete(false)}
            className="w-full bg-dark-DEFAULT text-white py-3 rounded-full hover:bg-gold-DEFAULT transition-colors font-medium"
          >
            Create Another Tile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-stone-cream pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="text-center mb-12 animate-fade-up">
          <h1 className="font-serif text-4xl md:text-5xl text-dark-DEFAULT mb-4">Design Your Masterpiece</h1>
          <p className="text-stone-muted max-w-2xl mx-auto">Customize premium marble tiles with your unique aesthetic. Choose a pre-made design or upload your own, select dimensions, and see a magical live preview.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          
          {/* LEFT: Live Preview Chamber */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 lg:p-10 shadow-sm border border-stone-light flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden group">
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-dark-2 flex items-center gap-2 z-10">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              LIVE PREVIEW
            </div>
            
            <div className={`shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-lg overflow-hidden border border-stone-light ${selectedSize.ratio} max-h-[450px]`}>
              <img 
                src={uploadedImage || selectedTemplate.img} 
                alt="Tile Preview" 
                className="w-full h-full object-cover transition-transform duration-1000 transform group-hover:scale-110"
              />
            </div>
            
            <div className="absolute bottom-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl text-sm font-medium text-stone-muted border border-stone-light shadow-sm">
              Current Size: {selectedSize.label}
            </div>
          </div>

          {/* RIGHT: Customization Dashboard */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            
            {/* 1. Size Selection */}
            <div className="bg-white p-6 rounded-3xl border border-stone-light shadow-sm">
              <h3 className="font-serif justify-between text-2xl text-dark-DEFAULT mb-4 flex items-center">
                1. Select Dimensions
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {SIZES.map(size => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`relative py-3 px-1 rounded-2xl border-2 transition-all duration-300 font-medium text-xs sm:text-sm ${
                      selectedSize.id === size.id 
                        ? 'border-dark-DEFAULT bg-dark-DEFAULT text-white shadow-md' 
                        : 'border-stone-light text-stone-muted hover:border-dark-DEFAULT hover:text-dark-2'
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
              <h3 className="font-serif text-2xl text-dark-DEFAULT mb-4 flex items-center justify-between">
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
                      <span className="font-medium text-dark-2">Upload your own design</span>
                      <span className="text-sm">Drag and drop or click to browse</span>
                    </>
                  )}
                </div>
              </div>

              {!uploadedImage && (
                <div>
                  <div className="text-sm uppercase tracking-widest text-stone-muted mb-3 font-semibold">Or Pick a Template</div>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {TEMPLATES.map(template => (
                      <div 
                        key={template.id}
                        onClick={() => setSelectedTemplate(template)}
                        className={`group relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                          selectedTemplate.id === template.id && !uploadedImage
                            ? 'border-gold-DEFAULT ring-2 ring-gold-DEFAULT/20' 
                            : 'border-transparent hover:border-gold-light'
                        }`}
                      >
                        <div className="aspect-square relative flex">
                          <img src={template.img} alt={template.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          <div className={`absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors ${selectedTemplate.id === template.id && !uploadedImage ? 'bg-black/0' : ''}`}></div>
                        </div>
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                          <p className="text-white text-xs font-medium truncate">{template.name}</p>
                        </div>
                        {selectedTemplate.id === template.id && !uploadedImage && (
                          <div className="absolute top-2 right-2 bg-gold-DEFAULT text-white p-1 rounded-full shadow-lg">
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
            <div className="bg-dark-DEFAULT text-white p-8 rounded-3xl shadow-xl border border-dark-2 relative overflow-hidden">
              {/* Decorative element */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold-DEFAULT rounded-full blur-[80px] opacity-30 pointer-events-none"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="text-stone-muted text-sm uppercase tracking-widest font-semibold mb-1">Total Calculation</div>
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-serif text-5xl font-medium text-gold-DEFAULT">₹{discountedPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-stone-mid line-through text-lg">₹{originalPrice.toLocaleString()}</span>
                    <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded text-xs font-bold uppercase">
                      {uploadedImage ? selectedTemplate.discountPercent : selectedTemplate.discountPercent}% OFF
                    </span>
                  </div>
                </div>

                <button 
                  onClick={handlePlaceOrder}
                  disabled={isPlacingOrder}
                  className="bg-gold-DEFAULT hover:bg-gold-light text-white px-8 py-4 rounded-2xl font-medium transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-gold-DEFAULT/30 flex justify-center items-center gap-2 min-w-[200px]"
                >
                  {isPlacingOrder ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      Processing...
                    </span>
                  ) : (
                    'Place Order'
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* FEATURED: Finished Products Pop Up Section per instructions */}
        <div className="mt-24 pt-16 border-t border-stone-light">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-dark-DEFAULT mb-3">Featured Finished Products</h2>
            <p className="text-stone-muted max-w-xl mx-auto">Explore our ready-to-ship masterpiece collections, beautifully crafted to elevate your spaces.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {FINISHED_PRODUCTS.map((prod, i) => (
              <div key={prod.id} className="bg-white rounded-3xl p-4 border border-stone-light shadow-sm hover:shadow-xl transition-all duration-300 group animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 border border-stone-light">
                  <img src={prod.img} alt={prod.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-2 left-2 bg-gold-DEFAULT text-white text-xs font-bold px-2 py-1 rounded-full">NEW</div>
                </div>
                <h3 className="font-serif text-lg text-dark-DEFAULT leading-tight mb-2 h-10">{prod.name}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-medium text-dark-2">₹{prod.price.toLocaleString()}</span>
                  <button className="bg-stone-cream p-2 flex items-center justify-center rounded-full text-dark-DEFAULT hover:bg-gold-DEFAULT hover:text-white transition-colors">
                    <ShoppingCart size={16} />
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
