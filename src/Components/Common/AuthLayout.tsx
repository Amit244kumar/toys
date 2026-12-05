import type { ReactNode } from "react";
import { Logo } from "./Brand";
import { BackgroundStickers } from "./ToyIllustration";
import { Link, NavLink } from "react-router-dom";
export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="auth-page">
      <BackgroundStickers />
      <Link to="/" className="auth-back">
        Back to store
      </Link>
      <div className="auth-container auth-container-standard">
        <section className="auth-form auth-form-standard">
          <Logo compact />
          <nav className="auth-tabs" aria-label="Account access">
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">Register</NavLink>
          </nav>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {children}
          <small className="auth-demo-note">
            Client preview · No real authentication or emails
          </small>
        </section>
      </div>
    </main>
  );
}
