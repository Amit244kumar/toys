import { Link } from "react-router-dom";
import { Heart, Mail } from "lucide-react";
import { Logo } from "./Brand";
import { toast } from "sonner";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Logo />
          <p>
            Small toys. Big possibilities.
            <br />A happy little world for growing imaginations.
          </p>
          <span className="footer-love">
            Made for play, with a little love <Heart size={15} />
          </span>
        </div>
        <div>
          <h3>Come explore</h3>
          <Link to="/shop">All toys</Link>
          <Link to="/categories">Ways to play</Link>
          <Link to="/gifting">Gift a little joy</Link>
          <Link to="/about">Our story</Link>
        </div>
        <div>
          <h3>A helping hand</h3>
          <Link to="/track-order">Track your parcel</Link>
          <Link to="/faqs">Little questions</Link>
          <Link to="/contact">Say hello</Link>
          <Link to="/returns">Returns & help</Link>
        </div>
        <div className="footer-newsletter">
          <h3>Happy mail, occasionally.</h3>
          <p>New little wonders and a sprinkle of joy.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Newsletter confirmation previewed. No email was sent.");
              e.currentTarget.reset();
            }}
          >
            <label htmlFor="newsletter" className="sr-only">
              Email for newsletter
            </label>
            <input id="newsletter" type="email" required placeholder="Your email address" />
            <button type="submit" aria-label="Join the newsletter">
              <Mail size={19} />
            </button>
          </form>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 PlayNest · Client design preview</p>
        <div>
          <Link to="/policies/privacy">Privacy</Link>
          <Link to="/policies/terms">Terms</Link>
          <Link to="/policies/shipping">Shipping</Link>
          <Link to="/admin">Owner workspace</Link>
        </div>
      </div>
    </footer>
  );
}
