import { Link } from "react-router-dom";
import { Gift, Heart, Package, Sparkles } from "lucide-react";
import { useAuth } from "@/auth";
import { useStore } from "@/Components/Common/Store";
import { PageHeading } from "@/Components/Common/Sections";
import { OrderCard } from "@/Components/Common/OrderCard";
export default function Dashboard() {
  const { user } = useAuth();
  const { orders, wishlist } = useStore();
  const mine = orders.filter((o) => o.email === user?.email);
  return (
    <>
      <PageHeading
        eyebrow="YOUR OWN LITTLE NEST"
        title={`Hello, ${user?.name.split(" ")[0] || "little explorer"}.`}
        description="A happy home for your orders, rewards and someday favourites."
      />
      <div className="account-stats">
        <Link to="/app/rewards">
          <Sparkles />
          <span>MEMBER PERK</span>
          <strong>10% extra happy</strong>
          <small>Automatic savings on eligible toys</small>
        </Link>
        <Link to="/app/orders">
          <Package />
          <span>PLAYTIME ORDERS</span>
          <strong>{mine.length} adventures</strong>
          <small>Follow every little parcel</small>
        </Link>
        <Link to="/wishlist">
          <Heart />
          <span>SOMEDAY FAVOURITES</span>
          <strong>{wishlist.length} little wishes</strong>
          <small>Saved for another happy day</small>
        </Link>
      </div>
      <div className="section-heading">
        <h2>Your latest adventures</h2>
        <Link to="/app/orders" className="text-link">
          View all orders
        </Link>
      </div>
      {mine.length ? (
        mine.slice(0, 2).map((o) => <OrderCard key={o.id} order={o} />)
      ) : (
        <div className="panel">
          <h3>Your first little adventure is waiting.</h3>
          <p>Let’s find a toy that sparks a big smile.</p>
          <Link to="/shop" className="button button-primary">
            Explore the toy box
          </Link>
        </div>
      )}
      <div className="account-perk">
        <Gift />
        <div>
          <h2>A little thank-you for being here.</h2>
          <p>Your 10% member savings are automatically applied at checkout.</p>
        </div>
        <Link to="/shop" className="button button-primary">
          Find a new favourite
        </Link>
      </div>
    </>
  );
}
