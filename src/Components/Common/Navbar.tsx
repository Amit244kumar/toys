import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, UserRound, X, Sparkles } from "lucide-react";
import { Logo } from "./Brand";
import { useStore } from "./Store";
import { useAuth } from "@/auth";
import { useAdminData } from "@/Components/Admin/AdminStore";
export function Navbar() {
  const { settings } = useAdminData();
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState("");
  const { cart, wishlist } = useStore();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <div className="announcement">
        <Sparkles size={14} /> {settings.announcement}{" "}
        <span>Members save 10% on every little adventure.</span>
      </div>
      <header className="navbar">
        <div className="container navbar-main">
          <Logo />
          <form
            className="search-field"
            onSubmit={(e) => {
              e.preventDefault();
              navigate(`/shop?q=${encodeURIComponent(query)}`);
            }}
          >
            <Search size={19} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search toys"
              placeholder="Find their next favourite toy…"
            />
            <button type="submit" className="search-submit">
              Search
            </button>
          </form>
          {!isAuthenticated && (
            <div className="nav-auth-actions" aria-label="Account access">
              <Link to="/login" className="button button-secondary">
                Login
              </Link>
              <Link to="/signup" className="button button-primary">
                Register
              </Link>
            </div>
          )}
          <div className="nav-actions">
            <Link to="/track-order" className="track-link">
              Track order
            </Link>
            {isAuthenticated && (
              <Link to="/app" className="icon-button" aria-label="My account">
                <UserRound />
              </Link>
            )}
            <Link
              to="/wishlist"
              className="icon-button wishlist-link"
              aria-label={`Wishlist, ${wishlist.length} saved toys`}
            >
              <Heart />
              {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
            </Link>
            <Link
              to="/cart"
              className="icon-button"
              aria-label={`Shopping bag, ${cart.reduce((s, i) => s + i.quantity, 0)} items`}
            >
              <ShoppingBag />
              {cart.length > 0 && (
                <span className="count">{cart.reduce((s, i) => s + i.quantity, 0)}</span>
              )}
            </Link>
            <button
              className="icon-button mobile-menu"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav className={`category-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <div className="container">
            <NavLink to="/shop" onClick={() => setOpen(false)}>
              All toys
            </NavLink>
            <NavLink to="/categories" onClick={() => setOpen(false)}>
              Ways to play
            </NavLink>
            <NavLink to="/shop?sort=rating" onClick={() => setOpen(false)}>
              Little favourites
            </NavLink>
            <NavLink to="/shop?sort=newest" onClick={() => setOpen(false)}>
              New discoveries
            </NavLink>
            <NavLink to="/gifting" onClick={() => setOpen(false)}>
              The gifting corner
            </NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)}>
              Our little story
            </NavLink>
            <Link to="/wishlist" className="mobile-nav-link" onClick={() => setOpen(false)}>
              My wishlist
            </Link>
            <Link to="/track-order" className="mobile-nav-link" onClick={() => setOpen(false)}>
              Track order
            </Link>
            <Link to="/signup" className="nav-perk" onClick={() => setOpen(false)}>
              <Sparkles size={15} /> Join the happy nest
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
