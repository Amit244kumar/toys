import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AuthLayout } from "@/Components/Common/AuthLayout";
import { Field } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
export default function ResetPassword() {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Choose a new password for your PlayNest account."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          if (d.get("password") !== d.get("confirm")) {
            setError("Passwords do not match.");
            return;
          }
          toast.success("Reset confirmation previewed. No password was changed.");
          navigate("/login");
        }}
      >
        <Field
          label="New sample password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
        />
        <Field
          label="Confirm sample password"
          name="confirm"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          error={error}
        />
        <Button className="full-width" type="submit">
          Preview password reset
        </Button>
      </form>
    </AuthLayout>
  );
}
