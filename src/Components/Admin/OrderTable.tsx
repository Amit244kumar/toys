import { Link } from "react-router-dom";
import { DataTable, StatusBadge } from "./AdminUI";
import { money } from "@/helpers/commerce";
import type { Order } from "@/helpers/types";
export function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <DataTable
      rows={orders}
      columns={[
        {
          key: "id",
          label: "Order",
          render: (o) => (
            <Link className="mono text-link" to={`/admin/orders/${o.id}`}>
              {o.id}
            </Link>
          ),
        },
        {
          key: "customer",
          label: "Customer",
          render: (o) => (
            <div>
              <strong>{o.customer}</strong>
              <small>{o.member ? "Member" : "Guest"}</small>
            </div>
          ),
        },
        { key: "date", label: "Date", render: (o) => o.date },
        {
          key: "total",
          label: "Amount",
          render: (o) => <span className="mono">{money(o.total)}</span>,
        },
        {
          key: "payment",
          label: "Payment",
          render: (o) => (
            <span>
              {o.payment}
              <small>{o.paid ? "Received" : "Pending"}</small>
            </span>
          ),
        },
        { key: "status", label: "Status", render: (o) => <StatusBadge status={o.status} /> },
      ]}
    />
  );
}
