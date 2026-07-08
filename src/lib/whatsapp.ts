import { CartLine, OrderCustomer } from "@/lib/types";
import { translations, Language } from "@/lib/i18n/translations";

export const DEFAULT_WHATSAPP_NUMBER = "255677107378";

export function buildWhatsAppLink(phoneDigitsOnly: string, message: string) {
  const cleanPhone = phoneDigitsOnly.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildQuoteWhatsAppMessage(
  {
    requestId,
    customer,
    items,
  }: {
    requestId: string;
    customer: OrderCustomer;
    items: CartLine[];
  },
  lang: Language = "en"
) {
  const m = translations[lang].whatsappMsg;
  const lines: string[] = [];
  lines.push(`*${m.newQuoteRequest} — Singida Fresh* (#${requestId})`);
  lines.push("");
  lines.push(`*${m.customer}:* ${customer.name}`);
  lines.push(`*${m.phone}:* ${customer.phone}`);
  if (customer.email) lines.push(`*${m.email}:* ${customer.email}`);
  lines.push(`*${m.buyingFor}:* ${customer.buyerType}`);
  lines.push(`*${m.location}:* ${customer.location}`);
  lines.push("");
  lines.push(`*${m.itemsRequested}:*`);
  items.forEach((item) => {
    lines.push(`• ${item.productName} (${item.sizeLabel}) x${item.quantity}`);
  });
  lines.push("");
  lines.push(`*${m.fulfillment}:* ${customer.fulfillment === "pickup" ? m.branchPickup : m.delivery}`);
  if (customer.fulfillment === "delivery") {
    lines.push(`*${m.deliveryAddress}:* ${customer.address}`);
  }
  if (customer.notes) lines.push(`*${m.notes}:* ${customer.notes}`);
  lines.push("");
  lines.push(m.confirmPricing);
  return lines.join("\n");
}

export function buildWholesaleWhatsAppMessage(
  data: {
    businessName: string;
    contactName: string;
    phone: string;
    region: string;
    buyerType: string;
    monthlyVolume: string;
    product?: string;
    size?: string;
    cartons?: string;
    message?: string;
  },
  lang: Language = "en"
) {
  const m = translations[lang].whatsappMsg;
  const lines = [
    `*${m.newWholesaleRequest} — Singida Fresh*`,
    "",
    `*${m.business}:* ${data.businessName}`,
    `*${m.contact}:* ${data.contactName}`,
    `*${m.phone}:* ${data.phone}`,
    `*${m.location}:* ${data.region}`,
    `*${m.buyerType}:* ${data.buyerType}`,
    `*${m.estimatedMonthlyVolume}:* ${data.monthlyVolume}`,
  ];
  if (data.product) lines.push(`*${m.productSelected}:* ${data.product}`);
  if (data.size) lines.push(`*${m.sizeSelected}:* ${data.size}`);
  if (data.cartons) lines.push(`*${m.numberOfCartons}:* ${data.cartons}`);
  if (data.message) lines.push(`*${m.notes}:* ${data.message}`);
  lines.push("");
  lines.push(m.confirmPricing);
  return lines.join("\n");
}

export function buildDistributorWhatsAppMessage(
  data: {
    businessName: string;
    ownerName: string;
    phone: string;
    region: string;
    businessType: string;
    monthlyDemand: string;
  },
  lang: Language = "en"
) {
  const m = translations[lang].whatsappMsg;
  return [
    `*${m.newDistributorApplication} — Singida Fresh*`,
    "",
    `*${m.business}:* ${data.businessName}`,
    `*${m.owner}:* ${data.ownerName}`,
    `*${m.phone}:* ${data.phone}`,
    `*${m.region}:* ${data.region}`,
    `*${m.businessType}:* ${data.businessType}`,
    `*${m.monthlyDemandEstimate}:* ${data.monthlyDemand}`,
  ].join("\n");
}

export function buildContactWhatsAppMessage(
  data: { name: string; email: string; phone?: string; message: string },
  lang: Language = "en"
) {
  const m = translations[lang].whatsappMsg;
  const lines = [
    `*${m.newContactMessage} — Singida Fresh*`,
    "",
    `*${m.name}:* ${data.name}`,
    `*${m.email}:* ${data.email}`,
  ];
  if (data.phone) lines.push(`*${m.phone}:* ${data.phone}`);
  lines.push(`*${m.message}:* ${data.message}`);
  return lines.join("\n");
}

export function buildNewsletterWhatsAppMessage(data: { email: string }, lang: Language = "en") {
  const m = translations[lang].whatsappMsg;
  return [`*${m.newNewsletterSignup} — Singida Fresh*`, "", `*${m.email}:* ${data.email}`].join("\n");
}
