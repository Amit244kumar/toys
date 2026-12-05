import test from "node:test";
import assert from "node:assert/strict";
import { calculateTotals, filterProducts } from "../src/helpers/commerce.ts";
import { products } from "../src/helpers/demo-data.ts";

test("guest price includes product GST without adding it twice", () => {
  const totals = calculateTotals([{ id: products[0].id, quantity: 1 }], products);
  assert.equal(totals.total, 899);
  assert.equal(totals.discount, 0);
  assert.equal(totals.tax, 96.32);
});
test("members receive the automatic ten percent discount", () => {
  const t = calculateTotals([{ id: products[0].id, quantity: 1 }], products, true);
  assert.equal(t.discount, 89.9);
  assert.equal(t.total, 809.1);
  assert.equal(t.tax, 86.69);
});
test("mixed 12% and 18% product rates use inclusive tax", () => {
  const t = calculateTotals(
    [
      { id: products[0].id, quantity: 1 },
      { id: products[2].id, quantity: 1 },
    ],
    products,
  );
  assert.equal(t.total, 2198);
  assert.equal(t.tax, 294.47);
});
test("gift wrap is added once, with a qualifying coupon and member savings", () => {
  const t = calculateTotals(
    [
      { id: products[0].id, quantity: 1 },
      { id: products[1].id, quantity: 1 },
    ],
    products,
    true,
    true,
    "PLAY50",
  );
  assert.equal(t.subtotal, 1598);
  assert.equal(t.discount, 159.8);
  assert.equal(t.couponDiscount, 50);
  assert.equal(t.giftWrap, 49);
  assert.equal(t.total, 1437.2);
});
test("coupon stops applying when cart falls below its minimum", () => {
  const t = calculateTotals(
    [{ id: products[0].id, quantity: 1 }],
    products,
    false,
    false,
    "PLAY50",
  );
  assert.equal(t.couponDiscount, 0);
  assert.equal(t.total, 899);
});
test("unrecognised coupons do not change the price", () => {
  assert.equal(
    calculateTotals([{ id: products[0].id, quantity: 2 }], products, false, false, "OTHER")
      .couponDiscount,
    0,
  );
});
test("empty carts and removed products produce a zero total", () => {
  assert.equal(calculateTotals([], products).total, 0);
  assert.equal(calculateTotals([{ id: "missing", quantity: 1 }], products).total, 0);
});
test("search, age, price and category filters combine", () => {
  const matches = filterProducts(products, {
    category: "blocks",
    age: "3–5",
    max: 1000,
    search: "explorer",
  });
  assert.deepEqual(
    matches.map((p) => p.id),
    ["little-explorer-blocks"],
  );
});
test("stock filter excludes unavailable toys", () => {
  assert.ok(filterProducts(products, { inStock: true }).every((p) => p.stock > 0));
  assert.ok(!filterProducts(products, { inStock: true }).some((p) => p.id === "tiny-tunes-radio"));
});
test("hidden and draft products stay out of the catalog", () => {
  const list = [
    { ...products[0], status: "Hidden" as const },
    { ...products[1], status: "Draft" as const },
    products[2],
  ];
  assert.deepEqual(
    filterProducts(list, {}).map((p) => p.id),
    [products[2].id],
  );
});
test("price sort returns a copy in the requested order", () => {
  const original = products.map((p) => p.id),
    ascending = filterProducts(products, { sort: "price-asc" }),
    descending = filterProducts(products, { sort: "price-desc" });
  assert.equal(ascending[0].price, 349);
  assert.equal(descending[0].price, 2499);
  assert.deepEqual(
    products.map((p) => p.id),
    original,
  );
});
test("an impossible filter returns the intended empty state data", () => {
  assert.equal(filterProducts(products, { category: "missing-category" }).length, 0);
});
