export const products = [
  { id:1, name:'Oslo Sofa', cat:'sofa', group:'furniture', price:42999, old:52999, rating:4.8, rev:124, badge:'sale', desc:'Three-seater sofa with premium walnut frame and high-density foam cushions.', mat:'Walnut Wood', dim:'220×85×90 cm', wt:'65 kg', colors:['#7C5C3B','#4A4A4A','#8B7355'], shape:'sofa' },
  { id:2, name:'Zen Armchair', cat:'chair', group:'furniture', price:18500, old:null, rating:4.6, rev:87, badge:'new', desc:'Minimal Japanese-inspired armchair crafted from solid teak.', mat:'Teak Wood', dim:'80×75×85 cm', wt:'22 kg', colors:['#5C4A2A','#8B7355','#D4C4A8'], shape:'chair' },
  { id:3, name:'Atlas Coffee Table', cat:'table', group:'furniture', price:12999, old:15999, rating:4.9, rev:203, badge:'sale', desc:'Live-edge mango wood top with industrial iron legs.', mat:'Mango + Iron', dim:'120×60×45 cm', wt:'28 kg', colors:['#8B7355','#4A3728'], shape:'table' },
  { id:4, name:'Carrara Marble Slab', cat:'marble', group:'marble', price:8500, old:11000, rating:4.9, rev:340, badge:'sale', desc:'Premium Italian Carrara white marble. Ideal for countertops and flooring.', mat:'Natural Marble', dim:'120×60 cm per slab', wt:'38 kg', colors:['#E8E8E8','#D4D0CA','#C4B9A8'], shape:'marble' },
  { id:5, name:'Black Marquina', cat:'marble', group:'marble', price:9800, old:null, rating:4.7, rev:156, badge:'new', desc:'Dramatic black marble with golden veining. Perfect for feature walls.', mat:'Natural Marble', dim:'120×60 cm per slab', wt:'40 kg', colors:['#2C2C2A','#3D3530','#4A4440'], shape:'marble' },
  { id:6, name:'Hexagon Tile Set', cat:'tiles', group:'tiles', price:3200, old:4000, rating:4.5, rev:289, badge:'sale', desc:'Modern hexagonal ceramic tiles. Box covers 1 sqm.', mat:'Ceramic', dim:'25×22 cm per tile', wt:'12 kg/box', colors:['#F5F0E8','#D4C8B4','#8B7D6B'], shape:'tiles' },
  { id:7, name:'Terrazzo Floor Tile', cat:'tiles', group:'tiles', price:2800, old:null, rating:4.6, rev:198, badge:'new', desc:'Classic terrazzo pattern. Slip-resistant commercial grade.', mat:'Terrazzo', dim:'60×60 cm', wt:'15 kg/sqm', colors:['#F0EBE0','#D8D0C4','#BFB4A4'], shape:'tiles' },
  { id:8, name:'Pebble Dining Chair', cat:'chair', group:'furniture', price:8999, old:null, rating:4.7, rev:298, badge:null, desc:'Ergonomic dining chair with woven cane back. Set of 2.', mat:'Oak + Cane', dim:'50×55×85 cm', wt:'8 kg', colors:['#8B7355','#5C4A2A'], shape:'chair' },
];

export const marbleTiles = [
  { id:1, name:'Carrara White', origin:'Italy', finish:'Polished', price:'₹8,500/slab', gradient:'from-gray-100 to-gray-200', veining:'#9CA3AF' },
  { id:2, name:'Black Marquina', origin:'Spain', finish:'Glossy', price:'₹9,800/slab', gradient:'from-gray-800 to-gray-900', veining:'#B8972A' },
  { id:3, name:'Emperador Brown', origin:'Spain', finish:'Honed', price:'₹7,200/slab', gradient:'from-amber-800 to-amber-900', veining:'#D4AF4A' },
  { id:4, name:'Calacatta Gold', origin:'Italy', finish:'Polished', price:'₹12,500/slab', gradient:'from-stone-50 to-stone-100', veining:'#B8972A' },
  { id:5, name:'Verde Alpi', origin:'Italy', finish:'Satin', price:'₹11,000/slab', gradient:'from-emerald-700 to-emerald-900', veining:'#6EE7B7' },
  { id:6, name:'Arabescato', origin:'Italy', finish:'Polished', price:'₹10,200/slab', gradient:'from-gray-50 to-gray-100', veining:'#6B7280' },
];

export const services = [
  { icon:'🔧', name:'Plumber', count:'48 available', type:'plumbing' },
  { icon:'⚡', name:'Electrician', count:'62 available', type:'electrical' },
  { icon:'🏗', name:'Interior Contractor', count:'35 available', type:'interior' },
  { icon:'🪟', name:'Carpenter', count:'41 available', type:'carpentry' },
  { icon:'🎨', name:'Painter', count:'29 available', type:'painting' },
  { icon:'❄️', name:'AC Technician', count:'53 available', type:'hvac' },
];

export const contractors = [
  { name:'Ramesh Kumar', type:'Interior Contractor', rating:4.9, jobs:340, init:'RK', avail:true },
  { name:'Suresh Electricals', type:'Electrician', rating:4.8, jobs:520, init:'SE', avail:true },
  { name:'Ajay Plumbing Co.', type:'Plumber', rating:4.7, jobs:290, init:'AP', avail:false },
  { name:'Priya Interiors', type:'Interior Designer', rating:5.0, jobs:178, init:'PI', avail:true },
  { name:'Vikram Tiles', type:'Tile Contractor', rating:4.8, jobs:410, init:'VT', avail:true },
  { name:'Meena Painters', type:'Painter', rating:4.6, jobs:230, init:'MP', avail:true },
];

export const interiorServices = [
  {
    icon: '🏠',
    title: 'Room Design',
    desc: 'Full room design including layout planning, furniture selection, color palette and décor for any room in your home.',
    features: ['3D Room Visualization', 'Mood Board Creation', 'Furniture Layout Plan'],
    price: 'Starting ₹15,000',
  },
  {
    icon: '🛋️',
    title: 'Furniture Setup',
    desc: 'Expert assembly and placement of your new furniture with precision and care, including wall mounting and alignment.',
    features: ['Professional Assembly', 'Damage-Free Install', 'Same-Day Service'],
    price: 'Starting ₹2,500',
  },
  {
    icon: '✨',
    title: 'Home Decoration',
    desc: 'Transform your space with curated décor, art, plants, lighting and accessories chosen by our design experts.',
    features: ['Curated Decor Selection', 'Art & Lighting Styling', 'Final Styling Walk-through'],
    price: 'Starting ₹8,000',
  },
];
