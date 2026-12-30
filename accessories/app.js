const products = [
{ id: 1, title: 'گردنبند طلایی کلاسیک', price: 1250000, cat: 'necklace', img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80', desc: 'گردنبند طلایی با طراحی مینیمال و شیک، مناسب استایل روزمره.' },
{ id: 2, title: 'گردنبند نگین‌دار لوکس', price: 1850000, cat: 'necklace', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80', desc: 'گردنبند لوکس با نگین درخشان و کیفیت بالا.' },
{ id: 3, title: 'دستبند چرم مردانه', price: 890000, cat: 'bracelet', img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80', desc: 'دستبند چرم طبیعی با طراحی مردانه و مقاوم.' },
{ id: 4, title: 'دستبند نقره زنانه', price: 1450000, cat: 'bracelet', img: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80', desc: 'دستبند نقره با ظرافت خاص و مناسب هدیه.' },
{ id: 5, title: 'ساعت مچی کلاسیک', price: 3200000, cat: 'watch', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', desc: 'ساعت کلاسیک با بند چرم و موتور دقیق.' },
{ id: 6, title: 'ساعت اسپرت مدرن', price: 2800000, cat: 'watch', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80', desc: 'ساعت اسپرت با طراحی مدرن و ضدآب.' },
{ id: 7, title: 'عینک آفتابی ری‌بن', price: 2100000, cat: 'glasses', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80', desc: 'عینک آفتابی با لنز ضد UV و فریم سبک.' },
{ id: 8, title: 'عینک طبی شیک', price: 1650000, cat: 'glasses', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80', desc: 'عینک طبی با طراحی مدرن و راحت.' }
];

let cart = JSON.parse(localStorage.getItem('lux_cart')) || [];
let currentCat = 'all';
let searchQuery = '';
let selectedProduct = null;

const productGrid = document.getElementById('productGrid');
const emptyMsg = document.getElementById('emptyMsg');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const toast = document.getElementById('toast');

function formatPrice(num) {
return num.toLocaleString('fa-IR') + ' تومان';
}

function showToast(msg) {
toast.textContent = msg;
toast.classList.add('show');
setTimeout(() => toast.classList.remove('show'), 2000);
}

function renderProducts() {
const filtered = products.filter(p => {
const matchCat = currentCat === 'all' || p.cat === currentCat;
const matchSearch = p.title.includes(searchQuery);
return matchCat && matchSearch;
});

productGrid.innerHTML = '';
emptyMsg.style.display = filtered.length === 0 ? 'block' : 'none';

filtered.forEach(p => {
const card = document.createElement('div');
card.className = 'product-card';
card.innerHTML = &lt;img src="${p.img}" alt="${p.title}"&gt; &lt;div class="product-info"&gt; &lt;h3&gt;${p.title}</h3>
<p class="product-price">${formatPrice(p.price)}&lt;/p&gt; &lt;button class="add-btn" data-id="${p.id}">افزودن به سبد</button>
</div>
`;
card.addEventListener('click', (e) => {
if (e.target.classList.contains('add-btn')) return;
openModal(p);
});
productGrid.appendChild(card);
});

document.querySelectorAll('.add-btn').forEach(btn => {
btn.addEventListener('click', () => addToCart(Number(btn.dataset.id)));
});
}

function addToCart(id) {
const product = products.find(p => p.id === id);
const existing = cart.find(item => item.id === id);
if (existing) {
existing.qty += 1;
} else {
cart.push({ ...product, qty: 1 });
}
saveCart();
updateCartUI();
showToast('به سبد خرید اضافه شد ✅');
}

function removeFromCart(id) {
cart = cart.filter(item => item.id !== id);
saveCart();
updateCartUI();
}

function saveCart() {
localStorage.setItem('lux_cart', JSON.stringify(cart));
}

function updateCartUI() {
const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
cartCount.textContent = totalCount.toLocaleString('fa-IR');

cartItems.innerHTML = '';
let totalPrice = 0;

cart.forEach(item => {
totalPrice += item.price * item.qty;
const el = document.createElement('div');
el.className = 'cart-item';
el.innerHTML = &lt;img src="${item.img}" alt="{item.title} ({formatPrice(item.price * item.qty)}</div>
</div>
<button class="remove-btn" data-id="${item.id}">✕</button>
`;
cartItems.appendChild(el);
});

cartTotal.textContent = formatPrice(totalPrice);

document.querySelectorAll('.remove-btn').forEach(btn => {
btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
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

document.getElementById('modalClose').addEventListener('click', () => {
document.getElementById('productModal').classList.remove('open');
});

document.getElementById('modalAddBtn').addEventListener('click', () => {
if (selectedProduct) addToCart(selectedProduct.id);
document.getElementById('productModal').classList.remove('open');
});

document.getElementById('cartBtn').addEventListener('click', () => {
cartDrawer.classList.add('open');
cartOverlay.classList.add('open');
});

document.getElementById('closeCart').addEventListener('click', closeCartUI);
cartOverlay.addEventListener('click', closeCartUI);

function closeCartUI() {
cartDrawer.classList.remove('open');
cartOverlay.classList.remove('open');
}

document.getElementById('categories').addEventListener('click', (e) => {
if (!e.target.classList.contains('cat-btn')) return;
document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
e.target.classList.add('active');
currentCat = e.target.dataset.cat;
renderProducts();
});

document.getElementById('searchInput').addEventListener('input', (e) => {
searchQuery = e.target.value.trim();
renderProducts();
});

window.addEventListener('scroll', () => {
const header = document.getElementById('header');
header.classList.toggle('scrolled', window.scrollY > 50);
});

document.getElementById('menuBtn').addEventListener('click', () => {
document.getElementById('nav').classList.toggle('open');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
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