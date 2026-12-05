import { Gift, TicketPercent, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PageHeading } from "@/Components/Common/Sections";
import { Button } from "@/Components/UI/button";
export default function Rewards() {
  return (
    <>
      <PageHeading
        eyebrow="A LITTLE THANK-YOU FOR PLAYING"
        title="Good things come to the nest."
        description="Your happy little perks, all in one place."
      />
      <div className="rewards-banner">
        <Gift size={55} />
        <div>
          <span className="eyebrow">YOUR MEMBER PERK</span>
          <h2>10% off eligible toy prices.</h2>
          <p>Automatically applied when you checkout as a member.</p>
        </div>
      </div>
      <div className="values-grid">
        <article className="panel">
          <Sparkles />
          <h2>240 little rewards</h2>
          <p>
            Sample points balance. Earning, conversion and expiry rules will be configured before
            launch.
          </p>
          <span className="badge badge-purple">Preview balance</span>
        </article>
        <article className="panel">
          <TicketPercent />
          <h2>A little extra happy.</h2>
          <p>₹50 off a subtotal of ₹1,000 or more.</p>
          <Button
            variant="secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText("PLAY50");
                toast.success("PLAY50 copied");
              } catch {
                toast.info("Your demo code is PLAY50");
              }
            }}
          >
            Copy PLAY50
          </Button>
        </article>
      </div>
    </>
  );
}
