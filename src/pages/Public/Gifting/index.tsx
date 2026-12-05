import { isVisibleProduct } from "@/helpers/commerce";
import { Link } from "react-router-dom";
import { Gift, Heart, Sparkles } from "lucide-react";
import { PageHeading } from "@/Components/Common/Sections";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { ProductCard } from "@/Components/Common/ProductCard";
import { useStore } from "@/Components/Common/Store";
export default function Gifting() {
  const { products } = useStore();
  return (
    <div className="container page">
      <div className="gifting-hero">
        <div>
          <PageHeading
            eyebrow="THE GIFTING CORNER"
            title="For their biggest little smile."
            description="Birthdays, just-because days, and every happy occasion in between."
          />
          <Link to="/shop" className="button button-primary">
            Find their happy gift
          </Link>
        </div>
        <ToyIllustration kind="bear" />
        <Gift className="gift-sticker" size={70} />
      </div>
      <div className="gift-options">
        {[
          {
            title: "Birthday magic",
            sub: "A little wish. A big surprise.",
            icon: Sparkles,
            url: "/shop?sort=popular",
          },
          {
            title: "Little thank-yous",
            sub: "Happy return gifts under ₹500.",
            icon: Heart,
            url: "/shop?max=500",
          },
          {
            title: "A little extra special",
            sub: "Big adventures under ₹1,500.",
            icon: Gift,
            url: "/shop?max=1500",
          },
        ].map(({ title, sub, icon: Icon, url }) => (
          <Link to={url} className="gift-option" key={title}>
            <Icon />
            <h2>{title}</h2>
            <p>{sub}</p>
          </Link>
        ))}
      </div>
      <div className="section-heading">
        <div>
          <p className="eyebrow">WRAPPED IN A LITTLE JOY</p>
          <h2>Good gifts. Great little memories.</h2>
        </div>
      </div>
      <div className="product-grid">
        {products
          .filter(isVisibleProduct)
          .slice(0, 4)
          .map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
      <div className="gift-note">
        <Gift />
        <div>
          <h2>A finishing touch, from you.</h2>
          <p>
            Add gift wrap and a personal message for ₹49 at checkout. Tiny details, extra happy
            feelings.
          </p>
        </div>
      </div>
    </div>
  );
}
