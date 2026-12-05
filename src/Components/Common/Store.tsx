import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { products as initialProducts } from "@/helpers/demo-data";
import { initialOrders } from "@/helpers/admin-data";
import type { Address, CartItem, Order, Product } from "@/helpers/types";
interface Store {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  cart: CartItem[];
  wishlist: string[];
  addresses: Address[];
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  addToCart: (id: string, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleWish: (id: string) => void;
  saveAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
}
const Context = createContext<Store | null>(null);
function readCart(): CartItem[] {
  try {
    const value = JSON.parse(localStorage.getItem("playnest-cart") || "[]");
    return Array.isArray(value)
      ? value
          .filter(
            (i: CartItem) =>
              i &&
              typeof i.id === "string" &&
              Number.isInteger(i.quantity) &&
              i.quantity > 0 &&
              i.quantity < 100,
          )
          .filter((i: CartItem) => initialProducts.some((p) => p.id === i.id))
          .map((i: CartItem) => ({
            ...i,
            quantity: Math.min(i.quantity, initialProducts.find((p) => p.id === i.id)!.stock),
          }))
          .filter((i: CartItem) => i.quantity > 0)
      : [];
  } catch {
    return [];
  }
}
function readWishlist(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem("playnest-wishlist") || "[]");
    return Array.isArray(value)
      ? value.filter(
          (v: unknown) => typeof v === "string" && initialProducts.some((p) => p.id === v),
        )
      : [];
  } catch {
    return [];
  }
}
export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(initialProducts),
    [cart, setCart] = useState<CartItem[]>(readCart),
    [wishlist, setWishlist] = useState<string[]>(readWishlist),
    [addresses, setAddresses] = useState<Address[]>([]),
    [orders, setOrders] = useState<Order[]>(initialOrders);
  useEffect(() => {
    try {
      localStorage.setItem("playnest-cart", JSON.stringify(cart));
      localStorage.setItem("playnest-wishlist", JSON.stringify(wishlist));
    } catch {
      /* Browsing remains available if storage is disabled. */
    }
  }, [cart, wishlist]);
  function addToCart(id: string, quantity = 1) {
    const product = products.find((p) => p.id === id);
    if (
      !product ||
      product.stock === 0 ||
      product.status === "Hidden" ||
      product.status === "Draft"
    ) {
      toast.info("This little wonder is taking a break. Try another toy.");
      return;
    }
    const current = cart.find((i) => i.id === id)?.quantity || 0;
    if (current + quantity > product.stock) {
      toast.info(`Only ${product.stock} available in this preview.`);
      return;
    }
    setCart((old) =>
      old.some((i) => i.id === id)
        ? old.map((i) => (i.id === id ? { ...i, quantity: i.quantity + quantity } : i))
        : [...old, { id, quantity }],
    );
    toast.success(`${product.name} added to your bag`);
  }
  function updateQuantity(id: string, quantity: number) {
    const stock = products.find((p) => p.id === id)?.stock || 0;
    if (quantity > stock) {
      toast.info(`Only ${stock} available`);
      return;
    }
    setCart((old) =>
      quantity <= 0
        ? old.filter((i) => i.id !== id)
        : old.map((i) => (i.id === id ? { ...i, quantity } : i)),
    );
  }
  function toggleWish(id: string) {
    setWishlist((old) => (old.includes(id) ? old.filter((v) => v !== id) : [...old, id]));
  }
  return (
    <Context.Provider
      value={{
        products,
        setProducts,
        cart,
        wishlist,
        addresses,
        orders,
        setOrders,
        addToCart,
        updateQuantity,
        clearCart: () => setCart([]),
        toggleWish,
        saveAddress: (address) =>
          setAddresses((old) =>
            old.some((a) => a.id === address.id)
              ? old.map((a) => (a.id === address.id ? address : a))
              : [...old, address],
          ),
        removeAddress: (id) => setAddresses((old) => old.filter((a) => a.id !== id)),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStore() {
  const value = useContext(Context);
  if (!value) throw new Error("useStore requires StoreProvider");
  return value;
}
