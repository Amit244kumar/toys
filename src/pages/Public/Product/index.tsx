import { isVisibleProduct } from "@/helpers/commerce";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Heart, Star, ShieldCheck, Gift, PackageCheck, ZoomIn } from "lucide-react";
import { toast } from "sonner";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { ProductCard } from "@/Components/Common/ProductCard";
import { useStore } from "@/Components/Common/Store";
import { Button } from "@/Components/UI/button";
import { Dialog } from "@/Components/UI/dialog";
import { Field } from "@/Components/Common/Form";
import { EmptyState } from "@/Components/Common/Sections";
import { money } from "@/helpers/commerce";
import { useAuth } from "@/auth";
export default function Product() {
  const { id } = useParams();
  const { products, addToCart, wishlist, toggleWish } = useStore();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1),
    [zoom, setZoom] = useState(false),
    [notify, setNotify] = useState(false),
    [pin, setPin] = useState(""),
    [delivery, setDelivery] = useState(false);
  useEffect(() => {
    setQuantity(1);
    setZoom(false);
    setDelivery(false);
  }, [id]);
  const p = products.find((p) => p.id === id && isVisibleProduct(p));
  if (!p)
    return (
      <EmptyState
        headingLevel={1}
        title="This little wonder wandered off."
        description="Let’s find another favourite in the toy shop."
      />
    );
  return (
    <div className="container page">
      <div className="breadcrumbs">
        <Link to="/shop">All toys</Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>
      <div className="product-detail">
        <div>
          <button
            className="product-detail-art"
            style={{ background: p.color }}
            onClick={() => setZoom(true)}
            aria-label={`Zoom ${p.name}`}
          >
            <span className="badge badge-purple">{p.tag}</span>
            <ToyIllustration kind={p.kind} />
            <span className="zoom-label">
              <ZoomIn size={17} />
              Take a closer look
            </span>
          </button>
          <div className="thumbnail-row">
            <button onClick={() => setZoom(true)} aria-label="Open product illustration">
              <ToyIllustration kind={p.kind} />
            </button>
            <p>
              Illustration preview
              <br />
              <small>Product photography can be added later.</small>
            </p>
          </div>
        </div>
        <div className="product-detail-copy">
          <p className="eyebrow">A LITTLE DISCOVERY, A LOT OF JOY</p>
          <h1>{p.name}</h1>
          <div className="rating">
            <span>
              <Star size={16} fill="currentColor" /> {p.rating}
            </span>
            <a href="#reviews">{p.reviews} happy reviews</a>
            <span>{p.age} years</span>
          </div>
          <div className="detail-price">
            <strong>{money(p.price)}</strong>
            <del>{money(p.originalPrice)}</del>
            <span className="badge badge-success">Save {money(p.originalPrice - p.price)}</span>
          </div>
          <small className="tax-note">Inclusive of all taxes · GST {p.gst}%</small>
          <div className="member-price">
            ✦ {isAuthenticated ? "Your member price" : "A happy little member perk"}:{" "}
            <strong>{money(p.price * 0.9)}</strong>
            {!isAuthenticated && <Link to="/login">Sign in & save 10%</Link>}
          </div>
          <p>{p.description}</p>
          <div className="buy-controls">
            <div className="quantity-control">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                disabled={quantity >= p.stock}
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <Button disabled={!p.stock} onClick={() => addToCart(p.id, quantity)}>
              Add to bag
            </Button>
            <button
              className="wish-button detail-wish"
              aria-label="Save to wishlist"
              aria-pressed={wishlist.includes(p.id)}
              onClick={() => toggleWish(p.id)}
            >
              <Heart fill={wishlist.includes(p.id) ? "currentColor" : "none"} />
            </button>
          </div>
          {p.stock ? (
            <Button
              className="full-width buy-now"
              variant="secondary"
              onClick={() => {
                addToCart(p.id, quantity);
                navigate("/checkout");
              }}
            >
              Buy now · Make room for happy
            </Button>
          ) : (
            <Button className="full-width" onClick={() => setNotify(true)}>
              Tell me when it’s back
            </Button>
          )}
          <div className="delivery-check">
            <strong>A little joy, delivered to you.</strong>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDelivery(true);
              }}
            >
              <input
                aria-label="Delivery pincode"
                placeholder="Enter 6-digit pincode"
                required
                pattern="[1-9][0-9]{5}"
                maxLength={6}
                inputMode="numeric"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setDelivery(false);
                }}
              />
              <button type="submit">Check</button>
            </form>
            {delivery && (
              <small>
                Pincode {pin}: the live store will show delivery and COD eligibility here.
              </small>
            )}
          </div>
          <div className="detail-trust">
            <span>
              <ShieldCheck />
              Age guidance
            </span>
            <span>
              <Gift />
              Gift ready
            </span>
            <span>
              <PackageCheck />
              Packed with care
            </span>
          </div>
        </div>
      </div>
      <section className="detail-information">
        <div>
          <h2>The little details</h2>
          <dl>
            <div>
              <dt>Recommended age</dt>
              <dd>{p.age} years</dd>
            </div>
            <div>
              <dt>Brand</dt>
              <dd>{p.brand}</dd>
            </div>
            <div>
              <dt>Product code</dt>
              <dd className="mono">PN-{p.id.slice(0, 3).toUpperCase()}-001</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{p.stock ? `${p.stock} ready for play` : "Back soon"}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h2>Thoughtful play, always.</h2>
          <p>
            Check age guidance and packaging warnings before use. Adult supervision is recommended.
            Small parts may present a choking hazard.
          </p>
          <p className="muted">
            BIS certification and material details will be verified before launch. Sample product
            information.
          </p>
        </div>
      </section>
      <section id="reviews" className="review-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HAPPY LITTLE MOMENTS</p>
            <h2>What the grown-ups say</h2>
          </div>
          <span className="stars">★★★★★</span>
        </div>
        <div className="review-card">
          <span className="stars">★★★★★</span>
          <h3>“An everyday favourite.”</h3>
          <p>My little one keeps finding new ways to play. A happy addition to our toy shelf.</p>
          <small>Sample review · Verified-purchase layout</small>
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>A little more to love</h2>
          <Link to="/shop" className="text-link">
            Keep exploring
          </Link>
        </div>
        <div className="product-grid">
          {products
            .filter((other) => other.id !== p.id && isVisibleProduct(other))
            .slice(0, 4)
            .map((other) => (
              <ProductCard key={other.id} product={other} />
            ))}
        </div>
      </section>
      <Dialog open={zoom} onClose={() => setZoom(false)} title={p.name}>
        <div className="zoom-art" style={{ background: p.color }}>
          <ToyIllustration kind={p.kind} />
        </div>
      </Dialog>
      <Dialog open={notify} onClose={() => setNotify(false)} title="A little happy heads-up">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setNotify(false);
            toast.success("Notification signup previewed. No email was sent.");
          }}
        >
          <p>We’ll show a back-in-stock signup here.</p>
          <Field name="notify-email" label="Email address" type="email" required />
          <Button type="submit">Keep me in the loop</Button>
        </form>
      </Dialog>
    </div>
  );
}
