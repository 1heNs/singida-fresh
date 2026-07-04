import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin-auth";
import { getStore } from "@/lib/store/server-store";

async function requireAuth() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

export async function GET() {
  const store = getStore();
  return NextResponse.json({ products: store.products });
}

export async function PATCH(request: NextRequest) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug, sizeId, price } = await request.json();
  const store = getStore();
  const product = store.products.find((p) => p.slug === slug);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  const size = product.sizes.find((s) => s.id === sizeId);
  if (!size) {
    return NextResponse.json({ error: "Size not found" }, { status: 404 });
  }
  size.price = Number(price);

  return NextResponse.json({ product });
}
