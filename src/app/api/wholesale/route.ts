import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/store/server-store";
import { sendEmail } from "@/lib/email";
import { generateId } from "@/lib/utils";
import { WholesaleRequest } from "@/lib/types";

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.businessName || !body.phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const wholesaleRequest: WholesaleRequest = {
    id: generateId("WHL"),
    createdAt: new Date().toISOString(),
    businessName: body.businessName,
    contactName: body.contactName,
    phone: body.phone,
    email: body.email || undefined,
    region: body.region,
    buyerType: body.buyerType,
    monthlyVolume: body.monthlyVolume,
    productName: body.productName || undefined,
    sizeLabel: body.sizeLabel || undefined,
    cartons: body.cartons || undefined,
    message: body.message || undefined,
    status: "new",
  };

  const store = getStore();
  store.wholesaleRequests.unshift(wholesaleRequest);

  await sendEmail({
    subject: `New Wholesale Request — ${wholesaleRequest.businessName}`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto">
        <h2 style="color:#123B22">New Wholesale Request</h2>
        <p><strong>Business:</strong> ${wholesaleRequest.businessName}</p>
        <p><strong>Contact:</strong> ${wholesaleRequest.contactName} (${wholesaleRequest.phone})</p>
        <p><strong>Region:</strong> ${wholesaleRequest.region}</p>
        <p><strong>Buyer Type:</strong> ${wholesaleRequest.buyerType}</p>
        <p><strong>Monthly Volume:</strong> ${wholesaleRequest.monthlyVolume}</p>
        ${wholesaleRequest.productName ? `<p><strong>Product:</strong> ${wholesaleRequest.productName}</p>` : ""}
        ${wholesaleRequest.sizeLabel ? `<p><strong>Size:</strong> ${wholesaleRequest.sizeLabel}</p>` : ""}
        ${wholesaleRequest.cartons ? `<p><strong>Cartons:</strong> ${wholesaleRequest.cartons}</p>` : ""}
        ${wholesaleRequest.message ? `<p><strong>Message:</strong> ${wholesaleRequest.message}</p>` : ""}
      </div>
    `,
  });

  return NextResponse.json({ request: wholesaleRequest });
}

export async function GET() {
  const store = getStore();
  return NextResponse.json({ requests: store.wholesaleRequests });
}
