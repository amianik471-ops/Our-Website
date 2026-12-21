const API_BASE = '/api';

const STORAGE_KEYS = {
    CART: 'fk_cart_v2',
    USER: 'fk_user_v2',
    ORDERS: 'fk_orders_v2',
    PRODUCTS: 'fk_products_v2',
    CATEGORIES: 'fk_categories_v2',
    SETTINGS: 'fk_settings_v2',
    MESSAGES: 'fk_messages_v2',
    THEME: 'fk_theme_v2'
};

async function syncFromBackend() {
    try {
        const res = await fetch(`${API_BASE}/bootstrap`, { cache: 'no-store' });
        if (!res.ok) return null;
        const data = await res.json();
        if (data.settings) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
        if (data.categories) localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(data.categories));
        if (data.products) localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data.products));
        if (data.orders) localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(data.orders));
        if (data.messages) localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(data.messages));
        return data;
    } catch (err) {
        return null;
    }
}

function getSettings() {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    return DEFAULT_SETTINGS;
}

function saveSettings(newSettings) {
    const merged = { ...getSettings(), ...newSettings };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(merged));
    fetch(`${API_BASE}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged)
    }).catch(() => {});
    return merged;
}

function getCategories() {
    const saved = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (saved) return JSON.parse(saved);
    return DEFAULT_CATEGORIES;
}

function saveCategories(cats) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(cats));
}

async function addCategoryBackend(cat) {
    const cats = getCategories();
    cats.push(cat);
    saveCategories(cats);
    try {
        const res = await fetch(`${API_BASE}/categories`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cat)
        });
        const data = await res.json();
        if (data.categories) saveCategories(data.categories);
    } catch (e) {}
}

async function deleteCategoryBackend(slug) {
    saveCategories(getCategories().filter(c => c.slug !== slug));
    try {
        const res = await fetch(`${API_BASE}/categories/${encodeURIComponent(slug)}`, {
            method: 'DELETE'
        });
        const data = await res.json();
        if (data.categories) saveCategories(data.categories);
    } catch (e) {}
}

function getProducts() {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (saved) return JSON.parse(saved);
    return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

async function createProductBackend(prodData) {
    const list = getProducts();
    list.unshift(prodData);
    saveProducts(list);
    try {
        const res = await fetch(`${API_BASE}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(prodData)
        });
        const data = await res.json();
        if (data.products) saveProducts(data.products);
    } catch (e) {}
}

async function updateProductBackend(id, prodData) {
    const list = getProducts().map(p => p.id === id ? prodData : p);
    saveProducts(list);
    try {
        const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(prodData)
        });
        const data = await res.json();
        if (data.products) saveProducts(data.products);
    } catch (e) {}
}

async function deleteProductBackend(id) {
    saveProducts(getProducts().filter(p => p.id !== id));
    try {
        const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`, {
            method: 'DELETE'
        });
        const data = await res.json();
        if (data.products) saveProducts(data.products);
    } catch (e) {}
}

function getMessages() {
    const saved = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    if (saved) return JSON.parse(saved);
    return DEFAULT_MESSAGES;
}

function saveMessages(msgs) {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(msgs));
}

async function addMessageBackend(msgObj) {
    const msgs = getMessages();
    msgs.unshift(msgObj);
    saveMessages(msgs);
    try {
        const res = await fetch(`${API_BASE}/messages`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(msgObj)
        });
        const data = await res.json();
        if (data.messages) saveMessages(data.messages);
    } catch (e) {}
}

async function replyMessageBackend(msgId, replyText) {
    const msgs = getMessages().map(m => m.id === msgId ? { ...m, reply: replyText, status: 'Replied' } : m);
    saveMessages(msgs);
    try {
        const res = await fetch(`${API_BASE}/messages/${encodeURIComponent(msgId)}/reply`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reply: replyText })
        });
        const data = await res.json();
        if (data.messages) saveMessages(data.messages);
    } catch (e) {}
}

function getCart() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateNavbarCounts();
}

function addToCart(productId, variant = null, qty = 1) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const selectedVariant = variant || (product.variants && product.variants[0]) || 'Standard';
    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.id === productId && item.variant === selectedVariant);

    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.image,
            variant: selectedVariant,
            qty: qty
        });
    }

    saveCart(cart);
    showToast(`Added "${product.name}" to cart!`);
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
}

function updateCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
}

const ADMIN_PIN = '1234';

function getCurrentUser() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null');
}

function isAdminAuthenticated() {
    return sessionStorage.getItem('fk_admin_auth_v2') === 'true';
}

function setAdminAuthenticated(val) {
    if (val) {
        sessionStorage.setItem('fk_admin_auth_v2', 'true');
    } else {
        sessionStorage.removeItem('fk_admin_auth_v2');
    }
}

function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.USER);
    sessionStorage.removeItem('fk_admin_auth_v2');
    showToast('Logged out successfully');
    setTimeout(() => window.location.href = 'index.html', 600);
}

function getOrders() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
}

function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

async function createOrderBackend(order) {
    saveOrder(order);
    try {
        const res = await fetch(`${API_BASE}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        });
        const data = await res.json();
        if (data.orders) {
            localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(data.orders));
        }
    } catch (e) {}
}

function updateOrderStatus(orderId, newStatus, paymentVerified = null) {
    const orders = getOrders();
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx > -1) {
        orders[idx].status = newStatus;
        if (paymentVerified !== null) {
            orders[idx].paymentVerified = paymentVerified;
        }
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        fetch(`${API_BASE}/orders/${encodeURIComponent(orderId)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                status: newStatus,
                paymentVerified: paymentVerified !== null ? paymentVerified : orders[idx].paymentVerified
            })
        }).catch(() => {});
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
}

function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bgClass = type === 'error' ? 'bg-red-600' : 'bg-slate-900 dark:bg-indigo-600';
    toast.className = `toast ${bgClass} text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 border border-white/10`;
    toast.innerHTML = `<span>${type === 'error' ? '⚠️' : '✅'}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function renderSharedUI() {
    initTheme();
    const settings = getSettings();
    const categories = getCategories();
    const user = getCurrentUser();
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    const headerEl = document.getElementById('main-header');
    if (headerEl) {
        const catLinks = categories.slice(0, 4).map(c =>
            `<a href="index.html?cat=${encodeURIComponent(c.slug)}" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">${c.name}</a>`
        ).join('');

        headerEl.innerHTML = `
        <div class="bg-indigo-600 text-white text-xs py-2 px-4 text-center font-medium tracking-wide">
            🚚 ${settings.announcement}
        </div>
        <nav class="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                <a href="index.html" class="flex items-center gap-2.5 shrink-0">
                    <div class="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-500/20">⌨️</div>
                    <span class="brand-font text-xl font-bold tracking-tight text-slate-900 dark:text-white">${settings.storeName}<span class="text-indigo-600">${settings.storeTagline}</span></span>
                </a>

                <div class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
                    <a href="index.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Shop All</a>
                    ${catLinks}
                    <a href="account.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">My Account & Orders</a>
                </div>

                <div class="flex items-center gap-2 sm:gap-3">
                    <button onclick="toggleTheme()" title="Toggle Theme" class="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">🌓</button>

                    ${user ? `
                        <a href="account.html" class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700 transition">
                            <span>👤</span>
                            <span class="max-w-[90px] truncate">${(user.name || 'User').split(' ')[0]}</span>
                        </a>
                    ` : `
                        <a href="login.html" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition">
                            Login / ID
                        </a>
                    `}

                    <a href="cart.html" class="relative p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                        <span id="nav-cart-count" class="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">${totalItems}</span>
                    </a>
                </div>
            </div>
        </nav>
        `;
    }

    const footerEl = document.getElementById('main-footer');
    if (footerEl) {
        const footerCats = categories.map(c =>
            `<li><a href="index.html?cat=${encodeURIComponent(c.slug)}" class="hover:text-indigo-600">${c.name}</a></li>`
        ).join('');

        footerEl.innerHTML = `
        <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div class="flex items-center gap-2 mb-3">
                        <span class="text-xl">⌨️</span>
                        <span class="brand-font text-lg font-bold text-slate-900 dark:text-white">${settings.storeName} <span class="text-indigo-600">${settings.storeTagline}</span></span>
                    </div>
                    <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">${settings.heroSubtitle}</p>
                </div>
                <div>
                    <h4 class="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-3">Categories</h4>
                    <ul class="space-y-2 text-sm text-slate-500 dark:text-slate-400">${footerCats}</ul>
                </div>
                <div>
                    <h4 class="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-3">Customer Care</h4>
                    <ul class="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                        <li><a href="account.html" class="hover:text-indigo-600">My Account & Default Address</a></li>
                        <li><a href="account.html" class="hover:text-indigo-600">Order History & Tracking</a></li>
                        <li><a href="login.html" class="hover:text-indigo-600">Customer Login / Register</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-3">Payments & Location</h4>
                    <div class="flex flex-wrap gap-2 text-xs font-bold">
                        <span class="px-3 py-1.5 rounded-lg bg-pink-600 text-white">bKash: ${settings.bkashNumber}</span>
                        <span class="px-3 py-1.5 rounded-lg bg-orange-600 text-white">Nagad: ${settings.nagadNumber}</span>
                    </div>
                    <p class="text-xs text-slate-500 mt-3">📍 ${settings.address}</p>
                </div>
            </div>
            <div class="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-500">
                © 2026 ${settings.storeName} ${settings.storeTagline}. All Rights Reserved.
            </div>
        </footer>
        `;
    }

    injectLiveChatWidget(settings);
}

function updateNavbarCounts() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('nav-cart-count');
    if (badge) badge.textContent = totalItems;
}

function injectLiveChatWidget(settings) {
    if (document.getElementById('fk-live-chat')) return;

    const chatWrapper = document.createElement('div');
    chatWrapper.id = 'fk-live-chat';
    chatWrapper.className = 'fixed bottom-5 right-5 z-50';
    chatWrapper.innerHTML = `
        <div id="chat-box" class="hidden mb-3 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div class="bg-indigo-600 text-white p-4 flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">💬</div>
                    <div>
                        <h4 class="font-bold text-sm">${settings.storeName} Support</h4>
                        <p class="text-[11px] text-indigo-100 flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span> Messages go to Admin Inbox</p>
                    </div>
                </div>
                <button onclick="toggleChatBox()" class="text-white/80 hover:text-white text-lg font-bold">✕</button>
            </div>
            <div id="chat-messages" class="p-4 h-64 overflow-y-auto space-y-3 text-sm bg-slate-50 dark:bg-slate-950">
                <div class="bg-white dark:bg-slate-800 p-3 rounded-xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700 max-w-[85%]">
                    <p class="text-slate-800 dark:text-slate-200">Assalamu Alaikum! 👋 Ask anything about switches, keyboards, or orders. Your message is saved for the store admin.</p>
                </div>
            </div>
            <form onsubmit="sendChatMessage(event)" class="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <input id="chat-sender" type="text" placeholder="Your Name or Phone (optional)" class="w-full text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div class="flex gap-2">
                    <input id="chat-input" type="text" placeholder="Type your message..." required class="flex-1 text-sm px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <button type="submit" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold">Send</button>
                </div>
            </form>
            <div class="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/40 border-t border-emerald-100 dark:border-emerald-900/50 text-center">
                <a href="https://wa.me/${settings.whatsappNumber}?text=Hello%20${encodeURIComponent(settings.storeName)}!" target="_blank" class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
                    📱 Chat directly on WhatsApp →
                </a>
            </div>
        </div>

        <button onclick="toggleChatBox()" class="ml-auto flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3.5 rounded-full shadow-xl shadow-indigo-600/30 font-semibold text-sm transition transform hover:scale-105">
            <span class="text-lg">💬</span>
            <span class="hidden sm:inline">Message Us</span>
        </button>
    `;
    document.body.appendChild(chatWrapper);
}

function toggleChatBox() {
    const box = document.getElementById('chat-box');
    if (box) box.classList.toggle('hidden');
}

async function sendChatMessage(e) {
    e.preventDefault();
    const senderInput = document.getElementById('chat-sender');
    const input = document.getElementById('chat-input');
    const msgContainer = document.getElementById('chat-messages');
    const text = input.value.trim();
    if (!text) return;

    const sender = senderInput.value.trim() || 'Website Visitor';
    await addMessageBackend({
        id: 'msg-' + Date.now(),
        senderName: sender,
        senderContact: 'Web Chat',
        message: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reply: '',
        status: 'Unread'
    });

    const userBubble = document.createElement('div');
    userBubble.className = 'bg-indigo-600 text-white p-3 rounded-xl rounded-tr-none shadow-sm max-w-[85%] ml-auto';
    userBubble.innerHTML = `<p>${text}</p><span class="text-[10px] text-indigo-200 block mt-1">Sent to Admin Inbox</span>`;
    msgContainer.appendChild(userBubble);
    input.value = '';
    msgContainer.scrollTop = msgContainer.scrollHeight;
}
