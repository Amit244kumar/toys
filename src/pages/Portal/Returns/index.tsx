import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/auth";
import { useStore } from "@/Components/Common/Store";
import { PageHeading, EmptyState } from "@/Components/Common/Sections";
import { SelectField, Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { Badge } from "@/Components/UI/badge";
export default function Returns() {
  const { user } = useAuth();
  const { orders, setOrders } = useStore();
  const [selected, setSelected] = useState("");
  const mine = orders.filter((o) => o.email === user?.email),
    eligible = mine.filter((o) => o.status === "Delivered"),
    requests = mine.filter((o) => ["Return requested", "Returned"].includes(o.status));
  return (
    <>
      <PageHeading
        eyebrow="A LITTLE HELP AFTER PLAYTIME"
        title="Returns & little resolutions."
        description="If something isn’t right, let’s make room for a happy solution."
      />
      {eligible.length ? (
        <form
          className="panel profile-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!selected) return;
            setOrders((old) =>
              old.map((o) => (o.id === selected ? { ...o, status: "Return requested" } : o)),
            );
            setSelected("");
            toast.success("Demo return request saved.");
          }}
        >
          <h2>Request a little helping hand.</h2>
          <SelectField
            label="Delivered order"
            required
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="">Choose an order</option>
            {eligible.map((o) => (
              <option key={o.id} value={o.id}>
                {o.id} · {o.items.map((i) => i.product.name).join(", ")}
              </option>
            ))}
          </SelectField>
          <SelectField label="Reason">
            <option>Item arrived damaged</option>
            <option>Wrong item received</option>
            <option>Missing item</option>
            <option>Other</option>
          </SelectField>
          <Field label="A little more information" name="return-details" required minLength={10} />
          <Button type="submit">Preview return request</Button>
          <FormNote>
            Return eligibility, windows and refund rules require owner review before launch.
          </FormNote>
        </form>
      ) : (
        !requests.length && (
          <EmptyState
            title="No returns to take care of."
            description="Return options appear here for delivered orders in your account."
            to="/app/orders"
            label="View my orders"
          />
        )
      )}
      {requests.map((o) => (
        <div className="panel" key={o.id}>
          <h3>{o.id}</h3>
          <p>{o.items.map((i) => i.product.name).join(", ")}</p>
          <Badge tone="warning">{o.status}</Badge>
        </div>
      ))}
    </>
  );
}
