const GOLD = 0xB8972A, DARK = 0x1A1916;
let cartCount = 0, cartItems = [], modalRenderer = null, modalMesh = null, isModalAnim = false;
let isDrag = false, lastX = 0, lastY = 0, rotY = 0.3, rotX = 0.1;
let miniScenes = {};
let currentModalProduct = null;

const products = [
  {id:1,name:"Oslo Sofa",cat:"sofa",group:"furniture",price:42999,old:52999,rating:4.8,rev:124,badge:"sale",desc:"Three-seater sofa with premium walnut frame and high-density foam cushions.",mat:"Walnut Wood",dim:"220×85×90 cm",wt:"65 kg",colors:["#7C5C3B","#4A4A4A","#8B7355"],shape:"sofa"},
  {id:2,name:"Zen Armchair",cat:"chair",group:"furniture",price:18500,old:null,rating:4.6,rev:87,badge:"new",desc:"Minimal Japanese-inspired armchair crafted from solid teak.",mat:"Teak Wood",dim:"80×75×85 cm",wt:"22 kg",colors:["#5C4A2A","#8B7355","#D4C4A8"],shape:"chair"},
  {id:3,name:"Atlas Coffee Table",cat:"table",group:"furniture",price:12999,old:15999,rating:4.9,rev:203,badge:"sale",desc:"Live-edge mango wood top with industrial iron legs.",mat:"Mango + Iron",dim:"120×60×45 cm",wt:"28 kg",colors:["#8B7355","#4A3728"],shape:"table"},
  {id:4,name:"Carrara Marble Slab",cat:"marble",group:"marble",price:8500,old:11000,rating:4.9,rev:340,badge:"sale",desc:"Premium Italian Carrara white marble. Ideal for countertops and flooring.",mat:"Natural Marble",dim:"120×60 cm per slab",wt:"38 kg",colors:["#E8E8E8","#D4D0CA","#C4B9A8"],shape:"marble"},
  {id:5,name:"Black Marquina",cat:"marble",group:"marble",price:9800,old:null,rating:4.7,rev:156,badge:"new",desc:"Dramatic black marble with golden veining. Perfect for feature walls.",mat:"Natural Marble",dim:"120×60 cm per slab",wt:"40 kg",colors:["#2C2C2A","#3D3530","#4A4440"],shape:"marble"},
  {id:6,name:"Hexagon Tile Set",cat:"tiles",group:"tiles",price:3200,old:4000,rating:4.5,rev:289,badge:"sale",desc:"Modern hexagonal ceramic tiles. Box covers 1 sqm.",mat:"Ceramic",dim:"25×22 cm per tile",wt:"12 kg/box",colors:["#F5F0E8","#D4C8B4","#8B7D6B"],shape:"tiles"},
  {id:7,name:"Terrazzo Floor Tile",cat:"tiles",group:"tiles",price:2800,old:null,rating:4.6,rev:198,badge:"new",desc:"Classic terrazzo pattern. Slip-resistant commercial grade.",mat:"Terrazzo",dim:"60×60 cm",wt:"15 kg/sqm",colors:["#F0EBE0","#D8D0C4","#BFB4A4"],shape:"tiles"},
  {id:8,name:"Pebble Dining Chair",cat:"chair",group:"furniture",price:8999,old:null,rating:4.7,rev:298,badge:null,desc:"Ergonomic dining chair with woven cane back. Set of 2.",mat:"Oak + Cane",dim:"50×55×85 cm",wt:"8 kg",colors:["#8B7355","#5C4A2A"],shape:"chair"},
];

const services = [
  {icon:"🔧",name:"Plumber",count:"48 available",type:"plumbing"},
  {icon:"⚡",name:"Electrician",count:"62 available",type:"electrical"},
  {icon:"🏗",name:"Interior Contractor",count:"35 available",type:"interior"},
  {icon:"🪟",name:"Carpenter",count:"41 available",type:"carpentry"},
  {icon:"🎨",name:"Painter",count:"29 available",type:"painting"},
  {icon:"❄",name:"AC Technician",count:"53 available",type:"hvac"},
];

const contractors = [
  {name:"Ramesh Kumar",type:"Interior Contractor",rating:4.9,jobs:340,init:"RK",avail:true},
  {name:"Suresh Electricals",type:"Electrician",rating:4.8,jobs:520,init:"SE",avail:true},
  {name:"Ajay Plumbing Co.",type:"Plumber",rating:4.7,jobs:290,init:"AP",avail:false},
  {name:"Priya Interiors",type:"Interior Designer",rating:5.0,jobs:178,init:"PI",avail:true},
  {name:"Vikram Tiles",type:"Tile Contractor",rating:4.8,jobs:410,init:"VT",avail:true},
  {name:"Meena Painters",type:"Painter",rating:4.6,jobs:230,init:"MP",avail:true},
];

// ─── Tab Switching ───────────────────────────────────────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('page-' + tab).classList.add('active');
  const btn = document.getElementById('ntab-' + tab);
  if (btn) btn.classList.add('active');
  if (tab === 'shop') renderProducts('all');
  if (tab === 'services') renderServices();
  if (tab === 'orders') renderOrders();
}

function setUserType(t) {
  document.getElementById('btn-b2c').classList.toggle('active', t === 'b2c');
  document.getElementById('btn-b2b').classList.toggle('active', t === 'b2b');
  showToast(t === 'b2b' ? 'Dealer/B2B mode: bulk pricing unlocked!' : 'Customer mode active');
}

function setFilter(cat, btn) {
  if (btn) {
    document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderProducts(cat);
}

// ─── 3D Mesh Builder ─────────────────────────────────────────────────────────
function makeFurnitureMesh(shape, colorHex) {
  const c = parseInt(colorHex.replace('#', ''), 16);
  const mat = new THREE.MeshPhongMaterial({color: c, shininess: 25});
  const dark = new THREE.MeshPhongMaterial({color: Math.max(0, c - 0x222222), shininess: 10});
  const g = new THREE.Group();
  if (shape === 'sofa') {
    g.add(obj(new THREE.BoxGeometry(3, .5, 1.2), mat, 0, .25, 0));
    g.add(obj(new THREE.BoxGeometry(3, 1, .25), mat, 0, 1.1, -.48));
    g.add(obj(new THREE.BoxGeometry(.25, .7, 1.2), mat, -1.375, .85, 0));
    g.add(obj(new THREE.BoxGeometry(.25, .7, 1.2), mat, 1.375, .85, 0));
    [[-1.2, -.45], [-1.2, .45], [1.2, -.45], [1.2, .45]].forEach(([x, z]) => g.add(obj(new THREE.BoxGeometry(.1, .3, .1), dark, x, 0, z)));
    [-.95, .05, 1.05].forEach(x => g.add(obj(new THREE.BoxGeometry(.9, .22, 1), new THREE.MeshPhongMaterial({color: Math.min(0xFFFFFF, c + 0x111111), shininess: 15}), x, .63, .05)));
  } else if (shape === 'chair') {
    g.add(obj(new THREE.BoxGeometry(1, .12, 1), mat, 0, .88, 0));
    g.add(obj(new THREE.BoxGeometry(1, 1.1, .1), mat, 0, 1.5, -.45));
    [-.42, .42].forEach(x => [-.42, .42].forEach(z => g.add(obj(new THREE.BoxGeometry(.08, .9, .08), dark, x, .45, z))));
    g.add(obj(new THREE.BoxGeometry(.08, .6, .08), mat, -.5, 1.2, -.2));
    g.add(obj(new THREE.BoxGeometry(.08, .6, .08), mat, .5, 1.2, -.2));
    g.add(obj(new THREE.BoxGeometry(.08, .08, .6), mat, -.5, 1.5, .1));
    g.add(obj(new THREE.BoxGeometry(.08, .08, .6), mat, .5, 1.5, .1));
  } else if (shape === 'table') {
    g.add(obj(new THREE.BoxGeometry(2.5, .12, 1.2), mat, 0, .8, 0));
    [[-1.1, -.5], [-1.1, .5], [1.1, -.5], [1.1, .5]].forEach(([x, z]) => g.add(obj(new THREE.BoxGeometry(.1, .8, .1), dark, x, .4, z)));
  } else if (shape === 'marble') {
    g.add(obj(new THREE.BoxGeometry(2, .05, 1.2), mat, 0, .025, 0));
    const vein = new THREE.MeshPhongMaterial({color: 0xD0D0D0, shininess: 60, transparent: true, opacity: .3});
    g.add(obj(new THREE.BoxGeometry(.05, .06, 1.2), vein, -.4, .025, 0));
    g.add(obj(new THREE.BoxGeometry(.05, .06, 1.2), vein, .2, .025, 0));
    g.add(obj(new THREE.BoxGeometry(.05, .06, 1.2), vein, .7, .025, 0));
  } else if (shape === 'tiles') {
    const tileC = parseInt(colorHex.replace('#', ''), 16);
    for (let r = -1; r <= 1; r++) for (let cc = -1; cc <= 1; cc++) {
      const tm = new THREE.MeshPhongMaterial({color: tileC, shininess: 80});
      g.add(obj(new THREE.BoxGeometry(.55, .03, .55), tm, r * .58, 0, cc * .58));
    }
  }
  return g;
}

function obj(geo, mat, x, y, z) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
}

// ─── Mini 3D Card Previews ───────────────────────────────────────────────────
function initMini(id, shape, color) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const w = canvas.offsetWidth || 280, h = canvas.offsetHeight || 200;
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
  renderer.setSize(w, h);
  renderer.setClearColor(0xF5F2EC, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, w / h, .1, 100);
  camera.position.set(3, 2.5, 4);
  camera.lookAt(0, .5, 0);
  scene.add(new THREE.AmbientLight(0xFFF5E0, .7));
  const dl = new THREE.DirectionalLight(0xFFFFFF, .8);
  dl.position.set(4, 6, 4);
  scene.add(dl);
  const mesh = makeFurnitureMesh(shape, color);
  scene.add(mesh);
  let raf;
  function loop() { raf = requestAnimationFrame(loop); mesh.rotation.y += .007; renderer.render(scene, camera); }
  loop();
  miniScenes[id] = {renderer, raf};
}

// ─── Product Grid ────────────────────────────────────────────────────────────
function renderProducts(filter) {
  const grid = document.getElementById('pgrid');
  grid.innerHTML = '';
  Object.values(miniScenes).forEach(s => cancelAnimationFrame(s.raf));
  miniScenes = {};
  const list = filter === 'all' ? products : products.filter(p => p.cat === filter || p.group === filter);
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'pcard';
    const bg = p.group === 'marble' ? '#E8E4DC' : p.group === 'tiles' ? '#EDE8DC' : '#F5F0E8';
    div.innerHTML = `
      <div class="pcard-img" style="background:${bg}">
        <canvas class="pcard-canvas" id="c${p.id}" width="280" height="200"></canvas>
        ${p.badge ? `<span class="pcard-badge badge-${p.badge}">${p.badge}</span>` : ''}
        <button class="pcard-3d" onclick="openModal(${p.id})">◻ 3D View</button>
      </div>
      <div class="pcard-body">
        <div class="pcard-cat">${p.group} · ${p.cat}</div>
        <div class="pcard-name">${p.name}</div>
        <div class="pcard-stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))} <span style="color:var(--muted);font-size:.75rem">(${p.rev})</span></div>
        <div class="pcard-foot">
          <div><span class="pcard-price">₹${p.price.toLocaleString('en-IN')}</span>${p.old ? `<span class="pcard-old">₹${p.old.toLocaleString('en-IN')}</span>` : ''}</div>
          <button class="add-btn" onclick="addCart(${p.id})">+</button>
        </div>
      </div>`;
    grid.appendChild(div);
    setTimeout(() => initMini(`c${p.id}`, p.shape, p.colors[0]), 80);
  });
}

// ─── Product Modal ───────────────────────────────────────────────────────────
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentModalProduct = p;
  document.getElementById('modal3d').classList.add('open');
  document.getElementById('minfo').innerHTML = `
    <div class="modal-cat">${p.group}</div>
    <div class="modal-name">${p.name}</div>
    <div class="modal-rating">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))} ${p.rating} (${p.rev} reviews)</div>
    <div class="modal-price">₹${p.price.toLocaleString('en-IN')} ${p.old ? `<span style="font-size:1rem;color:#6B6560;text-decoration:line-through">₹${p.old.toLocaleString('en-IN')}</span>` : ''}</div>
    <div class="modal-desc">${p.desc}</div>
    <div class="spec-table">
      <div class="spec-row"><span class="spec-k">Material</span><span class="spec-v">${p.mat}</span></div>
      <div class="spec-row"><span class="spec-k">Dimensions</span><span class="spec-v">${p.dim}</span></div>
      <div class="spec-row"><span class="spec-k">Weight</span><span class="spec-v">${p.wt}</span></div>
      <div class="spec-row"><span class="spec-k">Delivery</span><span class="spec-v">5–7 working days</span></div>
    </div>
    <div style="font-size:.7rem;color:var(--gold);text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;">Color / Finish</div>
    <div class="color-row">${p.colors.map((c, i) => `<div class="cdot ${i === 0 ? 'sel' : ''}" style="background:${c}" onclick="changeColor(this,'${p.shape}','${c}')"></div>`).join('')}</div>
    <button class="modal-add" onclick="addCart(${p.id});closeModal()">Add to Cart</button>`;
  setupModal(p.shape, p.colors[0]);
}

function setupModal(shape, color) {
  if (modalRenderer) modalRenderer.dispose();
  const canvas = document.getElementById('mcvs');
  const w = canvas.offsetWidth || 420, h = Math.max(canvas.offsetHeight, 420);
  modalRenderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
  modalRenderer.setSize(w, h);
  modalRenderer.setClearColor(0x0A0908, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, w / h, .1, 100);
  camera.position.set(4, 3, 5);
  camera.lookAt(0, .8, 0);
  scene.add(new THREE.AmbientLight(0xFFF5E0, .5));
  const dl = new THREE.DirectionalLight(0xFFFFFF, 1);
  dl.position.set(5, 8, 5);
  scene.add(dl);
  const fl = new THREE.DirectionalLight(0xB8972A, .3);
  fl.position.set(-5, 2, -3);
  scene.add(fl);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshPhongMaterial({color: 0x151310}));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  modalMesh = makeFurnitureMesh(shape, color);
  scene.add(modalMesh);
  rotY = 0.3; rotX = 0.1; isModalAnim = true;
  function loop() {
    if (!isModalAnim) return;
    requestAnimationFrame(loop);
    if (!isDrag) rotY += .004;
    modalMesh.rotation.y = rotY;
    modalMesh.rotation.x = rotX;
    modalRenderer.render(scene, camera);
  }
  loop();
  canvas.onmousedown = e => { isDrag = true; lastX = e.clientX; lastY = e.clientY; };
  canvas.ontouchstart = e => { isDrag = true; lastX = e.touches[0].clientX; lastY = e.touches[0].clientY; };
  canvas.onmousemove = e => { if (!isDrag) return; rotY += (e.clientX - lastX) * .01; rotX += (e.clientY - lastY) * .01; rotX = Math.max(-.5, Math.min(.8, rotX)); lastX = e.clientX; lastY = e.clientY; };
  canvas.ontouchmove = e => { if (!isDrag) return; rotY += (e.touches[0].clientX - lastX) * .01; rotX += (e.touches[0].clientY - lastY) * .01; rotX = Math.max(-.5, Math.min(.8, rotX)); lastX = e.touches[0].clientX; lastY = e.touches[0].clientY; e.preventDefault(); }, {passive: false};
  window.onmouseup = window.ontouchend = () => isDrag = false;
  canvas.onwheel = e => { camera.position.multiplyScalar(1 + e.deltaY * .001); e.preventDefault(); };
}

function changeColor(el, shape, color) {
  document.querySelectorAll('.cdot').forEach(d => d.classList.remove('sel'));
  el.classList.add('sel');
  if (modalMesh && modalRenderer) {
    modalMesh = makeFurnitureMesh(shape, color);
  }
}

function closeModal() {
  document.getElementById('modal3d').classList.remove('open');
  isModalAnim = false;
}

// ─── Cart ────────────────────────────────────────────────────────────────────
function addCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  cartCount++;
  cartItems.push({...p, qty: 1, date: new Date().toLocaleDateString('en-IN')});
  document.getElementById('cart-pill').textContent = `Cart (${cartCount})`;
  showToast(`${p.name} added to cart!`);
}

// ─── Services & Contractors ──────────────────────────────────────────────────
function renderServices() {
  const sg = document.getElementById('services-grid');
  sg.innerHTML = '';
  services.forEach(s => {
    const d = document.createElement('div');
    d.className = 'scard';
    d.innerHTML = `<div class="scard-icon">${s.icon}</div>
      <div class="scard-name">${s.name}</div>
      <div class="scard-count">${s.count}</div>
      <div class="scard-avail"><span class="avail-dot"></span> Available now</div>
      <button class="book-btn" onclick="showToast('Booking ${s.name}...')">Book Now</button>`;
    sg.appendChild(d);
  });
  const cg = document.getElementById('contractor-grid');
  cg.innerHTML = '';
  contractors.forEach(c => {
    const d = document.createElement('div');
    d.className = 'ccard';
    d.innerHTML = `<div class="cavatar">${c.init}</div>
      <div>
        <div class="cname">${c.name}</div>
        <div class="ctype">${c.type}</div>
        <div class="cstars">${'★'.repeat(Math.floor(c.rating))} ${c.rating}</div>
        <span class="cbadge"><span style="width:5px;height:5px;background:#166534;border-radius:50%;display:inline-block;"></span> ${c.avail ? 'Available' : 'Busy'}</span>
        <div class="cjobs">${c.jobs} jobs completed</div>
        <button class="contact-btn" onclick="showToast('Contacting ${c.name}...')">Contact</button>
      </div>`;
    cg.appendChild(d);
  });
}

// ─── Orders ──────────────────────────────────────────────────────────────────
function renderOrders() {
  const ol = document.getElementById('orders-list');
  ol.innerHTML = '';
  if (cartItems.length === 0) {
    ol.innerHTML = '<div style="color:var(--muted);text-align:center;padding:3rem;">No orders yet. Shop to add items!</div>';
    return;
  }
  cartItems.forEach((item, i) => {
    const d = document.createElement('div');
    d.style.cssText = 'background:var(--white);border-radius:12px;padding:1.2rem 1.5rem;border:1px solid #E5E2DA;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;';
    d.innerHTML = `<div><div style="font-family:Cormorant Garamond,serif;font-size:1.1rem;color:var(--dark)">${item.name}</div>
      <div style="font-size:0.78rem;color:var(--muted);margin-top:3px;">${item.group} · ${item.date}</div></div>
      <div style="display:flex;align-items:center;gap:1.5rem;">
        <span style="font-weight:600;color:var(--dark)">₹${item.price.toLocaleString('en-IN')}</span>
        <span style="background:#EAF3DE;color:#3B6D11;font-size:0.72rem;padding:4px 12px;border-radius:50px;">Processing</span>
      </div>`;
    ol.appendChild(d);
  });
}

// ─── AI Room / Photo Upload ──────────────────────────────────────────────────
function handlePhotoUpload() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { showPhotoAIResult(ev.target.result); };
    reader.readAsDataURL(file);
  };
  input.click();
}

function showPhotoAIResult(src) {
  const area = document.getElementById('ar-modal-area');
  area.innerHTML = `
    <div style="margin-top:2rem;background:var(--white);border-radius:16px;padding:2rem;border:1px solid #E5E2DA;">
      <div style="font-family:Cormorant Garamond,serif;font-size:1.3rem;color:var(--dark);margin-bottom:1rem;">AI Room Analysis</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
        <div>
          <div style="font-size:0.75rem;color:var(--muted);margin-bottom:6px;">Your Room</div>
          <img src="${src}" style="width:100%;border-radius:10px;max-height:220px;object-fit:cover;">
        </div>
        <div style="background:var(--stone2);border-radius:10px;padding:1.2rem;">
          <div style="font-size:0.75rem;color:var(--gold);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:12px;">AI Detected</div>
          <div style="font-size:0.85rem;color:var(--muted);line-height:2;">
            Floor area: ~18 sqm<br>
            Wall space: ~42 sqm<br>
            Natural light: High<br>
            Style match: Modern
          </div>
          <div style="margin-top:1rem;font-size:0.8rem;color:var(--dark);font-weight:500;">Recommended:</div>
          <div style="font-size:0.8rem;color:var(--muted);margin-top:4px;">Carrara Marble + Oslo Sofa</div>
          <button class="btn-gold" style="margin-top:12px;font-size:0.78rem;padding:9px 18px;" onclick="showToast('Opening full AI designer...')">Open Full Designer</button>
        </div>
      </div>
    </div>`;
}

// ─── AR Mode ─────────────────────────────────────────────────────────────────
function launchAR() {
  const overlay = document.getElementById('ar-overlay');
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({video: {facingMode: 'environment'}})
      .then(stream => {
        const v = document.getElementById('ar-video');
        v.srcObject = stream; v.play();
        overlay._stream = stream;
        drawARLoop();
      }).catch(() => { showToast('Camera access needed for AR'); closeAR(); });
  } else { showToast('AR needs a mobile device with camera'); closeAR(); }
}

function launchARFromModal() { closeModal(); launchAR(); }

function drawARLoop() {
  const canvas = document.getElementById('ar-canvas');
  canvas.width = canvas.offsetWidth || window.innerWidth;
  canvas.height = canvas.offsetHeight || 500;
  const ctx = canvas.getContext('2d');
  function frame() {
    const o = document.getElementById('ar-overlay');
    if (!o || o.style.display === 'none') return;
    requestAnimationFrame(frame);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2, cy = canvas.height * .68, t = Date.now() * .001;
    ctx.save(); ctx.globalAlpha = .4 + .15 * Math.sin(t * 2);
    ctx.strokeStyle = '#B8972A'; ctx.lineWidth = 2; ctx.setLineDash([8, 4]);
    ctx.beginPath(); ctx.ellipse(cx, cy + 50, 110, 35, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(cx, cy); const sc = 1 + .025 * Math.sin(t); ctx.scale(sc, sc);
    ctx.fillStyle = '#7C5C3B'; ctx.fillRect(-65, -35, 130, 55);
    ctx.fillStyle = '#5C4A2A'; ctx.beginPath(); ctx.moveTo(-65, -35); ctx.lineTo(-45, -55); ctx.lineTo(85, -55); ctx.lineTo(65, -35); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9B7A55'; ctx.beginPath(); ctx.moveTo(65, -35); ctx.lineTo(85, -55); ctx.lineTo(85, 20); ctx.lineTo(65, 20); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(184,151,42,.85)'; ctx.fillRect(cx - 70, cy - 90, 140, 22);
    ctx.fillStyle = '#1A1916'; ctx.font = '12px Outfit,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Furniture placed here', cx, cy - 74);
  }
  frame();
}

function closeAR() {
  const o = document.getElementById('ar-overlay');
  if (o._stream) o._stream.getTracks().forEach(t => t.stop());
  o.style.display = 'none';
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

// ─── Nav Tabs Inject (runs on load) ─────────────────────────────────────────
document.querySelector('nav').insertAdjacentHTML('beforeend', `
  <div style="display:flex;gap:1.5rem;position:absolute;left:50%;transform:translateX(-50%);">
    <button class="nav-tab active" id="ntab-home" onclick="switchTab('home')">Home</button>
    <button class="nav-tab" id="ntab-shop" onclick="switchTab('shop');renderProducts('all')">Shop</button>
    <button class="nav-tab" id="ntab-ai-room" onclick="switchTab('ai-room')">AI Room</button>
    <button class="nav-tab" id="ntab-services" onclick="switchTab('services')">Services</button>
    <button class="nav-tab" id="ntab-orders" onclick="switchTab('orders')">Orders</button>
  </div>
`);
