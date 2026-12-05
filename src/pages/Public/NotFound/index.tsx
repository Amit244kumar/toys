import { EmptyState } from "@/Components/Common/Sections";
export default function NotFound() {
  return (
    <div className="container page">
      <EmptyState
        headingLevel={1}
        title="Oops. A little off the play path."
        description="We couldn’t find that page. Let’s head back to a world of little wonders."
        to="/"
        label="Back to the happy place"
        kind="rocket"
      />
    </div>
  );
}
