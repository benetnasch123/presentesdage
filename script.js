// === Atelier Mia — script.js ===
const WHATSAPP = "5512992149523"; // TODO: trocar para o número real
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

// Set WhatsApp links
document.getElementById("nav-wa").href = waLink("Olá! Gostaria de saber mais sobre os personalizados.");
document.getElementById("hero-wa").href = waLink("Olá! Gostaria de solicitar um orçamento.");
document.getElementById("footer-wa").href = waLink("Olá!");
document.getElementById("wa-float").href = waLink("Olá! Quero um orçamento.");

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Products carousel
const products = [
  { img: "assets/product-mug.png", label: "Canecas", tag: "Personalizadas" },
  { img: "assets/product-tshirt.png", label: "Camisetas", tag: "Sublimação" },
  { img: "assets/product-glass.png", label: "Taças", tag: "Eventos" },
  { img: "assets/product-agenda.png", label: "Agendas", tag: "Moleskine" },
  { img: "assets/product-keychain.png", label: "Chaveiros", tag: "MDF e Acrílico" },
  { img: "assets/product-tote.png", label: "Sacolas", tag: "Kraft" },
  { img: "assets/product-tile.png", label: "Azulejos", tag: "Decoração" },
  { img: "assets/product-copo.png", label: "Caneca Jateada", tag: "Degrade" },
  { img: "assets/product-pano.png", label: "Pano de prato", tag: "Sublimado" },
  { img: "assets/product-caneta.png", label: "Canetas", tag: "Transfer" },
];
const track = document.getElementById("carousel-track");
track.innerHTML = [...products, ...products].map(p => `
  <div class="carousel-card">
    <div class="img"><img src="${p.img}" alt="${p.label}" loading="lazy" width="520" height="520" /></div>
    <div class="label"><span>${p.label}</span><small>${p.tag}</small></div>
  </div>
`).join("");

// Diferenciais
const diffs = [
  { t: "Atendimento personalizado", d: "Conversamos com você do início ao fim do projeto." },
  { t: "Produtos exclusivos", d: "Modelos únicos pensados a partir da sua história." },
  { t: "Alta qualidade de impressão", d: "Cores vivas e duradouras, sem desbotar com o tempo." },
  { t: "Entrega rápida", d: "Cumprimos prazos com transparência e agilidade." },
  { t: "Ideias criativas", d: "Sugerimos ideias para presentes que emocionam." },
  { t: "Empresas e eventos", d: "Brindes corporativos e kits para grandes ocasiões." },
];
document.getElementById("diff-grid").innerHTML = diffs.map((c, i) => `
  <div class="diff-card reveal" style="transition-delay:${i * 60}ms">
    <span class="diff-num">0${i + 1}</span>
    <h4>${c.t}</h4><p>${c.d}</p>
  </div>
`).join("");

// Ocasiões
const occ = [
  ["🎂", "Aniversários"], ["💍", "Casamentos"], ["🌷", "Dia das Mães"], ["🎩", "Dia dos Pais"],
  ["🎁", "Presentes"], ["🥂", "Eventos"], ["🏢", "Corporativos"], ["👶", "Chá de bebê"],
];
document.getElementById("occ-grid").innerHTML = occ.map(([e, t]) => `
  <div class="occasion-pill"><span class="icn">${e}</span>${t}</div>
`).join("");

// Depoimentos
const testi = [
  { n: "Juliana Reis", r: "Cliente desde 2022", t: "Encomendei kits para o casamento e fiquei apaixonada. As madrinhas amaram cada detalhe!" },
  { n: "Camila Souza", r: "Brindes corporativos", t: "Atendimento impecável e produto de altíssima qualidade. Recomendo de olhos fechados." },
  { n: "Patrícia Lima", r: "Presente surpresa", t: "Foi um presente perfeito para a minha mãe. Ela chorou de emoção. Obrigada por tanto carinho!" },
];
document.getElementById("testi-grid").innerHTML = testi.map((d, i) => `
  <div class="testi-card reveal" style="transition-delay:${i * 80}ms">
    <div class="stars" aria-label="5 estrelas">★★★★★</div>
    <blockquote>"${d.t}"</blockquote>
    <div class="testi-author">
      <div class="testi-avatar">${d.n.charAt(0)}</div>
      <div><strong>${d.n}</strong><small>${d.r}</small></div>
    </div>
  </div>
`).join("");

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Form -> WhatsApp
document.getElementById("quote-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const data = new FormData(this);
  const nome = data.get("nome") || "";
  const wa = data.get("whatsapp") || "";
  const produto = data.get("produto") || "";
  const msg = data.get("mensagem") || "";
  const text = `Olá! Meu nome é ${nome}. Gostaria de um orçamento de ${produto}.\n\n${msg}\n\nMeu WhatsApp: ${wa}`;
  window.open(waLink(text), "_blank");
  const fb = document.getElementById("form-feedback");
  fb.style.display = "block";
  setTimeout(() => { fb.style.display = "none"; }, 4000);
  this.reset();
});
