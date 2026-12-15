const CART_KEY = 'cart';

/**
 * Reads the cart from localStorage.
 * @returns {Array<{id:number, title:string, price:number, image:string, quantity:number}>}
 */
export const getCart = () => {
  // TODO (you): read CART_KEY from localStorage and JSON.parse it.
  //  - If nothing is stored yet, getItem returns null. Return [] in that case.
  //  - Bonus: wrap JSON.parse in try/catch in case the stored value is corrupted.
  const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  return cart;
};

/**
 * Overwrites the cart in localStorage.
 * Not exported: other modules should use addToCart, which keeps the data consistent.
 */
const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

/**
 * Adds a product to the cart, or increments its quantity if it's already there.
 * Only stores the fields we need, not the whole API object.
 * @returns the updated cart
 */
export const addToCart = (product) => {
  const cart = getCart();

  // find returns a *reference* to the object inside the array (or undefined),
  // so changing existing.quantity changes the item in `cart` directly.
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    // Destructure only the fields we want, then use the { id } shorthand.
    const { id, title, price, image } = product;
    cart.push({ id, title, price, image, quantity: 1 });
  }

  saveCart(cart);
  return cart;
};

/**
 * Removes a product from the cart completely, whatever its quantity.
 * @returns the updated cart
 */
export const removeFromCart = (id) => {
  // filter builds a *new* array without the item. The original isn't changed,
  // so we save the result, not `cart`.
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  return cart;
};

/**
 * Changes a product's quantity by `delta` (+1 or -1).
 * If the quantity drops to 0 or below, the item is removed.
 * @returns the updated cart
 */
export const updateQuantity = (id, delta) => {
  const cart = getCart();

  // TODO (you):
  //  1. Find the item with this id (same as in addToCart).
  //     If there is none, just return cart; there's nothing to update.
  //  2. Add delta to its quantity.
  //  3. If the quantity is now <= 0: return removeFromCart(id)
  //     Otherwise: saveCart(cart) and return cart

  const existing = cart.find((item) => item.id === id);

  if (!existing) return cart;
  
  existing.quantity += delta;
  
  if (existing.quantity <= 0) {
    return removeFromCart(existing.id);
  } else {
    saveCart(cart);
    return cart;
  }
};

/** Total number of items (sum of quantities, not number of distinct products). */
export const getCartCount = () => getCart().reduce((sum, item) => sum + item.quantity, 0);

/** Total price of everything in the cart (price × quantity for each item). */
export const getCartTotal = () => {
  // TODO (you): same pattern as getCartCount, but each item adds
  // price * quantity instead of quantity.
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
};
