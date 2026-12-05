import { Heart, Plus, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/helpers/types";
import { money } from "@/helpers/commerce";
import { ToyIllustration } from "./ToyIllustration";
import { useStore } from "./Store";
export function ProductCard({ product: p }: { product: Product }) {
  const { wishlist, toggleWish, addToCart } = useStore();
  const saved = wishlist.includes(p.id);
  return (
    <article className="product-card">
      <div className="product-art" style={{ background: p.color }}>
        <Link to={`/products/${p.id}`} aria-label={`View ${p.name}`}>
          <ToyIllustration kind={p.kind} />
        </Link>
        <button
          type="button"
          className={`wish-button ${saved ? "saved" : ""}`}
          aria-label={`${saved ? "Remove" : "Save"} ${p.name}${saved ? " from wishlist" : " to wishlist"}`}
          aria-pressed={saved}
          onClick={() => toggleWish(p.id)}
        >
          <Heart size={19} fill={saved ? "currentColor" : "none"} />
        </button>
        {p.stock === 0 ? (
          <span className="product-tag">Taking a little break</span>
        ) : (
          p.featured && <span className="product-tag">{p.tag}</span>
        )}
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{p.age} years</span>
          <span>
            <Star size={12} fill="currentColor" />
            {p.rating}
          </span>
        </div>
        <Link to={`/products/${p.id}`} className="product-name">
          {p.name}
        </Link>
        <div className="product-card-bottom">
          <div>
            <strong>{money(p.price)}</strong>
            <del>{money(p.originalPrice)}</del>
          </div>
          <button
            className="add-button"
            disabled={!p.stock}
            onClick={() => addToCart(p.id)}
            aria-label={`Add ${p.name} to bag`}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}
