import { useNavigate } from "react-router-dom";
import { Logo } from "@/Components/Common/Brand";
import { Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
export default function AdminLogin() {
  const navigate = useNavigate();
  return (
    <main className="admin-login">
      <section className="panel">
        <Logo />
        <p className="eyebrow">OWNER WORKSPACE</p>
        <h1>Welcome to your store.</h1>
        <p>One clear place to keep PlayNest running smoothly.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/admin");
          }}
        >
          <Field
            label="Owner email"
            name="email"
            type="email"
            required
            defaultValue="owner@example.com"
          />
          <Field label="Sample password" name="password" type="password" required minLength={8} />
          <Button type="submit" className="full-width">
            Preview workspace sign-in
          </Button>
        </form>
        <Button variant="secondary" className="full-width" onClick={() => navigate("/admin")}>
          Explore demo workspace
        </Button>
        <FormNote>
          Design preview only. The admin routes are open for client review. Real access controls
          connect later.
        </FormNote>
      </section>
    </main>
  );
}
