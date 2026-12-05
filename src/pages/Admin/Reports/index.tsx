import { useState } from "react";
import {
  AdminHeading,
  MetricCard,
  SalesChart,
  ExportButton,
  DataTable,
} from "@/Components/Admin/AdminUI";
import { useStore } from "@/Components/Common/Store";
import { money } from "@/helpers/commerce";
import { downloadCSV } from "@/helpers/utils";
export default function Reports() {
  const { orders } = useStore();
  const [from, setFrom] = useState("2026-12-01"),
    [to, setTo] = useState("2026-12-31");
  const selected = orders.filter((o) => o.date >= from && o.date <= to),
    active = selected.filter((o) => !["Cancelled", "Returned"].includes(o.status));
  const sales = active.reduce((s, o) => s + o.total, 0),
    tax = active.reduce(
      (s, o) =>
        s +
        o.items.reduce(
          (n, i) => n + (i.product.price * i.quantity * i.product.gst) / (100 + i.product.gst),
          0,
        ),
      0,
    );
  const categoryRows = Array.from(
    new Set(active.flatMap((o) => o.items.map((i) => i.product.category))),
  ).map((c) => ({
    id: c,
    units: active.reduce(
      (s, o) =>
        s + o.items.filter((i) => i.product.category === c).reduce((n, i) => n + i.quantity, 0),
      0,
    ),
    value: active.reduce(
      (s, o) =>
        s +
        o.items
          .filter((i) => i.product.category === c)
          .reduce((n, i) => n + i.product.price * i.quantity, 0),
      0,
    ),
  }));
  return (
    <>
      <AdminHeading title="Reports" description="A clearer view of your store’s little successes.">
        <ExportButton
          onClick={() =>
            downloadCSV("playnest-sales-report.csv", [
              ["Order", "Date", "Total", "Status"],
              ...selected.map((o) => [o.id, o.date, o.total, o.status]),
            ])
          }
        />
      </AdminHeading>
      <div className="admin-toolbar report-dates">
        <label>
          From
          <input
            type="date"
            aria-label="Report start date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </label>
        <label>
          To
          <input
            type="date"
            aria-label="Report end date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </label>
      </div>
      <div className="metrics-grid metrics-three">
        <MetricCard label="Order value" value={money(sales)} sub="Excludes cancelled & returned" />
        <MetricCard label="Active orders" value={active.length} sub="Within selected dates" />
        <MetricCard
          label="Catalog GST estimate"
          value={money(tax)}
          sub="Before order discounts · illustrative"
        />
      </div>
      <SalesChart />
      <div className="section-heading">
        <h2>Category performance</h2>
        <span className="muted">Catalog value before order discounts</span>
      </div>
      <DataTable
        rows={categoryRows}
        columns={[
          { key: "category", label: "Category", render: (r) => r.id },
          { key: "units", label: "Units", render: (r) => r.units },
          { key: "value", label: "Catalog value", render: (r) => money(r.value) },
        ]}
      />
    </>
  );
}
