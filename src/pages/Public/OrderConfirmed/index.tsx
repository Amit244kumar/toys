import { Link, useParams } from "react-router-dom";
import { Check, Gift } from "lucide-react";
import { useStore } from "@/Components/Common/Store";
import { EmptyState } from "@/Components/Common/Sections";
import { money } from "@/helpers/commerce";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
export default function OrderConfirmed() {
  const { id } = useParams();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id);
  if (!order)
    return (
      <EmptyState
        headingLevel={1}
        title="Let’s find your little parcel."
        description="Order preview state resets when the page is reloaded."
        to="/track-order"
        label="Track an order"
      />
    );
  return (
    <div className="container page confirmation-page">
      <div className="confirmation-illustration">
        <ToyIllustration kind="bear" />
        <span>
          <Check size={28} />
        </span>
      </div>
      <p className="eyebrow">A LITTLE HAPPY DANCE</p>
      <h1>You’ve made room for joy.</h1>
      <p>
        Your demo confirmation is ready. No payment was collected
        <br className="desktop-break" /> and no real order was placed.
      </p>
      <div className="confirmation-card">
        <div>
          <small>DEMO ORDER</small>
          <strong className="mono">{order.id}</strong>
        </div>
        <div>
          <small>THE HAPPY TOTAL</small>
          <strong>{money(order.total)}</strong>
        </div>
        <div>
          <small>PAYMENT PREVIEW</small>
          <strong>{order.payment}</strong>
        </div>
      </div>
      <div className="hero-buttons">
        <Link className="button button-primary" to={`/track-order?id=${order.id}`}>
          Follow the happy trail
        </Link>
        <Link className="button button-secondary" to="/shop">
          Keep exploring
        </Link>
      </div>
      <div className="confirmation-perk">
        <Gift />
        <p>
          There’s more joy in the nest. <Link to="/signup">Join for 10% savings next time.</Link>
        </p>
      </div>
    </div>
  );
}
