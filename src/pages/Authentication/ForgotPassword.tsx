import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "@/Components/Common/AuthLayout";
import { Field, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
export default function ForgotPassword() {
  const navigate = useNavigate();
  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your email address to reset your password."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/reset-password");
        }}
      >
        <Field label="Email address" name="email" type="email" required autoComplete="email" />
        <Button className="full-width" type="submit">
          Preview reset link
        </Button>
        <FormNote>No reset email is sent. Continue to the password-reset design.</FormNote>
      </form>
      <p className="auth-switch">
        <Link to="/login">Back to login</Link>
      </p>
    </AuthLayout>
  );
}
