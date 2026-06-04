const API = "";
const app = document.querySelector("#app");
const toastRoot = document.querySelector("#toast-root");
const modalRoot = document.querySelector("#modal-root");
const cursorBall = document.querySelector(".cursor-ball");

const countries = [
  ["ARG", "Argentina", "Argentina", "🇦🇷", "#75AADB", "#FFFFFF", "A", 1],
  ["BRA", "Brazil", "Brasil", "🇧🇷", "#009B3A", "#FFDF00", "A", 5],
  ["ESP", "Spain", "España", "🇪🇸", "#AA151B", "#F1BF00", "B", 8],
  ["FRA", "France", "Francia", "🇫🇷", "#0055A4", "#FFFFFF", "B", 2],
  ["ENG", "England", "Inglaterra", "🏴", "#FFFFFF", "#CE1124", "C", 4],
  ["GER", "Germany", "Alemania", "🇩🇪", "#000000", "#DD0000", "C", 16],
  ["ITA", "Italy", "Italia", "🇮🇹", "#009246", "#FFFFFF", "D", 9],
  ["POR", "Portugal", "Portugal", "🇵🇹", "#006600", "#FF0000", "D", 6],
  ["NED", "Netherlands", "Países Bajos", "🇳🇱", "#AE1C28", "#21468B", "E", 7],
  ["BEL", "Belgium", "Bélgica", "🇧🇪", "#000000", "#FAE042", "E", 3],
  ["CRO", "Croatia", "Croacia", "🇭🇷", "#FF0000", "#171796", "F", 10],
  ["USA", "United States", "Estados Unidos", "🇺🇸", "#3C3B6E", "#B22234", "F", 13],
  ["MEX", "Mexico", "México", "🇲🇽", "#006847", "#CE1126", "G", 15],
  ["JPN", "Japan", "Japón", "🇯🇵", "#FFFFFF", "#BC002D", "G", 18],
  ["KOR", "South Korea", "Corea del Sur", "🇰🇷", "#FFFFFF", "#CD2E3A", "H", 23],
  ["MAR", "Morocco", "Marruecos", "🇲🇦", "#C1272D", "#006233", "H", 12],
  ["SEN", "Senegal", "Senegal", "🇸🇳", "#00853F", "#FDEF42", "I", 19],
  ["GHA", "Ghana", "Ghana", "🇬🇭", "#CE1126", "#FCD116", "I", 61],
  ["URU", "Uruguay", "Uruguay", "🇺🇾", "#0038A8", "#FFFFFF", "J", 14],
  ["COL", "Colombia", "Colombia", "🇨🇴", "#FCD116", "#003893", "J", 17],
  ["CAN", "Canada", "Canadá", "🇨🇦", "#FF0000", "#FFFFFF", "K", 48],
  ["ECU", "Ecuador", "Ecuador", "🇪🇨", "#FCD116", "#003893", "K", 31],
  ["SUI", "Switzerland", "Suiza", "🇨🇭", "#D52B1E", "#FFFFFF", "L", 20],
  ["DEN", "Denmark", "Dinamarca", "🇩🇰", "#C8102E", "#FFFFFF", "L", 21],
  ["SWE", "Sweden", "Suecia", "🇸🇪", "#006AA7", "#FECC00", "M", 27],
  ["NOR", "Norway", "Noruega", "🇳🇴", "#BA0C2F", "#00205B", "M", 44],
  ["POL", "Poland", "Polonia", "🇵🇱", "#FFFFFF", "#DC143C", "N", 28],
  ["AUT", "Austria", "Austria", "🇦🇹", "#ED2939", "#FFFFFF", "N", 25],
  ["TUR", "Turkey", "Turquía", "🇹🇷", "#E30A17", "#FFFFFF", "O", 26],
  ["AUS", "Australia", "Australia", "🇦🇺", "#002B5C", "#FFCD00", "O", 24],
  ["IRN", "Iran", "Irán", "🇮🇷", "#239F40", "#DA0000", "P", 22],
  ["QAT", "Qatar", "Catar", "🇶🇦", "#8A1538", "#FFFFFF", "P", 35],
  ["KSA", "Saudi Arabia", "Arabia Saudí", "🇸🇦", "#006C35", "#FFFFFF", "Q", 53],
  ["TUN", "Tunisia", "Túnez", "🇹🇳", "#E70013", "#FFFFFF", "Q", 41],
  ["CMR", "Cameroon", "Camerún", "🇨🇲", "#007A5E", "#CE1126", "R", 49],
  ["NGA", "Nigeria", "Nigeria", "🇳🇬", "#008753", "#FFFFFF", "R", 30],
  ["EGY", "Egypt", "Egipto", "🇪🇬", "#CE1126", "#000000", "S", 36],
  ["ALG", "Algeria", "Argelia", "🇩🇿", "#006233", "#FFFFFF", "S", 37],
  ["CHL", "Chile", "Chile", "🇨🇱", "#0039A6", "#D52B1E", "T", 42],
  ["PER", "Peru", "Perú", "🇵🇪", "#D91023", "#FFFFFF", "T", 32],
  ["PAR", "Paraguay", "Paraguay", "🇵🇾", "#D52B1E", "#0038A8", "U", 56],
  ["CRC", "Costa Rica", "Costa Rica", "🇨🇷", "#002B7F", "#CE1126", "U", 52],
  ["PAN", "Panama", "Panamá", "🇵🇦", "#005293", "#D21034", "V", 45],
  ["NZL", "New Zealand", "Nueva Zelanda", "🇳🇿", "#00247D", "#CC142B", "V", 103],
  ["UKR", "Ukraine", "Ucrania", "🇺🇦", "#0057B7", "#FFD700", "W", 24],
  ["SRB", "Serbia", "Serbia", "🇷🇸", "#C6363C", "#0C4076", "W", 29],
  ["CZE", "Czechia", "Chequia", "🇨🇿", "#11457E", "#D7141A", "X", 39],
  ["ROU", "Romania", "Rumanía", "🇷🇴", "#002B7F", "#FCD116", "X", 46],
].map(([code, name, nameEs, flagEmoji, primaryColor, secondaryColor, group, fifaRanking]) => ({
  code,
  name,
  nameEs,
  flagEmoji,
  flagUrl: `/assets/flags/${String(code).toLowerCase()}.svg`,
  shieldUrl: `/assets/shields/${String(code).toLowerCase()}.svg`,
  primaryColor,
  secondaryColor,
  group,
  fifaRanking,
}));

const fifaToIso = {
  ARG: "ar", BRA: "br", ESP: "es", FRA: "fr", ENG: "gb-eng", GER: "de",
  ITA: "it", POR: "pt", NED: "nl", BEL: "be", CRO: "hr", USA: "us",
  MEX: "mx", JPN: "jp", KOR: "kr", MAR: "ma", SEN: "sn", GHA: "gh",
  URU: "uy", COL: "co", CAN: "ca", ECU: "ec", SUI: "ch", DEN: "dk",
  SWE: "se", NOR: "no", POL: "pl", AUT: "at", TUR: "tr", AUS: "au",
  IRN: "ir", QAT: "qa", KSA: "sa", TUN: "tn", CMR: "cm", NGA: "ng",
  EGY: "eg", ALG: "dz", CHL: "cl", PER: "pe", PAR: "py", CRC: "cr",
  PAN: "pa", NZL: "nz", UKR: "ua", SRB: "rs", CZE: "cz", ROU: "ro",
};

const teamProductAssetFiles = {
  ARG: ["ArgentinaIA1.png", "Argentina IA2.jpg", "Argentina1.jpg", "Argentina2.jpg"],
  ESP: ["EspañaIA1.jpg", "EspañaIA2.jpg", "EspañaReal1.png", "EspañaReal2.jpg"],
  FRA: ["FranciaIA1.png", "Francia2IA.png", "Francia1.png", "Francia2.jpg"],
  GER: ["AlemaniaIA1.png", "AlemaniaIA2.png"],
  MEX: ["MexicoIA1.jpg", "MexicoIA2.jpg", "Mexico1.jpg", "Mexico2.jpg"],
  NED: ["PaisesBajosIA1.jpg", "PaisesBajosReal1.jpg", "PaisesBajosReal2.jfif"],
  POR: ["PortugalIA1.jpg", "PortugalIA2.jpg", "PortugalReal1.jpg"],
  URU: ["UruguayIa1.jpg", "UruguayIA2.jpg", "UruguayReal1.jpg", "UruguayReal2.jpg"],
};

const blankJerseyAssetFiles = {
  ARG: ["argentina1.png", "argentina2.png", "argentina3.png", "argentina4.png"],
  BRA: ["brasil1.png", "brasil2.png", "brasil3.png", "brasil4.png"],
  ESP: ["españa1.png", "españa2.png", "españa3.png", "españa4.png"],
  FRA: ["francia1.png", "francia2.png", "francia3.png", "francia4.png"],
  ENG: ["inglaterra1.png", "inglaterra2.png", "inglaterra3.png", "inglaterra4.png"],
  ITA: ["italia1.png", "italia4.png"],
  JPN: ["japon1.png", "japon2.png"],
};

const productViewLabels = ["Frente", "Espalda"];

function shirtAssetSrc(fileName) {
  return `/assets/shirts/${encodeURIComponent(fileName)}`;
}

function blankJerseyAssetSrc(fileName) {
  return `/assets/camisetas%20sin%20dorsal/${encodeURIComponent(fileName)}`;
}

function localProductImagesFor(code) {
  const files = teamProductAssetFiles[String(code || "").toUpperCase()] || [];
  return files.map((file, index) => ({
    src: shirtAssetSrc(file),
    label: `Camiseta ${index + 1}`,
    angle: "front-back",
  }));
}

function blankJerseyImagesFor(code) {
  const normalizedCode = String(code || "").toUpperCase();
  const files = blankJerseyAssetFiles[normalizedCode] || blankJerseyAssetFiles.ARG;
  return files.map((file, index) => ({
    src: blankJerseyAssetSrc(file),
    label: `Base ${index + 1}`,
    countryCode: blankJerseyAssetFiles[normalizedCode] ? normalizedCode : "ARG",
  }));
}

function rotateProductImages(images, offset = 0) {
  if (!images.length) return [];
  const start = offset % images.length;
  return [...images.slice(start), ...images.slice(0, start)];
}

function withLocalProductAssets(design, index = 0) {
  const images = localProductImagesFor(design.countryCode || design.country?.code);
  if (!images.length) return design;
  const productImages = rotateProductImages(images, index);
  return {
    ...design,
    productImages,
    mainImage: productImages[0]?.src,
    assetProduct: true,
  };
}

function withBlankJerseyAssets(design, index = 0) {
  const images = blankJerseyImagesFor(design.countryCode || design.country?.code);
  if (!images.length) return design;
  const productImages = rotateProductImages(images, index);
  return {
    ...design,
    productImages,
    mainImage: productImages[0]?.src,
    assetProduct: true,
    blankProduct: true,
  };
}

function productImagesForDesign(design) {
  return design?.productImages?.length
    ? design.productImages
    : localProductImagesFor(design?.countryCode || design?.country?.code);
}

function selectedProductImageForDesign(design) {
  const productImages = productImagesForDesign(design);
  return design?.mainImage || productImages[0]?.src || null;
}

function splitProductMarkup(src, label = "Camiseta") {
  if (!src) return "";
  return `
    <div class="split-shirt" aria-label="${escapeHtml(label)} frente y espalda">
      <figure class="split-shirt-panel">
        <div class="split-shirt-crop split-shirt-front"><img src="${src}" alt="${escapeHtml(label)} frente"></div>
        <figcaption>Frente</figcaption>
      </figure>
      <figure class="split-shirt-panel">
        <div class="split-shirt-crop split-shirt-back"><img src="${src}" alt="${escapeHtml(label)} espalda"></div>
        <figcaption>Espalda</figcaption>
      </figure>
    </div>
  `;
}

function frontProductMarkup(src, label = "Camiseta") {
  if (!src) return "";
  return `
    <div class="front-shirt" aria-label="${escapeHtml(label)} frente">
      <div class="split-shirt-crop split-shirt-front"><img src="${src}" alt="${escapeHtml(label)} frente"></div>
    </div>
  `;
}

function sideProductMarkup(src, side = "front", label = "Camiseta") {
  if (!src) return "";
  const isBack = side === "back";
  return `
    <div class="single-shirt-view ${isBack ? "single-shirt-view--back" : "single-shirt-view--front"}" aria-label="${escapeHtml(label)} ${isBack ? "espalda" : "frente"}">
      <div class="split-shirt-crop ${isBack ? "split-shirt-back" : "split-shirt-front"}"><img src="${src}" alt="${escapeHtml(label)} ${isBack ? "espalda" : "frente"}"></div>
    </div>
  `;
}

function cacheBustImageUrl(url) {
  return `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`;
}

const showcaseJerseys = [
  {
    id: "sc-arg", name: "Argentina Albiceleste", country: { name: "Argentina" }, countryCode: "ARG", style: "classic",
    colors: { base: "#75AADB", secondary: "#FFFFFF", accent: "#C9A84C", text: "#003087" },
    pattern: { type: "stripes_v", angle: 90, stripe_width: 18, opacity: 0.55 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
  {
    id: "sc-bra", name: "Brazil Seleção", country: { name: "Brazil" }, countryCode: "BRA", style: "modern",
    colors: { base: "#009B3A", secondary: "#FFDF00", accent: "#003893", text: "#FFDF00" },
    pattern: { type: "diagonal", angle: 24, stripe_width: 14, opacity: 0.38 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
  {
    id: "sc-fra", name: "France Les Bleus", country: { name: "France" }, countryCode: "FRA", style: "minimalist",
    colors: { base: "#0055A4", secondary: "#FFFFFF", accent: "#EF4135", text: "#FFFFFF" },
    pattern: { type: "solid", angle: 0, stripe_width: 0, opacity: 0 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
  {
    id: "sc-esp", name: "Spain La Roja", country: { name: "Spain" }, countryCode: "ESP", style: "bold",
    colors: { base: "#AA151B", secondary: "#F1BF00", accent: "#F1BF00", text: "#F1BF00" },
    pattern: { type: "stripes_h", angle: 0, stripe_width: 16, opacity: 0.3 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
  {
    id: "sc-ger", name: "Germany Mannschaft", country: { name: "Germany" }, countryCode: "GER", style: "futuristic",
    colors: { base: "#111111", secondary: "#DD0000", accent: "#FFCC00", text: "#FFFFFF" },
    pattern: { type: "geometric", angle: 45, stripe_width: 10, opacity: 0.32 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
  {
    id: "sc-por", name: "Portugal Seleção", country: { name: "Portugal" }, countryCode: "POR", style: "retro",
    colors: { base: "#006600", secondary: "#FF0000", accent: "#C9A84C", text: "#FFFFFF" },
    pattern: { type: "abstract", angle: 30, stripe_width: 20, opacity: 0.42 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
  {
    id: "sc-ned", name: "Netherlands Oranje", country: { name: "Netherlands" }, countryCode: "NED", style: "bold",
    colors: { base: "#FF6600", secondary: "#002B7F", accent: "#FFFFFF", text: "#FFFFFF" },
    pattern: { type: "diagonal", angle: 32, stripe_width: 22, opacity: 0.38 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
  {
    id: "sc-eng", name: "England Three Lions", country: { name: "England" }, countryCode: "ENG", style: "classic",
    colors: { base: "#FFFFFF", secondary: "#CE1124", accent: "#CE1124", text: "#CE1124" },
    pattern: { type: "solid", angle: 0, stripe_width: 0, opacity: 0 },
    shield_position: { x: 30, y: 17 }, sponsor_text: "VEXILO", badge: "WORLD CUP 2026",
  },
];

// ─── STATE ─────────────────────────────────────────────────────────────────────
const state = {
  selectedCountry: countries[0],
  generatedDesigns: JSON.parse(localStorage.getItem("wa_designs") || "[]"),
  savedDesigns: JSON.parse(localStorage.getItem("wa_saved_designs") || "[]"),
  designsLoadedFor: "",
  currentDesign: null,
  user: JSON.parse(localStorage.getItem("wa_user") || "null"),
  token: localStorage.getItem("wa_token") || "",
  cart: JSON.parse(localStorage.getItem("wa_cart") || "[]"),
};

const materials = {
  POLYESTER: { label: "Polyester Standard", price: 35 },
  DRYFITPRO: { label: "DryFit Pro", price: 49 },
  COTTON_PREMIUM: { label: "Cotton Premium", price: 55 },
};

const sizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const routes = [
  ["/", renderLanding],
  ["/design", renderDesign],
  ["/customize", renderPersonalizar],
  ["/gallery", renderGallery],
  ["/auth/login", renderLogin],
  ["/auth/register", renderRegister],
  ["/dashboard", renderDashboard],
  ["/dashboard/orders", renderOrders],
  ["/dashboard/designs", renderMyDesigns],
  ["/dashboard/account", renderAccount],
  ["/checkout", renderCheckout],
  ["/about", () => renderInfo("About VEXILO", "High fashion sportswear for the most anticipated World Cup. We blend professional customization and premium production workflows.")],
  ["/faq", () => renderInfo("FAQ", "Designs can be saved, edited, exported, and ordered. Production timelines depend on material and print type, with live order tracking from the dashboard.")],
  ["/shipping", () => renderInfo("Shipping", "We ship worldwide with tracked delivery. Group orders receive volume pricing and production priority.")],
];

document.addEventListener("mousemove", (event) => {
  cursorBall.style.left = `${event.clientX}px`;
  cursorBall.style.top = `${event.clientY}px`;
});

window.addEventListener("popstate", () => renderApp());
document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-link]");
  if (!link) return;
  event.preventDefault();
  navigate(link.getAttribute("href"));
});

function navigate(path) {
  history.pushState({}, "", path);
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toast(message) {
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  toastRoot.appendChild(node);
  setTimeout(() => node.remove(), 3600);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function saveLocal() {
  localStorage.setItem("wa_cart", JSON.stringify(state.cart));
  localStorage.setItem("wa_designs", JSON.stringify(state.generatedDesigns));
  localStorage.setItem("wa_saved_designs", JSON.stringify(state.savedDesigns));
  if (state.user) localStorage.setItem("wa_user", JSON.stringify(state.user));
  if (state.token) localStorage.setItem("wa_token", state.token);
}

function authHeaders(headers = {}) {
  return state.token ? { ...headers, Authorization: `Bearer ${state.token}` } : headers;
}

function currentPath() {
  return window.location.pathname;
}

function matchRoute(path) {
  if (path.startsWith("/editor/")) return renderPersonalizar;
  if (path.startsWith("/order-confirmation/")) return renderOrderConfirmation;
  return routes.find(([route]) => route === path)?.[1] || renderNotFound;
}

function renderApp() {
  const renderer = matchRoute(currentPath());
  const isPersonalizar = currentPath().startsWith("/editor/") || currentPath() === "/customize";
  app.innerHTML = `
    <div class="app-shell${isPersonalizar ? " app-shell--editor" : ""}">
      ${renderNavbar()}
      <main class="page${isPersonalizar ? " page--editor" : ""}">${renderer()}</main>
      ${isPersonalizar ? "" : renderFooter()}
    </div>
  `;
  bindSharedEvents();
  bindPageEvents();
}

function renderNavbar() {
  const path = currentPath();
  const nav = [
    ["/design", "Create"],
    ["/customize", "Personalización"],
    ["/gallery", "Gallery"],
    ["/dashboard", "Dashboard"],
    ["/faq", "FAQ"],
  ];

  const isWorker = state.user?.role === "WORKER";

  return `
    <header class="navbar">
      <div class="container navbar-inner">
        <a href="/" data-link class="brand"><img src="/assets/logo/logo%20def.png" alt="VEXILO Logo" class="brand-mark"><span>VEXILO</span></a>
        <nav class="nav-links">
          ${nav.map(([href, label]) => `<a href="${href}" data-link class="${path === href ? "is-active" : ""}">${label}</a>`).join("")}
          ${isWorker ? `<a href="/intranet.html" class="nav-link-intranet">Intranet</a>` : ""}
        </nav>
        <div class="nav-actions">
          <a href="/checkout" data-link class="cart-link">Cart <span class="cart-count">${cartCount()}</span></a>
          ${
            state.user
              ? `<a href="/dashboard" data-link class="avatar-chip">${escapeHtml(state.user.name.split(' ')[0])}</a>`
              : `<a href="/auth/login" data-link class="login-link">Login</a>`
          }
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  return `
    <section class="newsletter">
      <div class="container newsletter-inner">
        <div>
          <p class="eyebrow">Early access</p>
          <h3>Want exclusive discounts and launch drops?</h3>
        </div>
        <form class="newsletter-form" id="newsletter-form">
          <input type="email" placeholder="you@example.com" required />
          <button class="primary-btn" type="submit">Subscribe</button>
        </form>
      </div>
    </section>
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <a href="/" data-link class="brand"><img src="/assets/logo/logo%20def.png" alt="VEXILO Logo" class="brand-mark"><span>VEXILO</span></a>
          <p>Wear the colors of the world. Premium football couture built for the biggest stage.</p>
          <div class="socials">
            <span class="icon-pill">IG</span><span class="icon-pill">X</span><span class="icon-pill">TT</span><span class="icon-pill">YT</span>
          </div>
        </div>
        <div><h3>Product</h3><div class="footer-links"><a href="/design" data-link>Create design</a><a href="/customize" data-link>Personalización</a><a href="/gallery" data-link>Gallery</a><a href="/faq" data-link>How it works</a><a href="/shipping" data-link>Materials</a></div></div>
        <div><h3>Support</h3><div class="footer-links"><a href="/faq" data-link>FAQ</a><a href="/shipping" data-link>Shipping policy</a><a href="/shipping" data-link>Returns</a><a href="/about" data-link>Contact</a><a href="/faq" data-link>Support chat</a></div></div>
        <div><h3>Company</h3><div class="footer-links"><a href="/about" data-link>About us</a><a href="/faq" data-link>Terms</a><a href="/faq" data-link>Privacy</a><a href="/faq" data-link>Cookies</a><a href="/about" data-link>Affiliates</a></div></div>
      </div>
      <div class="container footer-bottom">
        <span>© 2026 VEXILO. All rights reserved.</span>
        <div class="payment-icons"><span class="payment-pill">VISA</span><span class="payment-pill">MC</span><span class="payment-pill">PP</span><span class="payment-pill">AP</span><span class="payment-pill">GP</span></div>
        <span>EN · ES · FR · DE · PT</span>
        <span>EUR · USD · GBP</span>
      </div>
    </footer>
  `;
}

function renderJerseyCarousel() {
  const localShowcase = showcaseJerseys.filter((jersey) => selectedProductImageForDesign(jersey));
  const items = [...localShowcase, ...localShowcase];
  return `
    <div class="carousel-outer">
      <div class="carousel-track" id="jersey-carousel-track">
        ${items.map(carouselItem).join("")}
      </div>
    </div>
  `;
}

function carouselItem(jersey) {
  const aiUrl = jerseyAiImageUrl(jersey);
  const splitImage = selectedProductImageForDesign(jersey);
  return `
    <div class="carousel-item">
      <button class="carousel-jersey-wrap" type="button" data-carousel-shirt="${escapeHtml(splitImage || "")}" data-carousel-name="${escapeHtml(jersey.name)}" data-side="front" aria-label="Ver espalda de ${escapeHtml(jersey.name)}">
        <div class="carousel-skeleton" ${splitImage ? 'style="display:none"' : ""}>
          <svg viewBox="0 0 100 110" class="carousel-skel-svg" aria-hidden="true">
            <path d="M30 12 C35 6 42 3 50 3 C58 3 65 6 70 12 L90 22 L80 45 L74 105 L26 105 L20 45 L10 22 Z"/>
          </svg>
        </div>
        ${splitImage ? sideProductMarkup(splitImage, "front", jersey.name) : `
          <div class="carousel-jersey-svg">${photorealisticShirtSvg(jersey)}</div>
          <img src="${aiUrl}" class="carousel-jersey-img" alt="${escapeHtml(jersey.name)}" loading="lazy" />
        `}
      </button>
      <div class="carousel-item-label">
        <span class="badge">${escapeHtml(jersey.style)}</span>
        <strong>${escapeHtml(jersey.name)}</strong>
      </div>
    </div>
  `;
}

function renderLanding() {
  const heroImage = selectedProductImageForDesign(defaultDesign());
  return `
    <section class="container hero">
      <div>
        <p class="eyebrow">World Cup 2026 · Sports couture</p>
        <h1>World-class kits designed by you.</h1>
        <p class="lead">VEXILO turns national color and football culture into premium shirts ready to save, customize, export, and order.</p>
        <div class="hero-actions">
          <a class="primary-btn" href="/design" data-link>Start designing</a>
          <a class="secondary-btn" href="/customize" data-link>Personalizar camiseta</a>
          <a class="ghost-btn" href="/gallery" data-link>Explore gallery</a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="stadium-ring"></div><div class="stadium-ring"></div>
        <div class="product-stage product-stage--asset">${frontProductMarkup(heroImage, "Argentina Albiceleste") || photorealisticShirtSvg(defaultDesign())}</div>
      </div>
    </section>
    <section class="section carousel-section">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">World Cup 2026</p><h2>Photorealistic shirt examples</h2></div><a class="secondary-btn" href="/customize" data-link>Personalizar</a></div>
      </div>
      ${renderJerseyCarousel()}
    </section>
    <section class="container section">
      <div class="section-head"><div><p class="eyebrow">Built for serious creators</p><h2>Everything a kit studio needs</h2></div></div>
      <div class="grid-3">
        ${feature("Design director", "Generate 3, 6, or 9 concepts with culture-aware prompts tailored to each nation.")}
        ${feature("Pro visual editor", "Fabric.js handles text, numbers, logos, images, stickers, undo/redo, zoom, and export.")}
        ${feature("Real checkout", "Persistent cart, Stripe Checkout, order records, and Resend confirmations.")}
      </div>
    </section>
    <section class="container section">
      <div class="section-head"><div><p class="eyebrow">Featured nations</p><h2>Choose a country and get started</h2></div><a class="secondary-btn" href="/design" data-link>View all 48 countries</a></div>
      <div class="country-grid">${countries.slice(0, 8).map(countryCard).join("")}</div>
      <div class="country-cta-wrap" id="country-cta-wrap">
        <div class="country-cta-info">
          <span class="country-cta-flag">${state.selectedCountry.flagEmoji}</span>
          <span>You've selected: <strong id="cta-country-name">${escapeHtml(state.selectedCountry.name)}</strong></span>
        </div>
        <a class="primary-btn" href="/design" data-link id="cta-generate-btn">Generate shirts for ${escapeHtml(state.selectedCountry.name)} →</a>
      </div>
    </section>
    <section class="container section">
      <div class="grid-3">
        ${testimonial('"The previews finally feel like real product photography."', "Creative director")}
        ${testimonial('"Our group order went from idea to checkout in minutes."', "Supporters club")}
        ${testimonial('"The editor is deep without feeling heavy."', "Independent designer")}
      </div>
    </section>
  `;
}

function feature(title, copy) {
  return `<article class="feature-card reveal-on-scroll"><h3>${title}</h3><p>${copy}</p></article>`;
}

function testimonial(quote, byline) {
  return `<article class="testimonial-card reveal-on-scroll"><p>${quote}</p><strong>${byline}</strong></article>`;
}

function renderDesign() {
  return `
    <section class="container section">
      <div class="section-head"><div><p class="eyebrow">Shirt designer</p><h2>Design your World Cup shirt</h2><p class="lead">Choose a country and generate the first batch of shirts.</p></div></div>
      <div class="country-grid">${countries.map(countryCard).join("")}</div>
      <div class="ai-design-panel">
        <label class="field ai-prompt-field">Design prompt
          <textarea id="ai-design-prompt" rows="4" placeholder="Describe the shirt you want: colors, country, style, patterns..."></textarea>
        </label>
        <div class="button-row design-create-row">
          <button class="primary-btn" id="generate-ai-text" type="button">Generate shirts from text</button>
          <button class="secondary-btn" id="generate-random-designs" type="button">Generate random shirts</button>
          <span id="generation-status" class="badge">Ready</span>
        </div>
      </div>
      <div id="design-results" class="design-grid design-results-empty" style="margin-top:18px"></div>
    </section>
  `;
}

function countryCard(country) {
  const selected = country.code === state.selectedCountry.code ? "is-selected" : "";
  const isoCode = fifaToIso[country.code];
  const flagImg = isoCode
    ? `<img src="https://flagcdn.com/w80/${isoCode}.png" alt="${escapeHtml(country.name)} flag" class="flag-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'">`
    : "";
  return `
    <button class="country-card ${selected}" data-country="${country.code}" style="--country-rgb:${hexToRgb(country.primaryColor)}">
      <div class="flag-line">
        <div class="flag-display">
          ${flagImg}
          <span class="flag-emoji" style="${isoCode ? "display:none" : ""}">${country.flagEmoji}</span>
        </div>
        <span class="country-code">${country.code}</span>
      </div>
      <div class="country-name">${country.name}</div>
      <div class="country-meta"><span>Group ${country.group}</span><span>FIFA #${country.fifaRanking}</span></div>
    </button>
  `;
}

function buildJerseyPrompt(design) {
  const countryName = design.country?.name || design.countryCode || "national team";
  const primary = design.colors?.base || "#ffffff";
  const secondary = design.colors?.secondary || "#000000";
  const style = design.style || "modern";
  return `Photorealistic professional football jersey for ${countryName} national team. Primary color ${primary}, secondary color ${secondary}. Style: ${style}. Real Nike Adidas professional football kit, realistic fabric texture, subtle light reflections, natural folds and shadows, visible stitching on seams, moisture-wicking fabric appearance. Jersey displayed flat on clean white background, slightly angled for 3D product photography effect. Country shield crest on left chest area. High quality product photography, 4K, commercial grade.`;
}

function jerseyAiImageUrl(design) {
  const productImages = productImagesForDesign(design);
  if (design?.mainImage) return design.mainImage;
  if (productImages.length) return productImages[0].src;
  const prompt = buildJerseyPrompt(design);
  const seed = String(design.id || "").split("").reduce((acc, c) => acc + c.charCodeAt(0), 1);
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=512&height=640&nologo=true&seed=${seed}`;
}

function designCard(design) {
  const imageUrl = jerseyAiImageUrl(design);
  const splitImage = selectedProductImageForDesign(design);
  const productButton = splitImage
    ? `<button class="ghost-btn" data-product-view="${escapeHtml(design.id)}">Product view</button>`
    : "";
  return `
    <article class="design-card">
      <div class="design-preview" ${splitImage ? `data-product-view="${escapeHtml(design.id)}" role="button" tabindex="0"` : ""}>
        <div class="jersey-image-wrapper" data-design="${escapeHtml(design.id)}">
          <div class="jersey-skeleton-overlay" ${splitImage ? 'style="display:none"' : ""}>
            <svg class="jersey-skeleton-shape" viewBox="0 0 100 110" aria-hidden="true">
              <path d="M30 12 C35 6 42 3 50 3 C58 3 65 6 70 12 L90 22 L80 45 L74 105 L26 105 L20 45 L10 22 Z"/>
            </svg>
            <div class="jersey-loading-text-wrap">
              <span class="jlt jlt-1">Designing your shirt...</span>
              <span class="jlt jlt-2">Adding fabric details...</span>
              <span class="jlt jlt-3">Almost ready...</span>
            </div>
          </div>
          ${splitImage
            ? frontProductMarkup(splitImage, design.name)
            : `<img src="${imageUrl}" alt="${escapeHtml(design.name)} jersey" class="jersey-ai-image" data-design="${escapeHtml(design.id)}" />
               <div class="jersey-svg-fallback">${photorealisticShirtSvg(design)}</div>`
          }
        </div>
      </div>
      <div class="design-body">
        <span class="badge">${escapeHtml(design.style)}</span>
        <h3>${escapeHtml(design.name)}</h3>
        <p>${escapeHtml(design.description)}</p>
        <p><strong>Inspiration:</strong> ${escapeHtml(design.inspiration)}</p>
        <div class="button-row">
          <a class="primary-btn" href="/editor/${design.id}" data-link>Customize</a>
          ${productButton}
          <button class="ghost-btn" data-save-design="${design.id}">Save design</button>
        </div>
      </div>
    </article>
  `;
}

function renderPersonalizar() {
  const id = currentPath().startsWith("/editor/") ? currentPath().split("/").pop() : "";
  const design = id ? findDesign(id) : null;
  const countryCode = design?.countryCode || state.selectedCountry.code;
  const availableCountryCode = blankJerseyAssetFiles[countryCode] ? countryCode : "ARG";
  const selectedCountry = countries.find((country) => country.code === availableCountryCode) || countries[0];
  const jerseys = blankJerseyImagesFor(availableCountryCode);
  const selected = jerseys[0];
  return `
    <div class="customizer-page" data-customizer>
      <aside class="customizer-panel">
        <div class="customizer-head">
          <p class="eyebrow">Personalización</p>
          <h2>${escapeHtml(selectedCountry.name)}</h2>
        </div>

        <div class="customizer-section">
          <span class="customizer-label">País</span>
          <select class="customizer-input" id="custom-country">
            ${Object.keys(blankJerseyAssetFiles).map((code) => {
              const country = countries.find((item) => item.code === code);
              return `<option value="${code}" ${code === availableCountryCode ? "selected" : ""}>${escapeHtml(country?.name || code)}</option>`;
            }).join("")}
          </select>
        </div>

        <div class="customizer-section">
          <span class="customizer-label">Camiseta sin dorsal</span>
          <div class="blank-shirt-grid" id="blank-shirt-grid">
            ${jerseys.map((jersey, index) => `
              <button class="blank-shirt-option ${index === 0 ? "is-active" : ""}" type="button" data-blank-src="${jersey.src}" data-blank-label="${escapeHtml(jersey.label)}">
                ${sideProductMarkup(jersey.src, "front", jersey.label)}
                <span>${escapeHtml(jersey.label)}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="customizer-section customizer-fields">
          <label>Nombre<input class="customizer-input" id="custom-name" maxlength="14" value="${escapeHtml(state.user?.lastName || "GARCIA")}"></label>
          <label>Dorsal<input class="customizer-input" id="custom-number" maxlength="2" value="10" inputmode="numeric"></label>
          <label>Nombre X<input class="customizer-input customizer-range" id="custom-name-x" type="range" min="30" max="70" value="50"></label>
          <label>Nombre Y<input class="customizer-input customizer-range" id="custom-name-y" type="range" min="14" max="48" value="23"></label>
          <label>Tamaño nombre<input class="customizer-input customizer-range" id="custom-name-size" type="range" min="18" max="48" value="34"></label>
          <label>Dorsal X<input class="customizer-input customizer-range" id="custom-number-x" type="range" min="30" max="70" value="50"></label>
          <label>Dorsal Y<input class="customizer-input customizer-range" id="custom-number-y" type="range" min="28" max="68" value="35"></label>
          <label>Tamaño dorsal<input class="customizer-input customizer-range" id="custom-number-size" type="range" min="72" max="158" value="128"></label>
          <label>Tipografía
            <select class="customizer-input" id="custom-font">
              <option value="Bebas Neue">Bebas Neue</option>
              <option value="Barlow Condensed">Barlow Condensed</option>
              <option value="JetBrains Mono">JetBrains Mono</option>
              <option value="Inter">Inter</option>
            </select>
          </label>
          <label>Color<input class="customizer-input customizer-color" id="custom-color" type="color" value="#f5f0eb"></label>
          <label>Talla
            <select class="customizer-input" id="custom-size">${sizes.map((size) => `<option ${size === "M" ? "selected" : ""}>${size}</option>`).join("")}</select>
          </label>
          <label>Material
            <select class="customizer-input" id="custom-material">${Object.entries(materials).map(([key, material]) => `<option value="${key}">${material.label} · ${money(material.price)}</option>`).join("")}</select>
          </label>
        </div>

        <div class="customizer-actions">
          <button class="primary-btn customizer-cart-btn" id="custom-save-design" type="button">Guardar diseño</button>
          <button class="secondary-btn customizer-cart-btn" id="custom-add-cart" type="button">Añadir al carrito</button>
        </div>
      </aside>

      <section class="customizer-stage">
        <div class="customizer-toolbar" role="group" aria-label="Vista de camiseta">
          <button class="view-toggle is-active" type="button" data-custom-view="front">Frente</button>
          <button class="view-toggle" type="button" data-custom-view="back">Espalda</button>
        </div>
        <div class="custom-shirt-frame" id="custom-shirt-frame" data-side="front" data-src="${selected.src}" data-label="${escapeHtml(selected.label)}">
          ${sideProductMarkup(selected.src, "front", selected.label)}
          <div class="custom-print-zone">
            <div class="custom-print custom-print--back" id="custom-back-print">
              <span class="custom-player-name">GARCIA</span>
              <strong class="custom-player-number">10</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function allGalleryItems() {
  const items = [];
  Object.entries(teamProductAssetFiles).forEach(([code, files]) => {
    const country = countries.find((c) => c.code === code);
    files.forEach((file) => {
      const lower = file.toLowerCase();
      items.push({
        src: shirtAssetSrc(file),
        countryCode: code,
        countryName: country?.nameEs || code,
        type: lower.includes("ia") ? "ia" : lower.includes("real") ? "real" : "product",
        isSplit: true,
        file,
      });
    });
  });
  Object.entries(blankJerseyAssetFiles).forEach(([code, files]) => {
    const country = countries.find((c) => c.code === code);
    files.forEach((file) => {
      items.push({
        src: blankJerseyAssetSrc(file),
        countryCode: code,
        countryName: country?.nameEs || code,
        type: "blank",
        isSplit: true,
        file,
      });
    });
  });
  return items;
}

function galleryTypeLabel(type) {
  if (type === "ia") return "IA";
  if (type === "real") return "Real";
  if (type === "blank") return "Base";
  return "Producto";
}

function galleryShirtCard(item) {
  const preview = item.isSplit
    ? sideProductMarkup(item.src, "front", item.countryName)
    : `<img src="${item.src}" alt="${escapeHtml(item.countryName)}" loading="lazy" class="gallery-img-direct" onerror="this.closest('.gallery-card').style.display='none'">`;
  return `
    <article
      class="gallery-card"
      data-country="${escapeHtml(item.countryCode)}"
      data-type="${escapeHtml(item.type)}"
      data-src="${escapeHtml(item.src)}"
      data-name="${escapeHtml(item.countryName)}"
      data-split="${item.isSplit}"
      role="button"
      tabindex="0"
      aria-label="Ver ${escapeHtml(item.countryName)} en grande"
    >
      <div class="gallery-card-img">
        ${preview}
      </div>
      <div class="gallery-card-footer">
        <div class="gallery-card-info">
          <strong>${escapeHtml(item.countryName)}</strong>
          <span>${escapeHtml(galleryTypeLabel(item.type))}</span>
        </div>
        <span class="badge">${escapeHtml(galleryTypeLabel(item.type))}</span>
      </div>
    </article>
  `;
}

function showGalleryModal(src, name, isSplit) {
  const renderView = (side) => isSplit
    ? sideProductMarkup(src, side, name)
    : `<img src="${escapeHtml(src)}" alt="${escapeHtml(name)}" class="gallery-modal-direct-img">`;

  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="gallery-modal-backdrop">
      <div class="modal gallery-modal">
        <div class="modal-header">
          <h3>${escapeHtml(name)}</h3>
          <button class="ghost-btn" id="close-modal" aria-label="Cerrar">✕</button>
        </div>
        <div class="gallery-modal-img" id="gallery-modal-img" data-current-side="front">
          ${renderView("front")}
        </div>
        ${isSplit ? `
          <div class="gallery-modal-controls">
            <button class="view-toggle is-active" data-modal-side="front" type="button">Frente</button>
            <button class="view-toggle" data-modal-side="back" type="button">Espalda</button>
          </div>
        ` : ""}
        <div class="gallery-modal-footer">
          <a class="primary-btn" href="/customize" data-link>Personalizar esta camiseta →</a>
        </div>
      </div>
    </div>
  `;

  document.getElementById("close-modal").addEventListener("click", () => (modalRoot.innerHTML = ""));
  document.getElementById("gallery-modal-backdrop").addEventListener("click", (e) => {
    if (e.target === document.getElementById("gallery-modal-backdrop")) modalRoot.innerHTML = "";
  });

  if (isSplit) {
    document.querySelectorAll("[data-modal-side]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const side = btn.dataset.modalSide;
        const imgEl = document.getElementById("gallery-modal-img");
        if (imgEl.dataset.currentSide === side) return;
        document.querySelectorAll("[data-modal-side]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        imgEl.classList.add("is-flip-out");
        setTimeout(() => {
          imgEl.innerHTML = renderView(side);
          imgEl.dataset.currentSide = side;
          imgEl.classList.remove("is-flip-out");
          imgEl.classList.add("is-flip-in");
          imgEl.addEventListener("animationend", () => imgEl.classList.remove("is-flip-in"), { once: true });
        }, 150);
      });
    });
  }
}

function renderGallery() {
  const items = allGalleryItems();
  const usedCodes = [...new Set([
    ...Object.keys(teamProductAssetFiles),
    ...Object.keys(blankJerseyAssetFiles),
  ])].sort();

  const countryChips = usedCodes.map((code) => {
    const country = countries.find((c) => c.code === code);
    return `<button class="chip" data-filter="country:${code}">${escapeHtml(country?.nameEs || code)}</button>`;
  }).join("");

  return `
    <section class="container section">
      <div class="section-head">
        <div>
          <p class="eyebrow">Colección completa</p>
          <h2>Galería de camisetas</h2>
          <p class="lead">${items.length} diseños · ${usedCodes.length} países</p>
        </div>
      </div>

      <div class="gallery-filter-row" id="gallery-filters">
        <div class="gallery-filter-group" data-label="Ver">
          <button class="chip is-selected" data-filter="all">Todas</button>
          <button class="chip" data-filter="type:ia">IA</button>
          <button class="chip" data-filter="type:real">Reales</button>
          <button class="chip" data-filter="type:blank">Bases</button>
        </div>
        <div class="gallery-filter-group" data-label="País">
          ${countryChips}
        </div>
      </div>

      <div class="gallery-grid" id="gallery-grid">
        ${items.map(galleryShirtCard).join("")}
        <div class="gallery-empty" style="display:none">No hay camisetas para este filtro.</div>
      </div>
    </section>
  `;
}

function bindGallery() {
  const filtersEl = document.getElementById("gallery-filters");
  const gridEl = document.getElementById("gallery-grid");
  if (!filtersEl || !gridEl) return;

  filtersEl.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-filter]");
    if (!chip) return;
    filtersEl.querySelectorAll("[data-filter]").forEach((c) => c.classList.remove("is-selected"));
    chip.classList.add("is-selected");
    const filter = chip.dataset.filter;
    const cards = gridEl.querySelectorAll(".gallery-card");
    let visible = 0;
    cards.forEach((card) => {
      let show = true;
      if (filter.startsWith("type:")) show = card.dataset.type === filter.slice(5);
      else if (filter.startsWith("country:")) show = card.dataset.country === filter.slice(8);
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });
    const empty = gridEl.querySelector(".gallery-empty");
    if (empty) empty.style.display = visible === 0 ? "" : "none";
  });

  gridEl.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-card");
    if (!card) return;
    showGalleryModal(card.dataset.src, card.dataset.name, card.dataset.split === "true");
  });

  gridEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".gallery-card");
    if (!card) return;
    e.preventDefault();
    showGalleryModal(card.dataset.src, card.dataset.name, card.dataset.split === "true");
  });
}

function renderLogin() {
  return authPage("Welcome back", "Sign in to save designs, track orders, and continue checkout.", "login");
}

function renderRegister() {
  return authPage("Create your account", "Join VEXILO and build your personal kit archive.", "register");
}

function authPage(title, copy, mode) {
  const isRegister = mode === "register";
  return `
    <section class="container auth-layout">
      <div class="auth-art"></div>
      <form class="auth-card form-grid" id="auth-form" data-mode="${mode}">
        <p class="eyebrow">${isRegister ? "Register" : "Login"}</p>
        <h2>${title}</h2>
        <p>${copy}</p>
        ${isRegister ? `<label class="field">First name<input name="name" required></label><label class="field">Last name<input name="lastName"></label>` : ""}
        <label class="field">Email<input name="email" type="email" required></label>
        <label class="field">Password<input name="password" type="password" minlength="8" required></label>
        ${isRegister ? `<label class="field">Confirm password<input name="confirmPassword" type="password" required></label><div class="password-strength"><span id="strength-bar"></span></div><label><input type="checkbox" required> I accept terms and conditions</label>` : ""}
        <button class="primary-btn" type="submit">${isRegister ? "Create account" : "Sign in"}</button>
        <button class="ghost-btn" type="button" id="google-auth">Continue with Google</button>
        <button class="ghost-btn" type="button" id="forgot-password">Recover password</button>
        <p>${isRegister ? `Already have an account? <a href="/auth/login" data-link>Login</a>` : `No account? <a href="/auth/register" data-link>Register</a>`}</p>
        <p id="auth-status" class="badge">Ready</p>
      </form>
    </section>
  `;
}

function renderDashboard() {
  const savedDesigns = state.savedDesigns || [];
  return dashboardShell(`
    <div class="section-head"><div><p class="eyebrow">Overview</p><h2>Your studio</h2></div></div>
    <div class="stat-grid">
      <div class="dashboard-card"><h3>${savedDesigns.length}</h3><p>Saved designs</p></div>
      <div class="dashboard-card"><h3>0</h3><p>Orders placed</p></div>
      <div class="dashboard-card"><h3>${state.user?.loyaltyPoints || 0}</h3><p>Loyalty points</p></div>
    </div>
    <div class="section"><h3>Latest designs</h3><div class="dashboard-grid">${savedDesigns.slice(0, 3).map(dashboardDesign).join("") || empty("No saved designs yet.")}</div></div>
  `);
}

function renderMyDesigns() {
  const savedDesigns = state.savedDesigns || [];
  return dashboardShell(`
    <div class="section-head"><div><p class="eyebrow">My designs</p><h2>Saved creations</h2></div></div>
    <div class="filter-row"><input class="field" id="design-search" placeholder="Search designs"><button class="chip">Country</button><button class="chip">Date</button><button class="chip">Style</button></div>
    <div class="dashboard-grid">${savedDesigns.map(dashboardDesign).join("") || empty("No designs saved yet.")}</div>
  `);
}

function renderOrders() {
  return dashboardShell(`
    <div class="section-head"><div><p class="eyebrow">Orders</p><h2>Order history</h2></div></div>
    <div id="orders-list"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>
  `);
}

function renderAccount() {
  const user = state.user || { name: "Guest User", email: "" };
  const parts = user.name.split(" ");
  const firstName = escapeHtml(parts[0] || "");
  const lastName = escapeHtml(parts.slice(1).join(" ") || user.lastName || "");
  return dashboardShell(`
    <div class="section-head"><div><p class="eyebrow">Settings</p><h2>My account</h2></div></div>

    <div class="account-section">
      <h3>Personal information</h3>
      <form class="form-grid account-form" id="account-profile-form">
        <div class="account-form-row">
          <label class="field">Name<input name="firstName" value="${firstName}" required></label>
          <label class="field">Last name<input name="lastName" value="${lastName}"></label>
        </div>
        <label class="field">Email<input name="email" type="email" value="${escapeHtml(user.email || "")}" required></label>
        <div class="button-row">
          <button class="primary-btn" type="submit">Save changes</button>
          <span id="profile-status" class="badge" style="display:none"></span>
        </div>
      </form>
    </div>

    <div class="account-section">
      <h3>Change password</h3>
      <form class="form-grid account-form" id="account-password-form">
        <label class="field">Current password<input name="currentPassword" type="password" required></label>
        <label class="field">New password<input name="newPassword" type="password" minlength="8" required></label>
        <label class="field">Confirm new password<input name="confirmPassword" type="password" required></label>
        <div class="button-row">
          <button class="secondary-btn" type="submit">Change password</button>
          <span id="password-status" class="badge" style="display:none"></span>
        </div>
      </form>
    </div>

    <div class="account-section account-danger">
      <h3>Danger zone</h3>
      <p>These actions are permanent and cannot be undone.</p>
      <div class="button-row">
        <button class="danger-btn" id="delete-account-btn">Delete my account</button>
      </div>
    </div>
  `);
}

function bindAccount() {
  document.getElementById("account-profile-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("profile-status");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    status.style.display = "";
    status.textContent = "Saving...";
    try {
      const response = await fetch(`/api/users/${state.user?.id}`, {
        method: "PATCH",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ name: `${data.firstName} ${data.lastName}`.trim(), email: data.email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not update profile.");
      state.user = { ...state.user, ...result.user };
      saveLocal();
      status.textContent = "Saved.";
      toast("Profile updated.");
    } catch (err) {
      state.user = { ...state.user, name: `${data.firstName} ${data.lastName}`.trim(), email: data.email };
      saveLocal();
      status.textContent = "Saved locally.";
      toast("Profile updated locally.");
    }
  });

  document.getElementById("account-password-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("password-status");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    status.style.display = "";
    if (data.newPassword !== data.confirmPassword) {
      status.textContent = "Passwords do not match.";
      return;
    }
    status.textContent = "Changing...";
    try {
      const response = await fetch(`/api/users/${state.user?.id}/password`, {
        method: "PATCH",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ currentPassword: data.currentPassword, newPassword: data.newPassword }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not change password.");
      e.currentTarget.reset();
      status.textContent = "Password changed.";
      toast("Password changed successfully.");
    } catch (err) {
      status.textContent = err.message;
    }
  });

  document.getElementById("delete-account-btn")?.addEventListener("click", showDeleteAccountModal);
}

function showDeleteAccountModal() {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="delete-modal-backdrop">
      <div class="modal">
        <div class="modal-header">
          <h3>Delete account</h3>
          <button class="ghost-btn" id="close-modal">✕</button>
        </div>
        <div class="form-grid" style="padding:16px 0">
          <p>This action is <strong>permanent</strong>. All your designs, orders, and data will be erased and cannot be recovered.</p>
          <label class="field">Type <strong>DELETE</strong> to confirm
            <input id="delete-confirm-input" placeholder="DELETE" autocomplete="off" spellcheck="false">
          </label>
          <div class="button-row">
            <button class="danger-btn" id="confirm-delete-btn">Delete my account permanently</button>
            <button class="ghost-btn" id="cancel-delete-btn">Cancel</button>
          </div>
          <span id="delete-status" class="badge" style="display:none"></span>
        </div>
      </div>
    </div>
  `;
  const close = () => (modalRoot.innerHTML = "");
  document.getElementById("close-modal").addEventListener("click", close);
  document.getElementById("cancel-delete-btn").addEventListener("click", close);
  document.getElementById("delete-modal-backdrop").addEventListener("click", (e) => {
    if (e.target === document.getElementById("delete-modal-backdrop")) close();
  });
  document.getElementById("confirm-delete-btn").addEventListener("click", async () => {
    const input = document.getElementById("delete-confirm-input");
    const status = document.getElementById("delete-status");
    if (input.value !== "DELETE") {
      status.style.display = "";
      status.textContent = "Type DELETE in capitals to confirm.";
      input.focus();
      return;
    }
    status.style.display = "";
    status.textContent = "Deleting...";
    try {
      await fetch(`/api/users/${state.user?.id}`, { method: "DELETE", headers: authHeaders() });
    } catch (_) {}
    state.user = null;
    state.token = "";
    state.savedDesigns = [];
    state.generatedDesigns = [];
    state.cart = [];
    state.designsLoadedFor = "";
    localStorage.clear();
    modalRoot.innerHTML = "";
    toast("Account deleted.");
    navigate("/");
  });
}

function dashboardShell(content) {
  const user = state.user || { name: "Guest User", email: "guest@worldatelier.test" };
  return `
    <section class="container dashboard-layout">
      <aside class="sidebar">
        <div class="sidebar-user"><div class="avatar">${initials(user.name)}</div><strong>${escapeHtml(user.name)}</strong><span>${escapeHtml(user.email)}</span></div>
        <nav class="side-menu">
          ${[
            ["/dashboard", "Overview"],
            ["/dashboard/designs", "My designs"],
            ["/dashboard/orders", "My orders"],
            ["/dashboard/account", "Account"],
          ].map(([href, label]) => `<a href="${href}" data-link class="${currentPath() === href ? "is-active" : ""}">${label}</a>`).join("")}
          <button id="logout">Logout</button>
        </nav>
      </aside>
      <div>${content}</div>
    </section>
  `;
}

function dashboardDesign(design) {
  const img = selectedProductImageForDesign(design);
  const customization = design.designData?.customization || design.customization;
  const customBadge = customization
    ? `<p class="design-custom-info">${escapeHtml(customization.name || "")}${customization.number ? ` · #${escapeHtml(customization.number)}` : ""}</p>`
    : "";
  const dbId = escapeHtml(design.dbId || design.id);
  return `
    <article class="dashboard-card">
      <div class="dashboard-thumb">
        ${img ? sideProductMarkup(img, "front", design.name) : photorealisticShirtSvg(design)}
      </div>
      <h3>${escapeHtml(design.name)}</h3>
      <p>${escapeHtml(design.style || "custom")} · ${escapeHtml(design.countryCode)}</p>
      ${customBadge}
      <div class="button-row">
        <a class="secondary-btn" href="/editor/${design.id}" data-link>Editar</a>
        <button class="danger-btn" data-delete-design="${dbId}">Eliminar</button>
      </div>
      <span class="badge">${design.isBought ? "Comprado" : "Guardado"}</span>
    </article>
  `;
}

function renderCheckout() {
  return `
    <section class="container checkout-layout">
      <div>
        <div class="section-head"><div><p class="eyebrow">Checkout</p><h2>Review your cart</h2></div></div>
        <div class="cart-list" id="cart-list">${renderCartItems()}</div>
      </div>
      <aside class="summary-panel">
        <div class="total-row"><span>Total</span><strong id="cart-total">${money(cartTotal())}</strong></div>
        <form class="form-grid" id="checkout-form">
          <label class="field">Email<input name="email" type="email" required></label>
          <label class="field">Name<input name="name" required></label>
          <label class="field">Address<input name="line1" required></label>
          <label class="field">City<input name="city"></label>
          <label class="field">Postcode<input name="postal_code"></label>
          <button class="primary-btn" type="submit">Pay with Stripe</button>
          <p id="checkout-status" class="badge">Stripe demo mode if keys are missing</p>
        </form>
      </aside>
    </section>
  `;
}

function renderCartItems() {
  if (!state.cart.length) return empty("Your cart is empty.");
  return state.cart.map((item) => `
    <article class="cart-card">
      <div class="cart-thumb">${item.customImage ? sideProductMarkup(item.customImage, "front", item.designName) : photorealisticShirtSvg(item.designData)}</div>
      <div>
        <h3>${escapeHtml(item.designName)}</h3>
        <p>${escapeHtml(item.countryCode)} · ${escapeHtml(item.size)} · ${escapeHtml(materials[item.material]?.label || item.material)}${item.customization ? ` · ${escapeHtml(item.customization.name)} ${escapeHtml(item.customization.number)}` : ""}</p>
        <div class="cart-controls">
          <label class="field">Size<select data-cart-field="size" data-cart-id="${item.id}">${sizes.map((s) => `<option ${s === item.size ? "selected" : ""}>${s}</option>`).join("")}</select></label>
          <label class="field">Material<select data-cart-field="material" data-cart-id="${item.id}">${Object.entries(materials).map(([key, material]) => `<option value="${key}" ${key === item.material ? "selected" : ""}>${material.label}</option>`).join("")}</select></label>
          <label class="field">Qty<input data-cart-field="quantity" data-cart-id="${item.id}" type="number" min="1" max="50" value="${item.quantity}"></label>
          <button class="danger-btn" data-remove-cart="${item.id}">Remove</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderOrderConfirmation() {
  const id = currentPath().split("/").pop();
  return `<section class="container section"><p class="eyebrow">Order confirmed</p><h2>Thank you</h2><p class="lead">Your order number is <strong>${escapeHtml(id)}</strong>. A confirmation email has been sent when email is configured.</p><a class="primary-btn" href="/dashboard/orders" data-link>View order history</a></section>`;
}

function renderInfo(title, copy) {
  return `<section class="container section"><article class="info-card"><p class="eyebrow">VEXILO</p><h2>${title}</h2><p class="lead">${copy}</p></article></section>`;
}

function renderNotFound() {
  return `<section class="container section"><h2>Page not found</h2><p class="lead">This route does not exist yet.</p><a class="primary-btn" href="/" data-link>Back home</a></section>`;
}

function bindSharedEvents() {
  document.querySelector("#newsletter-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast("Subscription confirmed.");
  });
}

function bindPageEvents() {
  const path = currentPath();
  if (path === "/" || path === "/design") bindCountryCards();
  if (path === "/") bindLandingImages();
  if (path === "/design") bindDesignPage();
  if (path === "/gallery") { bindGallery(); }
  if (path.startsWith("/editor/") || path === "/customize") initPersonalizar();
  if (path.startsWith("/auth/")) bindAuth();
  if (path.startsWith("/dashboard")) bindDashboard();
  if (path === "/dashboard/orders") bindOrders();
  if (path === "/dashboard/account") bindAccount();
  if (path.startsWith("/dashboard") && state.user?.id && state.designsLoadedFor !== state.user.id) loadUserDesigns(true);
  if (path === "/checkout") bindCheckout();
  confirmStripeReturn();
  initScrollReveal();
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      const delay = parseFloat(entry.target.style.getPropertyValue("--reveal-delay") || "0") * 1000;
      setTimeout(() => entry.target.classList.remove("reveal-on-scroll"), delay + 600);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal-on-scroll").forEach((el, i) => {
    el.style.setProperty("--reveal-delay", `${i * 0.1}s`);
    observer.observe(el);
  });
}

function bindCountryCards() {
  const isHome = currentPath() === "/";
  document.querySelectorAll("[data-country]").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedCountry = countries.find((country) => country.code === card.dataset.country) || state.selectedCountry;
      if (isHome) {
        document.querySelectorAll("[data-country]").forEach((c) => {
          c.classList.toggle("is-selected", c.dataset.country === state.selectedCountry.code);
        });
        const nameEl = document.getElementById("cta-country-name");
        const btnEl = document.getElementById("cta-generate-btn");
        const flagEl = document.querySelector(".country-cta-flag");
        if (nameEl) nameEl.textContent = state.selectedCountry.name;
        if (btnEl) btnEl.textContent = "Generar camisetas para " + state.selectedCountry.name + " →";
        if (flagEl) flagEl.textContent = state.selectedCountry.flagEmoji;
        const wrap = document.getElementById("country-cta-wrap");
        if (wrap) { wrap.classList.add("is-pulsing"); setTimeout(() => wrap.classList.remove("is-pulsing"), 600); }
        toast(state.selectedCountry.name + " seleccionado.");
      } else {
        toast(state.selectedCountry.name + " selected.");
        renderApp();
      }
    });
  });
}

function bindLandingImages() {
  document.querySelectorAll("[data-carousel-shirt]").forEach((button) => {
    button.addEventListener("click", () => {
      const src = button.dataset.carouselShirt;
      if (!src || button.classList.contains("is-flip-out")) return;
      const nextSide = button.dataset.side === "front" ? "back" : "front";
      button.dataset.side = nextSide;
      button.setAttribute("aria-label", `${nextSide === "front" ? "Ver espalda" : "Ver frente"} de ${button.dataset.carouselName || "camiseta"}`);
      button.classList.add("is-flip-out");
      setTimeout(() => {
        button.innerHTML = sideProductMarkup(src, nextSide, button.dataset.carouselName || "Camiseta");
        button.classList.remove("is-flip-out");
        button.classList.add("is-flip-in");
        button.addEventListener("animationend", () => button.classList.remove("is-flip-in"), { once: true });
      }, 150);
    });
  });
  document.querySelectorAll(".carousel-jersey-img").forEach((img) => {
    const wrap = img.closest(".carousel-jersey-wrap");
    if (!wrap) return;
    const svg = wrap.querySelector(".carousel-jersey-svg");
    const skel = wrap.querySelector(".carousel-skeleton");
    const done = () => { img.classList.add("is-loaded"); if (svg) svg.style.opacity = "0"; if (skel) skel.style.display = "none"; };
    const fail = () => { if (skel) skel.style.display = "none"; };
    if (img.complete && img.naturalWidth > 0) done();
    else if (img.complete) fail();
    else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", fail, { once: true }); }
  });
}

function bindDesignPage() {
  document.querySelectorAll("[data-style], [data-occasion]").forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("is-selected"));
  });
  document.querySelector("#generate-ai-text")?.addEventListener("click", generateTextDesigns);
  document.querySelector("#generate-random-designs")?.addEventListener("click", generateRandomDesigns);
  bindDesignCardActions();
}

function bindDesignCardActions() {
  document.querySelectorAll("[data-save-design]").forEach((button) => button.addEventListener("click", () => saveGeneratedDesign(button.dataset.saveDesign)));
  document.querySelectorAll("[data-product-view]").forEach((button) => {
    button.addEventListener("click", (event) => {
      const nestedAction = event.target.closest("a, button");
      if (nestedAction && nestedAction !== button) return;
      showProductViewModal(button.dataset.productView);
    });
    button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      showProductViewModal(button.dataset.productView);
    });
  });
  bindJerseyImages();
}

function bindJerseyImages() {
  document.querySelectorAll(".jersey-ai-image").forEach((img) => {
    const wrapper = img.closest(".jersey-image-wrapper");
    if (!wrapper) return;
    const handleLoad = () => {
      const overlay = wrapper.querySelector(".jersey-skeleton-overlay");
      if (overlay) overlay.style.display = "none";
      img.classList.add("is-loaded");
    };
    const handleError = () => wrapper.classList.add("ai-failed");
    if (img.complete && img.naturalWidth > 0) {
      handleLoad();
    } else if (img.complete) {
      handleError();
    } else {
      img.addEventListener("load", handleLoad, { once: true });
      img.addEventListener("error", handleError, { once: true });
    }
  });
}

async function generateDesigns() {
  const status = document.querySelector("#generation-status");
  const results = document.querySelector("#design-results");
  const count = Number(document.querySelector("#design-count")?.value || 4);
  const styles = [...document.querySelectorAll("[data-style].is-selected")].map((item) => item.dataset.style);
  const occasion = document.querySelector("[data-occasion].is-selected")?.dataset.occasion || "special edition";
  const messages = [
    `Consulting ${state.selectedCountry.name}'s football history...`,
    "Mixing national colors...",
    "Sketching premium fabric patterns...",
    "Preparing product previews...",
  ];
  let messageIndex = 0;
  status.textContent = messages[0];
  results.innerHTML = Array.from({ length: count }, () => `<div class="skeleton"></div>`).join("");
  const timer = setInterval(() => {
    messageIndex = (messageIndex + 1) % messages.length;
    status.textContent = messages[messageIndex];
  }, 1100);

  try {
    const response = await fetch(`${API}/api/ai/designs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ country: state.selectedCountry, count, styles, occasion }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Error generating designs.");
    state.generatedDesigns = normalizeGenerated(data.designs || data, state.selectedCountry).slice(0, count);
    saveLocal();
    results.innerHTML = state.generatedDesigns.map(designCard).join("");
    status.textContent = "Concepts ready.";
    bindDesignPage();
  } catch (error) {
    state.generatedDesigns = demoDesigns(state.selectedCountry, count, styles[0], occasion);
    saveLocal();
    results.innerHTML = state.generatedDesigns.map(designCard).join("");
    status.textContent = "Demo concepts rendered.";
    bindDesignPage();
  } finally {
    clearInterval(timer);
  }
}

function normalizeGenerated(payload, country) {
  const designs = Array.isArray(payload?.designs) ? payload.designs : Array.isArray(payload) ? payload : [];
  return designs.map((design, index) => withBlankJerseyAssets({
    id: design.id || `${country.code}-${Date.now()}-${index}`,
    countryCode: country.code,
    country,
    name: design.name || design.nombre_diseno || `${country.name} Atelier ${index + 1}`,
    style: design.style || design.estilo || "modern",
    description: design.description || design.patron_descripcion || "A premium World Cup shirt with cultural depth and clean product energy.",
    colors: design.colors || {
      base: design.colores_primario || country.primaryColor,
      secondary: design.colores_secundario || country.secondaryColor,
      accent: design.colores_terciario || "#C9A84C",
      text: "#F5F0EB",
    },
    pattern: design.pattern || { type: patternAlias(design.patron_descripcion), angle: 24, stripe_width: 18, opacity: 0.62 },
    collar: design.collar || design.tipo_cuello || "round",
    sleeve_style: design.sleeve_style || "raglan",
    shield_position: design.shield_position || { x: 30, y: 17 },
    number_font: design.number_font || "athletic",
    sponsor_text: design.sponsor_text || "VEXILO",
    badge: design.badge || "WORLD CUP 2026",
    cultural_elements: design.cultural_elements || design.elementos_culturales || ["flag", "supporters"],
    inspiration: design.inspiration || design.franja_descripcion || "Inspired by national colors and stadium nights.",
    aiGenerated: true,
  }, index));
}

function patternAlias(text = "") {
  const value = String(text).toLowerCase();
  if (value.includes("vertical")) return "stripes_v";
  if (value.includes("horizontal")) return "stripes_h";
  if (value.includes("checker") || value.includes("geometric")) return "geometric";
  if (value.includes("minimal")) return "solid";
  return "diagonal";
}

function demoDesigns(country, count = 4, style = "modern", occasion = "special edition") {
  const designs = Array.from({ length: count }, (_, index) => ({
    id: `${country.code}-demo-${index}`,
    name: `${country.name} ${["Aurora", "Heritage", "Velocity", "Royal", "Mosaic", "Final", "Pulse", "Crown", "Night"][index] || "Atelier"}`,
    style: ["modern", "retro", "bold", "minimalist", "classic", "futuristic"][index % 6] || style,
    description: `A ${occasion} shirt with premium tailoring energy. National color meets modern stadium light.`,
    colors: { base: index % 2 ? country.secondaryColor : country.primaryColor, secondary: index % 2 ? country.primaryColor : country.secondaryColor, accent: "#C9A84C", text: "#F5F0EB" },
    pattern: { type: ["diagonal", "stripes_v", "stripes_h", "geometric", "solid", "abstract"][index % 6], angle: 18 + index * 18, stripe_width: 12 + index * 3, opacity: 0.46 + index * 0.05 },
    collar: ["round", "v-neck", "polo", "henley"][index % 4],
    sleeve_style: ["raglan", "set-in", "cut-and-sew"][index % 3],
    shield_position: { x: 30, y: 17 },
    number_font: "athletic",
    sponsor_text: "VEXILO",
    badge: "WORLD CUP 2026",
    cultural_elements: ["flag", "heritage", "stadium"],
    inspiration: `Inspired by ${country.name}'s football rhythm and national symbols.`,
  }));
  return normalizeGenerated({ designs }, country);
}

function defaultDesign() {
  return demoDesigns(countries[0], 1)[0];
}

function generateTextDesigns() {
  const status = document.querySelector("#generation-status");
  const results = document.querySelector("#design-results");
  if (status) status.textContent = "AI tokens unavailable.";
  if (results) {
    results.classList.add("design-results-empty");
    results.innerHTML = `
      <div class="ai-token-empty">
        <h3>AI generation is temporarily unavailable</h3>
        <p>We are out of tokens right now. Please try the random shirt generator instead.</p>
      </div>
    `;
  }
  toast("AI generation is temporarily unavailable: no tokens left.");
}

function generateRandomDesigns() {
  const status = document.querySelector("#generation-status");
  const results = document.querySelector("#design-results");
  const count = 4;
  const styles = [...document.querySelectorAll("[data-style].is-selected")].map((item) => item.dataset.style);
  const occasion = document.querySelector("[data-occasion].is-selected")?.dataset.occasion || "special edition";
  if (status) status.textContent = "Rendering random concepts...";
  if (results) results.innerHTML = Array.from({ length: count }, () => `<div class="skeleton"></div>`).join("");

  window.setTimeout(() => {
    state.generatedDesigns = demoDesigns(state.selectedCountry, count, styles[0], occasion);
    saveLocal();
    if (results) {
      results.classList.remove("design-results-empty");
      results.innerHTML = state.generatedDesigns.map(designCard).join("");
    }
    if (status) status.textContent = "Random concepts ready.";
    bindDesignCardActions();
  }, 450);
}

function normalizeSavedDesign(record) {
  const data = record?.designData || {};
  const countryCode = record?.countryCode || data.countryCode || data.country?.code || state.selectedCountry.code;
  const country = record?.country || data.country || countries.find((item) => item.code === countryCode) || state.selectedCountry;
  const normalized = {
    ...data,
    id: record?.id || data.id,
    dbId: record?.id || data.dbId,
    countryCode,
    country,
    name: record?.name || data.name || `${country.name} Custom`,
    style: record?.style || data.style || "custom",
    previewUrl: record?.previewUrl || data.previewUrl,
    isPublic: record?.isPublic ?? data.isPublic ?? false,
    isBought: record?.isBought ?? data.isBought ?? false,
    createdAt: record?.createdAt || data.createdAt,
    updatedAt: record?.updatedAt || data.updatedAt,
    sourceId: data.sourceId || data.id || record?.id,
    description: data.description || "A saved shirt concept from your studio.",
    inspiration: data.inspiration || "Saved from your VEXILO workflow.",
    aiGenerated: record?.aiGenerated ?? data.aiGenerated ?? true,
  };
  if (normalized.blankProduct || normalized.productImages?.length) return normalized;
  return withLocalProductAssets(normalized);
}

async function loadUserDesigns(shouldRender = false) {
  if (!state.user?.id) return;
  try {
    const response = await fetch(`/api/designs?userId=${encodeURIComponent(state.user.id)}&limit=100`, {
      headers: authHeaders(),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Could not load designs.");
    state.savedDesigns = (data.data || []).map(normalizeSavedDesign);
    state.designsLoadedFor = state.user.id;
    saveLocal();
    if (shouldRender) renderApp();
  } catch (error) {
    toast(error.message || "Could not load saved designs.");
  }
}

function findDesign(id) {
  return state.savedDesigns.find((design) => design.id === id || design.dbId === id)
    || state.generatedDesigns.find((design) => design.id === id || design.dbId === id)
    || JSON.parse(localStorage.getItem(`wa_design_${id}`) || "null");
}

async function saveGeneratedDesign(id) {
  if (!state.user) {
    toast("Please login to save designs.");
    navigate("/auth/login");
    return;
  }
  if (!state.token) {
    toast("Please login again to save designs.");
    navigate("/auth/login");
    return;
  }
  const design = findDesign(id);
  if (!design) return;
  if (design.dbId || state.savedDesigns.some((item) => item.dbId === design.id || item.id === design.id || item.sourceId === design.id)) {
    toast("Design already saved.");
    return;
  }
  try {
    const response = await fetch("/api/designs", {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        countryCode: design.countryCode,
        designData: { ...design, sourceId: design.id },
        previewUrl: design.mainImage || design.previewUrl,
        name: design.name,
        style: design.style,
        aiGenerated: design.aiGenerated ?? true,
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Could not save design.");
    const savedDesign = normalizeSavedDesign(data.data);
    state.savedDesigns = [savedDesign, ...state.savedDesigns.filter((item) => item.id !== savedDesign.id)];
    localStorage.setItem(`wa_design_${savedDesign.id}`, JSON.stringify(savedDesign));
    saveLocal();
    toast("Design saved to your profile.");
  } catch (error) {
    localStorage.setItem(`wa_design_${id}`, JSON.stringify(design));
    toast(error.message || "Design saved locally.");
  }
}

function showProductViewModal(id) {
  const design = findDesign(id);
  const src = selectedProductImageForDesign(design);
  if (!design || !src) return;
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal product-view-modal">
        <div class="modal-header">
          <h3>${escapeHtml(design.name)}</h3>
          <button class="ghost-btn" type="button" id="close-modal">Close</button>
        </div>
        <div class="modal-body product-view-body">
          ${splitProductMarkup(src, design.name)}
          <div class="button-row product-view-actions">
            <button class="primary-btn" type="button" id="product-add-cart">Add to cart</button>
            <button class="secondary-btn" type="button" id="product-save-design">Save design</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById("close-modal")?.addEventListener("click", () => (modalRoot.innerHTML = ""));
  document.getElementById("product-add-cart")?.addEventListener("click", () => addDesignToCart(design, src));
  document.getElementById("product-save-design")?.addEventListener("click", () => saveGeneratedDesign(design.id));
}

function addDesignToCart(design, src) {
  const material = "POLYESTER";
  state.cart.push({
    id: `design-${Date.now()}`,
    designName: design.name,
    countryCode: design.countryCode || design.country?.code || state.selectedCountry.code,
    size: "M",
    material,
    quantity: 1,
    unitPrice: materials[material].price,
    customImage: src,
    designData: design,
  });
  saveLocal();
  document.querySelectorAll(".cart-count").forEach((node) => (node.textContent = cartCount()));
  toast("Shirt added to cart.");
}

function photorealisticShirtSvg(design) {
  const d = design || defaultDesign();
  const colors = d.colors || defaultDesign().colors;
  const pattern = d.pattern || defaultDesign().pattern;
  return `
    <svg viewBox="0 0 720 820" role="img" aria-label="${escapeHtml(d.name)} shirt" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="fabric-${d.id}" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="6" result="noise"/>
          <feColorMatrix in="noise" type="matrix" values="0.18 0 0 0 0 0 0.18 0 0 0 0 0 0.18 0 0 0 0 0 .24 0" result="cloth"/>
          <feDisplacementMap in="SourceGraphic" in2="cloth" scale="5" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <clipPath id="clip-${d.id}"><path d="M236 90 C260 56 308 42 360 42 C412 42 460 56 484 90 L622 160 L562 316 L524 766 L196 766 L158 316 L98 160 Z"/></clipPath>
        <radialGradient id="shadow-${d.id}" cx="50%" cy="52%" r="62%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".48"/></radialGradient>
        <linearGradient id="body-${d.id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${colors.secondary}"/><stop offset=".24" stop-color="${colors.base}"/><stop offset="1" stop-color="${colors.base}"/></linearGradient>
        <linearGradient id="light-${d.id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>
      <g filter="url(#fabric-${d.id})" clip-path="url(#clip-${d.id})">
        <path d="M236 90 C260 56 308 42 360 42 C412 42 460 56 484 90 L622 160 L562 316 L524 766 L196 766 L158 316 L98 160 Z" fill="url(#body-${d.id})"/>
        <path d="M98 160 L236 90 L204 334 L158 316 Z M484 90 L622 160 L562 316 L516 334 Z" fill="${colors.secondary}" opacity=".9"/>
        ${shirtPatternSvg(pattern, colors)}
        <path d="M96 110 C230 198 490 190 625 106 L625 790 L96 790 Z" fill="url(#light-${d.id})" opacity=".62" transform="rotate(8 360 410)"/>
        <path d="M0 0 H720 V820 H0 Z" fill="url(#shadow-${d.id})"/>
      </g>
      <path d="M236 90 C260 56 308 42 360 42 C412 42 460 56 484 90 L622 160 L562 316 L524 766 L196 766 L158 316 L98 160 Z" fill="none" stroke="#f5f0eb" stroke-opacity=".24" stroke-width="3"/>
      <path d="M286 78 C318 124 402 124 434 78" fill="none" stroke="${colors.accent}" stroke-width="18" stroke-linecap="round"/>
      <path d="M220 120 C250 186 470 186 500 120 M196 740 H524 M158 316 C216 356 504 356 562 316" fill="none" stroke="#f5f0eb" stroke-opacity=".2" stroke-width="2" stroke-dasharray="7 8"/>
      <g opacity=".38" fill="none" stroke="#fff" stroke-width="5">
        <path d="M250 250 C330 230 390 240 464 265"/><path d="M230 430 C315 400 420 410 498 448"/><path d="M226 585 C322 556 420 566 506 604"/>
      </g>
      <ellipse cx="250" cy="168" rx="86" ry="36" fill="#fff" opacity=".13" transform="rotate(-18 250 168)"/>
      <g>
        <path d="M${d.shield_position?.x * 6 || 180} ${d.shield_position?.y * 6 || 102} L${(d.shield_position?.x || 30) * 6 + 38} ${(d.shield_position?.y || 17) * 6 + 14} L${(d.shield_position?.x || 30) * 6 + 28} ${(d.shield_position?.y || 17) * 6 + 66} L${(d.shield_position?.x || 30) * 6 + 4} ${(d.shield_position?.y || 17) * 6 + 66} Z" fill="${colors.accent}" stroke="#f5f0eb" stroke-width="3"/>
        <text x="${(d.shield_position?.x || 30) * 6 + 20}" y="${(d.shield_position?.y || 17) * 6 + 44}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="16" fill="#080808" font-weight="900">${d.countryCode || "WA"}</text>
      </g>
      <text x="360" y="340" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-size="42" font-weight="800" fill="${colors.text}" letter-spacing="4">${escapeHtml(d.sponsor_text || "VEXILO")}</text>
      <text x="360" y="640" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="900" fill="#080808">${escapeHtml(d.badge || "WORLD CUP 2026")}</text>
    </svg>
  `;
}

function shirtPatternSvg(pattern, colors) {
  const opacity = pattern.opacity ?? 0.55;
  if (pattern.type === "solid") return "";
  if (pattern.type === "stripes_v") return `<path d="M240 80 V770 M330 60 V770 M420 60 V770 M510 90 V760" stroke="${colors.accent}" stroke-width="${pattern.stripe_width}" opacity="${opacity}"/>`;
  if (pattern.type === "stripes_h") return `<path d="M150 220 H570 M140 330 H580 M150 440 H570 M170 550 H550" stroke="${colors.accent}" stroke-width="${pattern.stripe_width}" opacity="${opacity}"/>`;
  if (pattern.type === "geometric") return Array.from({ length: 52 }, (_, i) => `<rect x="${140 + (i % 8) * 62}" y="${120 + Math.floor(i / 8) * 82}" width="42" height="42" fill="${i % 2 ? colors.secondary : colors.accent}" opacity="${opacity * 0.72}"/>`).join("");
  if (pattern.type === "abstract" || pattern.type === "tribal") return `<path d="M150 650 C260 480 190 310 330 190 C430 105 520 190 585 95" stroke="${colors.accent}" stroke-width="54" fill="none" opacity="${opacity}" stroke-linecap="round"/>`;
  return `<path d="M150 690 L580 120" stroke="${colors.accent}" stroke-width="86" opacity="${opacity}"/><path d="M228 720 L610 210" stroke="${colors.secondary}" stroke-width="30" opacity="${opacity * 0.7}"/>`;
}

function initPersonalizar() {
  bindCustomizer();
}

function bindCustomizer() {
  const root = document.querySelector("[data-customizer]");
  if (!root) return;
  const frame = document.getElementById("custom-shirt-frame");
  const countrySelect = document.getElementById("custom-country");
  const grid = document.getElementById("blank-shirt-grid");
  const nameInput = document.getElementById("custom-name");
  const numberInput = document.getElementById("custom-number");
  const fontInput = document.getElementById("custom-font");
  const colorInput = document.getElementById("custom-color");
  const nameXInput = document.getElementById("custom-name-x");
  const nameYInput = document.getElementById("custom-name-y");
  const nameSizeInput = document.getElementById("custom-name-size");
  const numberXInput = document.getElementById("custom-number-x");
  const numberYInput = document.getElementById("custom-number-y");
  const numberSizeInput = document.getElementById("custom-number-size");

  const renderFrame = () => {
    const src = frame.dataset.src;
    const side = frame.dataset.side || "front";
    const label = frame.dataset.label || "Camiseta";
    frame.innerHTML = `
      ${sideProductMarkup(src, side, label)}
      <div class="custom-print-zone">
        <div class="custom-print custom-print--back">
          <span class="custom-player-name">${escapeHtml((nameInput.value || "").toUpperCase())}</span>
          <strong class="custom-player-number">${escapeHtml(numberInput.value || "")}</strong>
        </div>
      </div>
    `;
    frame.classList.toggle("is-back", side === "back");
    frame.style.setProperty("--custom-font", `"${fontInput.value}", sans-serif`);
    frame.style.setProperty("--custom-color", colorInput.value);
    frame.style.setProperty("--custom-name-x", `${nameXInput.value}%`);
    frame.style.setProperty("--custom-name-y", `${nameYInput.value}%`);
    frame.style.setProperty("--custom-name-size", `${nameSizeInput.value}px`);
    frame.style.setProperty("--custom-number-x", `${numberXInput.value}%`);
    frame.style.setProperty("--custom-number-y", `${numberYInput.value}%`);
    frame.style.setProperty("--custom-number-size", `${numberSizeInput.value}px`);
  };

  const renderBlankGrid = (code) => {
    const jerseys = blankJerseyImagesFor(code);
    grid.innerHTML = jerseys.map((jersey, index) => `
      <button class="blank-shirt-option ${index === 0 ? "is-active" : ""}" type="button" data-blank-src="${jersey.src}" data-blank-label="${escapeHtml(jersey.label)}">
        ${sideProductMarkup(jersey.src, "front", jersey.label)}
        <span>${escapeHtml(jersey.label)}</span>
      </button>
    `).join("");
    frame.dataset.src = jerseys[0]?.src || "";
    frame.dataset.label = jerseys[0]?.label || "Camiseta";
    bindBlankOptions();
    renderFrame();
  };

  const customDesignData = () => {
    const country = countries.find((item) => item.code === countrySelect.value) || state.selectedCountry;
    const size = document.getElementById("custom-size")?.value || "M";
    const material = document.getElementById("custom-material")?.value || "POLYESTER";
    const customization = {
      name: (nameInput.value || "").toUpperCase(),
      number: numberInput.value || "",
      font: fontInput.value,
      color: colorInput.value,
      namePosition: { x: Number(nameXInput.value), y: Number(nameYInput.value), size: Number(nameSizeInput.value) },
      numberPosition: { x: Number(numberXInput.value), y: Number(numberYInput.value), size: Number(numberSizeInput.value) },
      size,
      material,
      baseJerseySrc: frame.dataset.src,
      baseJerseyLabel: frame.dataset.label || "Base personalizada",
    };
    return {
      id: `custom-edit-${Date.now()}`,
      countryCode: country.code,
      country,
      name: `${country.name} ${customization.name || "Custom"} #${customization.number || ""}`.trim(),
      style: "customized",
      description: "A personalized shirt edited in the VEXILO customizer.",
      inspiration: "Saved from the shirt editor.",
      productImages: [{ src: frame.dataset.src, label: customization.baseJerseyLabel }],
      mainImage: frame.dataset.src,
      assetProduct: true,
      blankProduct: true,
      customization,
      aiGenerated: false,
    };
  };

  const bindBlankOptions = () => {
    grid.querySelectorAll("[data-blank-src]").forEach((button) => {
      button.addEventListener("click", () => {
        grid.querySelectorAll("[data-blank-src]").forEach((item) => item.classList.remove("is-active"));
        button.classList.add("is-active");
        frame.dataset.src = button.dataset.blankSrc;
        frame.dataset.label = button.dataset.blankLabel;
        renderFrame();
      });
    });
  };

  document.querySelectorAll("[data-custom-view]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-custom-view]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      frame.dataset.side = button.dataset.customView;
      renderFrame();
    });
  });

  countrySelect?.addEventListener("change", () => {
    state.selectedCountry = countries.find((country) => country.code === countrySelect.value) || state.selectedCountry;
    renderBlankGrid(countrySelect.value);
  });
  [nameInput, numberInput, fontInput, colorInput, nameXInput, nameYInput, nameSizeInput, numberXInput, numberYInput, numberSizeInput].forEach((input) => input?.addEventListener("input", renderFrame));
  document.getElementById("custom-save-design")?.addEventListener("click", async () => {
    if (!state.user || !state.token) {
      toast("Please login to save designs.");
      navigate("/auth/login");
      return;
    }
    const design = customDesignData();
    try {
      const response = await fetch("/api/designs", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          countryCode: design.countryCode,
          designData: design,
          previewUrl: design.mainImage,
          name: design.name,
          style: design.style,
          aiGenerated: false,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not save design.");
      const savedDesign = normalizeSavedDesign(data.data);
      state.savedDesigns = [savedDesign, ...state.savedDesigns.filter((item) => item.id !== savedDesign.id)];
      localStorage.setItem(`wa_design_${savedDesign.id}`, JSON.stringify(savedDesign));
      saveLocal();
      toast("Diseño guardado en tu perfil.");
    } catch (error) {
      toast(error.message || "No se pudo guardar el diseño.");
    }
  });
  document.getElementById("custom-add-cart")?.addEventListener("click", () => {
    const material = document.getElementById("custom-material").value;
    const country = countries.find((item) => item.code === countrySelect.value) || state.selectedCountry;
    state.cart.push({
      id: `custom-${Date.now()}`,
      designName: `${country.name} ${nameInput.value || "Custom"} #${numberInput.value || ""}`,
      countryCode: country.code,
      size: document.getElementById("custom-size").value,
      material,
      quantity: 1,
      unitPrice: materials[material].price,
      customImage: frame.dataset.src,
      customization: {
        name: (nameInput.value || "").toUpperCase(),
        number: numberInput.value || "",
        font: fontInput.value,
        color: colorInput.value,
        namePosition: { x: Number(nameXInput.value), y: Number(nameYInput.value), size: Number(nameSizeInput.value) },
        numberPosition: { x: Number(numberXInput.value), y: Number(numberYInput.value), size: Number(numberSizeInput.value) },
      },
      designData: demoDesigns(country, 1)[0],
    });
    saveLocal();
    toast("Camiseta personalizada añadida al carrito.");
    renderApp();
  });

  bindBlankOptions();
  renderFrame();
}




async function bindOrders() {
  const listEl = document.getElementById("orders-list");
  if (!listEl) return;
  if (!state.user?.id) {
    listEl.innerHTML = empty("Please login to view your orders.");
    return;
  }
  try {
    const response = await fetch("/api/orders", { headers: authHeaders() });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Could not load orders.");
    const orders = data.data || [];
    listEl.innerHTML = orders.length ? orders.map(orderCard).join("") : empty("No orders yet. Orders will appear here after checkout.");
  } catch (err) {
    listEl.innerHTML = empty(err.message || "Could not load orders.");
  }
}

function orderCard(order) {
  const statusLabel = {
    PROCESSING: "Procesando", IN_PRODUCTION: "En producción",
    SHIPPED: "Enviado", DELIVERED: "Entregado",
    CANCELLED: "Cancelado", REFUNDED: "Reembolsado",
  };
  const date = new Date(order.createdAt).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
  const itemRows = (order.items || []).map((item) => `
    <div class="order-item-row">
      <span class="order-item-name">${escapeHtml(item.design?.name || "Camiseta")}</span>
      <span class="order-item-meta">${escapeHtml(item.size)} · ${escapeHtml(item.material)} · x${item.quantity}</span>
      <span class="order-item-price">${money(item.total)}</span>
    </div>
  `).join("");
  return `
    <article class="dashboard-card order-card">
      <div class="order-card-header">
        <strong class="order-number">${escapeHtml(order.orderNumber)}</strong>
        <span class="badge">${statusLabel[order.status] || order.status}</span>
        <span class="order-date">${date}</span>
      </div>
      <div class="order-items-list">${itemRows || empty("Sin artículos")}</div>
      <div class="order-card-footer">
        <span>Subtotal: ${money(order.subtotal)} · Envío: ${money(order.shipping)}</span>
        <strong>Total: ${money(order.total)}</strong>
        ${order.trackingNumber ? `<a href="${escapeHtml(order.trackingUrl || "#")}" target="_blank" rel="noopener" class="ghost-btn">Seguir envío</a>` : ""}
      </div>
    </article>
  `;
}

function bindAuth() {
  const form = document.querySelector("#auth-form");
  document.querySelector("#google-auth")?.addEventListener("click", () => (window.location.href = "/api/auth/google"));
  document.querySelector("#forgot-password")?.addEventListener("click", () => showPasswordReset());
  form?.addEventListener("input", updateStrength);
  form?.addEventListener("submit", submitAuth);
}

function updateStrength() {
  const input = document.querySelector("input[name='password']");
  const bar = document.querySelector("#strength-bar");
  if (!input || !bar) return;
  const value = input.value;
  const score = Math.min(100, (value.length * 9) + (/[A-Z]/.test(value) ? 20 : 0) + (/\d/.test(value) ? 20 : 0) + (/[^A-Za-z0-9]/.test(value) ? 20 : 0));
  bar.style.setProperty("--strength", `${score}%`);
}

async function submitAuth(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#auth-status");
  const mode = form.dataset.mode;
  const payload = Object.fromEntries(new FormData(form).entries());
  if (mode === "register" && payload.password !== payload.confirmPassword) {
    status.textContent = "Passwords do not match.";
    return;
  }
  status.textContent = "Working...";
  try {
    const response = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Authentication failed.");
    state.user = data.user;
    state.token = data.token;
    saveLocal();
    await loadUserDesigns(false);
    toast(mode === "register" ? "Account created." : "Logged in.");
    navigate("/dashboard");
  } catch (error) {
    status.textContent = error.message;
  }
}

function showPasswordReset() {
  modalRoot.innerHTML = `<div class="modal-backdrop"><form class="modal form-grid" id="reset-form"><h2>Password recovery</h2><label class="field">Email<input name="email" type="email" required></label><label class="field">Token<input name="token" placeholder="Paste token"></label><label class="field">New password<input name="password" type="password"></label><button class="primary-btn">Send / reset</button><button class="ghost-btn" type="button" id="close-modal">Close</button><p class="badge" id="reset-status">Tokens expire after 15 minutes.</p></form></div>`;
  document.querySelector("#close-modal").addEventListener("click", () => (modalRoot.innerHTML = ""));
  document.querySelector("#reset-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    document.querySelector("#reset-status").textContent = "Recovery endpoint ready.";
  });
}

function bindDashboard() {
  document.querySelector("#logout")?.addEventListener("click", () => {
    state.user = null;
    state.token = "";
    state.savedDesigns = [];
    state.designsLoadedFor = "";
    localStorage.removeItem("wa_user");
    localStorage.removeItem("wa_token");
    localStorage.removeItem("wa_saved_designs");
    toast("Logged out.");
    navigate("/");
  });

  document.querySelectorAll("[data-delete-design]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.deleteDesign;
      if (!confirm("¿Eliminar este diseño? Esta acción no se puede deshacer.")) return;
      btn.disabled = true;
      btn.textContent = "Eliminando...";
      try {
        const response = await fetch(`/api/designs/${id}`, { method: "DELETE", headers: authHeaders() });
        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data.message || "No se pudo eliminar el diseño.");
        }
        state.savedDesigns = state.savedDesigns.filter((d) => d.dbId !== id && d.id !== id);
        saveLocal();
        toast("Diseño eliminado.");
        renderApp();
      } catch (err) {
        toast(err.message || "No se pudo eliminar el diseño.");
        btn.disabled = false;
        btn.textContent = "Eliminar";
      }
    });
  });
}

function bindCheckout() {
  document.querySelector("#cart-list")?.addEventListener("input", (event) => {
    const id = event.target.dataset.cartId;
    const field = event.target.dataset.cartField;
    if (!id || !field) return;
    state.cart = state.cart.map((item) => {
      if (item.id !== id) return item;
      const next = { ...item, [field]: event.target.value };
      if (field === "quantity") next.quantity = Math.max(1, Math.min(50, Number(event.target.value || 1)));
      if (field === "material") next.unitPrice = materials[event.target.value].price;
      return next;
    });
    saveLocal();
    renderApp();
  });
  document.querySelector("#cart-list")?.addEventListener("click", (event) => {
    const id = event.target.dataset.removeCart;
    if (!id) return;
    state.cart = state.cart.filter((item) => item.id !== id);
    saveLocal();
    renderApp();
  });
  document.querySelector("#checkout-form")?.addEventListener("submit", startCheckout);
}

async function startCheckout(event) {
  event.preventDefault();
  const status = document.querySelector("#checkout-status");
  if (!state.cart.length) {
    status.textContent = "Cart is empty.";
    return;
  }
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  status.textContent = "Preparing checkout...";
  try {
    const response = await fetch("/api/checkout/create-session", {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        customer: { email: values.email, name: values.name },
        shippingAddress: values,
        cart: state.cart.map((item) => ({ ...item, unitPrice: item.unitPrice })),
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Checkout failed.");
    if (data.mode === "demo") {
      state.cart = [];
      if (state.user && data.pointsEarned) {
        state.user = { ...state.user, loyaltyPoints: (state.user.loyaltyPoints || 0) + data.pointsEarned };
      }
      saveLocal();
      if (data.pointsEarned) toast(`¡Has ganado ${data.pointsEarned} puntos de lealtad!`);
      navigate(`/order-confirmation/${data.order.orderNumber || data.order.id}`);
      return;
    }
    if (window.Stripe && data.publishableKey) {
      const stripe = window.Stripe(data.publishableKey);
      await stripe.redirectToCheckout({ sessionId: data.sessionId });
    } else if (data.url) {
      window.location.href = data.url;
    }
  } catch (error) {
    status.textContent = error.message;
  }
}

async function confirmStripeReturn() {
  const params = new URLSearchParams(location.search);
  if (params.get("checkout") !== "success") return;
  const response = await fetch("/api/checkout/confirm", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId: params.get("session_id"), orderId: params.get("order_id") }),
  });
  const data = await response.json().catch(() => ({}));
  if (response.ok) {
    state.cart = [];
    if (state.user && data.pointsEarned) {
      state.user = { ...state.user, loyaltyPoints: (state.user.loyaltyPoints || 0) + data.pointsEarned };
    }
    saveLocal();
    if (data.pointsEarned) toast(`¡Has ganado ${data.pointsEarned} puntos de lealtad!`);
    history.replaceState({}, "", `/order-confirmation/${data.order.orderNumber || data.order.id}`);
    renderApp();
  }
}

function empty(message) {
  return `<div class="panel" style="padding:20px"><p>${message}</p></div>`;
}

function initials(name = "WA") {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
}

function cartTotal() {
  return state.cart.reduce((sum, item) => sum + Number(item.unitPrice || 0) * Number(item.quantity || 1), 0);
}

function money(value) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" }).format(value);
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  const bigint = Number.parseInt(value, 16);
  return `${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}`;
}

renderApp();
