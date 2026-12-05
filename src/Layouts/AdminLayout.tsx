import {
  LayoutDashboard,
  Package,
  Users,
  Blocks,
  FolderTree,
  Boxes,
  TicketPercent,
  CreditCard,
  Truck,
  ChartNoAxesCombined,
  Settings,
} from "lucide-react";
import { PortalShell, type NavItem } from "@/Components/Common/Portal";
const nav: NavItem[] = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Orders", to: "/admin/orders", icon: Package },
  { label: "Customers", to: "/admin/customers", icon: Users },
  { label: "Products", to: "/admin/products", icon: Blocks },
  { label: "Categories", to: "/admin/categories", icon: FolderTree },
  { label: "Inventory", to: "/admin/inventory", icon: Boxes },
  { label: "Discounts & coupons", to: "/admin/discounts", icon: TicketPercent },
  { label: "Payments & COD", to: "/admin/payments", icon: CreditCard },
  { label: "Delivery & shipping", to: "/admin/shipping", icon: Truck },
  { label: "Reports", to: "/admin/reports", icon: ChartNoAxesCombined },
  { label: "Website settings", to: "/admin/settings", icon: Settings },
];
export default function AdminLayout() {
  return <PortalShell variant="admin" nav={nav} />;
}
