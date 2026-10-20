/* Circuit storefront: shared config, header, footer, cart drawer, and dynamic product cards. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        ink: '#1e2229', surface: '#2d323a', line: '#3a4048', accent: '#ff5722',
        brand: '#5b21b6', tint: '#292335', edge: '#55516b',
        muted: '#a7adb4', nav: '#b4bac4', snow: '#f6f7fb',
      },
    },
  },
};

const Circuit = (() => {
  const NAV = [
    ['Home', 'index.html'], ['Catalog', 'catalog.html'], ['Project Kits', 'project-kits.html'],
    ['AI Assistant', 'ai-assistant.html'], ['Saved Items', 'account.html'], ['Support', 'support.html'], ['Account', 'account.html'],
  ];
  
  const money = n => typeof n === 'number' ? '$' + n.toFixed(2) : n;

  // Global Cart State
  let cart = JSON.parse(localStorage.getItem('circuit_cart') || '[]');

  function saveCart() {
    localStorage.setItem('circuit_cart', JSON.stringify(cart));
    updateCartUI();
  }

  function addToCart(item) {
    const existing = cart.find(x => x.name === item.name);
    if(existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      cart.push({...item, qty: 1});
    }
    saveCart();
    openCartDrawer();
  }

  function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    const itemsEl = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    const totalCount = cart.reduce((s, i) => s + (i.qty || 1), 0);
    if(countEl) countEl.textContent = totalCount;

    if(itemsEl) {
      if(cart.length === 0) {
        itemsEl.innerHTML = '<p class="text-muted text-sm text-center py-8">Your cart is empty.</p>';
      } else {
        itemsEl.innerHTML = cart.map((i, idx) => `
          <div class="flex items-center justify-between gap-3 border-b border-line pb-3">
            <div class="flex flex-col min-w-0 flex-1">
              <span class="text-sm font-semibold text-white truncate">${i.name}</span>
              <span class="text-xs text-muted">${money(i.price)} × ${i.qty}</span>
            </div>
            <button onclick="Circuit.removeFromCart(${idx})" class="text-xs text-accent hover:underline">Remove</button>
          </div>
        `).join('');
      }
    }

    if(totalEl) {
      const sum = cart.reduce((s, i) => s + (i.price * (i.qty || 1)), 0);
      totalEl.textContent = money(sum);
    }
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if(drawer) drawer.classList.remove('translate-x-full');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if(drawer) drawer.classList.add('translate-x-full');
  }

  function header(active) {
    const links = NAV.map(([n, h]) =>
      `<li><a href="${h}" class="transition hover:text-white ${n === active ? 'text-accent font-semibold' : ''}">${n}</a></li>`).join('');
    return `
<header class="border-b border-surface bg-ink sticky top-0 z-40">
  <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-10 lg:h-[86px] lg:flex-nowrap lg:px-20 lg:py-0">
    <!-- Lightning Vector Logo -->
    <a href="index.html" class="flex items-center gap-2 text-[27px] font-bold text-accent tracking-tight hover:opacity-90 transition">
      <svg class="size-7 fill-accent" viewBox="0 0 24 24">
        <path d="M13 2L3 14h7v8l11-12h-8V2z"/>
      </svg>
      circuit
    </a>
    
    <!-- Search Bar -->
    <label class="order-last flex h-11 w-full items-center gap-3 rounded-xl border border-edge bg-surface px-4 lg:order-none lg:max-w-[650px] lg:flex-1">
      <svg class="size-[18px] text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
      <input id="global-search" type="search" placeholder="Search Sensors, Arduino, Motors, ESP32, Laptops..."
        class="min-w-0 flex-1 bg-transparent text-[13px] text-white placeholder:text-muted focus:outline-none">
    </label>

    <div class="flex items-center gap-4">
      <button onclick="Circuit.openCartDrawer()" class="relative flex min-h-11 items-center justify-center rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-snow hover:border-accent transition">
        🛒 Cart <span id="cart-count" class="ml-1.5 rounded-full bg-accent px-2 py-0.5 text-xs text-ink font-bold">0</span>
      </button>
      <a href="ai-assistant.html" class="flex min-h-11 items-center justify-center rounded-[10px] border border-brand bg-brand px-5 py-3 text-sm font-semibold text-snow hover:opacity-90 transition">AI Assistant</a>
    </div>
  </div>
  
  <nav class="overflow-x-auto border-t border-surface px-5 sm:px-10 lg:px-20" aria-label="Departments">
    <ul class="flex h-[46px] items-center gap-7 whitespace-nowrap text-sm text-nav">${links}</ul>
  </nav>
</header>

<!-- Slide-out Cart Drawer -->
<div id="cart-drawer" class="fixed inset-y-0 right-0 z-50 w-80 sm:w-96 bg-surface border-l border-line shadow-2xl transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col">
  <div class="p-5 border-b border-line flex justify-between items-center">
    <h3 class="text-lg font-bold text-white flex items-center gap-2">Your Shopping Cart</h3>
    <button onclick="Circuit.closeCartDrawer()" class="text-muted hover:text-white text-xl">✕</button>
  </div>
  <div id="cart-items" class="p-5 flex-1 overflow-y-auto flex flex-col gap-4">
    <!-- Dynamic Cart Items -->
  </div>
  <div class="p-5 border-t border-line bg-ink flex flex-col gap-4">
    <div class="flex justify-between items-center text-sm font-semibold">
      <span>Subtotal</span>
      <span id="cart-total" class="text-accent text-lg">$0.00</span>
    </div>
    <a href="catalog.html" class="w-full flex min-h-11 items-center justify-center rounded-lg bg-accent text-ink font-semibold text-sm hover:opacity-90 transition">
      Checkout / Find Stores →
    </a>
  </div>
</div>`;
  }

  function footer(withLinks) {
    return `
<footer class="flex flex-col gap-3 border-t border-surface bg-ink px-5 py-6 sm:px-10 lg:px-20">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <p class="text-base font-bold text-snow">circuit · Student tech, simplified.</p>
    ${withLinks ? '<p class="text-xs text-nav"><a href="#" class="hover:text-white">Privacy &amp; Terms</a> &nbsp;·&nbsp; <a href="support.html" class="hover:text-white">Support</a></p>' : ''}
  </div>
  <p class="text-[11px] text-nav">© 2026 Circuit · Prices and availability vary by retailer.</p>
</footer>`;
  }

  const SAMPLE_PRODUCTS = [
    {g:'Arduino boards', img:'https://images.unsplash.com/photo-1608564697071-ddf911d81370?auto=format&fit=crop&w=400&q=80', cat:'Arduino board', name:'Arduino Uno R3-compatible board', spec:'ATmega328P · 5V logic', price:14.99, href:'product-detail.html', store:'Robu.in'},
    {g:'ESP32/Wi-Fi boards', img:'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=400&q=80', cat:'ESP32 board', name:'ESP32 DevKit V1', spec:'Wi-Fi + Bluetooth · 3.3V logic', price:8.99, href:'product-detail.html', store:'Amazon'},
    {g:'Sensors', img:'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=400&q=80', cat:'Sensor', name:'HC-SR04 Ultrasonic Sensor', spec:'Distance sensing · 5V supply/echo', price:2.49, href:'product-detail.html', store:'Robu.in'},
    {g:'Laptops', img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80', cat:'Student favorite', name:'Circuit Air 14', spec:'Ryzen 5 · 16GB RAM · 512GB SSD', rating:'4.8 · 248 reviews', price:649, was:749, href:'product-detail.html', store:'Amazon'},
    {g:'Audio', img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80', cat:'Save $20', name:'QuietMode ANC Headphones', spec:'40-hour battery · Bluetooth 5.3', rating:'4.8 · 86 reviews', price:79, was:99, href:'product-detail.html', store:'Robu.in'},
    {g:'Dorm essentials', img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80', cat:'Dorm essential', name:'Focus LED Desk Lamp', spec:'Dimmable · USB-C powered', rating:'4.8 · 86 reviews', price:29, was:39, href:'product-detail.html', store:'Amazon'}
  ];

  function card(p, o = {}) {
    const store = p.store || 'Amazon / Robu.in';
    const storeUrl = p.url || 'https://robu.in';
    return `
<article class="flex min-w-0 flex-col gap-3.5 rounded-2xl border border-line bg-surface p-4 hover:border-accent/60 transition group">
  <a href="${p.href || 'product-detail.html'}">
    <img src="${p.img}" alt="${p.name}" class="w-full h-[205px] rounded-2xl object-cover group-hover:scale-[1.02] transition-transform duration-200">
  </a>
  <div class="leading-[1.8] flex-1 flex flex-col">
    <div class="flex items-center justify-between">
      <span class="text-[10px] font-semibold text-accent uppercase">${p.cat}</span>
      <span class="text-[10px] text-muted font-medium bg-ink px-2 py-0.5 rounded">${store}</span>
    </div>
    <h3 class="text-[15px] font-semibold text-white mt-1">
      <a href="${p.href || 'product-detail.html'}" class="hover:text-accent transition">${p.name}</a>
    </h3>
    <p class="text-xs text-muted">${p.spec}</p>
    ${p.rating ? `<p class="text-xs text-muted mt-1">★ ${p.rating}</p>` : ''}
    <p class="mt-2"><span class="text-xl font-semibold text-white">${money(p.price)}</span>${p.was ? ` <span class="text-xs text-muted line-through">&nbsp;${money(p.was)}</span>` : ''}</p>
  </div>

  <div class="mt-auto flex flex-col gap-2 pt-2 border-t border-line">
    <button onclick='Circuit.addToCart(${JSON.stringify(p)})' class="w-full flex min-h-10 items-center justify-center rounded-lg border border-line bg-ink hover:bg-surface text-[13px] font-semibold text-snow transition">
      + Add to Cart
    </button>
    <a href="${storeUrl}" target="_blank" rel="noopener noreferrer" class="w-full flex min-h-10 items-center justify-center rounded-lg border border-accent bg-accent px-3.5 py-2 text-center text-[13px] font-semibold text-ink hover:opacity-90 transition">
      Buy on ${store} ↗
    </a>
  </div>
</article>`;
  }

  function mount() {
    const b = document.body;
    const hd = document.getElementById('site-header');
    const ft = document.getElementById('site-footer');
    if (hd) hd.outerHTML = header(b.dataset.nav);
    if (ft) ft.outerHTML = footer('footerLinks' in b.dataset);
    
    updateCartUI();

    const s = document.getElementById('global-search');
    if (s) {
      s.value = new URLSearchParams(location.search).get('q') || '';
      s.addEventListener('keydown', e => {
        if (e.key === 'Enter' && s.value.trim()) location.href = 'catalog.html?q=' + encodeURIComponent(s.value.trim());
      });
    }
  }

  document.addEventListener('DOMContentLoaded', mount);

  return { card, money, addToCart, removeFromCart, openCartDrawer, closeCartDrawer, SAMPLE_PRODUCTS };
})();