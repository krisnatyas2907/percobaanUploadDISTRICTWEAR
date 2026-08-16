/* ================= DATA ================= */
const products = [
  {id:'kc1', name:'Keychain Streetwear', cat:'keychain', catLabel:'Keychain', price:15000, img:'keychainstreetwear.webp',
    desc:'Gantungan kunci logam dengan desain khas District Wear. Ukuran ringkas, cocok dipasang di tas, ransel, atau gantungan kunci motor. Aksesori kecil yang menegaskan identitas jalananmu.'},
  {id:'kc2', name:'Keychain Streetwear + Lonceng', cat:'keychain', catLabel:'Keychain', price:17000, img:'keychainlonceng.webp',
    desc:'Varian keychain dengan tambahan lonceng kecil bergaya vintage. Menghasilkan bunyi lembut setiap kali bergerak, memberi sentuhan playful pada gaya streetwear-mu.'},
  {id:'ap1', name:'T-Shirt Boxy Polos', cat:'apparel', catLabel:'Apparel', price:40000, img:'T-shirtboxy.webp',
    desc:'Kaos boxy fit dengan potongan oversized khas streetwear. Dibuat dari katun tebal yang nyaman dipakai harian, drop shoulder untuk siluet yang lebih santai dan modern.'},
  {id:'ap2', name:'Longsleeve Boxy Streetwear', cat:'apparel', catLabel:'Apparel', price:110000, img:'Longsleeveboxy.jpg',
    desc:'Longsleeve boxy dengan bahan tebal dan jahitan rapi. Potongan oversized ala streetwear modern, nyaman untuk cuaca dingin maupun tampilan layering sehari-hari.'},
  {id:'ap3', name:'Barrel Pants', cat:'apparel', catLabel:'Apparel', price:100000, img:'barrelpants.jpg',
    desc:'Celana barrel dengan siluet melebar di tengah dan menyempit di pergelangan kaki. Bahan tebal berkualitas, nyaman dipakai dan memberi kesan streetwear yang tegas.'},
  {id:'ap4', name:'Pants Strip Standar', cat:'apparel', catLabel:'Apparel', price:90000, img:'stripepants.webp',
    desc:'Celana potongan standar dengan aksen strip di sisi kaki. Desain simpel namun berkarakter, cocok dipadukan dengan boxy tee atau longsleeve District Wear.'},
  {id:'sl1', name:'Slayer Hitam Motif', cat:'slayer', catLabel:'Slayer', price:15000, img:'slayerhitam.jpg',
    desc:'Slayer dasar hitam dengan motif khas District Wear. Bahan lembut dan adem, serbaguna untuk dipakai di leher, kepala, atau aksesori tas.'},
  {id:'sl2', name:'Slayer Leopard', cat:'slayer', catLabel:'Slayer', price:20000, img:'slayerleopardnew.jpg',
    desc:'Slayer dengan motif leopard yang bold dan eye-catching. Menambah karakter liar pada tampilan streetwear-mu, cocok jadi statement piece harian.'},
  {id:'lf1', name:'Tumbler Retro', cat:'lifestyle', catLabel:'Lifestyle', price:40000, img:'tumblerkalcer.webp',
    desc:'Tumbler dengan desain retro dan finishing doff. Menjaga minuman tetap dingin lebih lama, jadi teman aktivitas harianmu yang stylish.'},
  {id:'lf2', name:'Cincin Streetwear 1 Set', cat:'lifestyle', catLabel:'Lifestyle', price:50000, img:'paketancincin.jpg',
    desc:'Satu set cincin aksesori bergaya streetwear, terdiri dari beberapa desain yang bisa dipakai bertumpuk. Material anti karat, tahan lama untuk pemakaian harian.'},
  {id:'lf3', name:'Stiker Band 1 Set', cat:'lifestyle', catLabel:'Lifestyle', price:30000, img:'paketanstikerband.webp',
    desc:'Satu set stiker bertema band dan kultur jalanan. Waterproof dan tahan gores, cocok untuk tempel di botol minum, laptop, atau helm.'},
  {id:'lf4', name:'Tas Slimbag / Selempang Streetwear', cat:'lifestyle', catLabel:'Lifestyle', price:60000, img:'taskalcer.webp',
    desc:'Tas selempang tipis dengan desain minimalis, cukup untuk membawa barang-barang esensial. Tali adjustable dan bahan kuat, pas untuk gaya harian yang praktis.'},
  {id:'lf5', name:'Tas Ransel Streetwear', cat:'lifestyle', catLabel:'Lifestyle', price:80000, img:'ranselhitam.jpg',
    desc:'Tas ransel dengan desain streetwear, kompartemen cukup untuk kebutuhan harian maupun laptop. Bahan tahan air ringan dan jahitan kuat untuk pemakaian jangka panjang.'},
];

const heroFeatured = ['ap2','kc2','lf1','lf4'];

const paymentMethods = [
  {
    id:'cash',
    name:'Cash',
    sub:'Bayar di tempat',
    logoClass:'cash',
    logo:`
      <svg viewBox="0 0 96 56" xmlns="http://www.w3.org/2000/svg" aria-label="Cash">
        <rect x="4" y="8" width="88" height="40" rx="10" fill="#ECFDF3" stroke="#2F6B3A" stroke-width="2"/>
        <circle cx="48" cy="28" r="10" fill="#2F6B3A"/>
        <path d="M18 20h10M18 36h10M68 20h10M68 36h10" stroke="#2F6B3A" stroke-width="3" stroke-linecap="round"/>
        <text x="48" y="32.5" text-anchor="middle" font-size="14" font-family="Arial, sans-serif" font-weight="700" fill="#fff">Rp</text>
      </svg>
    `
  },
  {
    id:'qris',
    name:'QRIS',
    sub:'Scan QR semua e-wallet',
    logo:`
      <svg viewBox="0 0 96 56" xmlns="http://www.w3.org/2000/svg" aria-label="QRIS">
        <rect x="3" y="6" width="90" height="44" rx="9" fill="#fff" stroke="#111" stroke-width="2"/>
        <path d="M15 16h10v10H15zM18 19h4v4h-4zM15 30h10v10H15zM18 33h4v4h-4zM29 16h4v4h-4zM33 20h4v4h-4zM29 32h4v4h-4zM35 28h4v4h-4z" fill="#111"/>
        <text x="48" y="27" text-anchor="middle" font-size="16" font-family="Arial, sans-serif" font-weight="800" fill="#111">QRIS</text>
        <rect x="56" y="30" width="24" height="10" rx="5" fill="#E11D48"/>
        <text x="68" y="37.2" text-anchor="middle" font-size="6.5" font-family="Arial, sans-serif" font-weight="700" fill="#fff">GPN</text>
      </svg>
    `
  },
  {
    id:'seabank',
    name:'SeaBank',
    sub:'Transfer bank',
    logo:`
      <svg viewBox="0 0 96 56" xmlns="http://www.w3.org/2000/svg" aria-label="SeaBank">
        <rect x="4" y="8" width="88" height="40" rx="10" fill="#fff6f1" stroke="#F97316" stroke-width="1.5"/>
        <path d="M19 31c0-6.5 4.8-11 10.8-11 3.8 0 7.2 1.5 9.6 4.4-1.6-1.1-3.4-1.6-5.5-1.6-5 0-8.3 3.4-8.3 8.2s3.3 8.1 8.3 8.1c2.1 0 4-.5 5.5-1.6-2.4 2.9-5.8 4.5-9.6 4.5-6 0-10.8-4.5-10.8-11Z" fill="#F97316"/>
        <text x="58" y="31.5" text-anchor="middle" font-size="15" font-family="Arial, sans-serif" font-weight="700" fill="#F97316">SeaBank</text>
      </svg>
    `
  },
  {
    id:'dana',
    name:'DANA',
    sub:'E-wallet',
    logo:`
      <svg viewBox="0 0 96 56" xmlns="http://www.w3.org/2000/svg" aria-label="DANA">
        <rect x="6" y="10" width="84" height="36" rx="18" fill="#108EE9"/>
        <text x="48" y="33" text-anchor="middle" font-size="18" font-family="Arial, sans-serif" font-weight="800" fill="#fff" letter-spacing=".5">DANA</text>
      </svg>
    `
  },
  {
    id:'gopay',
    name:'GoPay',
    sub:'E-wallet',
    logo:`
      <svg viewBox="0 0 96 56" xmlns="http://www.w3.org/2000/svg" aria-label="GoPay">
        <rect x="4" y="8" width="88" height="40" rx="10" fill="#EFF6FF" stroke="#0C69F4" stroke-width="1.5"/>
        <circle cx="22" cy="28" r="11" fill="#0C69F4"/>
        <circle cx="22" cy="28" r="5" fill="#fff"/>
        <path d="M22 20v4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="58" y="32" text-anchor="middle" font-size="16" font-family="Arial, sans-serif" font-weight="800" fill="#0C69F4">GoPay</text>
      </svg>
    `
  },
];

const catNames = {keychain:'Keychain', apparel:'Apparel', slayer:'Slayer', lifestyle:'Aksesoris & Lifestyle'};

let cart = {}; // id(+variant) -> {productId, variant, qty}
let selectedPayment = null;
let selectedShip = 'pickup';

const fmt = n => 'Rp ' + n.toLocaleString('id-ID');

/* ================= RENDER CATALOG ================= */
function renderCatalog(){
  const wrap = document.getElementById('catalogWrap');
  wrap.innerHTML = '';
  document.getElementById('catalogTag').textContent = `${products.length} ITEMS — READY STOCK`;
  Object.keys(catNames).forEach(catKey=>{
    const items = products.filter(p=>p.cat===catKey);
    const group = document.createElement('div');
    group.className = 'cat-group';
    group.dataset.cat = catKey;
    group.innerHTML = `<h4>${catNames[catKey]}</h4><div class="grid">${items.map(cardHtml).join('')}</div>`;
    wrap.appendChild(group);
  });
  // counts in sidebar
  document.querySelectorAll('.nav-cat button').forEach(btn=>{
    const c = btn.dataset.cat;
    if(!c) return;
    const count = c==='all' ? products.length : products.filter(p=>p.cat===c).length;
    btn.querySelector('.count').textContent = count;
  });
}

function cardHtml(p){
  const variantSelect = p.variants ? `<select id="variant-${p.id}">${p.variants.map(v=>`<option value="${v}">${v}</option>`).join('')}</select>` : '';
  return `
  <div class="card" id="card-${p.id}" data-id="${p.id}">
    <div class="card-img" onclick="openProductModal('${p.id}')"><img src="${p.img}" alt="${p.name}"></div>
    <div class="cat-label">${p.catLabel}</div>
    <h5>${p.name}</h5>
    <div class="price">${fmt(p.price)}</div>
    ${variantSelect}
    <button class="add-btn" onclick="addToCart('${p.id}')">+ Keranjang</button>
  </div>`;
}

/* ================= SIDEBAR CATEGORY FILTER ================= */
document.getElementById('navCat').addEventListener('click', e=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  document.querySelectorAll('#navCat button').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const cat = btn.dataset.cat;
  document.querySelectorAll('.cat-group').forEach(g=>{
    g.style.display = (cat==='all' || g.dataset.cat===cat) ? '' : 'none';
  });
  scrollToId('katalog');
  closeSidebarMobile();
});

/* ================= SEARCH ================= */
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
searchInput.addEventListener('input', ()=>{
  const q = searchInput.value.trim().toLowerCase();
  if(!q){ searchResults.classList.remove('show'); return; }
  const matches = products.filter(p=>p.name.toLowerCase().includes(q) || p.catLabel.toLowerCase().includes(q));
  if(matches.length===0){
    searchResults.innerHTML = `<div class="search-empty">Produk tidak ditemukan.</div>`;
  } else {
    searchResults.innerHTML = matches.map(p=>`
      <div class="sr-item" data-goto="${p.id}">
        <span>${p.name}</span><span class="sr-price">${fmt(p.price)}</span>
      </div>`).join('');
  }
  searchResults.classList.add('show');
});
searchResults.addEventListener('click', e=>{
  const item = e.target.closest('.sr-item');
  if(!item) return;
  goToProduct(item.dataset.goto);
  searchResults.classList.remove('show');
  searchInput.value='';
});
document.addEventListener('click', e=>{
  if(!e.target.closest('.search-wrap')) searchResults.classList.remove('show');
});

function goToProduct(id){
  document.querySelectorAll('.cat-group').forEach(g=>g.style.display='');
  document.querySelectorAll('#navCat button').forEach(b=>b.classList.remove('active'));
  document.querySelector('#navCat button[data-cat="all"]').classList.add('active');
  const card = document.getElementById('card-'+id);
  if(card){
    card.scrollIntoView({behavior:'smooth', block:'center'});
    card.classList.add('highlight');
    setTimeout(()=>card.classList.remove('highlight'), 2900);
  }
}

/* ================= PRODUCT DESCRIPTION MODAL ================= */
const productModal = document.getElementById('productModal');
function openProductModal(id){
  const p = products.find(x=>x.id===id);
  document.getElementById('productModalContent').innerHTML = `
    <div class="pm-img"><img src="${p.img}" alt="${p.name}"></div>
    <div class="pm-cat">${p.catLabel}</div>
    <h4 style="margin:6px 0 8px;">${p.name}</h4>
    <div class="modal-total" style="font-size:20px;margin:6px 0 14px;">${fmt(p.price)}</div>
    <p class="pm-desc">${p.desc || 'Deskripsi produk akan segera tersedia.'}</p>
    <button class="btn-main" style="width:100%;margin-top:8px;" onclick="closeProductModal(); addToCart('${p.id}');">+ Tambah ke Keranjang</button>
  `;
  productModal.classList.add('show');
}
function closeProductModal(){ productModal.classList.remove('show'); }
document.getElementById('productModalClose').addEventListener('click', closeProductModal);
productModal.addEventListener('click', e=>{ if(e.target===productModal) closeProductModal(); });

/* ================= HERO CAROUSEL ================= */
let heroIndex = 0;
function renderHero(){
  const track = document.getElementById('heroTrack');
  const dots = document.getElementById('heroDots');
  track.innerHTML = heroFeatured.map(id=>{
    const p = products.find(x=>x.id===id);
    return `<div class="hero-slide" data-goto="${p.id}">
      <div class="hs-img"><img src="${p.img}" alt="${p.name}"></div>
      <div>
        <div class="hero-eyebrow">Rekomendasi Produk</div>
        <h2>${p.name}</h2>
        <div class="hero-price">${fmt(p.price)}</div>
      </div>
    </div>`;
  }).join('');
  dots.innerHTML = heroFeatured.map((_,i)=>`<span class="${i===0?'active':''}"></span>`).join('');
  track.querySelectorAll('.hero-slide').forEach(slide=>{
    slide.addEventListener('click', ()=>goToProduct(slide.dataset.goto));
  });
}
function updateHero(){
  document.getElementById('heroTrack').style.transform = `translateX(-${heroIndex*100}%)`;
  document.querySelectorAll('.hero-dots span').forEach((d,i)=>d.classList.toggle('active', i===heroIndex));
}
document.getElementById('heroPrev').addEventListener('click', ()=>{
  heroIndex = (heroIndex-1+heroFeatured.length)%heroFeatured.length; updateHero();
});
document.getElementById('heroNext').addEventListener('click', ()=>{
  heroIndex = (heroIndex+1)%heroFeatured.length; updateHero();
});

/* ================= WELCOME SCROLL ANIMATION ================= */
const welcomeText = document.getElementById('welcomeText');
const welcomeSection = document.getElementById('welcome');
function handleWelcomeScroll(){
  const rect = welcomeSection.getBoundingClientRect();
  const vh = window.innerHeight;
  const progress = (vh - rect.top) / (vh + rect.height); // 0 -> 1 as it passes through viewport
  const clamped = Math.max(0, Math.min(1, progress));
  const offset = (clamped - 0.5) * 46; // moves up/down ~ -23px to +23px
  welcomeText.style.transform = `translateY(${offset}px)`;
}
window.addEventListener('scroll', handleWelcomeScroll, {passive:true});

/* ================= CART ================= */
function cartKey(productId, variant){ return variant ? productId+'::'+variant : productId; }

function addToCart(productId){
  const p = products.find(x=>x.id===productId);
  let variant = null;
  if(p.variants){
    const sel = document.getElementById('variant-'+productId);
    variant = sel.value;
  }
  const key = cartKey(productId, variant);
  if(!cart[key]) cart[key] = {productId, variant, qty:0};
  cart[key].qty += 1;
  renderCartAll();
  showToast(`${p.name}${variant? ' ('+variant+')':''} ditambahkan ke keranjang`);
  const btn = document.querySelector(`#card-${productId} .add-btn`);
  btn.textContent = '✓ Ditambahkan';
  btn.classList.add('added');
  setTimeout(()=>{ btn.textContent='+ Keranjang'; btn.classList.remove('added'); }, 1200);
}

function changeQty(key, delta){
  if(!cart[key]) return;
  cart[key].qty += delta;
  if(cart[key].qty<=0) delete cart[key];
  renderCartAll();
}

function removeItem(key){ delete cart[key]; renderCartAll(); }

function resetCart(){ cart = {}; renderCartAll(); showToast('Keranjang dikosongkan'); }

function cartTotal(){
  return Object.values(cart).reduce((sum,item)=>{
    const p = products.find(x=>x.id===item.productId);
    return sum + p.price*item.qty;
  },0);
}
function cartCount(){
  return Object.values(cart).reduce((s,i)=>s+i.qty,0);
}

function renderCartAll(){
  renderCartBadge();
  renderCartDrawer();
  renderSummary();
}

function renderCartBadge(){
  document.getElementById('cartBadge').textContent = cartCount();
}

function renderCartDrawer(){
  const wrap = document.getElementById('cartItems');
  const keys = Object.keys(cart);
  if(keys.length===0){
    wrap.innerHTML = `<div class="empty-note">Keranjang masih kosong.<br>Yuk pilih produk favoritmu ✦</div>`;
  } else {
    wrap.innerHTML = keys.map(key=>{
      const item = cart[key];
      const p = products.find(x=>x.id===item.productId);
      return `<div class="cart-item">
        <div class="ci-img"><img src="${p.img}" alt=""></div>
        <div class="ci-info">
          <div class="ci-name">${p.name}</div>
          <div class="ci-meta">${item.variant? item.variant+' · ':''}${fmt(p.price)}</div>
          <div class="ci-qty">
            <button onclick="changeQty('${key}',-1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty('${key}',1)">+</button>
            <button class="ci-remove" onclick="removeItem('${key}')">Hapus</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }
  document.getElementById('cartTotal').textContent = fmt(cartTotal());
}

function renderSummary(){
  const wrap = document.getElementById('summaryList');
  const keys = Object.keys(cart);
  if(keys.length===0){
    wrap.innerHTML = `<div class="empty-note">Belum ada produk dipilih. Tambahkan dari katalog di atas.</div>`;
  } else {
    wrap.innerHTML = keys.map(key=>{
      const item = cart[key];
      const p = products.find(x=>x.id===item.productId);
      return `<div class="summary-item">
        <div><div class="si-name">${p.name}${item.variant? ' — '+item.variant:''}</div><div class="si-meta">x${item.qty}</div></div>
        <div>${fmt(p.price*item.qty)}</div>
      </div>`;
    }).join('');
  }
  document.getElementById('summaryTotal').textContent = fmt(cartTotal());
}

/* cart drawer open/close */
const cartDrawer = document.getElementById('cartDrawer');
const overlayDim = document.getElementById('overlayDim');
function openCart(){ cartDrawer.classList.add('open'); overlayDim.classList.add('show'); }
function closeCart(){ cartDrawer.classList.remove('open'); overlayDim.classList.remove('show'); }
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
overlayDim.addEventListener('click', ()=>{ closeCart(); closeSidebarMobile(); });
document.getElementById('btnResetCart').addEventListener('click', resetCart);

/* ================= SHIPPING SELECT ================= */
document.querySelectorAll('#shipRow .radio-pill').forEach(pill=>{
  pill.addEventListener('click', ()=>{
    document.querySelectorAll('#shipRow .radio-pill').forEach(p=>p.classList.remove('selected'));
    pill.classList.add('selected');
    pill.querySelector('input').checked = true;
    selectedShip = pill.dataset.ship;
  });
});

/* ================= PAYMENT GRID ================= */
function renderPayGrid(){
  const grid = document.getElementById('payGrid');
  grid.innerHTML = paymentMethods.map(m=>`
    <div class="pay-card" data-pay="${m.id}">
      <div class="pay-logo ${m.logoClass || ''}">${m.logo}</div>
      <div>
        <div class="pay-name">${m.name}</div>
        <div class="pay-sub">${m.sub}</div>
      </div>
    </div>`).join('');
  grid.querySelectorAll('.pay-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      grid.querySelectorAll('.pay-card').forEach(c=>c.classList.remove('selected'));
      card.classList.add('selected');
      selectedPayment = card.dataset.pay;
    });
  });
}

/* ================= PAYMENT MODAL — MULTI STEP FLOW ================= */
/* Steps: ebill -> method -> loading -> success */
const paymentModal = document.getElementById('paymentModal');
const rekMap = {
  seabank: {no:'9015-7739-6502', an:'Krisna Purwwaning Tyas'},
  dana: {no:'0814-6080-9441', an:'Purwantini'},
  gopay: {no:'0814-6080-9441', an:'Krisna Purwaning Tyas'},
};
const PROMO_CODE = 'districtwear06';
const PROMO_DISCOUNT = 15000;
let promoApplied = false;
let orderId = null;

document.getElementById('btnLanjutBayar').addEventListener('click', ()=>{
  if(cartCount()===0){ showToast('Keranjang masih kosong'); return; }
  if(!selectedPayment){ showToast('Pilih metode pembayaran dahulu'); return; }
  promoApplied = false;
  orderId = 'DW-' + Date.now().toString().slice(-8);
  renderEbillStep();
  paymentModal.classList.add('show');
});
document.getElementById('modalClose').addEventListener('click', closePaymentModal);
paymentModal.addEventListener('click', e=>{ if(e.target===paymentModal) closePaymentModal(); });
function closePaymentModal(){ paymentModal.classList.remove('show'); }

function finalTotal(){
  return Math.max(cartTotal() - (promoApplied ? PROMO_DISCOUNT : 0), 0);
}

/* ---- STEP 1: E-BILL ---- */
function renderEbillStep(){
  const content = document.getElementById('modalContent');
  const items = Object.values(cart).map(item=>{
    const p = products.find(x=>x.id===item.productId);
    return `<div class="modal-detail" style="display:flex;justify-content:space-between;margin-bottom:6px;padding:10px 14px;">
      <span>${p.name}${item.variant? ' — '+item.variant:''} x${item.qty}</span><b>${fmt(p.price*item.qty)}</b>
    </div>`;
  }).join('');
  content.innerHTML = `
    <div class="ebill-eyebrow">E-BILL · ${orderId}</div>
    <h4>Konfirmasi Pembayaran</h4>
    <div class="m-sub">Periksa kembali detail pesananmu sebelum lanjut membayar</div>
    <div class="ebill-items">${items}</div>
    <div class="ebill-row"><span>Subtotal</span><span>${fmt(cartTotal())}</span></div>
    <div class="ebill-row" id="ebillDiscountRow" style="display:${promoApplied?'flex':'none'};color:#2f6b3a;">
      <span>Diskon (${PROMO_CODE})</span><span>− ${fmt(PROMO_DISCOUNT)}</span>
    </div>
    <div class="promo-box">
      <input type="text" id="promoInput" placeholder="Punya kode promo?" ${promoApplied?'disabled value="'+PROMO_CODE+'"':''}>
      <button class="copy-btn" id="promoApplyBtn" ${promoApplied?'disabled':''}>${promoApplied?'Terpakai ✓':'Terapkan'}</button>
    </div>
    <div class="modal-total" id="ebillTotal">${fmt(finalTotal())}</div>
    <button class="btn-main" style="width:100%;" id="btnToMethod">Lanjutkan Pembayaran →</button>
  `;
  document.getElementById('promoApplyBtn').addEventListener('click', applyPromo);
  document.getElementById('promoInput').addEventListener('keydown', e=>{ if(e.key==='Enter') applyPromo(); });
  document.getElementById('btnToMethod').addEventListener('click', renderMethodStep);
}

function applyPromo(){
  const val = document.getElementById('promoInput').value.trim().toLowerCase();
  if(val === PROMO_CODE){
    promoApplied = true;
    showToast('Kode promo berhasil dipakai, diskon Rp 15.000');
    renderEbillStep();
  } else {
    showToast('Kode promo tidak valid');
  }
}

/* ---- STEP 2: METHOD DETAIL (QR / Rekening) ---- */
function renderMethodStep(){
  const content = document.getElementById('modalContent');
  const total = finalTotal();
  let html = '';
  if(selectedPayment==='cash'){
    html = `
      <div class="ebill-eyebrow">METODE PEMBAYARAN</div>
      <h4>Pembayaran Cash</h4>
      <div class="m-sub">Bayar langsung di toko / saat produk diambil</div>
      <div class="modal-total">${fmt(total)}</div>
      <div class="modal-detail">Silakan siapkan uang tunai sesuai total di atas. Pembayaran dilakukan saat Take di toko atau saat kurir mengantar (COD).</div>
    `;
  } else if(selectedPayment==='qris'){
    html = `
      <div class="ebill-eyebrow">METODE PEMBAYARAN</div>
      <h4>QRIS</h4>
      <div class="m-sub">Scan QR di bawah menggunakan e-wallet / m-banking apapun</div>
      <div class="qr-img"><img src="qris-districtwear.jpeg" alt="QRIS District Wear"></div>
      <div class="modal-total">${fmt(total)}</div>
      <div class="modal-detail">Pastikan nominal yang dibayar sesuai total, lalu tekan lanjutkan setelah pembayaran berhasil.</div>
    `;
  } else {
    const m = paymentMethods.find(x=>x.id===selectedPayment);
    const rek = rekMap[selectedPayment];
    html = `
      <div class="ebill-eyebrow">METODE PEMBAYARAN</div>
      <h4>${m.name}</h4>
      <div class="m-sub">Transfer ke nomor rekening di bawah ini</div>
      <div class="modal-total">${fmt(total)}</div>
      <div class="modal-detail">
        No. Rekening: <b>${rek.no}</b><button class="copy-btn" onclick="copyText('${rek.no}')">Copy</button><br>
        A/N: <b>${rek.an}</b>
      </div>
      <div class="modal-detail">Setelah transfer, tekan lanjutkan untuk menyelesaikan proses pembayaran.</div>
    `;
  }
  html += `<button class="btn-main" style="width:100%;margin-top:6px;" id="btnToLoading">Lanjutkan →</button>`;
  content.innerHTML = html;
  document.getElementById('btnToLoading').addEventListener('click', renderLoadingStep);
}

/* ---- STEP 3: LOADING ANIMATION (3s) ---- */
function renderLoadingStep(){
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div class="loading-wrap">
      <div class="loading-rings">
        <span class="ring r1"></span><span class="ring r2"></span><span class="ring r3"></span>
        <div class="loading-mark">DW</div>
      </div>
      <h4 style="margin-top:22px;">Memproses Pembayaran</h4>
      <div class="m-sub">Mohon tunggu sebentar, jangan tutup halaman ini…</div>
      <div class="loading-bar"><div class="loading-bar-fill"></div></div>
    </div>
  `;
  setTimeout(renderSuccessStep, 3000);
}

/* ---- STEP 4: SUCCESS ---- */
function renderSuccessStep(){
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div class="success-wrap">
      <div class="success-check">
        <svg viewBox="0 0 52 52" width="64" height="64"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="2" class="success-circle"/><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M15 27l7 7 15-15" class="success-tick"/></svg>
      </div>
      <h4>Pembayaran Selesai</h4>
      <div class="m-sub">Order ${orderId} berhasil dikonfirmasi</div>
      <div class="modal-total">${fmt(finalTotal())}</div>
      <div class="modal-detail">Terima kasih telah berbelanja di District Wear. Klik tombol di bawah untuk mengirim konfirmasi pesananmu via WhatsApp.</div>
      <button class="btn-wa" style="margin-top:6px;" onclick="closePaymentModal(); document.getElementById('btnKirimWa').click();">Kirim Konfirmasi via WhatsApp ↗</button>
      <button class="btn-ghost" style="width:100%;margin-top:10px;" onclick="closePaymentModal();">Tutup</button>
    </div>
  `;
}

function copyText(t){
  navigator.clipboard.writeText(t.replace(/-/g,'')).then(()=>showToast('Nomor rekening disalin'));
}

/* ================= KIRIM WHATSAPP ================= */
document.getElementById('btnKirimWa').addEventListener('click', ()=>{
  if(cartCount()===0){ showToast('Keranjang masih kosong'); return; }
  const name = document.getElementById('fName').value.trim();
  const address = document.getElementById('fAddress').value.trim();
  const ig = document.getElementById('fIg').value.trim();
  const phone = document.getElementById('fPhone').value.trim();

  if(!name || !phone){ showToast('Isi nama dan no. HP dahulu'); return; }
  if(selectedShip==='delivery' && !address){ showToast('Isi alamat untuk pengiriman Delivery'); return; }

  const payName = selectedPayment ? paymentMethods.find(m=>m.id===selectedPayment).name : 'Belum dipilih';
  const shipName = selectedShip==='pickup' ? 'Take (Ambil di toko)' : 'Delivery (Kurir)';

  let productLines = Object.values(cart).map(item=>{
    const p = products.find(x=>x.id===item.productId);
    return `• ${p.name}${item.variant? ' ('+item.variant+')':''} x${item.qty} — ${fmt(p.price*item.qty)}`;
  }).join('\n');

  const discountLine = promoApplied ? `\nDiskon (${PROMO_CODE}): − ${fmt(PROMO_DISCOUNT)}` : '';
  const orderLine = orderId ? `Order ID: ${orderId}\n` : '';

  const msg =
`Halo District Wear, saya ingin memesan produk berikut ✦

${orderLine}*DATA PEMESAN*
Nama: ${name}
Alamat: ${address || '-'}
Instagram: ${ig || '-'}
No. HP: ${phone}

*DETAIL PESANAN*
${productLines}

Subtotal: ${fmt(cartTotal())}${discountLine}
Total Bayar: ${fmt(finalTotal())}

*PENGIRIMAN*: ${shipName}
*PEMBAYARAN*: ${payName}

Mohon konfirmasinya, terima kasih! 🙏`;

  const url = `https://wa.me/6281460809441?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

/* ================= TOAST ================= */
let toastTimer;
function showToast(text){
  const toast = document.getElementById('toast');
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'), 2400);
}

/* ================= NAV HELPERS ================= */
function scrollToId(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth', block:'start'});
}

/* ================= MOBILE SIDEBAR ================= */
const sidebar = document.getElementById('sidebar');
document.getElementById('hamburger').addEventListener('click', ()=>{
  sidebar.classList.add('open'); overlayDim.classList.add('show');
});
document.getElementById('sidebarClose').addEventListener('click', closeSidebarMobile);
function closeSidebarMobile(){ sidebar.classList.remove('open'); overlayDim.classList.remove('show'); }

/* ================= INIT ================= */
renderCatalog();
renderHero();
renderPayGrid();
renderCartAll();
handleWelcomeScroll();
