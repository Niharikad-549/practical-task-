export const CART_KEY = "saffron-cart-inr";

export function filterMenu(dishes, { category = "All", search = "", diet = "All" } = {}) {
  const query = search.trim().toLowerCase();
  return dishes.filter((dish) => {
    const inCategory = category === "All" || dish.category === category;
    const inDiet = diet === "All" || (diet === "Veg" ? dish.veg : dish.veg === false);
    const text = `${dish.name} ${dish.description}`.toLowerCase();
    return inCategory && inDiet && (!query || text.includes(query));
  });
}

export function addItem(items, dish) {
  const existing = items.find((item) => item.id === dish.id);
  if (existing) {
    return items.map((item) => (item.id === dish.id ? { ...item, qty: item.qty + 1 } : item));
  }
  return [...items, { id: dish.id, name: dish.name, price: dish.price, qty: 1 }];
}

export function changeQty(items, id, qty) {
  if (qty < 1) return items.filter((item) => item.id !== id);
  return items.map((item) => (item.id === id ? { ...item, qty } : item));
}

export function removeItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function summarize(items) {
  const subtotal = roundMoney(items.reduce((sum, item) => sum + item.price * item.qty, 0));
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  return { subtotal, total: subtotal, count };
}

export function isValidPhone(value) {
  const digits = String(value).replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function checkoutErrors(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.phone.trim()) errors.phone = "Enter a phone number.";
  else if (!isValidPhone(form.phone)) errors.phone = "Use at least 10 digits.";
  if (!form.address.trim()) errors.address = "Enter a delivery address.";
  return errors;
}

export function orderReference(date = new Date()) {
  return `ST-${String(date.getTime()).slice(-6)}`;
}

export function readCart(storage = globalThis.localStorage) {
  try {
    const parsed = JSON.parse(storage?.getItem(CART_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCartItem);
  } catch {
    return [];
  }
}

export function writeCart(items, storage = globalThis.localStorage) {
  storage?.setItem(CART_KEY, JSON.stringify(items));
}

function isCartItem(item) {
  return Boolean(item && item.id && item.name && Number.isFinite(item.price) && Number.isInteger(item.qty) && item.qty > 0);
}

function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}
