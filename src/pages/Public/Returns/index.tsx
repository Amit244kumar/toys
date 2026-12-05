import { Link } from "react-router-dom";
import { Package, MessageCircle, RefreshCcw } from "lucide-react";
import { PageHeading } from "@/Components/Common/Sections";
export default function Returns() {
  return (
    <div className="container page narrow-page">
      <PageHeading
        eyebrow="LET’S MAKE THINGS RIGHT"
        title="A little help with your order."
        description="Sometimes playtime needs a little helping hand. We’re here to help."
      />
      <div className="return-steps">
        {[
          {
            icon: Package,
            title: "Find your order",
            copy: "Open My Orders or use guest tracking to find the right little parcel.",
          },
          {
            icon: MessageCircle,
            title: "Tell us what happened",
            copy: "Choose a delivered order and share a reason for your return request.",
          },
          {
            icon: RefreshCcw,
            title: "We’ll take it from there",
            copy: "The live store will provide eligibility, collection and refund updates.",
          },
        ].map(({ icon: Icon, title, copy }) => (
          <article className="panel" key={title}>
            <Icon />
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <div className="hero-buttons">
        <Link className="button button-primary" to="/app/returns">
          View my return options
        </Link>
        <Link className="button button-secondary" to="/contact">
          Get a helping hand
        </Link>
      </div>
      <p className="muted">
        Return windows and exclusions will be confirmed before launch.{" "}
        <Link to="/policies/returns">Read the policy layout.</Link>
      </p>
    </div>
  );
}
