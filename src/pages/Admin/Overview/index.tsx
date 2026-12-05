import { Link } from "react-router-dom";
import { ShoppingBag, Users, IndianRupee, Boxes } from "lucide-react";
import { AdminHeading, MetricCard, SalesChart } from "@/Components/Admin/AdminUI";
import { OrderTable } from "@/Components/Admin/OrderTable";
import { useStore } from "@/Components/Common/Store";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { money } from "@/helpers/commerce";
export default function Overview() {
  const { orders, products } = useStore();
  const { customers } = useAdminData();
  const revenue = orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0),
    online = orders.filter((o) => o.payment !== "COD" && o.paid).reduce((s, o) => s + o.total, 0),
    cod = orders.filter((o) => o.payment === "COD" && !o.paid).reduce((s, o) => s + o.total, 0),
    low = products.filter((p) => p.stock < 10);
  return (
    <>
      <AdminHeading
        title="A good day for a little joy."
        description="Your store at a glance. Sample records update as you explore."
      />
      <div className="metrics-grid">
        <MetricCard
          label="Order value"
          value={money(revenue)}
          sub="Across active demo orders"
          icon={<IndianRupee />}
        />
        <MetricCard
          label="Orders"
          value={orders.length}
          sub={`${orders.filter((o) => ["Placed", "Confirmed", "Packed"].includes(o.status)).length} awaiting fulfilment`}
          icon={<ShoppingBag />}
        />
        <MetricCard
          label="Customers"
          value={customers.length}
          sub="Members and guest shoppers"
          icon={<Users />}
        />
        <MetricCard
          label="Low-stock products"
          value={low.length}
          sub="Less than 10 units remaining"
          icon={<Boxes />}
        />
      </div>
      <div className="dashboard-panels">
        <SalesChart />
        <div className="panel payment-glance">
          <h2>Payments at a glance</h2>
          <div>
            <span>Online received</span>
            <strong>{money(online)}</strong>
            <i className="payment-bar" style={{ width: "78%" }} />
          </div>
          <div>
            <span>COD pending</span>
            <strong>{money(cod)}</strong>
            <i className="payment-bar cod-bar" style={{ width: "46%" }} />
          </div>
          <Link to="/admin/payments" className="text-link">
            Review payments & collections
          </Link>
        </div>
      </div>
      <div className="section-heading">
        <h2>Recent orders</h2>
        <Link to="/admin/orders" className="text-link">
          View all orders
        </Link>
      </div>
      <OrderTable orders={orders} />
      <div className="panel low-stock-note">
        <h3>A few toys need a little top-up.</h3>
        <p>{low.map((p) => `${p.name} (${p.stock})`).join(" · ")}</p>
        <Link to="/admin/inventory" className="text-link">
          Review inventory
        </Link>
      </div>
    </>
  );
}
