import { MailCheck } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AuthLayout } from "@/Components/Common/AuthLayout";
import { Button } from "@/Components/UI/button";
import { useAuth } from "@/auth";
export default function VerifyEmail() {
  const { state } = useLocation(),
    navigate = useNavigate(),
    { signIn } = useAuth();
  return (
    <AuthLayout
      title="Verify your email"
      subtitle="Confirm your email address to activate your account."
    >
      <div className="verification-icon">
        <MailCheck size={48} />
      </div>
      <p>
        In the live store, you’ll receive a link at{" "}
        <strong>{state?.email || "your email address"}</strong>. This preview does not send emails.
      </p>
      <Button
        className="full-width"
        onClick={() => {
          signIn({
            name: state?.name || "Customer",
            email: state?.email || "ananya@example.com",
          });
          navigate("/app");
        }}
      >
        Preview verified account
      </Button>
      <Button
        className="full-width"
        variant="secondary"
        onClick={() => toast.info("Verification resend state previewed. No email was sent.")}
      >
        Resend verification email
      </Button>
      <p className="auth-switch">
        <Link to="/signup">Use a different email</Link>
      </p>
    </AuthLayout>
  );
}
