const API_URL = 'https://fakestoreapi.com/products';

/**
 * Fetches all products from the Fake Store API.
 * @returns {Promise<Array>} resolves to an array of product objects
 *   ({ id, title, price, description, category, image, rating })
 */
export const fetchProducts = async () => {
  // 1. Make the request. If the network is down, fetch itself rejects
  //    and the error bubbles up to index.js automatically.
  const res = await fetch(API_URL);

  // 2. The server answered, but maybe with an error status (404, 500, ...).
  //    fetch doesn't treat that as a failure, so we throw ourselves.
  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status} ${res.statusText}`);
  }

  // 3. Parse the body. .json() is async too, so it needs await.
  return await res.json();
};
