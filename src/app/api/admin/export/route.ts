import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin-auth";
import { getStore } from "@/lib/store/server-store";
import { toCsv } from "@/lib/csv";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  if (!verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const type = request.nextUrl.searchParams.get("type") ?? "orders";
  const store = getStore();

  let rows: Record<string, unknown>[] = [];
  if (type === "orders") {
    rows = store.orders.map((o) => ({
      id: o.id,
      createdAt: o.createdAt,
      customer: o.customer.name,
      phone: o.customer.phone,
      buyerType: o.customer.buyerType,
      items: o.items.map((i) => `${i.productName} (${i.sizeLabel}) x${i.quantity}`).join("; "),
      total: o.total,
      fulfillment: o.customer.fulfillment,
      payment: o.customer.payment,
      status: o.status,
    }));
  } else if (type === "wholesale") {
    rows = store.wholesaleRequests.map((r) => ({ ...r }));
  } else if (type === "distributors") {
    rows = store.distributorApplications.map((r) => ({ ...r }));
  }

  const csv = toCsv(rows);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="singida-fresh-${type}.csv"`,
    },
  });
}
