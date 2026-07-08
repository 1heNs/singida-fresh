"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Branch } from "@/lib/types";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";

function pinIcon(highlighted: boolean) {
  const color = highlighted ? "#F5B301" : "#123B22";
  return L.divIcon({
    className: "",
    html: `<svg width="34" height="42" viewBox="0 0 34 42" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 0C7.6 0 0 7.6 0 17c0 12.75 17 25 17 25s17-12.25 17-25C34 7.6 26.4 0 17 0Z" fill="${color}"/>
      <circle cx="17" cy="17" r="7" fill="white"/>
    </svg>`,
    iconSize: [34, 42],
    iconAnchor: [17, 42],
    popupAnchor: [0, -38],
  });
}

export function BranchMap({
  branches,
  highlightId,
}: {
  branches: Branch[];
  highlightId?: string;
}) {
  const { t } = useLanguage();
  const center: [number, number] = highlightId
    ? (() => {
        const b = branches.find((br) => br.id === highlightId);
        return b ? [b.lat, b.lng] : [-6.369, 34.888];
      })()
    : [-6.369, 34.888];

  return (
    <MapContainer center={center} zoom={highlightId ? 8 : 6} scrollWheelZoom={false} className="h-[420px] w-full rounded-[22px]">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {branches.map((branch) => (
        <Marker key={branch.id} position={[branch.lat, branch.lng]} icon={pinIcon(branch.id === highlightId)}>
          <Popup>
            <div className="min-w-[200px] font-sans">
              <p className="font-bold text-green-900">{branch.name}</p>
              <p className="mt-1 text-xs text-muted">{branch.address}</p>
              <p className="mt-1 text-xs">{branch.hours}</p>
              <div className="mt-2 flex gap-2">
                <a href={`tel:${branch.phone[0].replace(/\s/g, "")}`} className="text-xs font-semibold text-green-800 underline">
                  {t.common.call}
                </a>
                <a
                  href={buildWhatsAppLink(branch.whatsapp, `${t.whatsappMsg.orderFromBranch} ${branch.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-green-600 underline"
                >
                  {t.common.whatsapp}
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-gold-700 underline"
                >
                  {t.common.directions}
                </a>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
