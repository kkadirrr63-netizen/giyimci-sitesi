// ===== ÜRÜN VERİTABANI =====
const products = [
  { id:1,  name:"Air Max 270 Kadın",      brand:"Nike",         cat:"kadin", price:2499, oldPrice:2999, emoji:"👟", badge:"Yeni",      sizeType:"shoe",     sizes:["36","37","38","39","40","41"], outOfStock:["40"], desc:"Nike Air Max 270, maksimum konfor için büyük Air ünitesiyle tasarlandı. Hafif yapısı ve şık görünümüyle günlük kullanım için ideal." },
  { id:2,  name:"Ultraboost 22 Kadın",    brand:"Adidas",       cat:"kadin", price:3199, oldPrice:null, emoji:"👠", badge:"Çok Satan",  sizeType:"shoe",     sizes:["36","37","38","39","40","41"], outOfStock:[], desc:"Adidas Ultraboost 22, geri dönüştürülmüş malzemelerden üretilmiş, enerji geri kazanımı yüksek koşu ayakkabısı." },
  { id:3,  name:"Softride Enzo Kadın",    brand:"Puma",         cat:"kadin", price:1799, oldPrice:2199, emoji:"🥿", badge:"İndirim",    sizeType:"shoe",     sizes:["36","37","38","39","40"],      outOfStock:["36"], desc:"Puma Softride Enzo, yumuşak ara tabanı ile uzun günlerde bile ayaklarınızı rahat tutar." },
  { id:4,  name:"Newton Ridge Kadın Bot", brand:"Columbia",     cat:"kadin", price:2899, oldPrice:null, emoji:"🥾", badge:null,         sizeType:"shoe",     sizes:["36","37","38","39","40","41"], outOfStock:[], desc:"Columbia Newton Ridge, su geçirmez yapısı ve sağlam tabanıyla doğa yürüyüşleri için üretildi." },
  { id:5,  name:"HOVR Phantom Kadın",     brand:"Under Armour", cat:"kadin", price:2199, oldPrice:null, emoji:"👟", badge:null,         sizeType:"shoe",     sizes:["36","37","38","39","40"],      outOfStock:["39"], desc:"Under Armour HOVR Phantom, sıfır yerçekimi hissi veren HOVR teknolojisiyle donatılmış." },
  { id:6,  name:"Fresh Foam 880 Kadın",   brand:"New Balance",  cat:"kadin", price:2699, oldPrice:null, emoji:"👟", badge:"Yeni",       sizeType:"shoe",     sizes:["36","37","38","39","40","41"], outOfStock:[], desc:"New Balance Fresh Foam 880, uzun mesafe koşucuları için geliştirilmiş premium köpük taban." },
  { id:7,  name:"Dri-FIT Kadın Tayt",     brand:"Nike",         cat:"kadin", price:899,  oldPrice:1199, emoji:"🩱", badge:"İndirim",    sizeType:"clothing", sizes:["XS","S","M","L","XL"],        outOfStock:["XS"], desc:"Nike Dri-FIT teknolojisi nemi uzaklaştırarak antrenman boyunca kuru kalmanızı sağlar." },
  { id:8,  name:"Tiro 23 Kadın Eşofman",  brand:"Adidas",       cat:"kadin", price:1299, oldPrice:null, emoji:"🧥", badge:"Çok Satan",  sizeType:"clothing", sizes:["XS","S","M","L","XL","XXL"],  outOfStock:[], desc:"Adidas Tiro 23, geri dönüştürülmüş polyester ile üretilmiş, spor ve günlük kullanıma uygun eşofman." },
  { id:9,  name:"Air Force 1 Erkek",      brand:"Nike",         cat:"erkek", price:2799, oldPrice:null, emoji:"👟", badge:"Klasik",     sizeType:"shoe",     sizes:["40","41","42","43","44","45"], outOfStock:[], desc:"Nike Air Force 1, 1982'den bu yana ikonik tasarımıyla sokak stilinin vazgeçilmezi." },
  { id:10, name:"Stan Smith Erkek",        brand:"Adidas",       cat:"erkek", price:1999, oldPrice:2499, emoji:"👟", badge:"İndirim",    sizeType:"shoe",     sizes:["40","41","42","43","44","45"], outOfStock:["44"], desc:"Adidas Stan Smith, temiz ve minimalist tasarımıyla her kombine uyum sağlayan klasik tenis ayakkabısı." },
  { id:11, name:"RS-X Erkek",             brand:"Puma",         cat:"erkek", price:1699, oldPrice:null, emoji:"👟", badge:"Yeni",       sizeType:"shoe",     sizes:["40","41","42","43","44"],      outOfStock:[], desc:"Puma RS-X, 80'lerin koşu ayakkabısından ilham alan kalın tabanlı retro tasarım." },
  { id:12, name:"Watertight Erkek Mont",  brand:"Columbia",     cat:"erkek", price:3499, oldPrice:null, emoji:"🧥", badge:"Çok Satan",  sizeType:"clothing", sizes:["S","M","L","XL","XXL"],       outOfStock:["S"], desc:"Columbia Watertight, Omni-Tech su geçirmez membranı ile yağmurlu havalarda tam koruma sağlar." },
  { id:13, name:"Charged Assert Erkek",   brand:"Under Armour", cat:"erkek", price:1899, oldPrice:null, emoji:"👟", badge:null,         sizeType:"shoe",     sizes:["40","41","42","43","44","45"], outOfStock:[], desc:"Under Armour Charged Assert, Charged Cushioning ara tabanı ile her adımda enerji geri kazanımı." },
  { id:14, name:"574 Erkek",              brand:"New Balance",  cat:"erkek", price:2299, oldPrice:2799, emoji:"👟", badge:"İndirim",    sizeType:"shoe",     sizes:["40","41","42","43","44","45"], outOfStock:["41"], desc:"New Balance 574, 1988'den bu yana üretilen, ENCAP ara taban teknolojisiyle desteklenmiş ikonik model." },
  { id:15, name:"Tech Fleece Erkek",      brand:"Nike",         cat:"erkek", price:2199, oldPrice:null, emoji:"🩳", badge:null,         sizeType:"clothing", sizes:["S","M","L","XL","XXL"],       outOfStock:[], desc:"Nike Tech Fleece, hafif ama sıcak tutan özel kumaşıyla spor ve şık görünümü bir arada sunar." },
  { id:16, name:"Essentials Erkek Hoodie",brand:"Adidas",       cat:"erkek", price:1099, oldPrice:null, emoji:"👕", badge:null,         sizeType:"clothing", sizes:["XS","S","M","L","XL","XXL"],  outOfStock:["XXL"], desc:"Adidas Essentials Hoodie, %70 geri dönüştürülmüş malzeme ile üretilmiş, günlük kullanım için ideal." },
  { id:17, name:"Air Max 90 Çocuk",       brand:"Nike",         cat:"cocuk", price:1599, oldPrice:null, emoji:"👟", badge:"Yeni",       sizeType:"kids",     sizes:["28","29","30","31","32","33","34","35"], outOfStock:[], desc:"Nike Air Max 90 Çocuk, ebeveynlerin sevdiği ikonik tasarımı çocuk ayaklarına uyarladı." },
  { id:18, name:"Tensaur Run Çocuk",      brand:"Adidas",       cat:"cocuk", price:999,  oldPrice:null, emoji:"👟", badge:"Çok Satan",  sizeType:"kids",     sizes:["28","29","30","31","32","33","34"],      outOfStock:["28"], desc:"Adidas Tensaur Run, kolay giyip çıkarma sistemi ve dayanıklı tabanıyla aktif çocuklar için." },
  { id:19, name:"Anzarun Çocuk",          brand:"Puma",         cat:"cocuk", price:899,  oldPrice:1099, emoji:"👟", badge:"İndirim",    sizeType:"kids",     sizes:["29","30","31","32","33","34","35"],      outOfStock:[], desc:"Puma Anzarun, hafif yapısı ve nefes alabilen üst yüzeyi ile çocukların aktif günlerine eşlik eder." },
  { id:20, name:"Youth Bugaboot Bot",     brand:"Columbia",     cat:"cocuk", price:1799, oldPrice:null, emoji:"🥾", badge:"Kış",        sizeType:"kids",     sizes:["30","31","32","33","34","35"],           outOfStock:["35"], desc:"Columbia Youth Bugaboot, -32°C'ye kadar sıcak tutan yalıtım ve su geçirmez yapısıyla kış botu." },
  { id:21, name:"Charged Rogue Çocuk",   brand:"Under Armour", cat:"cocuk", price:1299, oldPrice:null, emoji:"👟", badge:null,         sizeType:"kids",     sizes:["28","29","30","31","32","33"],           outOfStock:[], desc:"Under Armour Charged Rogue, büyüyen ayaklar için ekstra destek ve Charged Cushioning teknolojisi." },
  { id:22, name:"570 Çocuk",             brand:"New Balance",  cat:"cocuk", price:1199, oldPrice:null, emoji:"👟", badge:"Yeni",       sizeType:"kids",     sizes:["29","30","31","32","33","34","35"],      outOfStock:[], desc:"New Balance 570, çocukların aktif yaşamı için tasarlanmış, dayanıklı ve konforlu spor ayakkabı." },
  { id:23, name:"Sportswear Çocuk Set",  brand:"Nike",         cat:"cocuk", price:799,  oldPrice:999,  emoji:"👕", badge:"İndirim",    sizeType:"kids",     sizes:["2-3 Yaş","4-5 Yaş","6-7 Yaş","8-9 Yaş","10-11 Yaş","12-13 Yaş"], outOfStock:[], desc:"Nike Sportswear Çocuk Seti, yumuşak pamuklu kumaşı ve rahat kesimiyle günlük kullanım için ideal." },
  { id:24, name:"Tiro Çocuk Eşofman",   brand:"Adidas",       cat:"cocuk", price:699,  oldPrice:null, emoji:"🧥", badge:null,         sizeType:"kids",     sizes:["2-3 Yaş","4-5 Yaş","6-7 Yaş","8-9 Yaş","10-11 Yaş","12-13 Yaş"], outOfStock:["2-3 Yaş"], desc:"Adidas Tiro Çocuk Eşofmanı, geri dönüştürülmüş malzeme ve esnek yapısıyla hareket özgürlüğü sağlar." },
];

// ===== STATE =====
let cart = [];
let wishlist = [];
let currentCat = "hepsi";
let currentBrand = null;
let currentBadge = null;
let searchQuery = "";
const selectedSizes = {};

// ===== RENDER =====
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  const info = document.getElementById("resultsInfo");
  info.textContent = list.length > 0 ? `${list.length} ürün listeleniyor` : "";
  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 0;color:rgba(245,240,232,0.3)">
      <div style="font-size:56px;margin-bottom:16px">🔍</div>
      <p style="letter-spacing:2px;font-size:13px">ÜRÜN BULUNAMADI</p></div>`;
    return;
  }
  grid.innerHTML = list.map((p, i) => {
    const inWish = wishlist.includes(p.id);
    const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
    return `
    <div class="product-card" style="animation-delay:${i * 0.05}s" onclick="openModal(${p.id})">
      <div class="product-img">
        <span>${p.emoji}</span>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        ${discount ? `<span class="discount-badge">-%${discount}</span>` : ""}
        <button class="fav-btn ${inWish ? 'active' : ''}" onclick="event.stopPropagation();toggleWish(${p.id},this)">
          ${inWish ? "❤️" : "🤍"}
        </button>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${catLabel(p.cat)}</div>
        <div class="size-selector" id="sizes-${p.id}" onclick="event.stopPropagation()">
          ${p.sizes.map(s => {
            const oos = p.outOfStock.includes(s);
            return `<button class="size-btn${oos ? " disabled" : ""}"
              onclick="${oos ? "" : `selectSize(${p.id},'${s}',this)`}">${s}</button>`;
          }).join("")}
        </div>
        <div class="product-footer">
          <div>
            <div class="product-price">${p.price.toLocaleString("tr-TR")} TL</div>
            ${p.oldPrice ? `<div class="old-price">${p.oldPrice.toLocaleString("tr-TR")} TL</div>` : ""}
          </div>
          <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})">+ Sepet</button>
        </div>
      </div>
    </div>`;
  }).join("");
}

function catLabel(cat) {
  return { kadin:"Kadın", erkek:"Erkek", cocuk:"Çocuk" }[cat] || cat;
}

// ===== BEDEN =====
function selectSize(productId, size, btn) {
  selectedSizes[productId] = size;
  document.getElementById(`sizes-${productId}`)
    .querySelectorAll(".size-btn:not(.disabled)")
    .forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
}

// ===== FİLTRELEME =====
function filterCat(cat, btn) {
  currentCat = cat; currentBrand = null; currentBadge = null; searchQuery = "";
  document.getElementById("searchInput").value = "";
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  applyFilters();
  document.getElementById("urunler").scrollIntoView({ behavior:"smooth" });
}

function filterBrand(brand) {
  currentBrand = brand; currentCat = "hepsi"; currentBadge = null; searchQuery = "";
  document.getElementById("searchInput").value = "";
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab")[0].classList.add("active");
  applyFilters();
  document.getElementById("urunler").scrollIntoView({ behavior:"smooth" });
  showToast(`${brand} ürünleri gösteriliyor`);
}

function filterBadge(badge, btn) {
  currentBadge = currentBadge === badge ? null : badge;
  currentCat = "hepsi"; currentBrand = null;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  if (currentBadge && btn) btn.classList.add("active");
  else document.querySelectorAll(".tab")[0].classList.add("active");
  applyFilters();
  document.getElementById("urunler").scrollIntoView({ behavior:"smooth" });
}

function liveSearch(val) {
  searchQuery = val.toLowerCase();
  currentCat = "hepsi"; currentBrand = null; currentBadge = null;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab")[0].classList.add("active");
  applyFilters();
}

function applyFilters() {
  let list = [...products];
  if (currentCat !== "hepsi") list = list.filter(p => p.cat === currentCat);
  if (currentBrand) list = list.filter(p => p.brand === currentBrand);
  if (currentBadge) list = list.filter(p => p.badge === currentBadge);
  if (searchQuery) list = list.filter(p =>
    p.name.toLowerCase().includes(searchQuery) ||
    p.brand.toLowerCase().includes(searchQuery)
  );
  sortList(list);
}

function sortProducts() { applyFilters(); }

function sortList(list) {
  const val = document.getElementById("sortSelect").value;
  if (val === "low")  list.sort((a,b) => a.price - b.price);
  if (val === "high") list.sort((a,b) => b.price - a.price);
  if (val === "name") list.sort((a,b) => a.name.localeCompare(b.name, "tr"));
  renderProducts(list);
}

// ===== ÜRÜN DETAY MODAL =====
function openModal(id) {
  const p = products.find(x => x.id === id);
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
  document.getElementById("modalBody").innerHTML = `
    <div class="modal-img">${p.emoji}</div>
    <div class="modal-info">
      <div class="product-brand" style="font-size:12px;margin-bottom:8px">${p.brand}</div>
      <h2 style="font-family:'Playfair Display',serif;font-size:28px;margin-bottom:8px">${p.name}</h2>
      <div style="font-size:12px;color:rgba(245,240,232,0.4);margin-bottom:16px">${catLabel(p.cat)}</div>
      <p style="font-size:14px;color:rgba(245,240,232,0.6);line-height:1.8;margin-bottom:24px">${p.desc}</p>
      <div style="margin-bottom:20px">
        <div style="font-size:11px;letter-spacing:2px;color:var(--gold);margin-bottom:10px">BEDEN SEÇ</div>
        <div class="size-selector" id="modal-sizes-${p.id}">
          ${p.sizes.map(s => {
            const oos = p.outOfStock.includes(s);
            return `<button class="size-btn${oos ? " disabled" : ""}"
              onclick="${oos ? "" : `selectSize(${p.id},'${s}',this);document.getElementById('modal-sizes-${p.id}').querySelectorAll('.size-btn:not(.disabled)').forEach(b=>b.classList.remove('selected'));this.classList.add('selected')`}">${s}</button>`;
          }).join("")}
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
        <div class="product-price" style="font-size:28px">${p.price.toLocaleString("tr-TR")} TL</div>
        ${p.oldPrice ? `<div class="old-price" style="font-size:16px">${p.oldPrice.toLocaleString("tr-TR")} TL</div>` : ""}
        ${discount ? `<span style="background:var(--gold);color:var(--black);padding:4px 10px;border-radius:3px;font-size:12px;font-weight:700">-%${discount}</span>` : ""}
      </div>
      <div style="display:flex;gap:12px">
        <button class="btn-primary" style="flex:1" onclick="addToCart(${p.id});closeModal()">Sepete Ekle</button>
        <button class="icon-btn" onclick="toggleWish(${p.id},this)" style="width:48px;height:48px;font-size:20px">${wishlist.includes(p.id) ? "❤️" : "🤍"}</button>
      </div>
      <div class="modal-features">
        <div class="modal-feat">🚚 Ücretsiz Kargo</div>
        <div class="modal-feat">↩️ 30 Gün İade</div>
        <div class="modal-feat">🔒 Güvenli Ödeme</div>
      </div>
    </div>`;
  document.getElementById("productModal").classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("productModal").classList.remove("open");
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ===== FAVORİLER =====
function toggleWish(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    if (btn) btn.textContent = "🤍";
    if (btn) btn.classList.remove("active");
  } else {
    wishlist.push(id);
    if (btn) btn.textContent = "❤️";
    if (btn) btn.classList.add("active");
    showToast("Favorilere eklendi");
  }
  updateWishCount();
  updateWishUI();
}

function updateWishCount() {
  const el = document.getElementById("wishCount");
  el.textContent = wishlist.length;
  el.style.display = wishlist.length > 0 ? "inline" : "none";
}

function updateWishUI() {
  const el = document.getElementById("wishItems");
  if (wishlist.length === 0) {
    el.innerHTML = `<div class="empty-cart"><div>🤍</div><p>Favori ürün yok</p></div>`;
    return;
  }
  el.innerHTML = wishlist.map(id => {
    const p = products.find(x => x.id === id);
    return `<div class="cart-item">
      <div class="cart-item-emoji">${p.emoji}</div>
      <div class="cart-item-info"><strong>${p.name}</strong><span>${p.brand}</span></div>
      <div class="cart-item-price">${p.price.toLocaleString("tr-TR")} TL</div>
      <button class="remove-btn" onclick="toggleWish(${p.id})">✕</button>
    </div>`;
  }).join("");
}

function toggleWishlist() {
  document.getElementById("wishPanel").classList.toggle("open");
  document.getElementById("wishOverlay").classList.toggle("open");
}
function closeWishlist() {
  document.getElementById("wishPanel").classList.remove("open");
  document.getElementById("wishOverlay").classList.remove("open");
}

// ===== SEPET =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const size = selectedSizes[id];
  if (!size) {
    showToast("Lütfen önce bir beden seçin");
    const container = document.getElementById(`sizes-${id}`);
    if (container) {
      container.style.outline = "2px solid var(--gold)";
      container.style.borderRadius = "4px";
      setTimeout(() => { container.style.outline = "none"; }, 1500);
    }
    return;
  }
  const key = `${id}-${size}`;
  const existing = cart.find(c => c.key === key);
  if (existing) existing.qty++;
  else cart.push({ ...product, size, key, qty: 1 });
  updateCartUI();
  showToast(`${product.name} (${size}) sepete eklendi`);
  openCart();
}

function changeQty(key, delta) {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.key !== key);
  updateCartUI();
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s,c) => s + c.qty, 0);
  const total = cart.reduce((s,c) => s + c.price * c.qty, 0);
  document.querySelector(".cart-count").textContent = count;
  document.getElementById("cartTotal").textContent = total.toLocaleString("tr-TR") + " TL";
  const el = document.getElementById("cartItems");
  if (cart.length === 0) {
    el.innerHTML = `<div class="empty-cart"><div>🛍️</div><p>Sepetiniz boş</p></div>`;
    return;
  }
  el.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-emoji">${c.emoji}</div>
      <div class="cart-item-info">
        <strong>${c.name}</strong>
        <span>${c.brand} · Beden: ${c.size}</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        <div class="cart-item-price">${(c.price * c.qty).toLocaleString("tr-TR")} TL</div>
        <div class="qty-ctrl">
          <button onclick="changeQty('${c.key}',-1)">−</button>
          <span>${c.qty}</span>
          <button onclick="changeQty('${c.key}',1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart('${c.key}')">✕</button>
    </div>`).join("");
}

function openCart() {
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
}
function closeCart() {
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}
document.querySelector(".cart-btn").addEventListener("click", openCart);

// ===== SEARCH TOGGLE =====
function toggleSearch() {
  document.querySelector(".search-wrap").classList.toggle("open");
  if (document.querySelector(".search-wrap").classList.contains("open"))
    document.getElementById("searchInput").focus();
}

// ===== TOAST =====
function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

// ===== SCROLL TO TOP =====
window.addEventListener("scroll", () => {
  document.getElementById("scrollTop").classList.toggle("visible", window.scrollY > 400);
});

// ===== COUNTER ANİMASYONU =====
function animateCounters() {
  document.querySelectorAll(".stat-num[data-target]").forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step = Math.ceil(target / 30);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + (target >= 10 ? "" : "+");
      if (current >= target) { el.textContent = target + "+"; clearInterval(timer); }
    }, 40);
  });
}
setTimeout(animateCounters, 800);

// ===== KVKK =====
function closeCookie() {
  document.getElementById("cookieBanner").style.transform = "translateY(120%)";
}
setTimeout(() => {
  document.getElementById("cookieBanner").style.transform = "translateY(0)";
}, 1500);

// ===== HOŞGELDIN POPUP =====
function closeWelcome() {
  document.getElementById("welcomePopup").style.opacity = "0";
  document.getElementById("welcomePopup").style.transform = "translate(-50%,-50%) scale(0.9)";
  document.getElementById("welcomeOverlay").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("welcomePopup").style.display = "none";
    document.getElementById("welcomeOverlay").style.display = "none";
  }, 300);
}
setTimeout(() => {
  document.getElementById("welcomeOverlay").style.display = "block";
  document.getElementById("welcomePopup").style.display = "block";
  setTimeout(() => {
    document.getElementById("welcomeOverlay").style.opacity = "1";
    document.getElementById("welcomePopup").style.opacity = "1";
    document.getElementById("welcomePopup").style.transform = "translate(-50%,-50%) scale(1)";
  }, 50);
}, 3000);

// ===== LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 600);
  }, 1200);
});

// ===== CANVAS PARTICLES =====
(function () {
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  let W, H, particles = [];
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  function Particle() {
    this.x = Math.random() * W; this.y = Math.random() * H;
    this.r = Math.random() * 1.2 + 0.3;
    this.sx = (Math.random() - 0.5) * 0.3; this.sy = (Math.random() - 0.5) * 0.3;
    this.alpha = Math.random() * 0.4 + 0.05;
    this.gold = Math.random() > 0.55;
  }
  function init() { resize(); particles = Array.from({ length: 130 }, () => new Particle()); }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? `rgba(201,168,76,${p.alpha})` : `rgba(245,240,232,${p.alpha * 0.3})`;
      ctx.fill();
      p.x += p.sx; p.y += p.sy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    });
    const golds = particles.filter(p => p.gold);
    for (let i = 0; i < golds.length; i++) for (let j = i+1; j < golds.length; j++) {
      const dx = golds[i].x - golds[j].x, dy = golds[i].y - golds[j].y;
      const d = Math.sqrt(dx*dx + dy*dy);
      if (d < 110) {
        ctx.beginPath(); ctx.moveTo(golds[i].x, golds[i].y); ctx.lineTo(golds[j].x, golds[j].y);
        ctx.strokeStyle = `rgba(201,168,76,${0.07*(1-d/110)})`; ctx.lineWidth = 0.5; ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener("resize", resize);
  init(); draw();
})();

// ===== MARQUEE =====
(function () {
  const items = ["Nike","✦","Adidas","✦","Puma","✦","Columbia","✦","New Balance","✦","Under Armour","✦","Ücretsiz Kargo","✦","30 Gün İade","✦","Güvenli Ödeme","✦"];
  const track = document.getElementById("marqueeTrack");
  if (!track) return;
  track.innerHTML = [...items,...items].map(t =>
    t === "✦" ? `<span class="dot">${t}</span>` : `<span>${t}</span>`
  ).join("");
})();

// ===== SCROLL FADE-IN =====
(function () {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity="1"; e.target.style.transform="translateY(0)"; }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".marka-card, .banner-content").forEach(el => {
    el.style.opacity="0"; el.style.transform="translateY(20px)";
    el.style.transition="opacity 0.6s ease, transform 0.6s ease";
    obs.observe(el);
  });
})();

// ===== INIT =====
renderProducts(products);
updateCartUI();
updateWishUI();
