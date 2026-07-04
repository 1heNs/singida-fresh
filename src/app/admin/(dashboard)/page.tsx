import { getStore } from "@/lib/store/server-store";
import { formatTZS } from "@/lib/utils";
import { Boxes, ShoppingCart, Truck, Users } from "lucide-react";

export default function AdminOverviewPage() {
  const store = getStore();
  const totalRevenue = store.orders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Total Orders", value: store.orders.length, icon: ShoppingCart },
    { label: "Total Revenue", value: formatTZS(totalRevenue), icon: Boxes },
    { label: "Wholesale Requests", value: store.wholesaleRequests.length, icon: Users },
    { label: "Distributor Applications", value: store.distributorApplications.length, icon: Truck },
  ];

  const recentOrders = store.orders.slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-green-900">Dashboard Overview</h1>
      <p className="mt-1 text-sm text-muted">Live snapshot of orders, requests, and applications.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-[20px] border border-green-900/10 bg-white p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-900 text-gold-400">
              <Icon size={20} />
            </span>
            <p className="mt-3 text-2xl font-bold text-green-900">{value}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-green-900">Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-green-900/20 p-8 text-center text-sm text-muted">
            No orders yet. New orders placed on the storefront will appear here.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-green-900/10 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-green-900/10 text-left text-xs font-bold uppercase tracking-wide text-muted">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-green-900/5 last:border-0">
                    <td className="p-4 font-mono text-xs">{order.id}</td>
                    <td className="p-4">{order.customer.name}</td>
                    <td className="p-4 font-semibold">{formatTZS(order.total)}</td>
                    <td className="p-4 capitalize">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
