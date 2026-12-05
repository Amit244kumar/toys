import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/auth";
import { useStore } from "@/Components/Common/Store";
import { PageHeading, EmptyState } from "@/Components/Common/Sections";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { TrackingTimeline } from "@/pages/Public/Tracking";
import { Button } from "@/Components/UI/button";
import { money } from "@/helpers/commerce";
export default function Order() {
  const { id } = useParams();
  const { user } = useAuth();
  const { orders, setOrders, addToCart } = useStore();
  const order = orders.find((o) => o.id === id && o.email === user?.email);
  if (!order)
    return (
      <EmptyState
        headingLevel={1}
        title="Let’s find the right little parcel."
        description="That order isn’t in this demo account."
        to="/app/orders"
        label="Back to my orders"
      />
    );
  return (
    <>
      <PageHeading
        eyebrow="YOUR LITTLE PARCEL"
        title={order.id}
        description={`${order.date} · ${order.payment} · ${money(order.total)}`}
      />
      <div className="order-detail-layout">
        <div className="panel">
          <h2>What’s inside the happy?</h2>
          {order.items.map((i) => (
            <div className="order-item" key={i.product.id}>
              <div style={{ background: i.product.color }}>
                <ToyIllustration kind={i.product.kind} />
              </div>
              <span>
                <strong>{i.product.name}</strong>
                <small>
                  {i.quantity} × {money(i.product.price)}
                </small>
              </span>
            </div>
          ))}
          <h3>Delivered to a little happy place</h3>
          <p>
            {order.customer}
            <br />
            {order.address}
          </p>
          <div className="hero-buttons">
            <Button
              onClick={() => {
                order.items.forEach((i) => addToCart(i.product.id, i.quantity));
              }}
            >
              Play it again
            </Button>
            {["Placed", "Confirmed"].includes(order.status) && (
              <Button
                variant="danger"
                onClick={() => {
                  setOrders((old) =>
                    old.map((o) => (o.id === order.id ? { ...o, status: "Cancelled" } : o)),
                  );
                  toast.success("Demo order cancelled.");
                }}
              >
                Cancel demo order
              </Button>
            )}
            {order.status === "Delivered" && (
              <Link to="/app/returns" className="button button-secondary">
                Request a return
              </Link>
            )}
          </div>
        </div>
        <TrackingTimeline order={order} />
      </div>
    </>
  );
}
