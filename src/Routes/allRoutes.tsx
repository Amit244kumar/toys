import type { ReactNode } from "react";
import Home from "@/pages/Public/Home";
import Shop from "@/pages/Public/Shop";
import Product from "@/pages/Public/Product";
import Categories from "@/pages/Public/Categories";
import Gifting from "@/pages/Public/Gifting";
import Cart from "@/pages/Public/Cart";
import Checkout from "@/pages/Public/Checkout";
import OrderConfirmed from "@/pages/Public/OrderConfirmed";
import Tracking from "@/pages/Public/Tracking";
import Wishlist from "@/pages/Public/Wishlist";
import About from "@/pages/Public/About";
import Faqs from "@/pages/Public/Faqs";
import Contact from "@/pages/Public/Contact";
import Legal from "@/pages/Public/Legal";
import Returns from "@/pages/Public/Returns";
import Login from "@/pages/Authentication/Login";
import Signup from "@/pages/Authentication/Signup";
import VerifyEmail from "@/pages/Authentication/VerifyEmail";
import ForgotPassword from "@/pages/Authentication/ForgotPassword";
import ResetPassword from "@/pages/Authentication/ResetPassword";
import AdminLogin from "@/pages/Authentication/AdminLogin";
import Dashboard from "@/pages/Portal/Dashboard";
import Orders from "@/pages/Portal/Orders";
import Order from "@/pages/Portal/Order";
import Addresses from "@/pages/Portal/Addresses";
import Rewards from "@/pages/Portal/Rewards";
import Account from "@/pages/Portal/Account";
import PortalReturns from "@/pages/Portal/Returns";
import AdminOverview from "@/pages/Admin/Overview";
import AdminOrders from "@/pages/Admin/Orders";
import AdminOrder from "@/pages/Admin/Order";
import AdminCustomers from "@/pages/Admin/Customers";
import AdminProducts from "@/pages/Admin/Products";
import ProductForm from "@/pages/Admin/Products/ProductForm";
import AdminCategories from "@/pages/Admin/Categories";
import AdminInventory from "@/pages/Admin/Inventory";
import AdminDiscounts from "@/pages/Admin/Discounts";
import AdminPayments from "@/pages/Admin/Payments";
import AdminShipping from "@/pages/Admin/Shipping";
import AdminReports from "@/pages/Admin/Reports";
import AdminSettings from "@/pages/Admin/Settings";
export interface RouteConfig {
  path: string;
  component: ReactNode;
}
export const publicRoutes: RouteConfig[] = [
  { path: "/", component: <Home /> },
  { path: "/shop", component: <Shop /> },
  { path: "/products/:id", component: <Product /> },
  { path: "/categories", component: <Categories /> },
  { path: "/gifting", component: <Gifting /> },
  { path: "/cart", component: <Cart /> },
  { path: "/checkout", component: <Checkout /> },
  { path: "/order-confirmed/:id", component: <OrderConfirmed /> },
  { path: "/track-order", component: <Tracking /> },
  { path: "/wishlist", component: <Wishlist /> },
  { path: "/about", component: <About /> },
  { path: "/faqs", component: <Faqs /> },
  { path: "/contact", component: <Contact /> },
  { path: "/policies/:policy", component: <Legal /> },
  { path: "/returns", component: <Returns /> },
];
export const authRoutes: RouteConfig[] = [
  { path: "/login", component: <Login /> },
  { path: "/signup", component: <Signup /> },
  { path: "/verify-email", component: <VerifyEmail /> },
  { path: "/forgot-password", component: <ForgotPassword /> },
  { path: "/reset-password", component: <ResetPassword /> },
  { path: "/admin/login", component: <AdminLogin /> },
];
export const portalRoutes: RouteConfig[] = [
  { path: "/app", component: <Dashboard /> },
  { path: "/app/orders", component: <Orders /> },
  { path: "/app/orders/:id", component: <Order /> },
  { path: "/app/addresses", component: <Addresses /> },
  { path: "/app/rewards", component: <Rewards /> },
  { path: "/app/account", component: <Account /> },
  { path: "/app/returns", component: <PortalReturns /> },
];
export const adminRoutes: RouteConfig[] = [
  { path: "/admin", component: <AdminOverview /> },
  { path: "/admin/orders", component: <AdminOrders /> },
  { path: "/admin/orders/:id", component: <AdminOrder /> },
  { path: "/admin/customers", component: <AdminCustomers /> },
  { path: "/admin/products", component: <AdminProducts /> },
  { path: "/admin/products/new", component: <ProductForm /> },
  { path: "/admin/products/:id/edit", component: <ProductForm /> },
  { path: "/admin/categories", component: <AdminCategories /> },
  { path: "/admin/inventory", component: <AdminInventory /> },
  { path: "/admin/discounts", component: <AdminDiscounts /> },
  { path: "/admin/payments", component: <AdminPayments /> },
  { path: "/admin/shipping", component: <AdminShipping /> },
  { path: "/admin/reports", component: <AdminReports /> },
  { path: "/admin/settings", component: <AdminSettings /> },
];
