import { useState, type ReactNode } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { Menu, X, type LucideIcon, ExternalLink } from "lucide-react";
import { Logo } from "./Brand";
export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  exact?: boolean;
}
export function PortalShell({
  nav,
  variant = "customer",
  children,
}: {
  nav: NavItem[];
  variant?: "admin" | "customer";
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const admin = variant === "admin";
  return (
    <div className={`portal-shell ${admin ? "admin-shell" : "customer-shell"}`}>
      <aside className={`portal-sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <Logo to={admin ? "/admin" : "/app"} compact />
          <button
            className="icon-button sidebar-close"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          >
            <X />
          </button>
        </div>
        <p className="sidebar-label">{admin ? "OWNER WORKSPACE" : "YOUR LITTLE NEST"}</p>
        <nav aria-label={admin ? "Admin navigation" : "Account navigation"}>
          {nav.map((item) => (
            <NavLink end={item.exact} key={item.to} to={item.to} onClick={() => setOpen(false)}>
              <item.icon size={19} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <Link to="/">
            <ExternalLink size={16} />
            Back to the toy shop
          </Link>
          <div className="sidebar-profile">
            <span>{admin ? "A" : "Y"}</span>
            <div>
              <strong>{admin ? "Ananya · Owner" : "Your happy place"}</strong>
              <small>{admin ? "Design workspace" : "10% savings for members"}</small>
            </div>
          </div>
        </div>
      </aside>
      {open && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}
      <div className="portal-main">
        <header className="portal-header">
          <button
            className="icon-button mobile-menu"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
          <p>
            PlayNest <span>/ {admin ? "Owner workspace" : "My nest"}</span>
          </p>
          <span className="badge badge-purple">
            {admin ? "Design preview" : "Happy nest member"}
          </span>
        </header>
        <main id="main-content" className="portal-content">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
