import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/store/server-store";
import { sendEmail } from "@/lib/email";
import { generateId, formatTZS } from "@/lib/utils";
import { CartLine, Order, OrderCustomer } from "@/lib/types";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const customer: OrderCustomer = body.customer;
  const items: CartLine[] = body.items;

  if (!customer?.name || !customer?.phone || !items?.length) {
    return NextResponse.json({ error: "Missing required order fields" }, { status: 400 });
  }

  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const order: Order = {
    id: generateId("ORD"),
    createdAt: new Date().toISOString(),
    customer,
    items,
    total,
    status: "new",
  };

  const store = getStore();
  store.orders.unshift(order);

  const itemsHtml = items
    .map(
      (item) =>
        `<tr><td style="padding:6px 0">${item.productName} (${item.sizeLabel}) x${item.quantity}</td><td style="text-align:right">${formatTZS(item.unitPrice * item.quantity)}</td></tr>`
    )
    .join("");

  await sendEmail({
    subject: `New Order #${order.id} — Singida Fresh`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto">
        <h2 style="color:#123B22">New Order Received</h2>
        <p><strong>Customer:</strong> ${customer.name} (${customer.phone})</p>
        <p><strong>Buying for:</strong> ${customer.buyerType}</p>
        <p><strong>Fulfillment:</strong> ${customer.fulfillment} — ${customer.address || customer.location}</p>
        <table style="width:100%;border-collapse:collapse">${itemsHtml}</table>
        <p style="font-size:18px;font-weight:bold;color:#123B22">Total: ${formatTZS(total)}</p>
        <p><strong>Payment:</strong> ${customer.payment}</p>
        ${customer.notes ? `<p><strong>Notes:</strong> ${customer.notes}</p>` : ""}
      </div>
    `,
  });

  return NextResponse.json({ order });
}

export async function GET() {
  const store = getStore();
  return NextResponse.json({ orders: store.orders });
}
