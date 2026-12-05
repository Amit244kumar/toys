import { useState } from "react";
import {
  AdminHeading,
  AdminSearch,
  DataTable,
  StatusBadge,
  ExportButton,
} from "@/Components/Admin/AdminUI";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { useStore } from "@/Components/Common/Store";
import { Dialog } from "@/Components/UI/dialog";
import { Button } from "@/Components/UI/button";
import { money } from "@/helpers/commerce";
import { downloadCSV } from "@/helpers/utils";
export default function Customers() {
  const { customers } = useAdminData();
  const { orders } = useStore();
  const [q, setQ] = useState(""),
    [selected, setSelected] = useState<string | null>(null),
    [blocked, setBlocked] = useState<string[]>([]);
  const person = customers.find((c) => c.id === selected),
    rows = customers.filter((c) =>
      (c.name + " " + c.email).toLowerCase().includes(q.toLowerCase()),
    );
  return (
    <>
      <AdminHeading title="Customers" description="The grown-ups behind every little adventure.">
        <ExportButton
          onClick={() =>
            downloadCSV("playnest-customers.csv", [
              ["Name", "Email", "Type", "Orders", "Spend"],
              ...rows.map((c) => [c.name, c.email, c.type, c.orders, c.spent]),
            ])
          }
        />
      </AdminHeading>
      <div className="admin-toolbar">
        <AdminSearch value={q} onChange={setQ} placeholder="Search name or email…" />
      </div>
      <DataTable
        rows={rows}
        columns={[
          {
            key: "name",
            label: "Customer",
            render: (c) => (
              <button className="text-link" onClick={() => setSelected(c.id)}>
                {c.name}
                <small>{c.email}</small>
              </button>
            ),
          },
          {
            key: "type",
            label: "Type",
            render: (c) => <StatusBadge status={blocked.includes(c.id) ? "Blocked" : c.type} />,
          },
          { key: "orders", label: "Orders", render: (c) => c.orders },
          { key: "spent", label: "Total spend", render: (c) => money(c.spent) },
          { key: "points", label: "Rewards", render: (c) => `${c.points} points` },
          {
            key: "action",
            label: "Manage",
            render: (c) => (
              <Button size="sm" variant="ghost" onClick={() => setSelected(c.id)}>
                View customer
              </Button>
            ),
          },
        ]}
      />
      <Dialog open={!!person} onClose={() => setSelected(null)} title={person?.name || "Customer"}>
        {person && (
          <>
            <p>
              {person.email} · {person.type}
            </p>
            <p>
              Total spend: <strong>{money(person.spent)}</strong>
              <br />
              Rewards: {person.points} sample points
            </p>
            <h3>Orders in this preview</h3>
            {orders
              .filter((o) => o.email === person.email)
              .map((o) => (
                <div className="invoice-row" key={o.id}>
                  <span>
                    {o.id} · {o.status}
                  </span>
                  <strong>{money(o.total)}</strong>
                </div>
              ))}
            <Button
              variant={blocked.includes(person.id) ? "secondary" : "danger"}
              onClick={() =>
                setBlocked((old) =>
                  old.includes(person.id)
                    ? old.filter((id) => id !== person.id)
                    : [...old, person.id],
                )
              }
            >
              {blocked.includes(person.id) ? "Unblock demo customer" : "Block demo customer"}
            </Button>
            <p className="muted">Customer block is a local management preview.</p>
          </>
        )}
      </Dialog>
    </>
  );
}
