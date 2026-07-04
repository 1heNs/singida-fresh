"use client";

import dynamic from "next/dynamic";

export const BranchMap = dynamic(() => import("@/components/branches/BranchMap").then((m) => m.BranchMap), {
  ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-[22px] bg-green-100" />,
});
