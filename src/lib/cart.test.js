import assert from "node:assert/strict";
import test from "node:test";
import {
  addItem,
  changeQty,
  checkoutErrors,
  filterMenu,
  orderReference,
  readCart,
  removeItem,
  summarize,
  writeCart,
} from "./cart.js";

const salmon = { id: "wood-salmon", name: "Wood-fired salmon", description: "Charred lemon", price: 28, category: "Mains", veg: false };
const cake = { id: "olive-oil-cake", name: "Olive oil cake", description: "Citrus glaze", price: 11, category: "Desserts", veg: true };
const salad = { id: "citrus-salad", name: "Citrus and fennel salad", description: "Orange and olives", price: 13, category: "Starters", veg: true };

test("search, category, and diet filter together", () => {
  const dishes = [salmon, cake, salad];
  assert.deepEqual(filterMenu(dishes, { category: "Mains", search: "lemon" }).map((dish) => dish.id), ["wood-salmon"]);
  assert.deepEqual(filterMenu(dishes, { category: "Desserts", search: "lemon" }), []);
  assert.deepEqual(filterMenu(dishes, { category: "All", search: "cake" }).map((dish) => dish.id), ["olive-oil-cake"]);
  assert.deepEqual(filterMenu(dishes, { diet: "Veg" }).map((dish) => dish.id), ["olive-oil-cake", "citrus-salad"]);
  assert.deepEqual(filterMenu(dishes, { diet: "Veg", category: "Mains" }), []);
  assert.deepEqual(filterMenu(dishes, { diet: "Non-veg", search: "lemon" }).map((dish) => dish.id), ["wood-salmon"]);
});

test("add, update, and remove the correct dish", () => {
  let items = addItem([], salmon);
  items = addItem(items, salmon);
  items = addItem(items, cake);
  assert.deepEqual(items.map((item) => [item.id, item.qty]), [["wood-salmon", 2], ["olive-oil-cake", 1]]);

  items = changeQty(items, "wood-salmon", 3);
  assert.equal(summarize(items).subtotal, 28 * 3 + 11);
  assert.equal(summarize(items).total, summarize(items).subtotal);
  assert.equal(summarize(items).count, 4);

  items = changeQty(items, "olive-oil-cake", 0);
  assert.deepEqual(items.map((item) => item.id), ["wood-salmon"]);
  items = removeItem(items, "wood-salmon");
  assert.deepEqual(summarize(items), { subtotal: 0, total: 0, count: 0 });
});

test("checkout validation and order reference", () => {
  assert.ok(checkoutErrors({ name: "", phone: "", address: "", notes: "" }).name);
  assert.ok(checkoutErrors({ name: "Ada", phone: "555", address: "18 Mercer", notes: "" }).phone);
  assert.deepEqual(checkoutErrors({ name: "Ada", phone: "(503) 555-0148", address: "18 Mercer Street", notes: "" }), {});
  assert.match(orderReference(new Date(1_700_000_000_000)), /^ST-\d{6}$/);
});

test("cart storage round trip", () => {
  const memory = new Map();
  const storage = {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
  };
  writeCart([{ id: "steak", name: "Hanger steak", price: 34, qty: 1 }, { id: "bad", qty: 0 }], storage);
  assert.deepEqual(readCart(storage), [{ id: "steak", name: "Hanger steak", price: 34, qty: 1 }]);
});
