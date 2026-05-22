/* ========= MAISON — script.js ========= */

/* --- DATA --- */
const PRODUCTS = [
  { id:1, name:"Oversized T-Shirt", brand:"MAISON", cat:"T-Shirts", price:49, old:89, disc:45, img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", badge:"NEW", rating:4.8, sizes:["XS","S","M","L","XL"], colors:["#000","#fff","#c9a84c"], fabric:"100% Egyptian Cotton", fit:"Regular Fit", desc:"A wardrobe essential crafted from premium Egyptian cotton for unparalleled softness." },
  { id:2, name:"Noir Oversized Hoodie", brand:"MAISON", cat:"Hoodies", price:129, old:189, disc:32, img:"https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80", badge:"HOT", rating:4.9, sizes:["S","M","L","XL","XXL"], colors:["#000","#333","#888"], fabric:"French Terry Fleece", fit:"Oversized Fit", desc:"Street-ready comfort meets luxury in this oversized hoodie with dropped shoulders." },
  { id:3, name:"Structured Leather Jacket", brand:"MAISON", cat:"Jackets", price:299, old:399, disc:25, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80", badge:"SALE", rating:4.7, sizes:["S","M","L","XL"], colors:["#1a1a1a","#4a4a3a","#8b7355"], fabric:"Italian Wool Blend", fit:"Slim Fit", desc:"A sophisticated jacket tailored from premium Italian wool. The cornerstone of formal dressing." },
  { id:4, name:"High Rise Slim Jeans", brand:"MAISON", cat:"Jeans", price:159, old:199, disc:20, img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", badge:"", rating:4.6, sizes:["26","28","30","32","34"], colors:["#1a2744","#000","#5a5a5a"], fabric:"Japanese Selvedge Denim", fit:"Slim Fit", desc:"Crafted from authentic Japanese selvedge denim, these jeans only get better with time." },
  { id:5, name:"Nike Sports Shoes", brand:"MAISON", cat:"Shoes", price:249, old:349, disc:29, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", badge:"HOT", rating:4.9, sizes:["7","8","9","10","11","12"], colors:["#1a0a00","#000","#8b7355"], fabric:"Full-Grain Leather", fit:"Standard Width", desc:"Handcrafted in Italy from full-grain leather. A statement of timeless sophistication." },
  { id:6, name:"Satin Slip Dress", brand:"MAISON", cat:"Dresses", price:189, old:259, disc:27, img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80", badge:"NEW", rating:4.8, sizes:["XS","S","M","L"], colors:["#c9a84c","#000","#c0392b"], fabric:"Pure Satin Silk", fit:"Relaxed Fit", desc:"An effortlessly elegant satin slip dress that transitions from day to night." },
  { id:7, name:"Watch", brand:"MAISON", cat:"Watches", price:549, old:699, disc:21, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", badge:"", rating:4.9, sizes:["One Size"], colors:["#000","#c9a84c","#fff"], fabric:"Swiss Movement", fit:"38mm Case", desc:"Precision Swiss movement encased in brushed ceramic. Luxury measured in seconds." },
  { id:8, name:"Quilted Chain Bag", brand:"MAISON", cat:"Accessories", price:399, old:499, disc:20, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", badge:"SALE", rating:4.7, sizes:["One Size"], colors:["#000","#8b7355","#c9a84c"], fabric:"Lambskin Leather", fit:"Medium", desc:"A modern icon. The quilted chain bag in supple lambskin leather with gold-tone hardware." },
  { id:9, name:"Puma Sneakers", brand:"MAISON", cat:"Hoodies", price:179, old:229, disc:22, img:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80", badge:"NEW", rating:4.8, sizes:["XS","S","M","L","XL"], colors:["#c0392b","#1a2744","#c9a84c"], fabric:"Merino Wool", fit:"Regular Fit", desc:"Luxuriously soft merino wool sweater for the colder seasons." },
  { id:10, name:"Wide Leg Trousers", brand:"MAISON", cat:"Jeans", price:139, old:179, disc:22, img:"https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80", badge:"HOT", rating:4.6, sizes:["XS","S","M","L","XL"], colors:["#1a1a1a","#f5f0e8","#4a4a3a"], fabric:"Viscose Blend", fit:"Wide Leg", desc:"Effortlessly chic wide-leg trousers for the modern wardrobe." },
  { id:11, name:"Puffer Bag", brand:"MAISON", cat:"Jackets", price:329, old:449, disc:27, img:"https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400&q=80", badge:"SALE", rating:4.7, sizes:["S","M","L","XL"], colors:["#000","#1a2744","#c9a84c"], fabric:"Recycled Down Fill", fit:"Regular Fit", desc:"Stay warm in style with this luxurious puffer jacket featuring 90% recycled down fill." },
  { id:12, name:"Canvas Sneakers", brand:"MAISON", cat:"Shoes", price:119, old:159, disc:25, img:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&q=80", badge:"NEW", rating:4.5, sizes:["6","7","8","9","10","11"], colors:["#fff","#000","#c9a84c"], fabric:"Premium Canvas", fit:"Standard Width", desc:"Minimalist canvas sneakers with a vulcanized sole—forever stylish, endlessly versatile." },
];

/* --- STATE --- */
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let recentViewed = JSON.parse(localStorage.getItem('recent')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let filteredProducts = [...PRODUCTS];
let modalProduct = null, modalQty = 1;

/* --- UTILS --- */
const $ = id => document.getElementById(id);
const saveCart = () => localStorage.setItem('cart', JSON.stringify(cart));
const saveWish = () => localStorage.setItem('wishlist', JSON.stringify(wishlist));
const saveRecent = () => localStorage.setItem('recent', JSON.stringify(recentViewed));
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

function toast(msg) {
  const t = $('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function updateBadges() {
  const cc = cart.reduce((s, i) => s + i.qty, 0);
  const wc = wishlist.length;
  ['cartBadge'].forEach(id => $(id).textContent = cc);
  ['wishBadge'].forEach(id => $(id).textContent = wc);
  if ($('dashWish')) $('dashWish').textContent = wc;
  if ($('dashCart')) $('dashCart').textContent = cc;
}

function productCard(p, showRemoveWish = false) {
  const inW = wishlist.find(x => x.id === p.id);
  const badgeCls = p.badge === 'HOT' ? 'hot' : p.badge === 'SALE' ? 'sale' : '';
  return `<div class="product-card">
    <div class="product-img-wrap">
      ${p.badge ? `<span class="product-badge ${badgeCls}">${p.badge}</span>` : ''}
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="product-actions">
        <button class="act-btn ${inW?'active':''}" onclick="toggleWish(${p.id})" title="Wishlist"><i class="fas fa-heart"></i></button>
        <button class="act-btn" onclick="openModal(${p.id})" title="Quick View"><i class="fas fa-eye"></i></button>
      </div>
    </div>
    <div class="product-info">
      <p class="product-brand">${p.brand}</p>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-rating"><span class="stars">${stars(p.rating)}</span><span class="rating-num">(${p.rating})</span></div>
      <div class="product-price-row">
        <span class="price-now">$${p.price}</span>
        ${p.old ? `<span class="price-old">$${p.old}</span><span class="price-disc">-${p.disc}%</span>` : ''}
      </div>
      <button class="btn-add-cart" onclick="addToCart(${p.id})">Add to Bag</button>
    </div>
  </div>`;
}

/* --- PAGES --- */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $(`page-${name}`).classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
  if (name === 'shop') renderShop();
  if (name === 'wishlist') renderWishlist();
  if (name === 'cart') renderCart();
  if (name === 'account') renderAccount();
  if (name === 'home') { renderNewArrivals(); renderBestSellers(); }
}

function filterAndGo(cat) {
  showPage('shop');
  $('filterCat').value = cat;
  applyFilters();
}

/* --- HOME --- */
function renderNewArrivals() {
  const items = PRODUCTS.filter(p => p.badge === 'NEW').slice(0,4);
  $('newArrivalsGrid').innerHTML = items.map(p => productCard(p)).join('');
}
function renderBestSellers() {
  const items = [...PRODUCTS].sort((a,b) => b.rating - a.rating).slice(0,4);
  $('bestSellersGrid').innerHTML = items.map(p => productCard(p)).join('');
}

/* --- SHOP --- */
function renderShop() {
  $('shopGrid').innerHTML = filteredProducts.map(p => productCard(p)).join('');
  $('shopCount').textContent = `${filteredProducts.length} products`;
}

function applyFilters() {
  const cat = $('filterCat').value;
  const price = parseFloat($('filterPrice').value) || 500;
  const rating = parseFloat($('filterRating').value) || 0;
  const sort = $('filterSort').value;
  const q = $('shopSearch').value.toLowerCase().trim();
  filteredProducts = PRODUCTS.filter(p =>
    (!cat || p.cat === cat) && p.price <= price && p.rating >= rating &&
    (!q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q))
  );
  if (sort === 'lth') filteredProducts.sort((a,b) => a.price - b.price);
  else if (sort === 'htl') filteredProducts.sort((a,b) => b.price - a.price);
  else if (sort === 'rated') filteredProducts.sort((a,b) => b.rating - a.rating);
  renderShop();
}

function resetFilters() {
  $('filterCat').value = ''; $('filterPrice').value = 500; $('priceVal').textContent = '$500';
  $('filterRating').value = 0; $('filterSort').value = 'pop'; $('shopSearch').value = '';
  filteredProducts = [...PRODUCTS]; renderShop();
}

/* --- NAV SEARCH --- */
$('navSearch').addEventListener('input', function() {
  const q = this.value.trim();
  if (!q) return;
  filteredProducts = PRODUCTS.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.cat.toLowerCase().includes(q.toLowerCase()));
  showPage('shop');
});

/* --- WISHLIST --- */
function toggleWish(id) {
  const idx = wishlist.findIndex(x => x.id === id);
  const p = PRODUCTS.find(x => x.id === id);
  if (idx > -1) { wishlist.splice(idx, 1); toast(`Removed from wishlist`); }
  else { wishlist.push(p); toast(`Added to wishlist ♡`); }
  saveWish(); updateBadges();
  document.querySelectorAll('.page.active').forEach(() => {
    if ($('page-wishlist').classList.contains('active')) renderWishlist();
    if ($('page-shop').classList.contains('active')) renderShop();
    if ($('page-home').classList.contains('active')) { renderNewArrivals(); renderBestSellers(); }
  });
}

function renderWishlist() {
  const g = $('wishlistGrid');
  const e = $('wishlistEmpty');
  if (!wishlist.length) { g.innerHTML = ''; e.style.display = 'flex'; return; }
  e.style.display = 'none';
  g.innerHTML = wishlist.map(p => productCard(p, true)).join('');
  g.style.padding = '0 40px 80px'; g.style.maxWidth = '1400px'; g.style.margin = 'auto';
}

/* --- CART --- */
function addToCart(id, qty = 1, size = '', color = '') {
  const p = PRODUCTS.find(x => x.id === id);
  const existing = cart.find(x => x.id === id && x.size === size);
  if (existing) existing.qty += qty;
  else cart.push({ ...p, qty, size: size || p.sizes[0], color: color || p.colors[0] });
  saveCart(); updateBadges(); toast(`${p.name} added to bag 🛍`);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart(); updateBadges(); renderCart();
}

function changeCartQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(); updateBadges(); renderCart();
}

function renderCart() {
  const items = $('cartItems'), sum = $('cartSummary'), emp = $('cartEmpty');
  if (!cart.length) {
    items.innerHTML = ''; sum.innerHTML = ''; emp.style.display = 'flex'; return;
  }
  emp.style.display = 'none';
  items.innerHTML = cart.map(p => `
    <div class="cart-item">
      <img src="${p.img}" alt="${p.name}" />
      <div class="cart-item-info">
        <h4>${p.name}</h4>
        <p>${p.brand} · Size: ${p.size}</p>
        <div class="qty-row">
          <button onclick="changeCartQty(${p.id},-1)">−</button>
          <span>${p.qty}</span>
          <button onclick="changeCartQty(${p.id},1)">+</button>
          <span style="margin-left:auto;font-weight:600;color:var(--gold)">$${(p.price * p.qty).toFixed(2)}</span>
          <button class="cart-del" onclick="removeFromCart(${p.id})"><i class="fas fa-trash-alt"></i></button>
        </div>
      </div>
    </div>`).join('');
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = sub * 0.08, ship = sub > 99 ? 0 : 9.99, total = sub + tax + ship;
  sum.innerHTML = `<h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal</span><span>$${sub.toFixed(2)}</span></div>
    <div class="summary-row"><span>Tax (8%)</span><span>$${tax.toFixed(2)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${ship === 0 ? 'FREE' : '$'+ship.toFixed(2)}</span></div>
    <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
    <button class="btn-gold full-width" style="margin-top:20px" onclick="checkout()">Proceed to Checkout</button>`;
}

function checkout() {
  if (!currentUser) { toast('Please login to checkout'); showPage('account'); return; }
  cart = []; saveCart(); updateBadges();
  toast('Order placed successfully! 🎉');
  showPage('home');
}

/* --- MODAL --- */
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalProduct = p; modalQty = 1;
  addToRecent(p);
  $('modalImg').src = p.img; $('modalBrand').textContent = p.brand;
  $('modalName').textContent = p.name; $('modalPrice').textContent = `$${p.price}`;
  $('modalOld').textContent = p.old ? `$${p.old}` : ''; $('modalDisc').textContent = p.disc ? `-${p.disc}%` : '';
  $('modalDesc').textContent = p.desc; $('modalFabric').textContent = p.fabric; $('modalFit').textContent = p.fit;
  $('modalQty').textContent = 1;
  $('modalSizes').innerHTML = p.sizes.map((s,i) => `<button class="size-btn${i===0?' selected':''}" onclick="selectSize(this)">${s}</button>`).join('');
  $('modalColors').innerHTML = p.colors.map((c,i) => `<div class="color-dot${i===0?' selected':''}" style="background:${c}" onclick="selectColor(this)"></div>`).join('');
  $('modalAddCart').onclick = () => { addToCart(p.id, modalQty, getSelected('size-btn'), getSelected('color-dot', true)); closeModalBtn(); };
  $('modalAddWish').onclick = () => toggleWish(p.id);
  $('modalBg').classList.add('open');
}

function getSelected(cls, isBg = false) {
  const el = document.querySelector(`.${cls}.selected`);
  return el ? (isBg ? el.style.background : el.textContent) : '';
}
function selectSize(btn) { document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected')); btn.classList.add('selected'); }
function selectColor(dot) { document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('selected')); dot.classList.add('selected'); }
function changeQty(d) { modalQty = Math.max(1, modalQty + d); $('modalQty').textContent = modalQty; }
function closeModal(e) { if (e.target === $('modalBg')) closeModalBtn(); }
function closeModalBtn() { $('modalBg').classList.remove('open'); }

/* --- RECENTLY VIEWED --- */
function addToRecent(p) {
  recentViewed = recentViewed.filter(x => x.id !== p.id);
  recentViewed.unshift(p);
  if (recentViewed.length > 6) recentViewed.pop();
  saveRecent();
}

/* --- ACCOUNT --- */
function renderAccount() {
  if (currentUser) {
    $('authSection').style.display = 'none'; $('dashSection').style.display = 'block';
    $('dashName').textContent = currentUser.name; $('dashEmail').textContent = currentUser.email;
    $('dashAvatar').textContent = currentUser.name[0].toUpperCase();
    updateBadges();
    const rg = $('recentGrid');
    rg.innerHTML = recentViewed.length ? recentViewed.map(p => productCard(p)).join('') : '<p style="color:var(--text-muted)">No recently viewed products.</p>';
  } else {
    $('authSection').style.display = 'flex'; $('dashSection').style.display = 'none';
  }
}

function switchAuth(mode) {
  $('loginForm').style.display = mode === 'login' ? '' : 'none';
  $('signupForm').style.display = mode === 'signup' ? '' : 'none';
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  $(mode === 'login' ? 'loginTab' : 'signupTab').classList.add('active');
}

function handleLogin(e) {
  e.preventDefault();
  const email = $('loginEmail').value, pass = $('loginPass').value;
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.pass === pass);
  if (!user) { toast('Invalid credentials'); return; }
  currentUser = user;
  if ($('rememberMe').checked) localStorage.setItem('currentUser', JSON.stringify(user));
  toast(`Welcome back, ${user.name}! 👋`);
  renderAccount();
}

function handleSignup(e) {
  e.preventDefault();
  const name = $('signupName').value, email = $('signupEmail').value;
  const pass = $('signupPass').value, confirm = $('signupConfirm').value;
  if (pass !== confirm) { toast('Passwords do not match'); return; }
  if (pass.length < 6) { toast('Password must be at least 6 characters'); return; }
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (users.find(u => u.email === email)) { toast('Email already registered'); return; }
  const user = { name, email, pass };
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
  currentUser = user;
  localStorage.setItem('currentUser', JSON.stringify(user));
  toast(`Account created! Welcome, ${name} 🎉`);
  renderAccount();
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  toast('Logged out successfully');
  renderAccount();
}

/* --- SUPPORT --- */
function submitSupport(e) {
  e.preventDefault();
  const id = 'MAISON-' + Math.random().toString(36).substr(2,8).toUpperCase();
  toast(`Complaint submitted! Tracking ID: ${id}`);
  e.target.reset();
}

function toggleFaq(el) {
  const ans = el.nextElementSibling;
  el.classList.toggle('open'); ans.classList.toggle('open');
}

const CHAT_REPLIES = ["Thanks for reaching out! How can we help?","Our team is on it—usually 2–4 mins.","Could you share your order number?","We'll resolve this for you right away!","Is there anything else we can assist with?"];
let chatIdx = 0;
function openChat() { $('chatWidget').style.display = 'block'; if (!$('chatBody').children.length) addChatMsg(CHAT_REPLIES[0], 'bot'); }
function closeChat() { $('chatWidget').style.display = 'none'; }
function sendChat() {
  const inp = $('chatInput'); if (!inp.value.trim()) return;
  addChatMsg(inp.value.trim(), 'user'); inp.value = '';
  setTimeout(() => addChatMsg(CHAT_REPLIES[++chatIdx % CHAT_REPLIES.length], 'bot'), 800);
}
function addChatMsg(text, type) {
  const b = $('chatBody');
  b.innerHTML += `<div class="chat-msg ${type}">${text}</div>`;
  b.scrollTop = b.scrollHeight;
}

/* --- NEWSLETTER --- */
function subscribeNewsletter(e) {
  e.preventDefault(); toast('Subscribed! Welcome to the inner circle ✨'); e.target.reset();
}

/* --- MOBILE MENU --- */
$('burger').addEventListener('click', () => { $('mobileMenu').classList.add('open'); $('overlay').classList.add('show'); });
$('closeMenu').addEventListener('click', closeMobileMenu);
function closeMobileMenu() { $('mobileMenu').classList.remove('open'); $('overlay').classList.remove('show'); }

/* --- THEME TOGGLE --- */
$('themeToggle').addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  $('themeToggle').innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

/* --- SCROLL --- */
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  $('navbar').classList.toggle('scrolled', s > 30);
  $('backTop').classList.toggle('show', s > 400);
});
$('backTop').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

/* --- INIT --- */
function init() {
  // Restore theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  $('themeToggle').innerHTML = savedTheme === 'light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  // Restore user
  currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
  updateBadges();
  renderNewArrivals();
  renderBestSellers();
  // Loader
  setTimeout(() => $('loader').classList.add('hidden'), 2000);
}

init();
