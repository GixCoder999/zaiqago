/* ------------------------------------------------------------------
   Hash router
------------------------------------------------------------------- */
function R() {
  closeMenu();

  const raw = location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  const parts = raw ? raw.split("/") : [""];
  const key = parts[0];

  if (!key) {
    document.title = "ZaiqaGo — Dhoondo, Khao, Kamao";
    landing();
    return;
  }

  if (key === "c" || key === "r") {
    const mode = parts[1] === "register" ? "register" : "login";
    document.title = `${key === "c" ? "Customer" : "Restaurant"} ${mode} · ZaiqaGo`;
    authPage(key, mode);
    return;
  }

  if (key === "home") {
    document.title = "Discover restaurants · ZaiqaGo";
    home();
    return;
  }

  if (key === "rest") {
    const restaurant = getRestaurant(parts[1]);
    document.title = restaurant ? `${restaurant.name} · ZaiqaGo` : "Restaurant · ZaiqaGo";
    rest(parts[1], parts[2] === "scan");
    return;
  }

  if (key === "wallet") {
    document.title = "My coins · ZaiqaGo";
    wallet();
    return;
  }

  if (key === "profile") {
    document.title = "Profile · ZaiqaGo";
    profile();
    return;
  }

  if (key === "support") {
    document.title = "Support · ZaiqaGo";
    support();
    return;
  }

  if (key === "dash") {
    document.title = "Restaurant dashboard · ZaiqaGo";
    dash();
    return;
  }

  if (key === "page") {
    // A stray #page deep link should recover to a real screen, never a blank app.
    location.replace(me() ? "#/home" : mr() ? "#/dash" : "#/");
    return;
  }

  document.title = "ZaiqaGo — Dhoondo, Khao, Kamao";
  landing();
}

window.addEventListener("hashchange", R);
R();
