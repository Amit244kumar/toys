import { useState } from "react";
import { toast } from "sonner";
import { AdminHeading } from "@/Components/Admin/AdminUI";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { Badge } from "@/Components/UI/badge";
export default function Settings() {
  const { settings, saveSettings } = useAdminData();
  const [tab, setTab] = useState("Store details"),
    [review, setReview] = useState("Pending");
  return (
    <>
      <AdminHeading
        title="Website settings"
        description="The little details that make this store yours."
      />
      <div className="tabs">
        {["Store details", "Homepage", "Policies", "Notifications", "Reviews"].map((t) => (
          <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === "Reviews" ? (
        <section className="panel">
          <h2>Review moderation</h2>
          <div className="review-card">
            <p className="stars">★★★★★</p>
            <h3>“An everyday favourite.”</h3>
            <p>My little one keeps finding new ways to play.</p>
            <Badge tone={review === "Approved" ? "success" : "warning"}>{review}</Badge>
            <div className="hero-buttons">
              <Button onClick={() => setReview("Approved")}>Approve sample review</Button>
              <Button variant="secondary" onClick={() => setReview("Hidden")}>
                Hide sample review
              </Button>
            </div>
          </div>
          <p className="muted">
            Moderation state preview. The storefront uses illustrative review copy.
          </p>
        </section>
      ) : (
        <form
          key={tab}
          className="panel settings-form"
          onSubmit={(e) => {
            e.preventDefault();
            saveSettings({
              ...settings,
              ...Object.fromEntries(new FormData(e.currentTarget)),
            } as Record<string, string>);
            toast.success("Website settings saved in this preview.");
          }}
        >
          {tab === "Store details" ? (
            <>
              <h2>Your store</h2>
              <div className="form-grid">
                <Field label="Store name" name="name" required defaultValue={settings.name} />
                <Field
                  label="Contact email"
                  name="email"
                  type="email"
                  required
                  defaultValue={settings.email}
                />
                <Field label="Contact phone" name="phone" defaultValue={settings.phone} />
                <Field
                  label="GSTIN"
                  name="gst"
                  defaultValue={settings.gst}
                  placeholder="Verified business GST number"
                />
              </div>
              <Field
                label="Store address"
                name="storeAddress"
                defaultValue={settings.storeAddress}
              />
            </>
          ) : tab === "Homepage" ? (
            <>
              <h2>A warm little welcome</h2>
              <Field
                label="Announcement bar"
                name="announcement"
                defaultValue={settings.announcement}
              />
              <div className="field">
                <label htmlFor="about">About the store</label>
                <textarea id="about" name="about" defaultValue={settings.about} />
              </div>
              <FormNote>
                Announcement and policy text update in the local storefront preview.
              </FormNote>
            </>
          ) : tab === "Policies" ? (
            <>
              <h2>The important little details</h2>
              {["shipping", "returns", "privacy", "terms"].map((key) => (
                <div className="field" key={key}>
                  <label htmlFor={key}>{key.charAt(0).toUpperCase() + key.slice(1)} policy</label>
                  <textarea id={key} name={key} defaultValue={settings[key]} />
                </div>
              ))}
            </>
          ) : (
            <>
              <h2>Customer notifications</h2>
              <p className="muted">
                Prepare the messages for a future email, SMS or WhatsApp connection.
              </p>
              <Field
                label="Order confirmation subject"
                name="orderSubject"
                defaultValue={settings.orderSubject || "A little joy is on its way!"}
              />
              <div className="field">
                <label htmlFor="template">Order update template</label>
                <textarea
                  id="template"
                  name="template"
                  defaultValue={
                    settings.template ||
                    "Hello {{name}}, your PlayNest order {{order_id}} is {{status}}."
                  }
                />
              </div>
              <FormNote>No messages are sent and no messaging provider is connected.</FormNote>
            </>
          )}
          <Button type="submit">Save settings</Button>
        </form>
      )}
    </>
  );
}
