import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Globe, MapPin, MessageCircle, Navigation } from "lucide-react";
import heroPets from "@/assets/hero-pets.jpg";
import { PetCard } from "@/components/pet-card";
import { InstitutionMap } from "@/components/institution-map";
import { useUserLocation } from "@/hooks/use-user-location";
import { CONTACT, institutions, pets, whatsappLink } from "@/data/pets";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Patas & Amigos — Adoção de Pets e Instituições Próximas" },
      {
        name: "description",
        content:
          "Conheça pets para adoção com nome, idade, peso, porte, cor e gênero, veja a instituição responsável, a distância até você e fale direto no WhatsApp.",
      },
      { property: "og:title", content: "Patas & Amigos — Adoção de Pets" },
      {
        property: "og:description",
        content:
          "Pets para adoção em São Paulo com características completas, instituições parceiras, mapa e contato por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const filters = [
  "Todos",
  "Cachorro",
  "Gato",
  "Coelho",
  "Papagaio",
  "Passarinho",
  "Tartaruga",
] as const;

function Index() {
  const { coords, status, request } = useUserLocation();
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const [selectedInst, setSelectedInst] = useState(institutions[0]!.id);

  const visiblePets = useMemo(
    () => (filter === "Todos" ? pets : pets.filter((p) => p.species === filter)),
    [filter],
  );
  const selected = institutions.find((i) => i.id === selectedInst)!;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <span className="font-display text-xl font-bold">{CONTACT.brand}</span>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#pets" className="hover:text-caramel">Pets</a>
            <a href="#instituicoes" className="hover:text-caramel">Instituições</a>
            <a href="#mapa" className="hover:text-caramel">Mapa</a>
            <a href="#contato" className="hover:text-caramel">Contato</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={CONTACT.site}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary sm:inline-flex"
            >
              Site oficial
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-stretch gap-0 overflow-hidden px-4 py-6 md:grid-cols-2 md:py-10">
          <div className="rounded-t-3xl bg-hero-gradient p-8 text-primary-foreground md:rounded-l-3xl md:rounded-tr-none md:p-12">
            <h1 className="font-display text-4xl leading-tight md:text-5xl">
              Adote um amigo <br /> perto de você
            </h1>
            <p className="mt-4 max-w-md text-sm opacity-90 md:text-base">
              Veja todas as características de cada animal, a instituição que cuida dele e a
              distância exata até o seu celular. Depois, é só chamar no WhatsApp.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#pets"
                className="rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground"
              >
                Ver pets
              </a>
              <button
                onClick={request}
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-5 py-2.5 text-sm font-bold"
              >
                <Navigation className="size-4" aria-hidden="true" />
                {status === "granted" ? "Localização ativa" : "Usar minha localização"}
              </button>
            </div>
            {status === "denied" && (
              <p className="mt-3 text-xs opacity-90">
                Não conseguimos acessar sua localização. Libere a permissão no navegador para ver as
                distâncias.
              </p>
            )}
          </div>
          <img
            src={heroPets}
            alt="Cachorros e gato disponíveis para adoção"
            width={1200}
            height={900}
            className="h-64 w-full rounded-b-3xl object-cover md:h-full md:rounded-r-3xl md:rounded-bl-none"
          />
        </section>

        {/* Pets */}
        <section id="pets" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-3xl text-caramel md:text-4xl">Escolha seu novo companheiro</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Todos os animais são castrados, vacinados e acompanhados por veterinários das
            instituições parceiras.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card hover:bg-secondary"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePets.map((pet) => (
              <PetCard key={pet.id} pet={pet} coords={coords} />
            ))}
          </div>
        </section>

        {/* Instituições */}
        <section id="instituicoes" className="bg-cream py-12">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl text-caramel md:text-4xl">Instituições parceiras</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {institutions.map((inst) => (
                <article
                  key={inst.id}
                  className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft"
                >
                  <h3 className="text-xl">{inst.name}</h3>
                  <p className="text-sm text-muted-foreground">{inst.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {inst.characteristics.map((c) => (
                      <li
                        key={c}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                  <p className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {inst.address} — {inst.city}
                  </p>
                  <p className="text-sm font-semibold">{inst.phone}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    <a
                      href={inst.site}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary"
                    >
                      <Globe className="size-4" aria-hidden="true" />
                      Site
                    </a>
                    <button
                      onClick={() => {
                        setSelectedInst(inst.id);
                        document.getElementById("mapa")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      Ver no mapa
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Mapa */}
        <section id="mapa" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-3xl text-caramel md:text-4xl">Onde ficam as instituições</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Ative a localização do seu celular para calcularmos a distância entre você e cada
            abrigo.
          </p>
          <div className="mt-8">
            <InstitutionMap selected={selected} onSelect={setSelectedInst} coords={coords} />
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="mx-auto max-w-6xl px-4 pb-16">
          <div className="rounded-3xl bg-hero-gradient p-8 text-primary-foreground md:p-12">
            <h2 className="text-3xl md:text-4xl">Pronto para adotar?</h2>
            <p className="mt-3 max-w-xl text-sm opacity-90">
              Fale com nossa equipe pelo WhatsApp ou acesse o site oficial para conhecer o processo
              completo de adoção responsável.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Chamar no WhatsApp
              </a>
              <a
                href={CONTACT.site}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-5 py-2.5 text-sm font-bold"
              >
                <Globe className="size-4" aria-hidden="true" />
                Site oficial
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-cream py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span className="font-display text-base font-bold text-foreground">{CONTACT.brand}</span>
          <span>© {new Date().getFullYear()} — Adoção responsável em São Paulo</span>
        </div>
      </footer>
    </div>
  );
}
