import { useState } from "react";
import { Mail, MessageCircle, Clock } from "lucide-react";
import { PageHeading } from "@/Components/Common/Sections";
import { Field, SelectField, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container page">
      <PageHeading
        eyebrow="BIG QUESTIONS? LITTLE HELLOS?"
        title="Let’s talk toys."
        description="Need a hand, have a question, or just want to say hello? There’s room in our nest."
      />
      <div className="contact-layout">
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            e.currentTarget.reset();
          }}
        >
          {sent ? (
            <div className="success-state" role="status">
              <h2>A little message, received in preview.</h2>
              <p>This is the confirmation state. No email was sent.</p>
              <Button onClick={() => setSent(false)} variant="secondary">
                Write another hello
              </Button>
            </div>
          ) : (
            <>
              <h2>Send us a little note.</h2>
              <div className="form-grid">
                <Field name="contact-name" label="Your name" required />
                <Field name="contact-email" label="Email address" type="email" required />
              </div>
              <SelectField name="reason" label="What can we help with?">
                <option>My order</option>
                <option>Choosing a toy</option>
                <option>Returns & refunds</option>
                <option>Bulk or school gifting</option>
                <option>Something else</option>
              </SelectField>
              <div className="field">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  placeholder="Tell us a little more…"
                />
              </div>
              <Button type="submit">Send a little hello</Button>
              <FormNote>Client preview. Use sample details. Messages are not sent.</FormNote>
            </>
          )}
        </form>
        <div className="contact-info">
          <article>
            <Mail />
            <h3>A happy inbox</h3>
            <p>
              Store email and contact details
              <br />
              will be added before launch.
            </p>
          </article>
          <article>
            <MessageCircle />
            <h3>A little chat</h3>
            <p>
              WhatsApp support can be connected
              <br />
              when the store is ready.
            </p>
          </article>
          <article>
            <Clock />
            <h3>Here for your playtime</h3>
            <p>
              Support hours will be confirmed
              <br />
              by the store owner.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
