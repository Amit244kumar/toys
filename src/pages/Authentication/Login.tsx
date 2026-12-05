import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthLayout } from "@/Components/Common/AuthLayout";
import { Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { useAuth } from "@/auth";
export default function Login() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState("");
  const { signIn } = useAuth();
  const navigate = useNavigate(),
    location = useLocation();
  const from = location.state?.from || "/app";
  function login() {
    const normalizedEmail = email.trim().toLowerCase();
    signIn({
      name: normalizedEmail.split("@")[0].replace(/^./, (c) => c.toUpperCase()),
      email: normalizedEmail,
    });
    navigate(from);
  }
  return (
    <AuthLayout
      title="Login to your account"
      subtitle="Manage your orders, saved addresses and member benefits."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          login();
        }}
      >
        <Field
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a sample password"
        />
        <Link className="forgot-link" to="/forgot-password">
          Forgot password?
        </Link>
        <Button className="full-width" type="submit">
          Login
        </Button>
        <FormNote>
          This is a demo session. Use a sample password; it is never saved or sent.
        </FormNote>
      </form>
      <div className="auth-divider">Design preview</div>
      <Button
        className="full-width"
        variant="secondary"
        onClick={() => {
          signIn({ name: "Ananya", email: "ananya@example.com" });
          navigate(from);
        }}
      >
        Use demo account
      </Button>

      <p className="auth-switch">
        Don’t have an account? <Link to="/signup">Register</Link>
      </p>
    </AuthLayout>
  );
}
