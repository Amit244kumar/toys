import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { AdminHeading, StatusBadge } from "@/Components/Admin/AdminUI";
import { useStore } from "@/Components/Common/Store";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { Field, SelectField, FormNote } from "@/Components/Common/Form";
import { Button } from "@/Components/UI/button";
import { Dialog } from "@/Components/UI/dialog";
import { orderStatuses } from "@/helpers/admin-data";
import { money } from "@/helpers/commerce";
import type { OrderStatus } from "@/helpers/types";
export default function Order() {
  const { id } = useParams();
  const { orders, setOrders } = useStore();
  const [invoice, setInvoice] = useState(false);
  const order = orders.find((o) => o.id === id);
  if (!order)
    return (
      <div className="panel">
        <h1>Order not found</h1>
        <Link to="/admin/orders">Back to orders</Link>
      </div>
    );
  return (
    <>
      <AdminHeading
        title={order.id}
        description={`${order.date} · ${order.member ? "Member" : "Guest"} order`}
      >
        <StatusBadge status={order.status} />
        <Button variant="secondary" onClick={() => setInvoice(true)}>
          Invoice & packing slip
        </Button>
      </AdminHeading>
      <div className="admin-detail-grid">
        <div>
          <section className="panel">
            <h2>Items ordered</h2>
            {order.giftWrap && (
              <FormNote>
                Gift wrap requested.{order.giftMessage && <> Message: “{order.giftMessage}”</>}
              </FormNote>
            )}
            {order.items.map((i) => (
              <div className="order-item" key={i.product.id}>
                <div style={{ background: i.product.color }}>
                  <ToyIllustration kind={i.product.kind} />
                </div>
                <span>
                  <strong>{i.product.name}</strong>
                  <small>
                    {i.quantity} × {money(i.product.price)} · GST {i.product.gst}%
                  </small>
                </span>
              </div>
            ))}
            <div className="summary-total">
              <span>Order total</span>
              <strong>{money(order.total)}</strong>
            </div>
          </section>
          <section className="panel">
            <h2>Customer & delivery</h2>
            <h3>{order.customer}</h3>
            <p>
              {order.email}
              <br />
              {order.mobile}
              <br />
              {order.address}
            </p>
            <StatusBadge status={order.paid ? "Payment received" : "Payment pending"} />
          </section>
        </div>
        <form
          className="panel"
          key={order.id}
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            setOrders((old) =>
              old.map((o) =>
                o.id === id
                  ? {
                      ...o,
                      status: d.get("status") as OrderStatus,
                      courier: String(d.get("courier")),
                      tracking: String(d.get("tracking")),
                    }
                  : o,
              ),
            );
            toast.success("Demo fulfilment details saved.");
          }}
        >
          <h2>Fulfilment</h2>
          <SelectField label="Order status" name="status" defaultValue={order.status}>
            {orderStatuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </SelectField>
          <Field label="Courier partner" name="courier" defaultValue={order.courier} />
          <Field label="Tracking reference" name="tracking" defaultValue={order.tracking} />
          <Button type="submit">Save changes</Button>
          {order.payment === "COD" && !order.paid && (
            <Button
              variant="secondary"
              onClick={() => {
                setOrders((old) => old.map((o) => (o.id === id ? { ...o, paid: true } : o)));
                toast.success("COD marked received in demo.");
              }}
            >
              Mark COD received
            </Button>
          )}
          <FormNote>Changes affect this local preview only. No customer is notified.</FormNote>
        </form>
      </div>
      <Dialog open={invoice} onClose={() => setInvoice(false)} title="Invoice & packing slip">
        <FormNote>Layout preview. This is not a tax invoice.</FormNote>
        <h2>PlayNest · {order.id}</h2>
        <p>
          {order.customer}
          <br />
          {order.address}
        </p>
        {order.items.map((i) => (
          <div className="invoice-row" key={i.product.id}>
            <span>
              {i.product.name} × {i.quantity}
            </span>
            <strong>{money(i.product.price * i.quantity)}</strong>
          </div>
        ))}
        <div className="summary-total">
          <span>Total</span>
          <strong>{money(order.total)}</strong>
        </div>
        <p className="muted">
          Final invoices require seller GSTIN, invoice numbering and applicable tax details.
        </p>
        <Button variant="secondary" onClick={() => window.print()}>
          Print layout
        </Button>
      </Dialog>
    </>
  );
}
