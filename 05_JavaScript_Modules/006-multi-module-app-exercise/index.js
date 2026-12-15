// index.js wires the modules together. It's the only file that knows about all of them.
import { fetchProducts } from './modules/network.js';
import {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  getCartCount,
  getCartTotal,
} from './modules/storage.js';
import {
  renderProducts,
  setStatus,
  updateCartCount,
  flashAdded,
  renderCart,
  openCart,
  closeCart,
} from './modules/ui.js';

// We keep the fetched products in memory so the click handler can look up
// the full product object from just the id stored in data-id.
let products = [];

/**
 * Single place that syncs the UI with storage: header badge + drawer.
 * Call it after *any* cart change, so badge and drawer can never disagree.
 */
const refreshCart = () => {
  const count = getCartCount();
  updateCartCount(count);
  renderCart(getCart(), count, getCartTotal());
};

const init = async () => {
  refreshCart(); // restore badge + drawer from a previous visit
  setStatus('Loading products…');

  try {
    products = await fetchProducts();
    setStatus('');
    renderProducts(products);
  } catch (error) {
    console.error(error);
    setStatus('Could not load products. Please try again later.', true);
  }
};

// ---------- Product grid ----------

// Event delegation: one listener on the grid instead of one per button.
// Works for buttons created later, because the click bubbles up to the grid.
document.querySelector('#product-grid').addEventListener('click', (e) => {
  const button = e.target.closest('button[data-id]');
  if (!button) return; // click was somewhere else on the card

  // dataset values are always strings, API ids are numbers
  const product = products.find((p) => p.id === Number(button.dataset.id));
  if (!product) return;

  addToCart(product);
  refreshCart();
  flashAdded(button);
});

// ---------- Cart drawer: open / close ----------

document.querySelector('#cart-button').addEventListener('click', openCart);
document.querySelector('#cart-close').addEventListener('click', closeCart);
document.querySelector('#cart-backdrop').addEventListener('click', closeCart);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCart();
});

// ---------- Cart drawer: item actions ----------

// Same delegation pattern, but now each button also says *what* to do via data-action.
// Important: renderCart rebuilds the list on every change, so per-button listeners
// would be thrown away each time. The listener on the <ul> survives.
document.querySelector('#cart-items').addEventListener('click', (e) => {
  const button = e.target.closest('button[data-action]');
  if (!button) return;

  const id = Number(button.dataset.id);

  switch (button.dataset.action) {
    case 'increase':
      updateQuantity(id, 1);
      break;
    case 'decrease':
      updateQuantity(id, -1); // storage.js removes the item at 0
      break;
    case 'remove':
      removeFromCart(id);
      break;
  }

  refreshCart();
});

init();
