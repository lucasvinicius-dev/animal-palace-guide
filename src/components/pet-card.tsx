import { Navigation } from "lucide-react";
import {
  formatKm,
  haversineKm,
  institutionById,
  whatsappLink,
  type Pet,
} from "@/data/pets";
import type { Coords } from "@/hooks/use-user-location";

const specs = (pet: Pet) => [
  ["Tipo", pet.species],
  ["Raça", pet.breed],
  ["Cor", pet.color],
  ["Idade", pet.age],
  ["Peso", pet.weight],
  ["Tamanho", pet.size],
  ["Gênero", pet.gender],
] as const;

export function PetCard({ pet, coords }: { pet: Pet; coords: Coords | null }) {
  const inst = institutionById(pet.institutionId);
  const distance = coords ? formatKm(haversineKm(coords, inst)) : null;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      <div className="bg-secondary">
        <img
          src={pet.image}
          alt={`${pet.name}, ${pet.species.toLowerCase()} ${pet.color.toLowerCase()} para adoção`}
          loading="lazy"
          width={800}
          height={800}
          className="h-56 w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-2xl">{pet.name}</h3>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            {pet.species}
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {specs(pet).map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="flex flex-wrap gap-2">
          {pet.traits.map((t) => (
            <li
              key={t}
              className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto rounded-2xl bg-secondary p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Instituição</p>
          <p className="font-semibold">{inst.name}</p>
          <p className="text-sm text-muted-foreground">
            {inst.address} — {inst.city}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
            <Navigation className="size-4" aria-hidden="true" />
            {distance ? `${distance} de você` : "Distância indisponível"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={whatsappLink(`Olá! Tenho interesse em adotar o ${pet.name} (${inst.name}).`)}
            target="_blank"
            rel="noreferrer noopener"
            className="flex-1 rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Adotar via WhatsApp
          </a>
          <a
            href={inst.site}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            Site
          </a>
        </div>
      </div>
    </article>
  );
}
