import { cn } from "@/lib/utils";
import { ReactNode } from "react";

const MAX_WIDTH = {
  default: "max-w-[1180px]",
  wide: "max-w-[1400px]",
};

export function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: keyof typeof MAX_WIDTH;
}) {
  return <div className={cn("mx-auto w-full px-5", MAX_WIDTH[size], className)}>{children}</div>;
}
