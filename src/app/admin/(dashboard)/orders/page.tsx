import { getStore } from "@/lib/store/server-store";
import { formatTZS } from "@/lib/utils";
import { Download } from "lucide-react";

export default function AdminOrdersPage() {
  const store = getStore();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-green-900">Orders</h1>
          <p className="mt-1 text-sm text-muted">{store.orders.length} total orders</p>
        </div>
        <a
          href="/api/admin/export?type=orders"
          className="flex items-center gap-2 rounded-full bg-green-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-700"
        >
          <Download size={16} /> Export CSV
        </a>
      </div>

      {store.orders.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-green-900/20 p-10 text-center text-sm text-muted">
          No orders yet.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-green-900/10 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-green-900/10 text-left text-xs font-bold uppercase tracking-wide text-muted">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items</th>
                <th className="p-4">Total</th>
                <th className="p-4">Fulfillment</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {store.orders.map((order) => (
                <tr key={order.id} className="border-b border-green-900/5 last:border-0 align-top">
                  <td className="p-4 font-mono text-xs">{order.id}</td>
                  <td className="p-4">
                    <p className="font-semibold">{order.customer.name}</p>
                    <p className="text-xs text-muted">{order.customer.phone}</p>
                  </td>
                  <td className="p-4 text-xs">
                    {order.items.map((i) => (
                      <p key={i.id}>{i.productName} ({i.sizeLabel}) x{i.quantity}</p>
                    ))}
                  </td>
                  <td className="p-4 font-semibold">{formatTZS(order.total)}</td>
                  <td className="p-4 capitalize">{order.customer.fulfillment}</td>
                  <td className="p-4 capitalize">{order.customer.payment.replace("_", " ")}</td>
                  <td className="p-4 capitalize">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
