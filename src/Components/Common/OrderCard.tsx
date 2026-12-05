import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import { Badge } from "@/Components/UI/badge";
import { ToyIllustration } from "./ToyIllustration";
import { money } from "@/helpers/commerce";
import type { Order } from "@/helpers/types";
export function OrderCard({ order }: { order: Order }) {
  return (
    <article className="order-card">
      <header>
        <span className="mono">{order.id}</span>
        <span className="muted">{order.date}</span>
        <Badge
          tone={
            order.status === "Delivered"
              ? "success"
              : order.status === "Cancelled"
                ? "danger"
                : "purple"
          }
        >
          {order.status}
        </Badge>
      </header>
      <div className="order-card-body">
        <div className="order-thumbnails">
          {order.items.slice(0, 2).map((item) => (
            <div key={item.product.id} style={{ background: item.product.color }}>
              <ToyIllustration kind={item.product.kind} />
            </div>
          ))}
        </div>
        <div>
          <h3>{order.items.map((i) => i.product.name).join(", ")}</h3>
          <p>
            {order.items.reduce((s, i) => s + i.quantity, 0)} little wonders · {order.payment} ·{" "}
            {money(order.total)}
          </p>
        </div>
      </div>
      <footer>
        <Link to={`/app/orders/${order.id}`} className="button button-secondary button-sm">
          <Package size={16} />
          Order details
        </Link>
        <Link to={`/track-order?id=${order.id}`} className="text-link">
          Track the happy trail
        </Link>
      </footer>
    </article>
  );
}
