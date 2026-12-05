import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Gift, MapPin, CreditCard, Smartphone, Banknote, Check } from "lucide-react";
import { toast } from "sonner";
import { PageHeading, EmptyState } from "@/Components/Common/Sections";
import { OrderSummary } from "@/Components/Common/Checkout";
import { Field, FormNote, SelectField } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { useStore } from "@/Components/Common/Store";
import { useAuth } from "@/auth";
import { calculateTotals } from "@/helpers/commerce";
import type { Address, Order } from "@/helpers/types";
export default function Checkout() {
  const { cart, products, setProducts, addresses, saveAddress, orders, setOrders, clearCart } =
    useStore();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [guest, setGuest] = useState(false),
    [gift, setGift] = useState(false),
    [message, setMessage] = useState(""),
    [coupon, setCoupon] = useState(""),
    [couponInput, setCouponInput] = useState(""),
    [method, setMethod] = useState<Order["payment"]>("UPI"),
    [otp, setOtp] = useState(""),
    [address, setAddress] = useState<Partial<Address>>({ name: user?.name, email: user?.email }),
    [save, setSave] = useState(true);
  const member = isAuthenticated && !guest;
  const change = (key: keyof Address, value: string) => setAddress((a) => ({ ...a, [key]: value }));
  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!cart.length) return;
    if (method === "COD" && otp !== "123456") {
      toast.error("Use demo OTP 123456 to preview COD verification.");
      return;
    }
    const invalid = cart.some((i) => {
      const p = products.find((p) => p.id === i.id);
      return !p || p.stock < i.quantity || p.status === "Draft" || p.status === "Hidden";
    });
    if (invalid) {
      toast.error(
        "One of your toys is no longer available in that quantity. Please review your bag.",
      );
      return;
    }
    const totals = calculateTotals(cart, products, member, gift, coupon);
    const id = "PN-" + (Math.max(...orders.map((o) => Number(o.id.replace("PN-", ""))), 1042) + 1);
    const order: Order = {
      id,
      customer: address.name!,
      email: address.email!,
      mobile: address.mobile!,
      date: "2026-12-05",
      items: cart.map((i) => ({
        product: products.find((p) => p.id === i.id)!,
        quantity: i.quantity,
      })),
      total: totals.total,
      status: "Placed",
      payment: method,
      paid: method !== "COD",
      address: `${address.address}, ${address.city} ${address.pincode}`,
      member,
      giftWrap: gift,
      giftMessage: gift ? message : undefined,
    };
    setOrders((old) => [order, ...old]);
    setProducts((old) =>
      old.map((product) => ({
        ...product,
        stock: product.stock - (cart.find((item) => item.id === product.id)?.quantity || 0),
      })),
    );
    if (isAuthenticated && save)
      saveAddress({ ...address, id: crypto.randomUUID(), label: "Home" } as Address);
    clearCart();
    navigate(`/order-confirmed/${id}`);
  }
  if (!cart.length)
    return (
      <div className="container page">
        <EmptyState
          headingLevel={1}
          title="First, a little something for the bag."
          description="Pick a favourite and we’ll get your happy checkout ready."
        />
      </div>
    );
  return (
    <div className="container page">
      <PageHeading
        eyebrow="YOU’RE A LITTLE CLOSER TO HAPPY"
        title="Where should the joy go?"
        description="Your bag / Delivery details / A happy little confirmation"
      />
      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="checkout-form">
          <section className="panel">
            <h2>A bag, your way.</h2>
            <div className="checkout-modes">
              <button
                type="button"
                className={guest || !isAuthenticated ? "selected" : ""}
                onClick={() => setGuest(true)}
              >
                Guest checkout
              </button>
              {isAuthenticated ? (
                <button
                  type="button"
                  className={member ? "selected" : ""}
                  onClick={() => setGuest(false)}
                >
                  <Check size={16} />
                  Member · save 10%
                </button>
              ) : (
                <Link to="/login" state={{ from: "/checkout" }}>
                  Sign in & save 10%
                </Link>
              )}
            </div>
            <p className="muted">
              {member
                ? "Your 10% member discount is already tucked into the total."
                : "No account needed. Just a little information to send your happy parcel."}
            </p>
          </section>
          <section className="panel">
            <h2>
              <MapPin />
              Send the happy here.
            </h2>
            {isAuthenticated && addresses.length > 0 && (
              <SelectField
                label="Use a saved address"
                defaultValue=""
                onChange={(e) => {
                  const saved = addresses.find((a) => a.id === e.target.value);
                  if (saved) setAddress(saved);
                }}
              >
                <option value="">Enter a new address</option>
                {addresses.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label} · {a.address}
                  </option>
                ))}
              </SelectField>
            )}
            <div className="form-grid">
              <Field
                label="Full name"
                name="name"
                autoComplete="name"
                required
                value={address.name || ""}
                onChange={(e) => change("name", e.target.value)}
              />
              <Field
                label="Mobile number"
                name="mobile"
                type="tel"
                autoComplete="tel-national"
                required
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={address.mobile || ""}
                onChange={(e) => change("mobile", e.target.value)}
              />
            </div>
            <Field
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={address.email || ""}
              onChange={(e) => change("email", e.target.value)}
            />
            <Field
              label="House, street & locality"
              name="address"
              autoComplete="street-address"
              required
              value={address.address || ""}
              onChange={(e) => change("address", e.target.value)}
            />
            <div className="form-grid">
              <Field
                label="City"
                name="city"
                autoComplete="address-level2"
                required
                value={address.city || ""}
                onChange={(e) => change("city", e.target.value)}
              />
              <Field
                label="Pincode"
                name="pincode"
                autoComplete="postal-code"
                required
                pattern="[1-9][0-9]{5}"
                maxLength={6}
                inputMode="numeric"
                value={address.pincode || ""}
                onChange={(e) => change("pincode", e.target.value)}
              />
            </div>
            {isAuthenticated && (
              <label className="check-label">
                <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} />
                Save this address in my demo account
              </label>
            )}
          </section>
          <section className="panel gift-panel">
            <label className="check-label">
              <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
              <Gift />A little gift wrap & a message · ₹49
            </label>
            {gift && (
              <div className="field">
                <label htmlFor="gift-message">A note from you</label>
                <textarea
                  id="gift-message"
                  placeholder="For your next big little adventure…"
                  maxLength={200}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <small>{message.length}/200 characters</small>
              </div>
            )}
          </section>
          <section className="panel">
            <h2>How would you like to pay?</h2>
            <div className="payment-options">
              {[
                {
                  value: "UPI",
                  icon: Smartphone,
                  label: "UPI",
                  sub: "Google Pay, PhonePe, Paytm & more",
                },
                {
                  value: "Card",
                  icon: CreditCard,
                  label: "Card & online banking",
                  sub: "Cards, net banking and wallets",
                },
                {
                  value: "COD",
                  icon: Banknote,
                  label: "Cash on delivery",
                  sub: "Demo OTP verification required",
                },
              ].map(({ value, icon: Icon, label, sub }) => (
                <label key={value} className={method === value ? "selected" : ""}>
                  <input
                    type="radio"
                    name="payment"
                    checked={method === value}
                    onChange={() => setMethod(value as Order["payment"])}
                  />
                  <Icon />
                  <span>
                    <strong>{label}</strong>
                    <small>{sub}</small>
                  </span>
                </label>
              ))}
            </div>
            {method === "COD" && (
              <>
                <FormNote>
                  COD availability is illustrative. No SMS is sent. Use 123456 to preview the OTP
                  step.
                </FormNote>
                <Field
                  label="Demo verification code"
                  name="otp"
                  inputMode="numeric"
                  required
                  pattern="123456"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                />
              </>
            )}
            <FormNote>
              Client design preview. Use sample contact details. No payment is collected and no real
              order is placed.
            </FormNote>
          </section>
        </div>
        <div>
          <OrderSummary member={member} giftWrap={gift} coupon={coupon}>
            <div className="coupon-field">
              <label htmlFor="coupon">Have a little happy code?</label>
              <div>
                <input
                  id="coupon"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Try PLAY50"
                />
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    if (couponInput.toUpperCase() !== "PLAY50") {
                      toast.error("Try demo code PLAY50.");
                      return;
                    }
                    if (calculateTotals(cart, products).subtotal < 1000) {
                      toast.error("PLAY50 needs a subtotal of ₹1,000 or more.");
                      return;
                    }
                    setCoupon("PLAY50");
                    toast.success("A little extra happy: ₹50 off");
                  }}
                >
                  Apply
                </Button>
              </div>
            </div>
            <Button className="full-width" type="submit">
              Preview order confirmation
            </Button>
            <small className="muted">
              By continuing, you agree to our <Link to="/policies/terms">Terms</Link> and{" "}
              <Link to="/policies/privacy">Privacy Policy</Link>.
            </small>
          </OrderSummary>
        </div>
      </form>
    </div>
  );
}
