// ---------- THEME ----------
const root = document.documentElement;
function initTheme(){
  const btn = document.getElementById('themeBtn');
  if(!btn) return;
  btn.addEventListener('click', () => {
    const cur = root.getAttribute('data-theme');
    root.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
  });
}

// ---------- NAV SCROLL ----------
function initNavScroll(){
  const nav = document.getElementById('nav');
  if(!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ---------- SCROLL REVEAL ----------
function initReveal(){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// ---------- TABS (product page) ----------
function initTabs(){
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.tabs-wrap');
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      group.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      group.querySelector('#' + btn.dataset.tab).classList.add('active');
    });
  });
}

// ---------- FILTER CHIPS (collection page) ----------
function initFilters(){
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.product-card');
  if(!chips.length) return;
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const cat = chip.dataset.filter;
      cards.forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
}

// ---------- HERO 3D: draggable ribbon (S motif) ----------
function initHeroRibbon(canvasId){
  const canvas = document.getElementById(canvasId);
  if(!canvas || typeof THREE === 'undefined') return;
  const wrap = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x111820, 0.9));
  const dir = new THREE.DirectionalLight(0xffffff, 1.1);
  dir.position.set(4, 5, 6);
  scene.add(dir);
  const point = new THREE.PointLight(0xf78930, 1.4, 20);
  point.position.set(-3, -2, 4);
  scene.add(point);

  const pts = [
    [-1.3, 1.5, 0], [0.5, 1.5, 0.4], [1.1, 0.6, 0], [0.15, 0, 0.4],
    [-1.1, -0.6, 0], [-0.5, -1.5, 0.4], [1.3, -1.5, 0]
  ].map(p => new THREE.Vector3(...p));
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, 120, 0.32, 20, false);
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xF78930, metalness: 0.35, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const ribbon = new THREE.Mesh(geo, mat);
  scene.add(ribbon);
  ribbon.rotation.z = 0.15;

  let dragging = false, lastX = 0, lastY = 0, velX = 0.004, velY = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener('pointerup', () => dragging = false);
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    velY = (e.clientX - lastX) * 0.005;
    velX = (e.clientY - lastY) * 0.005;
    lastX = e.clientX; lastY = e.clientY;
  });

  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  function animate() {
    requestAnimationFrame(animate);
    if (!dragging) { velY *= 0.96; velX *= 0.96; if (Math.abs(velY) < 0.0015) velY = 0.0035; }
    ribbon.rotation.y += velY;
    ribbon.rotation.x += velX * 0.4;
    renderer.render(scene, camera);
  }
  animate();
}

// ---------- PRODUCT VIEWER 3D: abstract chair, swatch colors ----------
function initProductViewer(canvasId, swatchWrapId){
  const canvas = document.getElementById(canvasId);
  if(!canvas || typeof THREE === 'undefined') return;
  const wrap = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(2.6, 1.6, 3.4);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x111820, 1.0));
  const dir = new THREE.DirectionalLight(0xffffff, 1.0);
  dir.position.set(3, 5, 4);
  scene.add(dir);

  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x007565, roughness: 0.55, metalness: 0.1 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x2a1d12, roughness: 0.6 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.22, 1.3), bodyMat);
  seat.position.y = 0.4; group.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 0.22), bodyMat);
  back.position.set(0, 0.95, -0.55); group.add(back);
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.5, 1.3), bodyMat);
  armL.position.set(-0.8, 0.65, 0); group.add(armL);
  const armR = armL.clone(); armR.position.x = 0.8; group.add(armR);

  const legGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.4, 12);
  [[-0.65,-0.55],[0.65,-0.55],[-0.65,0.55],[0.65,0.55]].forEach(([x,z]) => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(x, 0.08, z);
    group.add(leg);
  });

  group.rotation.y = 0.5;
  scene.add(group);

  const colors = [0x007565, 0xF78930, 0x111820, 0xD9D3C8, 0x004F51];
  const swatchWrap = document.getElementById(swatchWrapId);
  if(swatchWrap){
    colors.forEach((c, i) => {
      const b = document.createElement('button');
      b.className = 'swatch' + (i === 0 ? ' active' : '');
      b.style.background = '#' + c.toString(16).padStart(6, '0');
      b.addEventListener('click', () => {
        bodyMat.color.setHex(c);
        [...swatchWrap.children].forEach(el => el.classList.remove('active'));
        b.classList.add('active');
      });
      swatchWrap.appendChild(b);
    });
  }

  let dragging = false, lastX = 0, velY = 0.006;
  canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; });
  window.addEventListener('pointerup', () => dragging = false);
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    velY = (e.clientX - lastX) * 0.006;
    lastX = e.clientX;
  });

  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  function animate() {
    requestAnimationFrame(animate);
    if (!dragging) { velY *= 0.97; if (Math.abs(velY) < 0.001) velY = 0.003; }
    group.rotation.y += velY;
    renderer.render(scene, camera);
  }
  animate();
}

// ---------- DATA BINDING (reads assets/data.js) ----------
function getPath(obj, path){
  return path.split('.').reduce((o,k) => (o && o[k] !== undefined) ? o[k] : undefined, obj);
}
function initDataBinding(){
  if(typeof window.SONNO_DATA === 'undefined') return;
  document.querySelectorAll('[data-bind]').forEach(el => {
    const val = getPath(window.SONNO_DATA, el.dataset.bind);
    if(val === undefined || val === null || val === '') return;
    el.textContent = val;
  });
  document.querySelectorAll('[data-contact]').forEach(el => {
    const c = window.SONNO_DATA.contact;
    const type = el.dataset.contact;
    if(type === 'phone'){ el.textContent = c.phone; el.href = 'tel:' + c.phoneHref; }
    if(type === 'email'){ el.textContent = c.email; el.href = 'mailto:' + c.email; }
    if(type === 'web'){ el.textContent = c.web; el.href = 'https://' + c.web.replace(/^https?:\/\//,''); }
    if(type === 'address'){ el.textContent = c.address; }
  });
}

// ---------- DYNAMIC PRODUCT GRID (kolleksiya.html) ----------
const CATEGORY_LABELS = { divan:'Divan', kreslo:'Kreslo', stul:'Stul', masa:'Masa', skaf:'Şkaf', metbex:'Mətbəx mebeli' };

function wishHeartSvg(){
  return '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9.5-8.5C1 9 2.5 5.5 6 5c2-.3 4 1 6 3.5 2-2.5 4-3.8 6-3.5 3.5.5 5 4 3.5 7.5C19 16.65 12 21 12 21z"/></svg>';
}

function productThumbStyle(image){
  // If image looks like a data URL, http URL, or a relative asset path, use it as background-image;
  // otherwise treat as a CSS placeholder class (ph-1..ph-4)
  if(image && (image.startsWith('data:') || image.startsWith('http') || image.startsWith('assets/'))){
    return { cls: '', style: `background-image:url('${image}');background-size:cover;background-position:center;` };
  }
  return { cls: image || 'ph-1', style: '' };
}

function renderProductGrid(){
  const root = document.getElementById('productGridRoot');
  if(!root || typeof window.SONNO_DATA === 'undefined') return;
  const products = window.SONNO_DATA.products || [];
  root.innerHTML = products.map(p => {
    const thumb = productThumbStyle(p.image);
    const priceHtml = p.price ? `<p class="price">${p.price}</p>` : `<p class="price">${p.desc || ''}</p>`;
    return `
    <div class="product-card reveal in" data-cat="${p.category}">
      <button class="wish-btn" data-id="${p.id}" data-name="${p.name}" data-thumb="${p.image}" title="Seçilmişlərə əlavə et">${wishHeartSvg()}</button>
      <a href="mehsul.html?id=${p.id}">
        <div class="product-thumb ${thumb.cls}" style="${thumb.style}"></div>
        <div class="product-body"><span class="tag">${CATEGORY_LABELS[p.category] || p.category}</span><h3>${p.name}</h3>${priceHtml}</div>
      </a>
      <div style="padding:0 22px 20px;">
        <button class="quote-add-btn" data-id="${p.id}" data-name="${p.name}" data-thumb="${p.image}">Sorğuya əlavə et</button>
      </div>
    </div>`;
  }).join('');
  initWishButtons();
  initFilters();
}


function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = document.getElementById('formNote');
    note.textContent = 'Təşəkkür edirik! Sorğunuz qeydə alındı (demo rejim — real saytda bu, e-poçt və ya CRM-ə göndəriləcək).';
    note.style.color = 'var(--teal)';
    form.reset();
  });
}

// ---------- STORAGE HELPERS ----------
function getStore(key){ try{ return JSON.parse(localStorage.getItem(key)) || []; }catch(e){ return []; } }
function setStore(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

// ---------- WISHLIST ----------
function toggleWishlist(id, name, thumbClass){
  let list = getStore('sonno_wishlist');
  const idx = list.findIndex(i => i.id === id);
  if(idx >= 0){ list.splice(idx,1); } else { list.push({id, name, thumbClass}); }
  setStore('sonno_wishlist', list);
  renderBadges();
  renderWishlistDrawer();
  document.querySelectorAll(`.wish-btn[data-id="${id}"]`).forEach(b => b.classList.toggle('active', idx < 0));
}

// ---------- QUOTE BASKET ----------
function addToQuote(id, name, thumbClass, btn){
  let list = getStore('sonno_quote');
  if(!list.find(i => i.id === id)){
    list.push({id, name, thumbClass});
    setStore('sonno_quote', list);
    renderBadges();
    renderQuoteDrawer();
  }
  if(btn){ btn.textContent = 'Səbətə əlavə olundu ✓'; btn.classList.add('added'); }
}
function removeFromQuote(id){
  let list = getStore('sonno_quote').filter(i => i.id !== id);
  setStore('sonno_quote', list);
  renderQuoteDrawer(); renderBadges();
}
function removeFromWishlist(id){
  let list = getStore('sonno_wishlist').filter(i => i.id !== id);
  setStore('sonno_wishlist', list);
  renderWishlistDrawer(); renderBadges();
  document.querySelectorAll(`.wish-btn[data-id="${id}"]`).forEach(b => b.classList.remove('active'));
}

function renderBadges(){
  const q = getStore('sonno_quote').length;
  const w = getStore('sonno_wishlist').length;
  document.querySelectorAll('.quote-badge').forEach(b => { b.textContent = q; b.style.display = q ? 'flex' : 'none'; });
  document.querySelectorAll('.wish-badge').forEach(b => { b.textContent = w; b.style.display = w ? 'flex' : 'none'; });
}

function drawerItemsHTML(list, isQuote){
  if(!list.length) return `<div class="drawer-empty">${isQuote ? 'Sorğu səbətiniz boşdur.' : 'Seçilmişlər siyahınız boşdur.'}</div>`;
  return list.map(item => `
    <div class="drawer-item">
      <div class="drawer-thumb ${item.thumbClass}"></div>
      <div class="di-info"><h4>${item.name}</h4><p>${isQuote ? 'Sorğu üçün əlavə edilib' : 'Seçilmişlərə əlavə edilib'}</p></div>
      <button class="drawer-remove" onclick="${isQuote ? 'removeFromQuote' : 'removeFromWishlist'}('${item.id}')">Sil</button>
    </div>`).join('');
}

function renderQuoteDrawer(){
  const el = document.getElementById('quoteDrawerBody');
  if(!el) return;
  const list = getStore('sonno_quote');
  el.innerHTML = drawerItemsHTML(list, true) + (list.length ? `<a href="elaqe.html"><button class="cta" style="width:100%;margin-top:20px;">Sorğunu göndər (${list.length})</button></a>` : '');
}
function renderWishlistDrawer(){
  const el = document.getElementById('wishDrawerBody');
  if(!el) return;
  el.innerHTML = drawerItemsHTML(getStore('sonno_wishlist'), false);
}

function initDrawers(){
  document.querySelectorAll('[data-open-drawer]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openDrawer;
      document.getElementById(id).classList.add('open');
      document.getElementById('drawerOverlay').classList.add('open');
    });
  });
  document.querySelectorAll('[data-close-drawer]').forEach(btn => {
    btn.addEventListener('click', closeDrawers);
  });
  const overlay = document.getElementById('drawerOverlay');
  if(overlay) overlay.addEventListener('click', closeDrawers);
  renderBadges(); renderQuoteDrawer(); renderWishlistDrawer();
}
function closeDrawers(){
  document.querySelectorAll('.drawer').forEach(d => d.classList.remove('open'));
  const overlay = document.getElementById('drawerOverlay');
  if(overlay) overlay.classList.remove('open');
}

function initWishButtons(){
  document.querySelectorAll('.wish-btn').forEach(btn => {
    const id = btn.dataset.id;
    const active = getStore('sonno_wishlist').some(i => i.id === id);
    btn.classList.toggle('active', active);
    btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      toggleWishlist(id, btn.dataset.name, btn.dataset.thumb);
    });
  });
  document.querySelectorAll('.quote-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      addToQuote(btn.dataset.id, btn.dataset.name, btn.dataset.thumb, btn);
    });
  });
}

// ---------- MEGA MENU ----------
function initMegaMenu(){
  document.querySelectorAll('.has-mega').forEach(trigger => {
    const panelId = trigger.dataset.mega;
    const panel = document.getElementById(panelId);
    if(!panel) return;
    let hideTimer;
    const show = () => { clearTimeout(hideTimer); document.querySelectorAll('.mega-panel').forEach(p => p.classList.remove('open')); panel.classList.add('open'); };
    const hide = () => { hideTimer = setTimeout(() => panel.classList.remove('open'), 150); };
    trigger.addEventListener('mouseenter', show);
    trigger.addEventListener('mouseleave', hide);
    panel.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    panel.addEventListener('mouseleave', hide);
  });
}

// ---------- NEWSLETTER (static demo) ----------
function initNewsletter(){
  const form = document.getElementById('newsletterForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = document.getElementById('newsletterNote');
    note.textContent = 'Təşəkkürlər! Abunə oldunuz.';
    note.style.color = 'var(--teal)';
    form.reset();
  });
}

// ---------- AUTH TABS (account page) ----------
function initAuthTabs(){
  document.querySelectorAll('.auth-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.auth-tabs button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.auth).classList.add('active');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavScroll();
  initReveal();
  initTabs();
  initDataBinding();
  renderProductGrid();
  initContactForm();
  initDrawers();
  initWishButtons();
  initMegaMenu();
  initNewsletter();
  initAuthTabs();
});
