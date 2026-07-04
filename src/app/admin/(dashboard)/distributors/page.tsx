import { getStore } from "@/lib/store/server-store";
import { Download } from "lucide-react";

export default function AdminDistributorsPage() {
  const store = getStore();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-green-900">Distributor Applications</h1>
          <p className="mt-1 text-sm text-muted">{store.distributorApplications.length} total applications</p>
        </div>
        <a
          href="/api/admin/export?type=distributors"
          className="flex items-center gap-2 rounded-full bg-green-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-700"
        >
          <Download size={16} /> Export CSV
        </a>
      </div>

      {store.distributorApplications.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-green-900/20 p-10 text-center text-sm text-muted">
          No distributor applications yet.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-green-900/10 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-green-900/10 text-left text-xs font-bold uppercase tracking-wide text-muted">
                <th className="p-4">Business</th>
                <th className="p-4">Owner</th>
                <th className="p-4">TIN</th>
                <th className="p-4">Region</th>
                <th className="p-4">Business Type</th>
                <th className="p-4">Monthly Demand</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {store.distributorApplications.map((app) => (
                <tr key={app.id} className="border-b border-green-900/5 last:border-0">
                  <td className="p-4 font-semibold">{app.businessName}</td>
                  <td className="p-4">
                    <p>{app.ownerName}</p>
                    <p className="text-xs text-muted">{app.phone}</p>
                  </td>
                  <td className="p-4">{app.tin}</td>
                  <td className="p-4">{app.region}</td>
                  <td className="p-4">{app.businessType}</td>
                  <td className="p-4">{app.monthlyDemand}</td>
                  <td className="p-4 capitalize">{app.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
