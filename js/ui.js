/* ------------------------------------------------------------------
   Shared UI shell, icons, navigation, toast and reveal animations
------------------------------------------------------------------- */
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  utensils: '<path d="M6 3v7M4 3v4a2 2 0 0 0 4 0V3M6 10v11"/><path d="M16 3c-2 2-2 5-2 7h4c0-2 0-5-2-7ZM16 10v11"/>',
  tag: '<path d="m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
  gift: '<path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7Z"/><path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z"/>',
  sparkles: '<path d="m12 3 1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9h6M12 7v10M9.5 14h5"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/>',
  support: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="m5.7 5.7 3.7 3.7M14.6 14.6l3.7 3.7M18.3 5.7l-3.7 3.7M9.4 14.6l-3.7 3.7"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z"/>',
  camera: '<path d="M4 7h3l2-3h6l2 3h3v13H4V7Z"/><circle cx="12" cy="13" r="4"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  ticket: '<path d="M3 9a2 2 0 0 0 0 6v3h18v-3a2 2 0 0 1 0-6V6H3v3Z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.9-3M4 5v5h5"/><path d="M4 13a8 8 0 0 0 14.9 3M20 19v-5h-5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
};

function icon(name, className = "") {
  const path = ICONS[name] || ICONS.sparkles;
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}

function navMarkup(active) {
  const user = me();
  const restaurant = mr();

  if (user) {
    return `
      <a class="nav-link ${active === "home" ? "is-active" : ""}" href="#/home" ${active === "home" ? 'aria-current="page"' : ""}>
        ${icon("home")}<span>Home</span>
      </a>
      <a class="nav-link nav-coins ${active === "wallet" ? "is-active" : ""}" href="#/wallet" aria-label="Wallet, ${user.coins} coins" ${active === "wallet" ? 'aria-current="page"' : ""}>
        ${icon("coin")}<span>${user.coins}</span>
      </a>
      <a class="nav-link ${active === "support" ? "is-active" : ""}" href="#/support" ${active === "support" ? 'aria-current="page"' : ""}>
        ${icon("support")}<span>Support</span>
      </a>
      <a class="nav-link ${active === "profile" ? "is-active" : ""}" href="#/profile" ${active === "profile" ? 'aria-current="page"' : ""}>
        ${icon("user")}<span>Profile</span>
      </a>
      <button class="nav-link nav-logout" type="button" onclick="out()">
        ${icon("logout")}<span>Logout</span>
      </button>`;
  }

  if (restaurant) {
    return `
      <a class="nav-link ${active === "dash" ? "is-active" : ""}" href="#/dash" ${active === "dash" ? 'aria-current="page"' : ""}>
        ${icon("home")}<span>Dashboard</span>
      </a>
      <button class="nav-link nav-logout" type="button" onclick="out()">
        ${icon("logout")}<span>Logout</span>
      </button>`;
  }

  return `
    <a class="nav-link" href="#/c/login">Customer login</a>
    <a class="nav-link" href="#/r/login">Restaurant login</a>
    <a class="btn btn--sm nav-cta" href="#/c/register">Sign up</a>`;
}

function shell(content, active = "", options = {}) {
  const user = me();
  const restaurant = mr();
  const brandHref = user ? "#/home" : restaurant ? "#/dash" : "#/";
  const app = document.getElementById("app");

  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }

  app.innerHTML = `
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="${brandHref}" aria-label="ZaiqaGo home">
          ${LOGO}<span>Zaiqa<b>Go</b></span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav" onclick="toggleMenu()">
          <span class="menu-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>
        <nav class="site-nav" id="site-nav" aria-label="Main navigation">
          ${navMarkup(active)}
        </nav>
      </div>
    </header>
    <main class="wrap page page-enter" id="page" tabindex="-1">${content}</main>
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div class="footer-brand">
          ${LOGO}
          <span>Dhoondo, khao, kamao.</span>
        </div>
        <p class="footer-meta">© ${new Date().getFullYear()} ZaiqaGo · Made for Lahore's food lovers.</p>
      </div>
    </footer>`;

  closeMenu();

  if (options.scroll !== false) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  initReveal();
}

function toggleMenu(force) {
  const nav = document.getElementById("site-nav");
  const button = document.querySelector(".menu-toggle");
  if (!nav || !button) return;

  const shouldOpen =
    typeof force === "boolean" ? force : !nav.classList.contains("is-open");

  nav.classList.toggle("is-open", shouldOpen);
  button.setAttribute("aria-expanded", String(shouldOpen));
  button.setAttribute("aria-label", shouldOpen ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", shouldOpen);
}

function closeMenu() {
  const nav = document.getElementById("site-nav");
  const button = document.querySelector(".menu-toggle");
  if (!nav || !button) return;
  nav.classList.remove("is-open");
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
}

function go(path) {
  const next = "#" + (String(path).startsWith("/") ? path : "/" + path);
  closeMenu();
  if (location.hash === next) {
    R();
  } else {
    location.hash = next;
  }
}

function out() {
  S.sess = null;
  save();
  toast("You're logged out. See you soon!");
  go("/");
}

let toastHideTimer = null;
let toastRemoveTimer = null;

function toast(message) {
  const host = document.getElementById("toast");
  if (!host) return;

  clearTimeout(toastHideTimer);
  clearTimeout(toastRemoveTimer);
  host.innerHTML = "";

  const element = document.createElement("div");
  element.className = "toast";
  element.setAttribute("role", "status");
  element.textContent = message;
  host.appendChild(element);

  requestAnimationFrame(() => element.classList.add("is-visible"));

  toastHideTimer = setTimeout(() => {
    element.classList.remove("is-visible");
    element.classList.add("is-leaving");
    toastRemoveTimer = setTimeout(() => element.remove(), 300);
  }, 2800);
}

let revealObserver = null;

function initReveal() {
  const elements = document.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (!elements.length) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );
  }

  elements.forEach((element) => revealObserver.observe(element));
}

document.addEventListener("click", (event) => {
  const nav = document.getElementById("site-nav");
  if (!nav || !nav.classList.contains("is-open")) return;

  if (event.target.closest(".site-nav a")) {
    closeMenu();
    return;
  }

  if (!event.target.closest(".site-header")) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeMenu();
});

document.querySelector(".skip-link")?.addEventListener("click", (event) => {
  const page = document.getElementById("page");
  if (!page) return;

  event.preventDefault();
  page.focus({ preventScroll: true });
  page.scrollIntoView({ block: "start" });
});
