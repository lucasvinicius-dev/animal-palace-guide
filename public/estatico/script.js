/* ---------- Dados ---------- */
const CONTACT = {
  brand: "Patas & Amigos",
  site: "https://www.patasamigos.org.br",
  whatsapp: "5511999998888",
  whatsappMessage: "Olá! Vi a página de adoção e gostaria de saber mais sobre um dos animais.",
};

const whatsappLink = (msg = CONTACT.whatsappMessage) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;

const institutions = [
  {
    id: "lar-feliz",
    name: "ONG Lar Feliz",
    description: "Abrigo comunitário fundado em 2009 que resgata animais em situação de rua, oferece tratamento veterinário completo e acompanha cada adoção por 6 meses.",
    characteristics: ["Castração inclusa", "Vacinas em dia", "Acompanhamento pós-adoção", "Visitas aos sábados"],
    address: "Rua das Acácias, 210 — Pinheiros",
    city: "São Paulo, SP",
    lat: -23.5629, lng: -46.6919,
    phone: "+55 11 99999-8888",
    site: "https://www.patasamigos.org.br/lar-feliz",
  },
  {
    id: "patinhas-carentes",
    name: "Instituto Patinhas Carentes",
    description: "Instituto com clínica própria e lar temporário para animais em recuperação. Foco em cães idosos e pets com necessidades especiais.",
    characteristics: ["Clínica no local", "Cães idosos", "Necessidades especiais", "Programa de padrinhos"],
    address: "Av. Brigadeiro Faria Lima, 1500 — Itaim",
    city: "São Paulo, SP",
    lat: -23.5779, lng: -46.6874,
    phone: "+55 11 98888-7777",
    site: "https://www.patasamigos.org.br/patinhas-carentes",
  },
  {
    id: "casa-dos-bichos",
    name: "Casa dos Bichos",
    description: "Casa de acolhimento com espaço aberto de 2.000 m² para socialização de gatos e coelhos, mantida por voluntários da região da Vila Mariana.",
    characteristics: ["Gatil aberto", "Coelhos e pets exóticos", "Feiras mensais", "Voluntariado aberto"],
    address: "Rua Domingos de Morais, 980 — Vila Mariana",
    city: "São Paulo, SP",
    lat: -23.5942, lng: -46.6376,
    phone: "+55 11 97777-6666",
    site: "https://www.patasamigos.org.br/casa-dos-bichos",
  },
];

const pets = [
  { id:"mel", name:"Mel", species:"Gato", breed:"SRD laranja", color:"Laranja rajado", age:"8 meses", weight:"3,2 kg", size:"Pequeno", gender:"Fêmea", traits:["Brincalhona","Sociável com crianças","Usa caixa de areia"], image:"assets/pet-1.jpg", institutionId:"lar-feliz" },
  { id:"thor", name:"Thor", species:"Cachorro", breed:"Golden Retriever", color:"Creme dourado", age:"1 ano", weight:"22 kg", size:"Grande", gender:"Macho", traits:["Muito dócil","Adora passear","Adestramento básico"], image:"assets/pet-2.jpg", institutionId:"lar-feliz" },
  { id:"nina", name:"Nina", species:"Gato", breed:"British Shorthair", color:"Cinza azulado", age:"3 anos", weight:"4,5 kg", size:"Médio", gender:"Fêmea", traits:["Calma","Independente","Castrada"], image:"assets/pet-3.jpg", institutionId:"casa-dos-bichos" },
  { id:"bento", name:"Bento", species:"Cachorro", breed:"Beagle", color:"Tricolor", age:"4 anos", weight:"12 kg", size:"Médio", gender:"Macho", traits:["Farejador","Energético","Convive com outros cães"], image:"assets/pet-4.jpg", institutionId:"patinhas-carentes" },
  { id:"luna", name:"Luna", species:"Cachorro", breed:"SRD", color:"Preto com peito branco", age:"6 anos", weight:"18 kg", size:"Grande", gender:"Fêmea", traits:["Protetora","Tranquila em apartamento","Vermifugada"], image:"assets/pet-5.jpg", institutionId:"patinhas-carentes" },
  { id:"pipoca", name:"Pipoca", species:"Coelho", breed:"Mini Lop", color:"Branco", age:"10 meses", weight:"1,4 kg", size:"Pequeno", gender:"Macho", traits:["Dócil no colo","Come feno e ração","Ambiente interno"], image:"assets/pet-6.jpg", institutionId:"casa-dos-bichos" },
  { id:"zeca", name:"Zeca", species:"Papagaio", breed:"Papagaio-verdadeiro", color:"Verde com detalhes amarelos", age:"5 anos", weight:"0,4 kg", size:"Pequeno", gender:"Macho", traits:["Fala algumas palavras","Sociável","Precisa de gaiola ampla"], image:"assets/pet-7.jpg", institutionId:"casa-dos-bichos" },
  { id:"canela", name:"Canela", species:"Passarinho", breed:"Canário-belga", color:"Amarelo", age:"1 ano", weight:"0,02 kg", size:"Pequeno", gender:"Fêmea", traits:["Canto alegre","Convive em dupla","Ambiente interno"], image:"assets/pet-8.jpg", institutionId:"lar-feliz" },
  { id:"tato", name:"Tato", species:"Tartaruga", breed:"Tigre d'água", color:"Verde e amarelo", age:"7 anos", weight:"1,1 kg", size:"Pequeno", gender:"Macho", traits:["Muito tranquilo","Precisa de aquaterrário","Baixa manutenção"], image:"assets/pet-9.jpg", institutionId:"patinhas-carentes" },
];

const institutionById = (id) => institutions.find((i) => i.id === id);

/* ---------- Distância (Haversine) ---------- */
function haversineKm(a, b) {
  const R = 6371;
  const rad = (v) => (v * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const formatKm = (km) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace(".", ",")} km`);

let userPos = null;

/* ---------- Links globais ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
[["nav-site", CONTACT.site], ["cta-site", CONTACT.site], ["nav-whats", whatsappLink()], ["cta-whats", whatsappLink()]]
  .forEach(([id, href]) => (document.getElementById(id).href = href));

/* ---------- Geolocalização ---------- */
const status = document.getElementById("loc-status");
document.getElementById("btn-location").addEventListener("click", () => {
  if (!navigator.geolocation) {
    status.textContent = "Seu navegador não suporta geolocalização.";
    return;
  }
  status.textContent = "Buscando sua localização...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      status.textContent = "Localização ativada! Distâncias calculadas a partir do seu celular.";
      renderPets();
      renderInstitutions();
      renderMap(activeInst);
    },
    () => { status.textContent = "Não foi possível obter a localização. Verifique as permissões do navegador."; },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

/* ---------- Pets ---------- */
const speciesList = ["Todos", "Cachorro", "Gato", "Coelho", "Papagaio", "Passarinho", "Tartaruga"];
let activeSpecies = "Todos";
const filtersEl = document.getElementById("filters");
const gridEl = document.getElementById("pets-grid");

filtersEl.innerHTML = speciesList
  .map((s) => `<button class="chip${s === activeSpecies ? " active" : ""}" data-species="${s}">${s}</button>`)
  .join("");
filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  activeSpecies = btn.dataset.species;
  filtersEl.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
  renderPets();
});

function distanceLabel(inst) {
  if (!userPos) return "Ative a localização para ver a distância";
  return `A ${formatKm(haversineKm(userPos, inst))} de você`;
}

function renderPets() {
  const list = pets.filter((p) => activeSpecies === "Todos" || p.species === activeSpecies);
  gridEl.innerHTML = list.map((p) => {
    const inst = institutionById(p.institutionId);
    const msg = `Olá! Tenho interesse em adotar ${p.name} (${p.species}, ${p.age}) da ${inst.name}.`;
    return `
    <article class="card">
      <img class="card-img" src="${p.image}" alt="Foto de ${p.name}, ${p.species.toLowerCase()} ${p.breed}" loading="lazy" />
      <div class="card-body">
        <div class="card-head">
          <h3>${p.name}</h3>
          <span class="tag">${p.species}</span>
        </div>
        <ul class="specs">
          <li><b>Raça</b><span>${p.breed}</span></li>
          <li><b>Cor</b><span>${p.color}</span></li>
          <li><b>Idade</b><span>${p.age}</span></li>
          <li><b>Peso</b><span>${p.weight}</span></li>
          <li><b>Tamanho</b><span>${p.size}</span></li>
          <li><b>Gênero</b><span>${p.gender}</span></li>
        </ul>
        <div class="traits">${p.traits.map((t) => `<span class="trait">${t}</span>`).join("")}</div>
        <div class="inst-box">
          <strong>${inst.name}</strong>
          ${inst.address} — ${inst.city}<br />
          <span class="dist">${distanceLabel(inst)}</span>
        </div>
        <div class="card-actions">
          <a class="btn btn-primary btn-sm" href="${whatsappLink(msg)}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="btn btn-outline btn-sm" href="${inst.site}" target="_blank" rel="noopener">Site oficial</a>
          <button class="btn btn-ghost btn-sm" data-map="${inst.id}">Ver no mapa</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

/* ---------- Instituições ---------- */
const instGrid = document.getElementById("inst-grid");
function renderInstitutions() {
  instGrid.innerHTML = institutions.map((i) => `
    <article class="inst-card">
      <h3>${i.name}</h3>
      <p>${i.description}</p>
      <div class="traits">${i.characteristics.map((c) => `<span class="trait">${c}</span>`).join("")}</div>
      <p>📍 ${i.address}<br />${i.city}</p>
      <p>📞 ${i.phone}</p>
      <p class="dist">${distanceLabel(i)}</p>
      <div class="card-actions">
        <a class="btn btn-outline btn-sm" href="${i.site}" target="_blank" rel="noopener">Site oficial</a>
        <button class="btn btn-primary btn-sm" data-map="${i.id}">Ver no mapa</button>
      </div>
    </article>`).join("");
}

/* ---------- Mapa (OpenStreetMap) ---------- */
let activeInst = institutions[0].id;
const tabsEl = document.getElementById("map-tabs");
const frameEl = document.getElementById("map-frame");
const capEl = document.getElementById("map-caption");

function renderTabs() {
  tabsEl.innerHTML = institutions.map((i) =>
    `<button class="chip${i.id === activeInst ? " active" : ""}" data-map="${i.id}">${i.name}</button>`).join("");
}

function renderMap(id) {
  activeInst = id;
  const i = institutionById(id);
  const d = 0.008;
  const bbox = `${i.lng - d}%2C${i.lat - d}%2C${i.lng + d}%2C${i.lat + d}`;
  frameEl.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${i.lat}%2C${i.lng}`;
  capEl.innerHTML = `<strong>${i.name}</strong> — ${i.address}, ${i.city} · Coordenadas: ${i.lat}, ${i.lng} · ${distanceLabel(i)}`;
  renderTabs();
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-map]");
  if (!btn) return;
  renderMap(btn.dataset.map);
  document.getElementById("mapa").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Init ---------- */
renderPets();
renderInstitutions();
renderMap(activeInst);
