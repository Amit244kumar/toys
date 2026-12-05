import { isVisibleProduct } from "@/helpers/commerce";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Gift, Heart, PackageCheck, ShieldCheck, Sparkles, Star } from "lucide-react";
import { ages } from "@/helpers/demo-data";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { ToyIllustration } from "./ToyIllustration";
import { ProductCard } from "./ProductCard";
import { useStore } from "./Store";
export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && (
          <p className="eyebrow">
            <Sparkles size={15} />
            {eyebrow}
          </p>
        )}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function EmptyState({
  title,
  description,
  to = "/shop",
  label = "Find a little wonder",
  kind = "bear",
  headingLevel = 2,
}: {
  title: string;
  description: string;
  to?: string;
  label?: string;
  kind?: "bear" | "blocks" | "rocket";
  headingLevel?: 1 | 2;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <div className="empty-state">
      <ToyIllustration kind={kind} />
      <Heading>{title}</Heading>
      <p>{description}</p>
      <Link className="button button-primary" to={to}>
        {label}
      </Link>
    </div>
  );
}
export function TrustStrip() {
  return (
    <div className="container trust-strip">
      {[
        {
          icon: ShieldCheck,
          title: "Thoughtful little details",
          sub: "Clear age & safety guidance",
        },
        { icon: Gift, title: "Ready for happy gifting", sub: "Wrap it. Write it. Make their day." },
        { icon: PackageCheck, title: "A little joy, delivered", sub: "Across India, with care" },
        { icon: Heart, title: "A nest full of perks", sub: "Members enjoy 10% savings" },
      ].map(({ icon: Icon, title, sub }) => (
        <div key={title}>
          <Icon />
          <span>
            <strong>{title}</strong>
            <small>{sub}</small>
          </span>
        </div>
      ))}
    </div>
  );
}
export function CategorySection() {
  const { categories } = useAdminData();
  return (
    <section className="container section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SO MANY WAYS TO PLAY</p>
          <h2>What’s their kind of fun?</h2>
        </div>
        <Link to="/categories" className="text-link">
          Explore all 11 categories
        </Link>
      </div>
      <div className="category-grid">
        {categories.slice(0, 6).map((c) => (
          <Link to={`/shop?category=${c.id}`} className="category-card" key={c.id}>
            <div style={{ background: c.color }}>
              <ToyIllustration kind={c.kind} />
            </div>
            <h3>{c.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Favourites() {
  const { products } = useStore();
  return (
    <section className="container section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">LITTLE TOYS, BIG LOVE</p>
          <h2>The playtime favourites</h2>
          <p>Picked with care. Loved on repeat.</p>
        </div>
        <Link to="/shop?sort=rating" className="text-link">
          Meet all the favourites
        </Link>
      </div>
      <div className="product-grid">
        {products
          .filter(isVisibleProduct)
          .slice(0, 4)
          .map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
    </section>
  );
}
export function ShopByAge() {
  return (
    <section className="container section age-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">EVERY LITTLE STAGE</p>
          <h2>Growing up, one discovery at a time.</h2>
        </div>
      </div>
      <div className="age-grid">
        {ages.map((age, i) => (
          <Link
            className="age-card"
            style={{ background: age.color }}
            to={`/shop?age=${encodeURIComponent(age.value)}`}
            key={age.value}
          >
            <span className="age-number">
              {age.value}
              <Star size={22} fill="currentColor" />
            </span>
            <h3>{age.label}</h3>
            <span>{age.sub}</span>
            <ToyIllustration kind={(["stack", "blocks", "rocket", "game"] as const)[i]} />
          </Link>
        ))}
      </div>
    </section>
  );
}
export function MemberBanner() {
  return (
    <section className="container section">
      <div className="member-banner">
        <div>
          <p className="eyebrow">
            <Sparkles size={15} /> THE HAPPY NEST CLUB
          </p>
          <h2>
            A little club.
            <br />A whole lot of happy.
          </h2>
          <p>
            Join for 10% member savings, rewards and a little
            <br className="desktop-break" /> more joy every time you play.
          </p>
          <Link to="/signup" className="button button-primary">
            Make yourself at home
          </Link>
        </div>
        <div className="member-illustration" aria-hidden="true">
          <span>
            10%<small>extra happy</small>
          </span>
          <ToyIllustration kind="bear" />
          <Sparkles />
        </div>
      </div>
    </section>
  );
}
