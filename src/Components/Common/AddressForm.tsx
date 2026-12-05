import { Field, SelectField } from "./Form";
import { Button } from "@/Components/UI/button";
import type { Address } from "@/helpers/types";
export function AddressForm({
  initial,
  onSave,
}: {
  initial?: Address;
  onSave: (address: Address) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.currentTarget));
        onSave({ ...d, id: initial?.id || crypto.randomUUID() } as unknown as Address);
      }}
    >
      <SelectField label="Address label" name="label" defaultValue={initial?.label || "Home"}>
        <option>Home</option>
        <option>Office</option>
        <option>Other</option>
      </SelectField>
      <Field label="Full name" name="name" required defaultValue={initial?.name} />
      <div className="form-grid">
        <Field
          label="Mobile number"
          name="mobile"
          type="tel"
          pattern="[6-9][0-9]{9}"
          required
          maxLength={10}
          defaultValue={initial?.mobile}
        />
        <Field
          label="Email address"
          name="email"
          type="email"
          required
          defaultValue={initial?.email}
        />
      </div>
      <Field
        label="House, street & locality"
        name="address"
        required
        defaultValue={initial?.address}
      />
      <div className="form-grid">
        <Field label="City" name="city" required defaultValue={initial?.city} />
        <Field
          label="Pincode"
          name="pincode"
          required
          pattern="[1-9][0-9]{5}"
          inputMode="numeric"
          maxLength={6}
          defaultValue={initial?.pincode}
        />
      </div>
      <Button type="submit">Save address</Button>
      <p className="muted">Use sample details. Saved in this app session only.</p>
    </form>
  );
}
