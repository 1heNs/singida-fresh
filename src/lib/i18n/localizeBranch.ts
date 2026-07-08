import { Branch } from "@/lib/types";
import { Dictionary } from "@/lib/i18n/translations";

export function localizeBranch<T extends Branch>(branch: T, t: Dictionary): T {
  const entry = t.branches[branch.id as keyof typeof t.branches];
  if (!entry) return branch;
  return {
    ...branch,
    name: entry.name,
    hours: entry.hours,
    deliveryAreas: [...entry.deliveryAreas],
  };
}
