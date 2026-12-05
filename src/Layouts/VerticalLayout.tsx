import { LayoutDashboard, Package, MapPin, Heart, Gift, UserRound, RefreshCcw } from "lucide-react";
import { PortalShell, type NavItem } from "@/Components/Common/Portal";
const nav: NavItem[] = [
  { label: "My nest", to: "/app", icon: LayoutDashboard, exact: true },
  { label: "My orders", to: "/app/orders", icon: Package },
  { label: "Saved addresses", to: "/app/addresses", icon: MapPin },
  { label: "My wishlist", to: "/wishlist", icon: Heart },
  { label: "Rewards & coupons", to: "/app/rewards", icon: Gift },
  { label: "Returns & refunds", to: "/app/returns", icon: RefreshCcw },
  { label: "Profile & settings", to: "/app/account", icon: UserRound },
];
export default function VerticalLayout() {
  return <PortalShell nav={nav} />;
}
