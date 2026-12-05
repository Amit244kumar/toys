import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, EyeOff, Eye } from "lucide-react";
import { toast } from "sonner";
import {
  AdminHeading,
  AdminSearch,
  DataTable,
  StatusBadge,
  ExportButton,
} from "@/Components/Admin/AdminUI";
import { useStore } from "@/Components/Common/Store";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { Button } from "@/Components/UI/button";
import { Dialog } from "@/Components/UI/dialog";
import { downloadCSV } from "@/helpers/utils";
import { money } from "@/helpers/commerce";
export default function Products() {
  const { products, setProducts } = useStore();
  const [q, setQ] = useState(""),
    [importOpen, setImportOpen] = useState(false);
  const rows = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <AdminHeading
        title="Products"
        description="A thoughtful toy box, ready for every little imagination."
      >
        <ExportButton
          onClick={() =>
            downloadCSV("playnest-products.csv", [
              ["Name", "Category", "Price", "Stock", "GST"],
              ...rows.map((p) => [p.name, p.category, p.price, p.stock, p.gst]),
            ])
          }
        />
        <Link to="/admin/products/new" className="button button-primary button-sm">
          <Plus size={16} />
          Add product
        </Link>
      </AdminHeading>
      <div className="admin-toolbar">
        <AdminSearch value={q} onChange={setQ} placeholder="Search your toy catalog…" />
        <Button variant="secondary" size="sm" onClick={() => setImportOpen(true)}>
          Bulk import
        </Button>
      </div>
      <DataTable
        rows={rows}
        columns={[
          {
            key: "product",
            label: "Product",
            render: (p) => (
              <div className="table-product">
                <div style={{ background: p.color }}>
                  <ToyIllustration kind={p.kind} />
                </div>
                <Link to={`/admin/products/${p.id}/edit`}>
                  <strong>{p.name}</strong>
                  <small>
                    {p.category} · {p.age} years
                  </small>
                </Link>
              </div>
            ),
          },
          {
            key: "price",
            label: "Price",
            render: (p) => <span className="mono">{money(p.price)}</span>,
          },
          {
            key: "stock",
            label: "Inventory",
            render: (p) => (
              <StatusBadge
                status={
                  p.stock === 0
                    ? "Out of stock"
                    : p.stock < 10
                      ? `${p.stock} · Low stock`
                      : `${p.stock} in stock`
                }
              />
            ),
          },
          {
            key: "status",
            label: "Status",
            render: (p) => <StatusBadge status={p.status || "Active"} />,
          },
          {
            key: "action",
            label: "Actions",
            render: (p) => (
              <div className="table-actions">
                <Link to={`/admin/products/${p.id}/edit`} className="text-link">
                  Edit
                </Link>
                <button
                  className="icon-button"
                  aria-label={p.status === "Hidden" ? `Show ${p.name}` : `Hide ${p.name}`}
                  onClick={() =>
                    setProducts((old) =>
                      old.map((item) =>
                        item.id === p.id
                          ? { ...item, status: p.status === "Hidden" ? "Active" : "Hidden" }
                          : item,
                      ),
                    )
                  }
                >
                  {p.status === "Hidden" ? <Eye size={17} /> : <EyeOff size={17} />}
                </button>
              </div>
            ),
          },
        ]}
      />
      <Dialog open={importOpen} onClose={() => setImportOpen(false)} title="Bulk product import">
        <p>Choose a CSV to preview the import handoff.</p>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => {
            if (e.target.files?.length)
              toast.info(
                `${e.target.files[0].name} selected. Parsing and import will connect during development.`,
              );
          }}
        />
        <p className="muted">
          Expected columns: name, category, age, price, stock, GST. This design does not import
          catalog records.
        </p>
      </Dialog>
    </>
  );
}
