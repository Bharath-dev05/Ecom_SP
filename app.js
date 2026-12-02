const products = [
  { id: 'the-arc', name: 'The Arc', finish: 'Glacier Blue / Steel', price: 245, size: 38, description: 'A glacier-blue dial and polished steel bracelet give The Arc a crisp, understated finish.' },
  { id: 'the-field', name: 'The Field', finish: 'Ivory / Walnut Leather', price: 195, size: 38, description: 'A warm ivory dial and supple walnut leather strap make The Field an easy everyday companion.' },
  { id: 'the-ridge', name: 'The Ridge', finish: 'Pine Green / Steel', price: 265, size: 40, description: 'A deep pine dial sits inside a brushed steel case with a matching bracelet.' },
  { id: 'the-dusk', name: 'The Dusk', finish: 'Onyx / Black Leather', price: 225, size: 38, description: 'A black dial, gold-tone case, and soft leather strap make The Dusk a natural fit for evenings.' },
  { id: 'the-daymark', name: 'The Daymark', finish: 'Chalk / Steel', price: 235, size: 36, description: 'A compact steel case frames a clear chalk-white dial with a brushed bracelet to match.' },
  { id: 'the-tide', name: 'The Tide', finish: 'Midnight Blue / Cognac Leather', price: 215, size: 40, description: 'A midnight-blue dial meets a cognac leather strap that softens with wear.' },
];

const main = document.querySelector('main');
const notice = document.querySelector('#notice');
const storageKey = 'meridian-cart';
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const path = location.pathname.replace(/\/$/, '') || '/';
const product = products.find(({ id }) => path === `/products/${id}`);
let noticeTimer;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey)) ?? {};
    return Object.fromEntries(products.filter(({ id }) =>
      Number.isSafeInteger(saved[id]) && saved[id] > 0 && saved[id] <= 99
    ).map(({ id }) => [id, saved[id]]));
  } catch {
    return {};
  }
}

let cart = readCart();
function refreshCount() {
  document.querySelector('#bag-count').textContent = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function updateCart(id, quantity) {
  if (quantity > 0) cart[id] = quantity;
  else delete cart[id];
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch {
    // The current page can still display the updated bag.
  }
  refreshCount();
}

function announce(message) {
  notice.textContent = message;
  notice.classList.add('visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('visible'), 3000);
}

function image(item) {
  return `<img src="/assets/${item.id}.webp" alt="${item.name} watch in ${item.finish}">`;
}

function cards(items) {
  return `<div class="product-grid">${items.map(item => `
    <article class="product-card" data-product-id="${item.id}">
      <a href="/products/${item.id}">
        <div class="card-image">${image(item)}</div>
        <div class="card-title"><h3>${item.name}</h3><span>${money.format(item.price)}</span></div>
        <p>${item.finish}</p>
      </a>
    </article>`).join('')}</div>`;
}

function home() {
  return `<section class="hero container">
    <div class="hero-copy">
      <h1>Time well <br>spent.</h1>
      <p>Considered watches for the everyday.<br>Simple by design, made to be worn.</p>
      <a class="button" href="/products">Explore the collection <span aria-hidden="true">↗</span></a>
    </div>
    <div class="hero-image"><img src="/assets/hero.webp" alt="Wristwatch on a softly lit stone surface"></div>
  </section>
  <section class="container featured" aria-labelledby="featured-title">
    <div class="section-heading"><h2 id="featured-title">Featured watches</h2><a class="text-link" href="/products">View all watches ↗</a></div>
    ${cards(products.slice(0, 3))}
  </section>`;
}

function catalog() {
  return `<section class="container page">
    <div class="section-heading"><h1>The collection</h1><span class="muted">${products.length} watches</span></div>
    ${cards(products)}
  </section>`;
}

function detail(item) {
  return `<section class="container page" data-product-id="${item.id}">
    <a class="text-link" href="/products">← All watches</a>
    <div class="detail-grid">
      <div class="detail-image">${image(item)}</div>
      <div class="detail-copy">
        <p class="muted">${item.finish}</p><h1>${item.name}</h1>
        <p class="detail-price">${money.format(item.price)}</p><p class="muted">${item.description}</p>
        <button type="button" class="button" data-add="${item.id}">Add to bag <span aria-hidden="true">＋</span></button>
        <dl><div><dt>Case diameter</dt><dd>${item.size} mm</dd></div><div><dt>Movement</dt><dd>Japanese quartz</dd></div></dl>
      </div>
    </div>
  </section>`;
}

function cartPage() {
  const items = products.filter(({ id }) => cart[id]);
  if (!items.length) {
    return '<section class="container page empty"><h1>Your bag</h1><p class="muted">Your bag is empty.</p><a class="button" href="/products">Explore the collection ↗</a></section>';
  }
  const subtotal = items.reduce((total, item) => total + item.price * cart[item.id], 0);
  return `<section class="container page">
    <h1>Your bag</h1>
    <div class="cart-grid">
      <ul class="cart-list">${items.map(item => `
        <li class="cart-item" data-product-id="${item.id}">
          <a href="/products/${item.id}">${image(item)}</a>
          <div>
            <a href="/products/${item.id}"><h2>${item.name}</h2></a><p class="muted">${item.finish}</p>
            <div class="quantity" role="group" aria-label="Quantity for ${item.name}">
              <button type="button" data-action="decrease" aria-label="Decrease quantity for ${item.name}" ${cart[item.id] === 1 ? 'disabled' : ''}>−</button>
              <span>${cart[item.id]}</span>
              <button type="button" data-action="increase" aria-label="Increase quantity for ${item.name}" ${cart[item.id] === 99 ? 'disabled' : ''}>+</button>
            </div>
            <button type="button" class="remove" data-action="remove" aria-label="Remove ${item.name}">Remove</button>
          </div>
          <span class="line-total">${money.format(item.price * cart[item.id])}</span>
        </li>`).join('')}</ul>
      <aside class="summary">
        <h2>Order summary</h2>
        <div class="subtotal"><span>Subtotal</span><strong>${money.format(subtotal)}</strong></div>
        <a class="button" href="/products">Continue shopping ↗</a>
      </aside>
    </div>
  </section>`;
}

const nav = path === '/' ? 'home' : path === '/cart' ? 'cart' : path === '/products' || product ? 'shop' : '';
if (nav) document.querySelector(`[data-nav="${nav}"]`).setAttribute('aria-current', product ? 'true' : 'page');
const title = product?.name ?? ({ '/products': 'The collection', '/cart': 'Your bag' })[path];
if (title) document.title = `${title} | Meridian Watch Co.`;
main.innerHTML = path === '/' ? home() : path === '/products' ? catalog() : path === '/cart' ? cartPage() : product ? detail(product) :
  '<section class="container page empty"><h1>Page unavailable</h1><a class="button" href="/products">Explore the collection</a></section>';
refreshCount();

function reloadCart() {
  cart = readCart();
  refreshCount();
  if (path === '/cart') main.innerHTML = cartPage();
}

window.addEventListener('pageshow', event => {
  if (event.persisted) reloadCart();
});
window.addEventListener('storage', event => {
  if (event.key === storageKey || event.key === null) reloadCart();
});

main.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.add) {
    const id = button.dataset.add;
    if (cart[id] === 99) {
      announce('Your bag already contains 99 of this watch.');
      return;
    }
    updateCart(id, (cart[id] ?? 0) + 1);
    announce(`${product.name} added to your bag.`);
    return;
  }

  const { action } = button.dataset;
  if (!action) return;
  const { productId } = button.closest('.cart-item').dataset;
  const quantity = action === 'remove' ? 0 : cart[productId] + (action === 'increase' ? 1 : -1);
  updateCart(productId, quantity);
  main.innerHTML = cartPage();
  const row = main.querySelector(`[data-product-id="${productId}"]`);
  const focusTarget = row?.querySelector(`[data-action="${action}"]:enabled`) ??
    row?.querySelector('button:enabled') ?? main.querySelector('.cart-item button:enabled, .empty a');
  focusTarget?.focus();
  const name = products.find(item => item.id === productId).name;
  announce(quantity ? `${name} quantity updated to ${quantity}.` : `${name} removed from your bag.`);
});
