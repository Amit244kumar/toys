import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/auth";
import { PageHeading } from "@/Components/Common/Sections";
import { Field } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
export default function Account() {
  const { user, signIn, signOut } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <PageHeading
        eyebrow="YOUR LITTLE DETAILS"
        title="Make your nest your own."
        description="A little update, a happy place."
      />
      <form
        className="panel profile-form"
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          signIn({ name: String(d.get("name")), email: user!.email });
          toast.success("Demo profile updated.");
        }}
      >
        <h2>Your profile</h2>
        <Field label="Your name" name="name" defaultValue={user?.name} required />
        <Field label="Email address" name="email" type="email" value={user?.email || ""} readOnly />
        <p className="muted">Email identifies the current demo account and its sample orders.</p>
        <Button type="submit">Save little changes</Button>
      </form>
      <div className="panel profile-form">
        <h2>Account & preferences</h2>
        <p>Use the password-reset design to preview changing your password.</p>
        <Link className="button button-secondary" to="/forgot-password">
          Password & security
        </Link>
        <hr />
        <label className="check-label">
          <input type="checkbox" defaultChecked />
          Send a little happy news now and then
        </label>
        <p className="muted">Communication preference layout only; no messages are sent.</p>
        <Button
          variant="ghost"
          onClick={() => {
            signOut();
            navigate("/");
          }}
        >
          Sign out of this nest
        </Button>
      </div>
    </>
  );
}
