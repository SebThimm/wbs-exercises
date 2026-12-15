// ui.js only touches the DOM. It knows nothing about fetch or localStorage.

const grid = document.querySelector('#product-grid');
const status = document.querySelector('#status');
const cartCount = document.querySelector('#cart-count');
const cartOverlay = document.querySelector('#cart-overlay');
const cartItems = document.querySelector('#cart-items');
const cartSummary = document.querySelector('#cart-summary');

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

/** Builds a single product card element. */
const createProductCard = (product) => {
  const card = document.createElement('article');
  card.className =
    'flex flex-col rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md';

  const img = document.createElement('img');
  img.src = product.image;
  img.alt = product.title;
  img.className = 'mb-4 h-48 w-full object-contain';

  const category = document.createElement('span');
  category.textContent = product.category;
  category.className = 'text-xs font-semibold uppercase tracking-wide text-indigo-500';

  const title = document.createElement('h3');
  title.textContent = product.title;
  title.className = 'mt-1 line-clamp-2 font-semibold';

  const price = document.createElement('p');
  price.textContent = formatPrice(product.price);
  price.className = 'mt-auto pt-4 text-xl font-bold';

  const button = document.createElement('button');
  button.textContent = 'Add to cart';
  // data-id is how index.js (event delegation) knows which product was clicked
  button.dataset.id = product.id;
  button.className =
    'mt-3 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 active:scale-95';

  card.append(img, category, title, price, button);
  return card;
};

/** Replaces the grid's contents with one card per product. */
export const renderProducts = (products) => {
  grid.replaceChildren(...products.map(createProductCard));
};

/** Shows a message (loading or error) above the grid. Pass '' to clear it. */
export const setStatus = (message, isError = false) => {
  status.textContent = message;
  status.classList.toggle('text-rose-600', isError);
};

export const updateCartCount = (count) => {
  cartCount.textContent = count;
};

// ---------- Cart drawer ----------

/** Small helper for the −, + and delete buttons in a cart row. */
const createCartButton = (label, action, id, ariaLabel) => {
  const button = document.createElement('button');
  button.textContent = label;
  // index.js reads these two attributes to know *what* to do and *to which item*
  button.dataset.action = action; // 'increase' | 'decrease' | 'remove'
  button.dataset.id = id;
  button.setAttribute('aria-label', ariaLabel);
  button.className =
    'h-8 w-8 cursor-pointer rounded-md border border-slate-200 font-bold transition hover:bg-slate-100 active:scale-95';
  return button;
};

/**
 * Builds one <li> for a cart item: image, title, − quantity +, delete.
 * @param {{id:number, title:string, price:number, image:string, quantity:number}} item
 */
const createCartItem = (item) => {
  const li = document.createElement('li');
  li.className = 'flex items-center gap-4 py-4';

  // TODO (you): build the row, using createProductCard above as a template.
  //  1. An <img> (src, alt) with classes 'h-16 w-16 shrink-0 object-contain'
  //  2. A <div> with class 'min-w-0 flex-1' containing:
  //       - a <p> with the title, class 'truncate font-medium'
  //       - a <p> with formatPrice(item.price), class 'text-sm text-slate-500'
  //  3. A <div> with class 'flex items-center gap-2' containing:
  //       - createCartButton('−', 'decrease', item.id, 'Decrease quantity')
  //       - a <span> with item.quantity, class 'w-6 text-center'
  //       - createCartButton('+', 'increase', item.id, 'Increase quantity')
  //  4. createCartButton('🗑', 'remove', item.id, 'Remove item')
  //  Then li.append(...) them all.
  //
  // Placeholder so the drawer already works before you're done:
  // li.textContent = `${item.title} × ${item.quantity}`;
  
  const img = document.createElement('img');
  img.className = 'h-16 w-16 shrink-0 object-contain';
  img.src = item.image;
  img.alt = item.title;
  
  const prodInfo = document.createElement('div');
  prodInfo.className = 'min-w-0 flex-1';
    const title = document.createElement('p');
    title.textContent = item.title;
    title.className = 'truncate font-medium';
    const price = document.createElement('p');
    price.textContent = formatPrice(item.price);
    price.className = 'text-sm text-slate-500';
  prodInfo.append(title, price);

  const quantControls = document.createElement('div');
  quantControls.className = 'flex items-center gap-2';
    const decreaseBtn = createCartButton('−', 'decrease', item.id, 'Decrease quantity');
    const quantity = document.createElement('span');
    quantity.textContent = item.quantity;
    quantity.className = 'w-6 text-center';
    const increaseBtn = createCartButton('+', 'increase', item.id, 'Increase quantity');
  quantControls.append(decreaseBtn, quantity, increaseBtn);

  const trashBtn = createCartButton('🗑', 'remove', item.id, 'Remove item');
  
  li.append(img, prodInfo, quantControls, trashBtn);

  return li;
};

/**
 * Re-renders the whole drawer contents.
 * count and total are passed in, so ui.js stays independent from storage.js.
 */
export const renderCart = (cart, count, total) => {
  if (cart.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'Your cart is empty.';
    empty.className = 'py-12 text-center text-slate-500';
    cartItems.replaceChildren(empty);
  } else {
    cartItems.replaceChildren(...cart.map(createCartItem));
  }

  cartSummary.textContent = '';
  const countEl = document.createElement('span');
  countEl.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  const totalEl = document.createElement('span');
  totalEl.textContent = formatPrice(total);
  cartSummary.append(countEl, totalEl);
};

export const openCart = () => {
  cartOverlay.classList.remove('hidden');
  document.body.classList.add('overflow-hidden'); // stop the page behind from scrolling
};

export const closeCart = () => {
  cartOverlay.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
};

/** Brief visual confirmation on the clicked button. */
export const flashAdded = (button) => {
  button.textContent = 'Added ✓';
  button.disabled = true;
  setTimeout(() => {
    button.textContent = 'Add to cart';
    button.disabled = false;
  }, 800);
};
