export type ToyKind =
  | "bear"
  | "blocks"
  | "car"
  | "stack"
  | "rocket"
  | "art"
  | "doll"
  | "music"
  | "ball"
  | "scooter"
  | "game";
export interface Product {
  id: string;
  name: string;
  category: string;
  kind: ToyKind;
  price: number;
  originalPrice: number;
  age: string;
  brand: string;
  rating: number;
  reviews: number;
  stock: number;
  color: string;
  tag: string;
  gst: 12 | 18;
  description: string;
  featured?: boolean;
  status?: "Active" | "Draft" | "Hidden";
}
export interface Category {
  id: string;
  name: string;
  kind: ToyKind;
  color: string;
  description: string;
}
export interface CartItem {
  id: string;
  quantity: number;
}
export interface Address {
  id: string;
  label: string;
  name: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
}
export type OrderStatus =
  | "Placed"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Out for delivery"
  | "Delivered"
  | "Cancelled"
  | "Return requested"
  | "Returned";
export interface Order {
  giftWrap?: boolean;
  giftMessage?: string;
  id: string;
  customer: string;
  email: string;
  mobile: string;
  date: string;
  items: { product: Product; quantity: number }[];
  total: number;
  status: OrderStatus;
  payment: "UPI" | "Card" | "COD";
  paid: boolean;
  address: string;
  member: boolean;
  courier?: string;
  tracking?: string;
}
