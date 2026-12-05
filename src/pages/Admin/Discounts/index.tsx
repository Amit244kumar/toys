import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { AdminHeading, DataTable, StatusBadge } from "@/Components/Admin/AdminUI";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { Field, SelectField, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { Dialog } from "@/Components/UI/dialog";
import { money } from "@/helpers/commerce";
export default function Discounts() {
  const { offers, setOffers } = useAdminData();
  const [open, setOpen] = useState(false),
    [id, setId] = useState<string>();
  const edit = offers.find((o) => o.id === id);
  return (
    <>
      <AdminHeading
        title="Discounts & coupons"
        description="A little extra happy, thoughtfully applied."
      >
        <Button
          size="sm"
          onClick={() => {
            setId(undefined);
            setOpen(true);
          }}
        >
          <Plus size={16} />
          Create offer
        </Button>
      </AdminHeading>
      <div className="panel member-rule">
        <div>
          <h2>Happy nest member discount</h2>
          <p>Automatic savings for signed-in shoppers.</p>
        </div>
        <strong>10%</strong>
        <span className="badge badge-success">Active in preview</span>
      </div>
      <DataTable
        rows={offers}
        columns={[
          { key: "name", label: "Offer", render: (o) => <strong>{o.name}</strong> },
          { key: "code", label: "Code", render: (o) => <span className="mono">{o.code}</span> },
          { key: "discount", label: "Discount", render: (o) => o.discount },
          { key: "minimum", label: "Minimum order", render: (o) => money(o.minimum) },
          { key: "status", label: "Status", render: (o) => <StatusBadge status={o.status} /> },
          {
            key: "action",
            label: "Manage",
            render: (o) =>
              o.id === "member" ? (
                <span className="muted">Automatic</span>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setId(o.id);
                    setOpen(true);
                  }}
                >
                  Edit rule
                </Button>
              ),
          },
        ]}
      />
      <FormNote>
        Checkout simulates the fixed 10% member discount and PLAY50 only. Other offer rules are
        configuration designs awaiting implementation.
      </FormNote>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={edit ? "Edit offer" : "A new little perk"}
      >
        <form
          key={id || "new"}
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget),
              offer = {
                id: id || crypto.randomUUID(),
                name: String(d.get("name")),
                code: String(d.get("code")).toUpperCase(),
                discount: String(d.get("discount")),
                minimum: Number(d.get("minimum")),
                status: "Draft",
              };
            setOffers((old) => (id ? old.map((o) => (o.id === id ? offer : o)) : [...old, offer]));
            setOpen(false);
            toast.success("Offer draft saved in preview.");
          }}
        >
          <Field label="Offer name" name="name" required defaultValue={edit?.name} />
          <Field label="Coupon code" name="code" required defaultValue={edit?.code} />
          <div className="form-grid">
            <Field
              label="Discount (e.g. 10% or ₹50)"
              name="discount"
              required
              defaultValue={edit?.discount}
            />
            <Field
              label="Minimum order (₹)"
              name="minimum"
              type="number"
              min="0"
              required
              defaultValue={edit?.minimum || 0}
            />
            <Field label="Expiry date" name="expiry" type="date" />
            <Field label="Usage limit" name="usage" type="number" min="1" defaultValue="100" />
          </div>
          <Button type="submit">Save offer draft</Button>
          <FormNote>
            Expiry and usage fields demonstrate the future rule form. Existing PLAY50 preview
            behavior remains fixed.
          </FormNote>
        </form>
      </Dialog>
    </>
  );
}
