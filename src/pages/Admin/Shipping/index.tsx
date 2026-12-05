import { toast } from "sonner";
import { AdminHeading } from "@/Components/Admin/AdminUI";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
export default function Shipping() {
  const { settings, saveSettings } = useAdminData();
  return (
    <>
      <AdminHeading
        title="Delivery & shipping"
        description="A thoughtful journey from your store to their doorstep."
      />
      <form
        className="admin-settings-grid"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          saveSettings({
            ...settings,
            ...Object.fromEntries(form),
            codEnabled: form.has("codEnabled") ? "on" : "off",
          } as Record<string, string>);
          toast.success("Shipping settings saved in this preview.");
        }}
      >
        <section className="panel">
          <h2>Delivery rules</h2>
          <Field
            label="Free delivery above (₹)"
            name="freeDelivery"
            type="number"
            min="0"
            defaultValue={settings.freeDelivery}
          />
          <Field
            label="Standard delivery charge (₹)"
            name="deliveryFee"
            type="number"
            min="0"
            defaultValue={settings.deliveryFee || "0"}
          />
          <Field
            label="Courier partner"
            name="courier"
            defaultValue={settings.courier || "Demo Express"}
          />
          <div className="field">
            <label htmlFor="pincodes">Serviceable pincodes</label>
            <textarea id="pincodes" name="pincodes" defaultValue={settings.pincodes} />
            <small>Comma-separated pincodes</small>
          </div>
        </section>
        <section className="panel">
          <h2>Cash on delivery</h2>
          <label className="check-label">
            <input
              type="checkbox"
              name="codEnabled"
              defaultChecked={settings.codEnabled !== "off"}
              value="on"
            />
            Enable COD for eligible pincodes
          </label>
          <Field
            label="Maximum COD order value (₹)"
            name="codLimit"
            type="number"
            min="0"
            defaultValue={settings.codLimit}
          />
          <Field
            label="COD service fee (₹)"
            name="codFee"
            type="number"
            min="0"
            defaultValue={settings.codFee}
          />
          <label className="check-label">
            <input type="checkbox" defaultChecked />
            Require mobile OTP confirmation
          </label>
          <FormNote>
            Configuration design only. Checkout demonstrates free shipping and a sample COD OTP;
            courier rules are not connected.
          </FormNote>
          <Button type="submit">Save shipping settings</Button>
        </section>
      </form>
    </>
  );
}
