import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin-auth";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { LayoutDashboard, Package, ShoppingCart, Truck, Users } from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/wholesale-requests", label: "Wholesale Requests", icon: Users },
  { href: "/admin/distributors", label: "Distributor Applications", icon: Truck },
];

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!verifySessionToken(token)) {
    redirect("/admin/login");
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-[1280px] gap-8 px-5 py-10">
      <aside className="hidden w-64 shrink-0 flex-col gap-1 lg:flex">
        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-muted">Admin Dashboard</p>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-green-100"
          >
            <Icon size={17} /> {label}
          </Link>
        ))}
        <div className="mt-auto pt-6">
          <AdminLogoutButton />
        </div>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
