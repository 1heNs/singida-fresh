import { Branch, CartLine, OrderCustomer } from "@/lib/types";
import { formatTZS } from "@/lib/utils";

export const DEFAULT_WHATSAPP_NUMBER = "255677107378";

export function buildWhatsAppLink(phoneDigitsOnly: string, message: string) {
  const cleanPhone = phoneDigitsOnly.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppMessage({
  orderId,
  customer,
  items,
  total,
  branch,
}: {
  orderId: string;
  customer: OrderCustomer;
  items: CartLine[];
  total: number;
  branch?: Branch;
}) {
  const lines: string[] = [];
  lines.push(`*New Order — Singida Fresh* (#${orderId})`);
  lines.push("");
  lines.push(`*Customer:* ${customer.name}`);
  lines.push(`*Phone:* ${customer.phone}`);
  if (customer.email) lines.push(`*Email:* ${customer.email}`);
  lines.push(`*Buying for:* ${customer.buyerType}`);
  lines.push(`*Location:* ${customer.location}`);
  lines.push("");
  lines.push("*Items:*");
  items.forEach((item) => {
    lines.push(
      `• ${item.productName} (${item.sizeLabel}) x${item.quantity} — ${formatTZS(
        item.unitPrice * item.quantity
      )}`
    );
  });
  lines.push("");
  lines.push(`*Total:* ${formatTZS(total)}`);
  lines.push("");
  lines.push(`*Fulfillment:* ${customer.fulfillment === "pickup" ? "Branch Pickup" : "Delivery"}`);
  if (customer.fulfillment === "delivery") {
    lines.push(`*Delivery Address:* ${customer.address}`);
  }
  if (branch) lines.push(`*Nearest Branch:* ${branch.name}`);
  lines.push(`*Preferred Payment:* ${formatPaymentLabel(customer.payment)}`);
  if (customer.notes) lines.push(`*Notes:* ${customer.notes}`);
  return lines.join("\n");
}

export function formatPaymentLabel(payment: OrderCustomer["payment"]) {
  switch (payment) {
    case "cash":
      return "Cash on Delivery/Pickup";
    case "mobile_money":
      return "Mobile Money (M-Pesa/Tigo Pesa/Airtel Money)";
    case "bank_transfer":
      return "Bank Transfer";
  }
}

export function buildWholesaleWhatsAppMessage(data: {
  businessName: string;
  contactName: string;
  phone: string;
  region: string;
  buyerType: string;
  monthlyVolume: string;
  message?: string;
}) {
  const lines = [
    `*New Wholesale Request — Singida Fresh*`,
    "",
    `*Business:* ${data.businessName}`,
    `*Contact:* ${data.contactName}`,
    `*Phone:* ${data.phone}`,
    `*Region:* ${data.region}`,
    `*Buyer Type:* ${data.buyerType}`,
    `*Estimated Monthly Volume:* ${data.monthlyVolume}`,
  ];
  if (data.message) lines.push(`*Message:* ${data.message}`);
  return lines.join("\n");
}

export function buildDistributorWhatsAppMessage(data: {
  businessName: string;
  ownerName: string;
  phone: string;
  region: string;
  businessType: string;
  monthlyDemand: string;
}) {
  return [
    `*New Distributor Application — Singida Fresh*`,
    "",
    `*Business:* ${data.businessName}`,
    `*Owner:* ${data.ownerName}`,
    `*Phone:* ${data.phone}`,
    `*Region:* ${data.region}`,
    `*Business Type:* ${data.businessType}`,
    `*Monthly Demand Estimate:* ${data.monthlyDemand}`,
  ].join("\n");
}
