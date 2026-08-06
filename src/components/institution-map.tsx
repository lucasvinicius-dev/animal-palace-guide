import { MapPin, Navigation } from "lucide-react";
import {
  formatKm,
  haversineKm,
  institutions,
  whatsappLink,
  type Institution,
} from "@/data/pets";
import type { Coords } from "@/hooks/use-user-location";

function embedUrl(inst: Institution) {
  const d = 0.012;
  const bbox = [inst.lng - d, inst.lat - d / 2, inst.lng + d, inst.lat + d / 2].join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${inst.lat}%2C${inst.lng}`;
}

type Props = {
  selected: Institution;
  onSelect: (id: string) => void;
  coords: Coords | null;
};

export function InstitutionMap({ selected, onSelect, coords }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-3">
        {institutions.map((inst) => {
          const active = inst.id === selected.id;
          const distance = coords ? formatKm(haversineKm(coords, inst)) : null;
          return (
            <button
              key={inst.id}
              onClick={() => onSelect(inst.id)}
              aria-pressed={active}
              className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:bg-secondary"
              }`}
            >
              <h3 className="text-lg font-semibold">{inst.name}</h3>
              <p className={`mt-1 text-sm ${active ? "opacity-90" : "text-muted-foreground"}`}>
                {inst.address} — {inst.city}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                <Navigation className="size-4" aria-hidden="true" />
                {distance ? `${distance} de você` : "Ative a localização para ver a distância"}
              </p>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <iframe
          title={`Mapa de ${selected.name}`}
          src={embedUrl(selected)}
          loading="lazy"
          className="h-[320px] w-full border-0 md:h-[380px]"
        />
        <div className="space-y-3 p-5">
          <h3 className="text-xl font-semibold">{selected.name}</h3>
          <p className="text-sm text-muted-foreground">{selected.description}</p>
          <ul className="flex flex-wrap gap-2">
            {selected.characteristics.map((c) => (
              <li
                key={c}
                className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"
              >
                {c}
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {selected.address} — {selected.city}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://www.openstreetmap.org/?mlat=${selected.lat}&mlon=${selected.lng}#map=17/${selected.lat}/${selected.lng}`}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver rota no mapa
            </a>
            <a
              href={whatsappLink(`Olá! Quero visitar a ${selected.name}.`)}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
