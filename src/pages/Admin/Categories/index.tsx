import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { AdminHeading, DataTable } from "@/Components/Admin/AdminUI";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { useStore } from "@/Components/Common/Store";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { Field, SelectField } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { Dialog } from "@/Components/UI/dialog";
import type { Category, ToyKind } from "@/helpers/types";
export default function Categories() {
  const { categories, setCategories } = useAdminData();
  const { products } = useStore();
  const [open, setOpen] = useState(false),
    [editing, setEditing] = useState<Category>();
  return (
    <>
      <AdminHeading title="Categories" description="Organise the different ways to play.">
        <Button
          size="sm"
          onClick={() => {
            setEditing(undefined);
            setOpen(true);
          }}
        >
          <Plus size={16} />
          Add category
        </Button>
      </AdminHeading>
      <DataTable
        rows={categories}
        columns={[
          {
            key: "category",
            label: "Category",
            render: (c) => (
              <div className="table-product">
                <div style={{ background: c.color }}>
                  <ToyIllustration kind={c.kind} />
                </div>
                <strong>{c.name}</strong>
              </div>
            ),
          },
          { key: "description", label: "Description", render: (c) => c.description },
          {
            key: "count",
            label: "Products",
            render: (c) => products.filter((p) => p.category === c.id).length,
          },
          {
            key: "action",
            label: "Manage",
            render: (c) => (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEditing(c);
                  setOpen(true);
                }}
              >
                Edit category
              </Button>
            ),
          },
        ]}
      />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? "Edit category" : "A new way to play"}
      >
        <form
          key={editing?.id || "new"}
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget),
              name = String(d.get("name"));
            const c: Category = {
              id:
                editing?.id ||
                name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36),
              name,
              description: String(d.get("description")),
              color: editing?.color || "#EEE7FF",
              kind: d.get("kind") as ToyKind,
            };
            setCategories((old) =>
              editing ? old.map((item) => (item.id === editing.id ? c : item)) : [...old, c],
            );
            setOpen(false);
            toast.success("Category saved in this preview.");
          }}
        >
          <Field name="name" label="Category name" required defaultValue={editing?.name} />
          <Field
            name="description"
            label="A little description"
            required
            defaultValue={editing?.description}
          />
          <SelectField
            name="kind"
            label="Toy illustration"
            defaultValue={editing?.kind || "blocks"}
          >
            {[
              "bear",
              "blocks",
              "car",
              "stack",
              "rocket",
              "art",
              "doll",
              "music",
              "ball",
              "scooter",
              "game",
            ].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </SelectField>
          <Button type="submit">Save category</Button>
        </form>
      </Dialog>
    </>
  );
}
