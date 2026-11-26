import { loadProducts } from './catalog.js';
import { availableQuantity } from './inventory.js';
export function expandBasket(lines) {
  const products = loadProducts();
  return lines.map(line => {
    const product = products.find(item => item.id === line.productId);
    if (!product) throw new Error('Nieznany produkt');
    if (!Number.isInteger(line.quantity) || line.quantity < 1) throw new Error('Liczba sztuk musi być dodatnią liczbą całkowitą');
    if (line.quantity > availableQuantity(product.id)) throw new Error(`Brak wystarczającej liczby sztuk: ${product.name}`);
    return { ...product, quantity: line.quantity };
  });
}
