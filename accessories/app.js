function makeSvg(title, bg, accent) {
var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">' +
'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
'<stop offset="0%" stop-color="' + bg + '"/>' +
'<stop offset="100%" stop-color="' + accent + '"/>' +
'</linearGradient></defs>' +
'<rect width="600" height="400" fill="url(#g)"/>' +
'<circle cx="300" cy="160" r="70" fill="none" stroke="#d4af37" stroke-width="6"/>' +
'<text x="300" y="172" fill="#d4af37" font-size="34" font-family="Tahoma" text-anchor="middle">LUX</text>' +
'<text x="300" y="320" fill="#ffffff" font-size="30" font-family="Tahoma" text-anchor="middle">' + title + '</text>' +
'</svg>';
return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

var products = [
{ id: 1, title: 'گردنبند طلایی کلاسیک', price: 1250000, cat: 'necklace', img: makeSvg('گردنبند کلاسیک', '#1f1a0f', '#4a3b15'), desc: 'گردنبند طلایی با طراحی مینیمال و شیک، مناسب استایل روزمره.' },
{ id: 2, title: 'گردنبند نگین‌دار لوکس', price: 1850000, cat: 'necklace', img: makeSvg('گردنبند لوکس', '#181818', '#3a2f12'), desc: 'گردنبند لوکس با نگین درخشان و کیفیت بالا.' },
{ id: 3, title: 'دستبند چرم مردانه', price: 890000, cat: 'bracelet', img: makeSvg('دستبند چرم', '#1a1410', '#3d2c1e'), desc: 'دستبند چرم طبیعی با طراحی مردانه و مقاوم.' },
{ id: 4, title: 'دستبند نقره زنانه', price: 1450000, cat: 'bracelet', img: makeSvg('دستبند نقره', '#14181c', '#2c3a45'), desc: 'دستبند نقره با ظرافت خاص و مناسب هدیه.' },
{ id: 5, title: 'ساعت مچی کلاسیک', price: 3200000, cat: 'watch', img: makeSvg('ساعت کلاسیک', '#161616', '#3a3222'), desc: 'ساعت کلاسیک با بند چرم و موتور دقیق.' },
{ id: 6, title: 'ساعت اسپرت مدرن', price: 2800000, cat: 'watch', img: makeSvg('ساعت اسپرت', '#121212', '#2b2b2b'), desc: 'ساعت اسپرت با طراحی مدرن و ضدآب.' },
{ id: 7, title: 'عینک آفتابی ری‌بن', price: 2100000, cat: 'glasses', img: makeSvg('عینک آفتابی', '#18120f', '#382a1d'), desc: 'عینک آفتابی با لنز ضد UV و فریم سبک.' },
{ id: 8, title: 'عینک طبی شیک', price: 1650000, cat: 'glasses', img: makeSvg('عینک طبی', '#101418', '#24303c'), desc: 'عینک طبی با طراحی مدرن و راحت.' }
];

var cart = JSON.parse(localStorage.getItem('lux_cart')) || [];
var currentCat = 'all';
var searchQuery = '';
var selectedProduct = null;

var productGrid = document.getElementById('productGrid');
var emptyMsg = document.getElementById('emptyMsg');
var cartCount = document.getElementById('cartCount');
var cartItems = document.getElementById('cartItems');
var cartTotal = document.getElementById('cartTotal');
var cartDrawer = document.getElementById('cartDrawer');
var cartOverlay = document.getElementById('cartOverlay');
var toast = document.getElementById('toast');

function formatPrice(num) {
return num.toLocaleString('fa-IR') + ' تومان';
}

function showToast(msg) {
toast.textContent = msg;
toast.classList.add('show');
setTimeout(function () {
toast.classList.remove('show');
}, 2000);
}

function renderProducts() {
var filtered = products.filter(function (p) {
var matchCat = currentCat === 'all' ? true : p.cat === currentCat;
var matchSearch = searchQuery === '' ? true : p.title.indexOf(searchQuery) !== -1;
return matchCat ? matchSearch : false;
});

productGrid.innerHTML = '';
emptyMsg.style.display = filtered.length === 0 ? 'block' : 'none';

filtered.forEach(function (p) {
var card = document.createElement('div');
card.className = 'product-card';
card.innerHTML =
'<img src="' + p.img + '" alt="' + p.title + '">' +
'<div class="product-info">' +
'<h3>' + p.title + '</h3>' +
'<p class="product-price">' + formatPrice(p.price) + '</p>' +
'<button class="add-btn" data-id="' + p.id + '">افزودن به سبد</button>' +
'</div>';

card.addEventListener('click', function (e) {
if (e.target.classList.contains('add-btn')) return;
openModal(p);
});
productGrid.appendChild(card);
});

var addBtns = document.querySelectorAll('.add-btn');
addBtns.forEach(function (btn) {
btn.addEventListener('click', function () {
addToCart(Number(btn.dataset.id));
});
});
}

function addToCart(id) {
var product = products.find(function (p) {
return p.id === id;
});
var existing = cart.find(function (item) {
return item.id === id;
});
if (existing) {
existing.qty += 1;
} else {
cart.push({
id: product.id,
title: product.title,
price: product.price,
img: product.img,
qty: 1
});
}
saveCart();
updateCartUI();
showToast('به سبد خرید اضافه شد ✅');
}

function removeFromCart(id) {
cart = cart.filter(function (item) {
return item.id !== id;
});
saveCart();
updateCartUI();
}

function saveCart() {
localStorage.setItem('lux_cart', JSON.stringify(cart));
}

function updateCartUI() {
var totalCount = cart.reduce(function (sum, item) {
return sum + item.qty;
}, 0);
cartCount.textContent = totalCount.toLocaleString('fa-IR');

cartItems.innerHTML = '';
var totalPrice = 0;

cart.forEach(function (item) {
totalPrice += item.price * item.qty;
var el = document.createElement('div');
el.className = 'cart-item';
el.innerHTML =
'<img src="' + item.img + '" alt="' + item.title + '">' +
'<div class="cart-item-info">' +
'<div>' + item.title + ' (' + item.qty.toLocaleString('fa-IR') + ')</div>' +
'<div style="color:var(--gold)">' + formatPrice(item.price * item.qty) + '</div>' +
'</div>' +
'<button class="remove-btn" data-id="' + item.id + '">✕</button>';
cartItems.appendChild(el);
});

cartTotal.textContent = formatPrice(totalPrice);

var removeBtns = document.querySelectorAll('.remove-btn');
removeBtns.forEach(function (btn) {
btn.addEventListener('click', function () {
removeFromCart(Number(btn.dataset.id));
});
});
}

function openModal(product) {
selectedProduct = product;
document.getElementById('modalImg').src = product.img;
document.getElementById('modalTitle').textContent = product.title;
document.getElementById('modalPrice').textContent = formatPrice(product.price);
document.getElementById('modalDesc').textContent = product.desc;
document.getElementById('productModal').classList.add('open');
}

document.getElementById('modalClose').addEventListener('click', function () {
document.getElementById('productModal').classList.remove('open');
});

document.getElementById('modalAddBtn').addEventListener('click', function () {
if (selectedProduct) addToCart(selectedProduct.id);
document.getElementById('productModal').classList.remove('open');
});

document.getElementById('cartBtn').addEventListener('click', function () {
cartDrawer.classList.add('open');
cartOverlay.classList.add('open');
});

document.getElementById('closeCart').addEventListener('click', closeCartUI);
cartOverlay.addEventListener('click', closeCartUI);

function closeCartUI() {
cartDrawer.classList.remove('open');
cartOverlay.classList.remove('open');
}

document.getElementById('categories').addEventListener('click', function (e) {
if (!e.target.classList.contains('cat-btn')) return;
var btns = document.querySelectorAll('.cat-btn');
btns.forEach(function (b) {
b.classList.remove('active');
});
e.target.classList.add('active');
currentCat = e.target.dataset.cat;
renderProducts();
});

document.getElementById('searchInput').addEventListener('input', function (e) {
searchQuery = e.target.value.trim();
renderProducts();
});

window.addEventListener('scroll', function () {
var header = document.getElementById('header');
if (window.scrollY > 50) {
header.classList.add('scrolled');
} else {
header.classList.remove('scrolled');
}
});

document.getElementById('menuBtn').addEventListener('click', function () {
document.getElementById('nav').classList.toggle('open');
});

document.getElementById('checkoutBtn').addEventListener('click', function () {
if (cart.length === 0) {
showToast('سبد خرید خالی است ❌');
return;
}
showToast('سفارش ثبت شد (دمو) ✅');
cart = [];
saveCart();
updateCartUI();
closeCartUI();
});

renderProducts();
updateCartUI();