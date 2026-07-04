import { Branch } from "@/lib/types";

const EARTH_RADIUS_KM = 6371;

function toRad(value: number) {
  return (value * Math.PI) / 180;
}

export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
) {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

export interface RankedBranch extends Branch {
  distanceKm: number;
  estimatedDeliveryMinutes: number;
}

export function rankBranchesByDistance(
  branches: Branch[],
  lat: number,
  lng: number
): RankedBranch[] {
  return branches
    .map((branch) => {
      const distanceKm = haversineDistanceKm(lat, lng, branch.lat, branch.lng);
      return {
        ...branch,
        distanceKm,
        estimatedDeliveryMinutes: estimateDeliveryMinutes(distanceKm),
      };
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

export function estimateDeliveryMinutes(distanceKm: number) {
  if (distanceKm < 5) return 45;
  if (distanceKm < 20) return 90;
  if (distanceKm < 60) return 180;
  return Math.round(distanceKm / 0.6);
}
