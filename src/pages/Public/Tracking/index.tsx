import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Package, Check, Truck, Home } from "lucide-react";
import { PageHeading } from "@/Components/Common/Sections";
import { Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { useStore } from "@/Components/Common/Store";
import type { Order } from "@/helpers/types";
export function TrackingTimeline({ order }: { order: Order }) {
  const index = [
    "Placed",
    "Confirmed",
    "Packed",
    "Shipped",
    "Out for delivery",
    "Delivered",
  ].indexOf(order.status);
  return (
    <div className="tracking-result">
      <h2>A little joy, on its way.</h2>
      <p className="mono">
        {order.id} · {order.status}
      </p>
      {["Cancelled", "Returned", "Return requested"].includes(order.status) ? (
        <FormNote>
          Current status: {order.status}. Contact support if you need a helping hand.
        </FormNote>
      ) : (
        <ol className="timeline">
          {[
            {
              icon: Check,
              title: "Order placed",
              sub: "We’ve saved your little treasures.",
              step: 0,
            },
            {
              icon: Package,
              title: "Packed with love",
              sub: "Everything’s tucked in safely.",
              step: 2,
            },
            {
              icon: Truck,
              title: "On its way",
              sub: order.courier
                ? `${order.courier} · ${order.tracking}`
                : "Courier details appear after dispatch.",
              step: 3,
            },
            {
              icon: Home,
              title: "At your doorstep",
              sub: "A little playtime is almost here.",
              step: 5,
            },
          ].map(({ icon: Icon, title, sub, step }) => (
            <li key={title} className={index >= step ? "completed" : ""}>
              <span>
                <Icon size={19} />
              </span>
              <div>
                <strong>{title}</strong>
                <small>{sub}</small>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
export default function Tracking() {
  const { orders } = useStore();
  const [params] = useSearchParams();
  const [id, setId] = useState(params.get("id") || ""),
    [mobile, setMobile] = useState(""),
    [result, setResult] = useState<Order | null>(null),
    [error, setError] = useState("");
  return (
    <div className="container page">
      <PageHeading
        eyebrow="FOLLOW THE HAPPY TRAIL"
        title="Where’s my little parcel?"
        description="No account needed. Just your order details and a little curiosity."
      />
      <div className="tracking-layout">
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            const found = orders.find(
              (o) => o.id.toUpperCase() === id.trim().toUpperCase() && o.mobile === mobile,
            );
            setResult(found || null);
            setError(
              found
                ? ""
                : "We couldn’t find that order and mobile combination. Check the details and try again.",
            );
          }}
        >
          <h2>A little parcel detective work.</h2>
          <Field
            label="Order ID"
            name="order-id"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="PN-1042"
            required
          />
          <Field
            label="Mobile number"
            name="mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            placeholder="10-digit number used at checkout"
          />
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" className="full-width">
            Find my parcel
          </Button>
          <FormNote>
            Sample order: PN-1042 · Mobile: 9876543210. This preview does not contact a courier.
          </FormNote>
        </form>
        {result ? (
          <TrackingTimeline order={result} />
        ) : (
          <div className="tracking-placeholder">
            <Truck size={70} />
            <h2>From our nest to yours.</h2>
            <p>Your parcel’s happy little journey will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
