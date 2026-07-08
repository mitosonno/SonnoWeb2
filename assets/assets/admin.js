// ============================================================
// SONNO ADMIN — sadə, backend-siz redaktə aləti
// Bu fayl assets/data.js-dən başlanğıc məlumatı oxuyur,
// formalarda redaktəyə imkan verir və "Yüklə" düyməsi ilə
// yenilənmiş data.js faylını brauzerdən endirir.
// ============================================================

// ---------- SADƏ ŞİFRƏ QAPISI ----------
// Qeyd: bu, əsl backend təhlükəsizliyi deyil (sayt kodu hər kəsə açıqdır),
// sadəcə təsadüfi ziyarətçilərin admin panelə asanlıqla girməsinin qarşısını alır.
// Şifrəni öz istədiyinizlə dəyişə bilərsiniz:
const ADMIN_PASSWORD = "sonno2026";

function initAuthGate(){
  const gate = document.getElementById('authGate');
  const shell = document.getElementById('adminShell');
  const unlocked = sessionStorage.getItem('sonno_admin_unlocked') === 'yes';
  if(unlocked){
    gate.style.display = 'none';
    shell.style.display = '';
    return;
  }
  document.getElementById('authForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('authInput').value;
    if(val === ADMIN_PASSWORD){
      sessionStorage.setItem('sonno_admin_unlocked', 'yes');
      gate.style.display = 'none';
      shell.style.display = '';
      initAdmin();
    } else {
      document.getElementById('authError').textContent = 'Şifrə yanlışdır, yenidən cəhd edin.';
    }
  });
}

let currentData = null;
const CATS = [
  ['divan', 'Divan'], ['kreslo', 'Kreslo'], ['stul', 'Stul'],
  ['masa', 'Masa'], ['skaf', 'Şkaf'], ['metbex', 'Mətbəx mebeli']
];

function deepClone(obj){ return JSON.parse(JSON.stringify(obj)); }

function getPath(obj, path){
  return path.split('.').reduce((o,k) => (o && o[k] !== undefined) ? o[k] : undefined, obj);
}
function setPath(obj, path, value){
  const keys = path.split('.');
  let o = obj;
  for(let i=0;i<keys.length-1;i++) o = o[keys[i]];
  o[keys[keys.length-1]] = value;
}

// ---------- INIT ----------
function initAdmin(){
  currentData = deepClone(window.SONNO_DATA);
  bindSimpleFields();
  renderProducts();
  document.getElementById('addProductBtn').addEventListener('click', addProduct);
  document.getElementById('exportBtn').addEventListener('click', exportData);
  document.getElementById('resetBtn').addEventListener('click', () => {
    if(confirm('Bütün redaktələr silinsin və orijinal məlumatlar bərpa olunsun?')){
      currentData = deepClone(window.SONNO_DATA);
      bindSimpleFields();
      renderProducts();
    }
  });
  initAdminTabsNav();
}

// ---------- HERO / ABOUT / CONTACT (simple field binding) ----------
function bindSimpleFields(){
  document.querySelectorAll('[data-path]').forEach(el => {
    const val = getPath(currentData, el.dataset.path);
    el.value = val !== undefined ? val : '';
    el.oninput = () => setPath(currentData, el.dataset.path, el.value);
  });
}

// ---------- PRODUCTS ----------
function renderProducts(){
  const wrap = document.getElementById('productsList');
  wrap.innerHTML = currentData.products.map((p, i) => productCardHtml(p, i)).join('');

  wrap.querySelectorAll('[data-field]').forEach(el => {
    el.addEventListener('input', (e) => {
      const i = parseInt(el.closest('.admin-product').dataset.index, 10);
      currentData.products[i][el.dataset.field] = el.value;
    });
  });
  wrap.querySelectorAll('[data-field="category"]').forEach(el => {
    el.addEventListener('change', (e) => {
      const i = parseInt(el.closest('.admin-product').dataset.index, 10);
      currentData.products[i].category = el.value;
    });
  });
  wrap.querySelectorAll('.admin-image-input').forEach(el => {
    el.addEventListener('change', (e) => {
      const i = parseInt(el.closest('.admin-product').dataset.index, 10);
      const file = e.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        currentData.products[i].image = reader.result;
        const preview = wrap.querySelector(`.admin-product[data-index="${i}"] .admin-thumb-preview`);
        preview.style.backgroundImage = `url('${reader.result}')`;
        preview.style.backgroundSize = 'cover';
        preview.style.backgroundPosition = 'center';
        preview.textContent = '';
      };
      reader.readAsDataURL(file);
    });
  });
  wrap.querySelectorAll('.admin-remove-product').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.closest('.admin-product').dataset.index, 10);
      if(confirm(`"${currentData.products[i].name}" məhsulu silinsin?`)){
        currentData.products.splice(i, 1);
        renderProducts();
      }
    });
  });
}

function productCardHtml(p, i){
  const isImgUrl = p.image && (p.image.startsWith('data:') || p.image.startsWith('http') || p.image.startsWith('assets/'));
  const previewStyle = isImgUrl
    ? `background-image:url('${p.image}');background-size:cover;background-position:center;`
    : '';
  const catOptions = CATS.map(([val,label]) =>
    `<option value="${val}" ${p.category===val ? 'selected' : ''}>${label}</option>`
  ).join('');

  return `
  <div class="admin-product" data-index="${i}">
    <div class="admin-product-head">
      <h4>${p.name || 'Yeni məhsul'}</h4>
      <button class="admin-remove-product" type="button">Sil</button>
    </div>
    <div class="form-grid">
      <div class="field"><label>Ad</label><input data-field="name" value="${escapeAttr(p.name)}"></div>
      <div class="field">
        <label>Kateqoriya</label>
        <select data-field="category">${catOptions}</select>
      </div>
      <div class="field"><label>Qiymət (boş saxlasan təsvir göstərilir)</label><input data-field="price" value="${escapeAttr(p.price)}" placeholder="məs. 450 AZN"></div>
      <div class="field"><label>Qısa təsvir</label><input data-field="desc" value="${escapeAttr(p.desc)}"></div>
      <div class="field full">
        <label>Şəkil yüklə (istəyə bağlı — yükləməsəniz rəngli fon qalır)</label>
        <input type="file" accept="image/*" class="admin-image-input">
        <div class="admin-thumb-preview ${isImgUrl ? '' : (p.image||'ph-1')}" style="${previewStyle}"></div>
      </div>
    </div>
  </div>`;
}

function escapeAttr(str){
  return (str || '').replace(/"/g, '&quot;');
}

function addProduct(){
  currentData.products.push({
    id: 'mehsul-' + Date.now(),
    name: 'Yeni məhsul',
    category: 'divan',
    price: '',
    desc: '',
    image: 'ph-1'
  });
  renderProducts();
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

// ---------- EXPORT ----------
function exportData(){
  const json = JSON.stringify(currentData, null, 2);
  const fileContent =
`// ============================================================
// SONNO SAYT MƏLUMATLARI — admin.html vasitəsilə yenilənib
// ============================================================
window.SONNO_DATA = ${json};
`;
  const blob = new Blob([fileContent], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'data.js';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  const note = document.getElementById('exportNote');
  note.textContent = '✓ data.js endirildi! İndi bu faylı sayt qovluğunuzdakı assets/data.js faylının yerinə qoyun və yenidən Netlify-a yükləyin.';
  note.style.color = 'var(--teal)';
}

// ---------- ADMIN TABS ----------
function initAdminTabsNav(){
  document.querySelectorAll('.admin-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.section).classList.add('active');
    });
  });
}

function initTheme(){
  const root = document.documentElement;
  const btn = document.getElementById('themeBtn');
  if(!btn) return;
  btn.addEventListener('click', () => {
    const cur = root.getAttribute('data-theme');
    root.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initAuthGate();
  if(sessionStorage.getItem('sonno_admin_unlocked') === 'yes'){
    initAdmin();
  }
});
