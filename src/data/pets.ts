import pet1 from "@/assets/pet-1.jpg";
import pet2 from "@/assets/pet-2.jpg";
import pet3 from "@/assets/pet-3.jpg";
import pet4 from "@/assets/pet-4.jpg";
import pet5 from "@/assets/pet-5.jpg";
import pet6 from "@/assets/pet-6.jpg";
import pet7 from "@/assets/pet-7.jpg";
import pet8 from "@/assets/pet-8.jpg";
import pet9 from "@/assets/pet-9.jpg";

export const CONTACT = {
  brand: "Patas & Amigos",
  site: "https://www.patasamigos.org.br",
  whatsapp: "5511999998888",
  whatsappMessage: "Olá! Vi a página de adoção e gostaria de saber mais sobre um dos animais.",
};

export function whatsappLink(message: string = CONTACT.whatsappMessage) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Institution = {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  address: string;
  city: string;
  lat: number;
  lng: number;
  phone: string;
  site: string;
};

export const institutions: Institution[] = [
  {
    id: "lar-feliz",
    name: "ONG Lar Feliz",
    description:
      "Abrigo comunitário fundado em 2009 que resgata animais em situação de rua, oferece tratamento veterinário completo e acompanha cada adoção por 6 meses.",
    characteristics: ["Castração inclusa", "Vacinas em dia", "Acompanhamento pós-adoção", "Visitas aos sábados"],
    address: "Rua das Acácias, 210 — Pinheiros",
    city: "São Paulo, SP",
    lat: -23.5629,
    lng: -46.6919,
    phone: "+55 11 99999-8888",
    site: "https://www.patasamigos.org.br/lar-feliz",
  },
  {
    id: "patinhas-carentes",
    name: "Instituto Patinhas Carentes",
    description:
      "Instituto com clínica própria e lar temporário para animais em recuperação. Foco em cães idosos e pets com necessidades especiais.",
    characteristics: ["Clínica no local", "Cães idosos", "Necessidades especiais", "Programa de padrinhos"],
    address: "Av. Brigadeiro Faria Lima, 1500 — Itaim",
    city: "São Paulo, SP",
    lat: -23.5779,
    lng: -46.6874,
    phone: "+55 11 98888-7777",
    site: "https://www.patasamigos.org.br/patinhas-carentes",
  },
  {
    id: "casa-dos-bichos",
    name: "Casa dos Bichos",
    description:
      "Casa de acolhimento com espaço aberto de 2.000 m² para socialização de gatos e coelhos, mantida por voluntários da região da Vila Mariana.",
    characteristics: ["Gatil aberto", "Coelhos e pets exóticos", "Feiras mensais", "Voluntariado aberto"],
    address: "Rua Domingos de Morais, 980 — Vila Mariana",
    city: "São Paulo, SP",
    lat: -23.5942,
    lng: -46.6376,
    phone: "+55 11 97777-6666",
    site: "https://www.patasamigos.org.br/casa-dos-bichos",
  },
];

export type Pet = {
  id: string;
  name: string;
  species: "Gato" | "Cachorro" | "Coelho" | "Papagaio" | "Passarinho" | "Tartaruga";
  breed: string;
  color: string;
  age: string;
  weight: string;
  size: "Pequeno" | "Médio" | "Grande";
  gender: "Macho" | "Fêmea";
  traits: string[];
  image: string;
  institutionId: string;
};

export const pets: Pet[] = [
  {
    id: "mel",
    name: "Mel",
    species: "Gato",
    breed: "SRD laranja",
    color: "Laranja rajado",
    age: "8 meses",
    weight: "3,2 kg",
    size: "Pequeno",
    gender: "Fêmea",
    traits: ["Brincalhona", "Sociável com crianças", "Usa caixa de areia"],
    image: pet1,
    institutionId: "lar-feliz",
  },
  {
    id: "thor",
    name: "Thor",
    species: "Cachorro",
    breed: "Golden Retriever",
    color: "Creme dourado",
    age: "1 ano",
    weight: "22 kg",
    size: "Grande",
    gender: "Macho",
    traits: ["Muito dócil", "Adora passear", "Adestramento básico"],
    image: pet2,
    institutionId: "lar-feliz",
  },
  {
    id: "nina",
    name: "Nina",
    species: "Gato",
    breed: "British Shorthair",
    color: "Cinza azulado",
    age: "3 anos",
    weight: "4,5 kg",
    size: "Médio",
    gender: "Fêmea",
    traits: ["Calma", "Independente", "Castrada"],
    image: pet3,
    institutionId: "casa-dos-bichos",
  },
  {
    id: "bento",
    name: "Bento",
    species: "Cachorro",
    breed: "Beagle",
    color: "Tricolor",
    age: "4 anos",
    weight: "12 kg",
    size: "Médio",
    gender: "Macho",
    traits: ["Farejador", "Energético", "Convive com outros cães"],
    image: pet4,
    institutionId: "patinhas-carentes",
  },
  {
    id: "luna",
    name: "Luna",
    species: "Cachorro",
    breed: "SRD",
    color: "Preto com peito branco",
    age: "6 anos",
    weight: "18 kg",
    size: "Grande",
    gender: "Fêmea",
    traits: ["Protetora", "Tranquila em apartamento", "Vermifugada"],
    image: pet5,
    institutionId: "patinhas-carentes",
  },
  {
    id: "pipoca",
    name: "Pipoca",
    species: "Coelho",
    breed: "Mini Lop",
    color: "Branco",
    age: "10 meses",
    weight: "1,4 kg",
    size: "Pequeno",
    gender: "Macho",
    traits: ["Dócil no colo", "Come feno e ração", "Ambiente interno"],
    image: pet6,
    institutionId: "casa-dos-bichos",
  },
  {
    id: "zeca",
    name: "Zeca",
    species: "Papagaio",
    breed: "Papagaio-verdadeiro",
    color: "Verde com detalhes amarelos",
    age: "5 anos",
    weight: "0,4 kg",
    size: "Pequeno",
    gender: "Macho",
    traits: ["Fala algumas palavras", "Sociável", "Precisa de gaiola ampla"],
    image: pet7,
    institutionId: "casa-dos-bichos",
  },
  {
    id: "canela",
    name: "Canela",
    species: "Passarinho",
    breed: "Canário-belga",
    color: "Amarelo",
    age: "1 ano",
    weight: "0,02 kg",
    size: "Pequeno",
    gender: "Fêmea",
    traits: ["Canto alegre", "Convive em dupla", "Ambiente interno"],
    image: pet8,
    institutionId: "lar-feliz",
  },
  {
    id: "tato",
    name: "Tato",
    species: "Tartaruga",
    breed: "Tigre d'água",
    color: "Verde e amarelo",
    age: "7 anos",
    weight: "1,1 kg",
    size: "Pequeno",
    gender: "Macho",
    traits: ["Muito tranquilo", "Precisa de aquaterrário", "Baixa manutenção"],
    image: pet9,
    institutionId: "patinhas-carentes",
  },
];

export function institutionById(id: string) {
  return institutions.find((i) => i.id === id)!;
}

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatKm(km: number) {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace(".", ",")} km`;
}
