function authPage(role, mode) {
  const isCustomer = role === "c";
  const isLogin = mode === "login";
  const otherRole = isCustomer ? "r" : "c";

  const copy = (() => {
    if (isCustomer && isLogin) {
      return {
        eyebrow: "Welcome back",
        title: "Good taste looks good on you.",
        text: "Sign in to pick up your coins, vouchers and the places still on your list.",
        perks: ["Coins waiting in your wallet", "Deals picked for your mood", "Reviews from real Lahore diners"],
      };
    }
    if (isCustomer) {
      return {
        eyebrow: "Join the club",
        title: "Your table is waiting.",
        text: "Create a free account and start earning coins from your very first meal.",
        perks: ["100 bonus coins on sign-up", "Exclusive dine-in offers", "Rewards after every visit"],
      };
    }
    if (isLogin) {
      return {
        eyebrow: "Partner area",
        title: "Your diners are already here.",
        text: "Keep offers fresh, track visits and see what guests are saying.",
        perks: ["A live restaurant dashboard", "A printable QR for every table", "Reviews and visit insights"],
      };
    }
    return {
      eyebrow: "Partner with us",
      title: "Put your restaurant on the map.",
      text: "Join Lahore's dining rewards club and turn first-time guests into regulars.",
      perks: ["Free restaurant listing", "Reach nearby diners", "Simple QR visit tracking"],
    };
  })();

  const loginFields = `
    <label class="field">
      <span>Email address</span>
      <input name="email" type="email" autocomplete="username" placeholder="${isCustomer ? "you@example.com" : "restaurant@example.com"}" required>
    </label>
    <label class="field">
      <span>Password</span>
      <input name="pw" type="password" autocomplete="current-password" placeholder="Enter your password" required>
    </label>`;

  const customerFields = `
    <label class="field">
      <span>Full name</span>
      <input name="name" autocomplete="name" placeholder="e.g. Eman Fatima" required>
    </label>
    <div class="form-grid form-grid--two">
      <label class="field">
        <span>Email address</span>
        <input name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
      </label>
      <label class="field">
        <span>Phone number</span>
        <input name="phone" type="tel" autocomplete="tel" placeholder="0300-1234567" required>
      </label>
    </div>
    <div class="form-grid form-grid--two">
      <label class="field">
        <span>City</span>
        <input name="city" autocomplete="address-level2" value="Lahore">
      </label>
      <label class="field">
        <span>Password</span>
        <input name="pw" type="password" autocomplete="new-password" minlength="4" placeholder="At least 4 characters" required>
      </label>
    </div>`;

  const restaurantFields = `
    <label class="field">
      <span>Restaurant name</span>
      <input name="name" autocomplete="organization" placeholder="e.g. The Food Loft" required>
    </label>
    <div class="form-grid form-grid--two">
      <label class="field">
        <span>Owner name</span>
        <input name="owner" autocomplete="name" placeholder="Owner's full name" required>
      </label>
      <label class="field">
        <span>Phone number</span>
        <input name="phone" type="tel" autocomplete="tel" placeholder="042-3500000" required>
      </label>
    </div>
    <div class="form-grid form-grid--two">
      <label class="field">
        <span>Email address</span>
        <input name="email" type="email" autocomplete="email" placeholder="restaurant@example.com" required>
      </label>
      <label class="field">
        <span>Password</span>
        <input name="pw" type="password" autocomplete="new-password" minlength="4" placeholder="At least 4 characters" required>
      </label>
    </div>
    <div class="form-grid form-grid--two">
      <label class="field">
        <span>Area / address</span>
        <input name="area" placeholder="e.g. Gulberg" required>
      </label>
      <label class="field">
        <span>Cuisine</span>
        <input name="cuisine" placeholder="e.g. BBQ" required>
      </label>
    </div>
    <div class="form-grid form-grid--two">
      <label class="field">
        <span>Mood / ambience</span>
        <select name="mood">${MOODS.map((mood) => `<option>${mood}</option>`).join("")}</select>
      </label>
      <label class="field">
        <span>Main taste</span>
        <select name="taste">${TASTES.map((taste) => `<option>${taste}</option>`).join("")}</select>
      </label>
    </div>
    <div class="form-grid form-grid--two">
      <label class="field">
        <span>Average price per person (Rs)</span>
        <input name="budget" type="number" min="100" value="1000">
      </label>
      <label class="field">
        <span>Opening hours</span>
        <input name="hours" value="12 PM – 12 AM">
      </label>
    </div>
    <label class="field">
      <span>Current offer / deal</span>
      <input name="deal" placeholder="e.g. 20% off on dine-in">
    </label>`;

  const fields = isLogin ? loginFields : isCustomer ? customerFields : restaurantFields;
  const title = isLogin
    ? "Sign in"
    : isCustomer
      ? "Create your account"
      : "List your restaurant";
  const subtitle = isLogin
    ? "Welcome back to ZaiqaGo."
    : isCustomer
      ? "It takes less than a minute to start earning."
      : "A few details and your restaurant is on the map.";
  const submitLabel = isLogin
    ? "Sign in"
    : isCustomer
      ? "Create my account"
      : "Register restaurant";

  shell(
    `
    <div class="auth-page">
      <div class="auth-shell">
        <aside class="auth-aside">
          <div>
            <span class="eyebrow">${copy.eyebrow}</span>
            <h2>${copy.title}</h2>
            <p>${copy.text}</p>
          </div>
          <ul class="auth-perks">
            ${copy.perks.map((perk) => `<li>${icon("check")}<span>${perk}</span></li>`).join("")}
          </ul>
        </aside>

        <div class="auth-card">
          <span class="eyebrow eyebrow--plain">${isCustomer ? "Diner account" : "Partner account"}</span>
          <h1>${title}</h1>
          <p>${subtitle}</p>

          <form class="auth-form" onsubmit="return AUTH(event, '${role}', '${mode}')">
            <div class="form-stack">
              ${fields}
            </div>
            <button class="btn btn--block btn--lg" type="submit">
              ${submitLabel}
              ${icon("arrowRight")}
            </button>
            <div class="form-error" id="er" role="alert"></div>
          </form>

          <p class="auth-switch">
            ${
              isLogin
                ? `New to ZaiqaGo? <a href="#/${role}/register">Create an account</a>`
                : `Already registered? <a href="#/${role}/login">Sign in</a>`
            }
            · <a href="#/${otherRole}/login">${isCustomer ? "Restaurant" : "Customer"} area</a>
          </p>

          ${
            isLogin
              ? `<div class="demo-hint">Demo access · <code>${isCustomer ? "demo@zaiqago.pk" : "food@loft.pk"}</code> / <code>demo123</code></div>`
              : `<p class="note text-center">By continuing you agree to our friendly house rules. No spam, just food.</p>`
          }
        </div>
      </div>
    </div>
    `,
    ""
  );
}

function AUTH(event, role, mode) {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(event.target));
  const error = document.getElementById("er");
  const isCustomer = role === "c";
  const list = isCustomer ? S.users : S.rests;
  data.email = String(data.email || "").trim().toLowerCase();

  if (mode === "login") {
    const user = list.find((item) => item.email === data.email && item.pw === data.pw);
    if (!user) {
      if (error) error.textContent = "Wrong email or password. Please try again.";
      return false;
    }
    S.sess = { role, id: user.id };
    save();
    toast(isCustomer ? `Welcome back! ${user.coins} coins waiting.` : "Welcome back to your dashboard.");
    go(isCustomer ? "/home" : "/dash");
    return false;
  }

  if (list.some((item) => item.email === data.email)) {
    if (error) error.textContent = "This email is already registered. Try signing in instead.";
    return false;
  }

  const id = uid(isCustomer ? "u" : "r");

  if (isCustomer) {
    S.users.push({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      city: data.city || "Lahore",
      pw: data.pw,
      coins: 100,
      visits: 0,
    });
    S.tx.push({ u: id, t: "Welcome bonus", c: 100, d: today() });
  } else {
    S.rests.push({
      id,
      name: data.name,
      owner: data.owner,
      email: data.email,
      pw: data.pw,
      phone: data.phone,
      area: data.area,
      cuisine: data.cuisine,
      mood: data.mood,
      taste: data.taste,
      occ: ["Friends", "Family"],
      budget: Number(data.budget) || 1000,
      dist: Number((Math.random() * 8 + 1).toFixed(1)),
      deal: data.deal || "",
      em: "🍽️",
      code:
        (data.name.replace(/[^a-z]/gi, "").slice(0, 5).toUpperCase() || "ZG") +
        "-" +
        Math.floor(1000 + Math.random() * 9000),
      hours: data.hours,
      about: data.name + " serves " + data.cuisine + " in " + data.area + ".",
      rs: [],
    });
  }

  S.sess = { role, id };
  save();
  toast(isCustomer ? "You're in! 100 bonus coins added 🪙" : "Restaurant registered. Welcome aboard!");
  go(isCustomer ? "/home" : "/dash");
  return false;
}
