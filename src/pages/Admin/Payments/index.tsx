import { useState } from "react";
import { toast } from "sonner";
import { AdminHeading, DataTable, StatusBadge, MetricCard } from "@/Components/Admin/AdminUI";
import { useStore } from "@/Components/Common/Store";
import { Button } from "@/Components/UI/button";
import { Dialog } from "@/Components/UI/dialog";
import { FormNote } from "@/Components/Common/Form";
import { money } from "@/helpers/commerce";
export default function Payments() {
  const { orders, setOrders } = useStore();
  const [filter, setFilter] = useState("all"),
    [refund, setRefund] = useState<string | null>(null);
  const rows = orders.filter(
    (o) =>
      filter === "all" ||
      (filter === "cod" && o.payment === "COD") ||
      (filter === "online" && o.payment !== "COD"),
  );
  const online = orders
      .filter((o) => o.paid && o.payment !== "COD" && o.status !== "Returned")
      .reduce((s, o) => s + o.total, 0),
    pending = orders
      .filter((o) => o.payment === "COD" && !o.paid && o.status !== "Cancelled")
      .reduce((s, o) => s + o.total, 0),
    refunded = orders.filter((o) => o.status === "Returned").reduce((s, o) => s + o.total, 0);
  return (
    <>
      <AdminHeading
        title="Payments & COD"
        description="Clear collections, payment states and refund previews."
      />
      <div className="metrics-grid metrics-three">
        <MetricCard label="Online received" value={money(online)} sub="Paid demo online orders" />
        <MetricCard
          label="COD to collect"
          value={money(pending)}
          sub="Pending active collections"
        />
        <MetricCard label="Refund preview" value={money(refunded)} sub="Demo returned orders" />
      </div>
      <div className="tabs" role="group" aria-label="Payment filters">
        {["all", "online", "cod"].map((t) => (
          <button key={t} className={filter === t ? "active" : ""} onClick={() => setFilter(t)}>
            {t === "all" ? "All payments" : t === "online" ? "Online" : "Cash on delivery"}
          </button>
        ))}
      </div>
      <DataTable
        rows={rows}
        columns={[
          { key: "id", label: "Order", render: (o) => <span className="mono">{o.id}</span> },
          { key: "customer", label: "Customer", render: (o) => o.customer },
          { key: "amount", label: "Amount", render: (o) => money(o.total) },
          { key: "method", label: "Method", render: (o) => o.payment },
          {
            key: "status",
            label: "Payment status",
            render: (o) => (
              <StatusBadge
                status={
                  o.status === "Returned" ? "Refund preview" : o.paid ? "Received" : "Pending"
                }
              />
            ),
          },
          {
            key: "action",
            label: "Manage",
            render: (o) => (
              <div>
                {o.payment === "COD" && !o.paid ? (
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={o.status === "Cancelled"}
                    onClick={() => {
                      setOrders((old) =>
                        old.map((item) => (item.id === o.id ? { ...item, paid: true } : item)),
                      );
                      toast.success("COD marked collected in preview.");
                    }}
                  >
                    Mark received
                  </Button>
                ) : o.paid && o.status !== "Returned" ? (
                  <Button size="sm" variant="ghost" onClick={() => setRefund(o.id)}>
                    Preview refund
                  </Button>
                ) : (
                  "—"
                )}
              </div>
            ),
          },
        ]}
      />
      <FormNote>
        No payment gateway is connected. Collection and refund actions affect sample records only.
      </FormNote>
      <Dialog open={!!refund} onClose={() => setRefund(null)} title="Preview a refund">
        <p>
          Mark sample order <strong>{refund}</strong> as returned and preview a refund?
        </p>
        <FormNote>No money will be moved and no customer will be notified.</FormNote>
        <Button
          onClick={() => {
            setOrders((old) =>
              old.map((o) => (o.id === refund ? { ...o, status: "Returned" } : o)),
            );
            setRefund(null);
            toast.success("Refund state previewed.");
          }}
        >
          Confirm demo refund
        </Button>
      </Dialog>
    </>
  );
}
