import { Link } from "react-router-dom";
import { Gift, Sparkles } from "lucide-react";
import { PageHeading, EmptyState } from "@/Components/Common/Sections";
import { useStore } from "@/Components/Common/Store";
import { CartLines, OrderSummary } from "@/Components/Common/Checkout";
import { useAuth } from "@/auth";
export default function Cart() {
  const { cart } = useStore();
  const { isAuthenticated } = useAuth();
  return (
    <div className="container page">
      <PageHeading
        eyebrow="YOUR BAG OF LITTLE WONDERS"
        title="Next stop: happy playtime."
        description="A little something for their imagination. A whole lot to look forward to."
      />
      {cart.length ? (
        <div className="checkout-layout">
          <div>
            <CartLines />
            {!isAuthenticated && (
              <div className="cart-member-note">
                <Sparkles />
                <div>
                  <h3>Make your bag a little happier.</h3>
                  <p>Sign in for automatic 10% member savings.</p>
                  <Link to="/login" state={{ from: "/cart" }} className="text-link">
                    Sign in & save
                  </Link>
                </div>
              </div>
            )}
            <div className="gift-note">
              <Gift />
              <p>Celebrating a little someone? Add gift wrap and a message at checkout.</p>
            </div>
            <Link className="text-link" to="/shop">
              Keep exploring the toy box
            </Link>
          </div>
          <OrderSummary>
            <Link className="button button-primary full-width" to="/checkout">
              Let’s checkout
            </Link>
          </OrderSummary>
        </div>
      ) : (
        <EmptyState
          title="Your bag is waiting for a little magic."
          description="Let’s find something that makes their imagination light up."
        />
      )}
    </div>
  );
}
