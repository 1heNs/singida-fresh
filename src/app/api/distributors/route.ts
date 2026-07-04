import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/store/server-store";
import { sendEmail } from "@/lib/email";
import { generateId } from "@/lib/utils";
import { DistributorApplication } from "@/lib/types";

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.businessName || !body.phone || !body.email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const application: DistributorApplication = {
    id: generateId("DST"),
    createdAt: new Date().toISOString(),
    businessName: body.businessName,
    ownerName: body.ownerName,
    phone: body.phone,
    email: body.email,
    tin: body.tin,
    businessType: body.businessType,
    region: body.region,
    monthlyDemand: body.monthlyDemand,
    status: "new",
  };

  const store = getStore();
  store.distributorApplications.unshift(application);

  await sendEmail({
    subject: `New Distributor Application — ${application.businessName}`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto">
        <h2 style="color:#123B22">New Distributor Application</h2>
        <p><strong>Business:</strong> ${application.businessName}</p>
        <p><strong>Owner:</strong> ${application.ownerName}</p>
        <p><strong>Phone:</strong> ${application.phone}</p>
        <p><strong>Email:</strong> ${application.email}</p>
        <p><strong>TIN:</strong> ${application.tin}</p>
        <p><strong>Business Type:</strong> ${application.businessType}</p>
        <p><strong>Region:</strong> ${application.region}</p>
        <p><strong>Monthly Demand:</strong> ${application.monthlyDemand}</p>
      </div>
    `,
  });

  return NextResponse.json({ application });
}

export async function GET() {
  const store = getStore();
  return NextResponse.json({ applications: store.distributorApplications });
}
