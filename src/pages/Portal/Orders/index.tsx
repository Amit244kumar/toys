import { useState } from "react";
import { useAuth } from "@/auth";
import { useStore } from "@/Components/Common/Store";
import { PageHeading, EmptyState } from "@/Components/Common/Sections";
import { OrderCard } from "@/Components/Common/OrderCard";
export default function Orders() {
  const { user } = useAuth();
  const { orders } = useStore();
  const [filter, setFilter] = useState("all");
  const mine = orders.filter(
    (o) => o.email === user?.email && (filter === "all" || o.status === filter),
  );
  return (
    <>
      <PageHeading
        eyebrow="YOUR PLAYTIME STORY"
        title="Every little adventure."
        description="Track a parcel, revisit a favourite, or get a little help."
      />
      <div className="tabs" role="group" aria-label="Filter orders">
        {["all", "Shipped", "Delivered", "Cancelled"].map((v) => (
          <button key={v} className={filter === v ? "active" : ""} onClick={() => setFilter(v)}>
            {v === "all" ? "All orders" : v}
          </button>
        ))}
      </div>
      {mine.length ? (
        mine.map((o) => <OrderCard key={o.id} order={o} />)
      ) : (
        <EmptyState
          title="No little parcels here just yet."
          description="Your next playtime adventure is a little browse away."
        />
      )}
    </>
  );
}
