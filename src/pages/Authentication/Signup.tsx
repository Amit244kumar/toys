import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "@/Components/Common/AuthLayout";
import { Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
export default function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  return (
    <AuthLayout
      title="Create an account"
      subtitle="Register to track orders, save addresses and receive member discounts."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          if (data.get("password") !== data.get("confirm")) {
            setError("Passwords do not match.");
            return;
          }
          navigate("/verify-email", {
            state: {
              name: String(data.get("name")),
              email: String(data.get("email")).trim().toLowerCase(),
            },
          });
        }}
      >
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email address" name="email" type="email" required autoComplete="email" />
        <Field
          label="Password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="At least 8 characters"
        />
        <Field
          label="Confirm password"
          name="confirm"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          error={error}
          onChange={() => setError("")}
        />
        <label className="check-label terms-check">
          <input type="checkbox" required />I agree to the <Link to="/policies/terms">Terms</Link>{" "}
          and <Link to="/policies/privacy">Privacy Policy</Link>.
        </label>
        <Button className="full-width" type="submit">
          Create account
        </Button>
        <FormNote>Demo registration. No account is created; passwords are not stored.</FormNote>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
}
