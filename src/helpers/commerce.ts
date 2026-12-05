import type { CartItem, Product } from "./types";
export function isVisibleProduct(product: Product) {
  return !product.status || product.status === "Active";
}
export function calculateTotals(
  cart: CartItem[],
  products: Product[],
  member = false,
  giftWrap = false,
  coupon = "",
) {
  const lines = cart.flatMap((item) => {
    const product = products.find((p) => p.id === item.id);
    return product
      ? [
          {
            product,
            quantity: item.quantity,
            paise: Math.round(product.price * 100) * item.quantity,
          },
        ]
      : [];
  });
  const subtotal = lines.reduce((s, l) => s + l.paise, 0),
    discount = member ? Math.round(subtotal * 0.1) : 0,
    couponDiscount = coupon.toUpperCase() === "PLAY50" && subtotal >= 100000 ? 5000 : 0,
    wrap = giftWrap ? 4900 : 0;
  const merchandise = subtotal - discount - couponDiscount;
  const tax = lines.reduce(
    (s, l) =>
      s +
      Math.round(
        ((subtotal ? l.paise / subtotal : 0) * merchandise * l.product.gst) / (100 + l.product.gst),
      ),
    0,
  );
  return {
    subtotal: subtotal / 100,
    discount: discount / 100,
    couponDiscount: couponDiscount / 100,
    giftWrap: wrap / 100,
    delivery: 0,
    tax: tax / 100,
    total: (merchandise + wrap) / 100,
    quantity: lines.reduce((s, l) => s + l.quantity, 0),
  };
}
export function money(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: value % 1 ? 2 : 0,
  }).format(value);
}
export function filterProducts(
  products: Product[],
  filters: {
    search?: string;
    category?: string;
    age?: string;
    max?: number;
    brand?: string;
    inStock?: boolean;
    sort?: string;
  },
) {
  const q = (filters.search || "").trim().toLowerCase();
  const result = products.filter(
    (p) =>
      (!p.status || p.status === "Active") &&
      (!q || `${p.name} ${p.category} ${p.brand} ${p.description}`.toLowerCase().includes(q)) &&
      (!filters.category || p.category === filters.category) &&
      (!filters.age || p.age === filters.age) &&
      (!filters.max || p.price <= filters.max) &&
      (!filters.brand || p.brand === filters.brand) &&
      (!filters.inStock || p.stock > 0),
  );
  if (filters.sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (filters.sort === "rating") result.sort((a, b) => b.rating - a.rating);
  if (filters.sort === "newest") result.reverse();
  return result;
}
