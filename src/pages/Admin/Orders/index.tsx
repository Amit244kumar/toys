import { useState } from "react";
import { AdminHeading, AdminSearch, ExportButton } from "@/Components/Admin/AdminUI";
import { OrderTable } from "@/Components/Admin/OrderTable";
import { useStore } from "@/Components/Common/Store";
import { orderStatuses } from "@/helpers/admin-data";
import { downloadCSV } from "@/helpers/utils";
export default function Orders() {
  const { orders } = useStore();
  const [q, setQ] = useState(""),
    [status, setStatus] = useState(""),
    [payment, setPayment] = useState(""),
    [type, setType] = useState("");
  const filtered = orders.filter(
    (o) =>
      `${o.id} ${o.customer} ${o.email}`.toLowerCase().includes(q.toLowerCase()) &&
      (!status || o.status === status) &&
      (!payment || o.payment === payment) &&
      (!type || (type === "member" ? o.member : !o.member)),
  );
  return (
    <>
      <AdminHeading title="Orders" description="Review, pack and send a little joy on its way.">
        <ExportButton
          onClick={() =>
            downloadCSV("playnest-orders.csv", [
              ["Order", "Customer", "Date", "Amount", "Payment", "Status"],
              ...filtered.map((o) => [o.id, o.customer, o.date, o.total, o.payment, o.status]),
            ])
          }
        />
      </AdminHeading>
      <div className="admin-toolbar">
        <AdminSearch value={q} onChange={setQ} placeholder="Search order ID or customer…" />
        <select
          aria-label="Order status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          {orderStatuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          aria-label="Payment type"
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option value="">All payments</option>
          <option>UPI</option>
          <option>Card</option>
          <option>COD</option>
        </select>
        <select aria-label="Customer type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All customers</option>
          <option value="member">Members</option>
          <option value="guest">Guests</option>
        </select>
      </div>
      <OrderTable orders={filtered} />
    </>
  );
}
