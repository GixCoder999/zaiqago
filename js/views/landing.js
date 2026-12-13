function landing() {
  const user = me();
  const restaurant = mr();
  const rating = overallRating();
  const reviewCount = S.reviews.length;
  const featured = S.rests.filter((item) => item.deal).sort((a, b) => avg(b.id) - avg(a.id))[0];

  const features = [
    {
      icon: "search",
      title: "Smart filters",
      text: "Match the mood, taste, budget, distance and occasion in a few taps.",
    },
    {
      icon: "coin",
      title: "Earn coins",
      text: "Scan the restaurant QR after your visit and collect 50 coins.",
    },
    {
      icon: "tag",
      title: "Exclusive deals",
      text: "Unlock dining offers you won't find on the menu anywhere else.",
    },
    {
      icon: "gift",
      title: "Redeem rewards",
      text: "Turn everyday meals into vouchers, desserts and free dinners.",
    },
  ];

  const steps = [
    {
      title: "Find your place",
      text: "Filter Lahore's restaurants until the right table finds you.",
    },
    {
      title: "Visit and scan",
      text: "Show the offer, enjoy the meal, then scan the code on the table.",
    },
    {
      title: "Grow your rewards",
      text: "Stack coins with every visit and redeem them at any partner.",
    },
  ];

  shell(
    `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy" data-reveal>
        <span class="eyebrow">Lahore's dining &amp; rewards club</span>
        <h1 id="hero-title">Find it. Visit it.<br><em>Earn from it.</em></h1>
        <p class="hero-tagline">Dhoondo, khao, kamao!</p>
        <p class="hero-lede">Discover the right restaurant in Lahore, unlock exclusive offers, and earn coins every time you eat out.</p>

        <div class="hero-actions">
          <a class="btn" href="${user ? "#/home" : "#/c/login"}">
            ${user ? "Browse restaurants" : "Customer login"}
            ${icon("arrowRight")}
          </a>
          <a class="btn btn--outline" href="${user ? "#/wallet" : "#/c/register"}">
            ${user ? "View my coins" : "Create account"}
          </a>
        </div>

        <a class="hero-rest-link" href="${restaurant ? "#/dash" : "#/r/login"}">
          ${restaurant ? "Open your dashboard" : "Run a restaurant? Partner with us"}
          <strong>${icon("arrowRight")}</strong>
        </a>

        <div class="hero-stats">
          <div class="hero-stat"><b>${S.rests.length}</b><span>Partner restaurants</span></div>
          <div class="hero-stat"><b>${rating ? rating.toFixed(1) : "New"}</b><span>Average rating</span></div>
          <div class="hero-stat"><b>50</b><span>Coins per visit</span></div>
        </div>
      </div>

      <div class="hero-visual" data-reveal style="--delay: 120ms">
        <div class="hero-art" role="img" aria-label="A table setting with coins and a deal badge">
          <span class="hero-art__emoji">🍽️</span>
          <div class="hero-art__caption">
            <strong>Good food. Greater rewards.</strong>
            <span>One scan closer</span>
          </div>
          <span class="hero-chip hero-chip--coins">${icon("coin")} <b>+50</b> coins</span>
          <span class="hero-chip hero-chip--rating">★ <b>${rating ? rating.toFixed(1) : "4.8"}</b> rated</span>
          <span class="hero-chip hero-chip--deal">${icon("tag")} Exclusive deal</span>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="features-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">Why ZaiqaGo</span>
          <h2 id="features-title">Everything good about eating out.</h2>
        </div>
      </div>
      <div class="feature-grid">
        ${features
          .map(
            (feature, index) => `
          <article class="feature-card" data-reveal style="--delay: ${index * 70}ms">
            <span class="feature-icon">${icon(feature.icon)}</span>
            <h3>${feature.title}</h3>
            <p>${feature.text}</p>
          </article>`
          )
          .join("")}
      </div>
    </section>

    <section class="section" aria-labelledby="steps-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">How it works</span>
          <h2 id="steps-title">Three steps. Zero friction.</h2>
        </div>
        <p class="muted">${reviewCount} reviews from Lahore diners</p>
      </div>
      <div class="steps-grid">
        ${steps
          .map(
            (step, index) => `
          <article class="step-card" data-reveal style="--delay: ${index * 80}ms">
            <span class="step-number">${index + 1}</span>
            <h3>${step.title}</h3>
            <p>${step.text}</p>
          </article>`
          )
          .join("")}
      </div>
    </section>

    <section class="cta-band" data-reveal aria-labelledby="cta-title">
      <div>
        <span class="eyebrow">Ready when you are</span>
        <h2 id="cta-title">Your next meal could pay you back.</h2>
        <p>${
          featured
            ? `Start with ${SE(featured.name)} in ${SE(featured.area)} — ${SE(featured.deal)}.`
            : "Join ZaiqaGo and make every dine-out count."
        }</p>
      </div>
      <div class="cta-band__actions">
        <a class="btn btn--gold" href="${user ? "#/home" : "#/c/register"}">
          ${user ? "Find a table" : "Join as a diner"}
        </a>
        <a class="btn btn--outline btn--on-dark" href="${restaurant ? "#/dash" : "#/r/register"}">
          ${restaurant ? "My dashboard" : "List your restaurant"}
        </a>
      </div>
    </section>
    `,
    ""
  );
}
