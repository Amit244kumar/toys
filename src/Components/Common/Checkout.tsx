import { Link } from "react-router-dom";
import { Gift, ShieldCheck, Trash2 } from "lucide-react";
import { useStore } from "./Store";
import { ToyIllustration } from "./ToyIllustration";
import { calculateTotals, money } from "@/helpers/commerce";
import { useAuth } from "@/auth";
import type { ReactNode } from "react";
export function CartLines() {
  const { cart, products, updateQuantity } = useStore();
  return (
    <div className="cart-lines">
      {cart.map((item) => {
        const p = products.find((p) => p.id === item.id);
        if (!p) return null;
        return (
          <article className="cart-line" key={p.id}>
            <Link
              to={`/products/${p.id}`}
              className="cart-line-art"
              style={{ background: p.color }}
            >
              <ToyIllustration kind={p.kind} />
            </Link>
            <div className="cart-line-copy">
              <Link to={`/products/${p.id}`}>
                <h3>{p.name}</h3>
              </Link>
              <p>
                {p.age} years · {p.brand}
              </p>
              <div className="quantity-control">
                <button
                  onClick={() => updateQuantity(p.id, item.quantity - 1)}
                  aria-label={`Decrease ${p.name}`}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(p.id, item.quantity + 1)}
                  aria-label={`Increase ${p.name}`}
                  disabled={item.quantity >= p.stock}
                >
                  +
                </button>
              </div>
            </div>
            <div className="cart-line-price">
              <strong>{money(p.price * item.quantity)}</strong>
              <button
                className="icon-button"
                onClick={() => updateQuantity(p.id, 0)}
                aria-label={`Remove ${p.name}`}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function OrderSummary({
  giftWrap = false,
  coupon = "",
  member,
  children,
}: {
  giftWrap?: boolean;
  coupon?: string;
  member?: boolean;
  children?: ReactNode;
}) {
  const { cart, products } = useStore();
  const { isAuthenticated } = useAuth();
  const totals = calculateTotals(cart, products, member ?? isAuthenticated, giftWrap, coupon);
  return (
    <aside className="order-summary">
      <p className="eyebrow">A BAG FULL OF HAPPY</p>
      <h2>The little total</h2>
      <dl>
        <div>
          <dt>Subtotal · {totals.quantity} toys</dt>
          <dd>{money(totals.subtotal)}</dd>
        </div>
        <div>
          <dt>Member savings</dt>
          <dd className="savings">
            {totals.discount ? `−${money(totals.discount)}` : "Sign in to save"}
          </dd>
        </div>
        {totals.couponDiscount > 0 && (
          <div>
            <dt>Coupon · PLAY50</dt>
            <dd className="savings">−{money(totals.couponDiscount)}</dd>
          </div>
        )}
        {giftWrap && (
          <div>
            <dt>
              <Gift size={15} /> Gift wrap
            </dt>
            <dd>{money(totals.giftWrap)}</dd>
          </div>
        )}
        <div>
          <dt>Delivery</dt>
          <dd className="savings">Free in preview</dd>
        </div>
        <div>
          <dt>GST in toys (12% / 18%)</dt>
          <dd>{money(totals.tax)}</dd>
        </div>
        <div className="summary-total">
          <dt>Total</dt>
          <dd>{money(totals.total)}</dd>
        </div>
      </dl>
      {children}
      <small className="secure-note">
        <ShieldCheck size={16} />A little care at every step.
      </small>
    </aside>
  );
}
