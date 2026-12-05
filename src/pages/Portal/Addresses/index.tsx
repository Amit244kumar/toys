import { useState } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeading } from "@/Components/Common/Sections";
import { useStore } from "@/Components/Common/Store";
import { AddressForm } from "@/Components/Common/AddressForm";
import { Dialog } from "@/Components/UI/dialog";
import { Button } from "@/Components/UI/button";
import type { Address } from "@/helpers/types";
export default function Addresses() {
  const { addresses, saveAddress, removeAddress } = useStore();
  const [open, setOpen] = useState(false),
    [editing, setEditing] = useState<Address | undefined>();
  return (
    <>
      <PageHeading
        eyebrow="HAPPY PLACES"
        title="Where the joy arrives."
        description="A little less typing for your next adventure."
      >
        <Button
          onClick={() => {
            setEditing(undefined);
            setOpen(true);
          }}
        >
          <Plus size={17} />
          Add address
        </Button>
      </PageHeading>
      <div className="address-grid">
        {addresses.map((a) => (
          <article className="panel" key={a.id}>
            <span className="badge badge-purple">
              <MapPin size={14} />
              {a.label}
            </span>
            <h3>{a.name}</h3>
            <p>
              {a.address}
              <br />
              {a.city} {a.pincode}
              <br />
              {a.mobile}
            </p>
            <div className="hero-buttons">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEditing(a);
                  setOpen(true);
                }}
              >
                Edit address
              </Button>
              <button
                className="icon-button"
                aria-label={`Delete ${a.label} address`}
                onClick={() => {
                  removeAddress(a.id);
                  toast.info("Address removed from preview.");
                }}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </article>
        ))}
        {!addresses.length && (
          <article className="panel address-empty">
            <MapPin size={40} />
            <h2>A new happy place?</h2>
            <p>Add a sample address for quicker demo checkout.</p>
            <Button onClick={() => setOpen(true)}>Add your first address</Button>
          </article>
        )}
      </div>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? "Update your happy place" : "A new happy place"}
      >
        <AddressForm
          key={editing?.id || "new"}
          initial={editing}
          onSave={(a) => {
            saveAddress(a);
            setOpen(false);
            toast.success("Address saved in this preview.");
          }}
        />
      </Dialog>
    </>
  );
}
