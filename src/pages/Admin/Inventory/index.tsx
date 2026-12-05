import { useState } from "react";
import { toast } from "sonner";
import { AdminHeading, AdminSearch, DataTable, StatusBadge } from "@/Components/Admin/AdminUI";
import { useStore } from "@/Components/Common/Store";
import { Dialog } from "@/Components/UI/dialog";
import { Button } from "@/Components/UI/button";
import { Field } from "@/Components/Common/Form";
export default function Inventory() {
  const { products, setProducts } = useStore();
  const [q, setQ] = useState(""),
    [low, setLow] = useState(false),
    [id, setId] = useState<string | null>(null),
    [history, setHistory] = useState<string[]>([]);
  const product = products.find((p) => p.id === id),
    rows = products.filter(
      (p) => p.name.toLowerCase().includes(q.toLowerCase()) && (!low || p.stock < 10),
    );
  return (
    <>
      <AdminHeading
        title="Inventory"
        description="Keep every little shelf ready for the next adventure."
      />
      <div className="admin-toolbar">
        <AdminSearch value={q} onChange={setQ} />
        <label className="check-label">
          <input type="checkbox" checked={low} onChange={(e) => setLow(e.target.checked)} />
          Low stock only
        </label>
      </div>
      <DataTable
        rows={rows}
        columns={[
          { key: "name", label: "Product", render: (p) => p.name },
          {
            key: "stock",
            label: "In stock",
            render: (p) => <strong className="mono">{p.stock}</strong>,
          },
          {
            key: "status",
            label: "Stock status",
            render: (p) => (
              <StatusBadge
                status={!p.stock ? "Out of stock" : p.stock < 10 ? "Low stock" : "Available"}
              />
            ),
          },
          {
            key: "action",
            label: "Manage",
            render: (p) => (
              <Button size="sm" variant="secondary" onClick={() => setId(p.id)}>
                Adjust stock
              </Button>
            ),
          },
        ]}
      />
      <div className="panel">
        <h2>Recent stock changes</h2>
        {history.length ? (
          history.map((h, i) => <p key={i}>{h}</p>)
        ) : (
          <p className="muted">Stock changes made in this preview will appear here.</p>
        )}
      </div>
      <Dialog open={!!product} onClose={() => setId(null)} title="Adjust stock">
        {product && (
          <form
            key={id}
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget),
                quantity = Number(d.get("stock"));
              setProducts((old) => old.map((p) => (p.id === id ? { ...p, stock: quantity } : p)));
              setHistory((old) => [
                `${product.name}: ${product.stock} → ${quantity} · ${d.get("reason")}`,
                ...old,
              ]);
              setId(null);
              toast.success("Demo stock updated.");
            }}
          >
            <h3>{product.name}</h3>
            <Field
              label="New stock quantity"
              name="stock"
              type="number"
              min="0"
              step="1"
              required
              defaultValue={product.stock}
            />
            <Field
              label="Reason for adjustment"
              name="reason"
              required
              placeholder="e.g. New delivery"
            />
            <Button type="submit">Update stock</Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
