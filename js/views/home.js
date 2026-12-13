let FL = {
  q: "",
  mood: "",
  taste: "",
  budget: "",
  dist: "",
  occ: "",
  rate: "",
  sort: "near",
};

function restaurantCard(restaurant, index, animate) {
  const rating = avg(restaurant.id);
  const reveal = animate
    ? `data-reveal style="--delay: ${(index % 8) * 45}ms"`
    : "";

  return `
    <a class="restaurant-card" href="#/rest/${restaurant.id}" ${reveal} aria-label="View ${SE(restaurant.name)}">
      <div class="restaurant-media">
        <span class="restaurant-emoji" aria-hidden="true">${restaurant.em}</span>
        ${restaurant.deal ? '<span class="badge badge--gold">Deal</span>' : ""}
        <span class="rating-pill"><span class="star">★</span> ${rating ? rating.toFixed(1) : "New"}</span>
      </div>
      <div class="restaurant-body">
        <div class="restaurant-title">
          <h3>${SE(restaurant.name)}</h3>
        </div>
        <p class="restaurant-meta">
          ${SE(restaurant.cuisine)}<span class="dot">·</span>${SE(restaurant.area)}<span class="dot">·</span>${restaurant.dist} km
        </p>
        <p class="restaurant-price">${money(restaurant.budget)}<span> / person</span></p>
        <div class="chips">
          <span class="chip">${SE(restaurant.mood)}</span>
          <span class="chip">${SE(restaurant.taste)}</span>
          ${restaurant.occ.slice(0, 2).map((occasion) => `<span class="chip">${SE(occasion)}</span>`).join("")}
        </div>
        ${
          restaurant.deal
            ? `<p class="restaurant-deal">${icon("tag")}<span>${SE(restaurant.deal)}</span></p>`
            : ""
        }
      </div>
    </a>`;
}

function filt() {
  const filters = FL;
  const budgets = { low: [0, 1000], mid: [1000, 2500], high: [2500, 1e9] };

  let list = S.rests.filter((restaurant) => {
    const matchQuery =
      !filters.q ||
      (restaurant.name + restaurant.cuisine + restaurant.area)
        .toLowerCase()
        .includes(filters.q.toLowerCase());
    const matchMood = !filters.mood || restaurant.mood === filters.mood;
    const matchTaste = !filters.taste || restaurant.taste === filters.taste;
    const matchBudget =
      !filters.budget ||
      (restaurant.budget >= budgets[filters.budget][0] &&
        restaurant.budget < budgets[filters.budget][1]);
    const matchDistance = !filters.dist || restaurant.dist <= Number(filters.dist);
    const matchOccasion = !filters.occ || restaurant.occ.includes(filters.occ);
    const matchRating = !filters.rate || avg(restaurant.id) >= Number(filters.rate);
    return matchQuery && matchMood && matchTaste && matchBudget && matchDistance && matchOccasion && matchRating;
  });

  list.sort((a, b) => {
    if (filters.sort === "rate") return avg(b.id) - avg(a.id);
    if (filters.sort === "price") return a.budget - b.budget;
    return a.dist - b.dist;
  });

  return list;
}

function setF(key, value) {
  FL[key] = value;
  list();
}

function resetF() {
  FL = { q: "", mood: "", taste: "", budget: "", dist: "", occ: "", rate: "", sort: "near" };
  home();
}

function list(animate = false) {
  const target = document.getElementById("lst");
  if (!target) return;

  const restaurants = filt();
  target.innerHTML = restaurants.length
    ? restaurants.map((restaurant, index) => restaurantCard(restaurant, index, animate)).join("")
    : `
      <div class="empty-state">
        <span class="empty-state__icon">${icon("search")}</span>
        <h3>No tables match those filters</h3>
        <p>Try widening the distance, changing the mood, or clearing everything and starting again.</p>
        <button class="btn btn--sm btn--outline" type="button" onclick="resetF()">${icon("refresh")} Clear filters</button>
      </div>`;

  const count = document.getElementById("cnt");
  if (count) {
    count.textContent = `${restaurants.length} ${restaurants.length === 1 ? "place" : "places"}`;
  }

  initReveal();
}

function filterSelect(key, label, options) {
  return `
    <label class="field">
      <span>${label}</span>
      <select onchange="setF('${key}', this.value)">
        <option value="">Any</option>
        ${options
          .map(
            (option) =>
              `<option value="${option[0]}" ${FL[key] == option[0] ? "selected" : ""}>${option[1]}</option>`
          )
          .join("")}
      </select>
    </label>`;
}

function home() {
  const user = me();
  if (!user) {
    go("/c/login");
    return;
  }

  const deal = S.rests
    .filter((restaurant) => restaurant.deal)
    .sort((a, b) => avg(b.id) - avg(a.id))[0];

  shell(
    `
    <div class="greeting">
      <div>
        <span class="greeting__location">${icon("pin")} Lahore · Your neighbourhood</span>
        <h1>Hi ${SE(user.name.split(" ")[0])} <span aria-hidden="true">👋</span></h1>
        <p>What are we eating today?</p>
      </div>
      <a class="greeting__coins" href="#/wallet" aria-label="Open wallet, ${user.coins} coins">
        <span class="greeting__coins-icon">${icon("coin")}</span>
        <span><b>${user.coins}</b><span>coins available</span></span>
      </a>
    </div>

    <section class="filter-card" aria-label="Restaurant filters">
      <div class="filter-top">
        <div class="search-field">
          ${icon("search")}
          <input type="search" placeholder="Search restaurants, cuisine or area..." value="${SE(FL.q)}" aria-label="Search restaurants" oninput="setF('q', this.value)">
        </div>
        <label class="filter-sort">
          <span class="sr-only">Sort restaurants</span>
          <select onchange="setF('sort', this.value)" aria-label="Sort restaurants">
            <option value="near" ${FL.sort === "near" ? "selected" : ""}>Nearest first</option>
            <option value="rate" ${FL.sort === "rate" ? "selected" : ""}>Top rated</option>
            <option value="price" ${FL.sort === "price" ? "selected" : ""}>Lowest price</option>
          </select>
        </label>
      </div>

      <div class="filters-grid">
        ${filterSelect("mood", "Mood / ambience", MOODS.map((mood) => [mood, mood]))}
        ${filterSelect("taste", "Taste", TASTES.map((taste) => [taste, taste]))}
        ${filterSelect("budget", "Budget", [["low", "Under Rs 1,000"], ["mid", "Rs 1,000 – 2,500"], ["high", "Rs 2,500+"]])}
        ${filterSelect("dist", "Distance", [["1", "Within 1 km"], ["3", "Within 3 km"], ["5", "Within 5 km"], ["10", "Within 10 km"]])}
        ${filterSelect("occ", "Occasion", OCCASIONS.map((occasion) => [occasion, occasion]))}
        ${filterSelect("rate", "Rating", [["3", "3+ stars"], ["4", "4+ stars"], ["4.5", "4.5+ stars"]])}
      </div>

      <div class="filter-foot">
        <p class="filter-count"><b id="cnt">${S.rests.length} places</b> · showing the best of Lahore</p>
        <button class="btn btn--sm btn--ghost" type="button" onclick="resetF()">${icon("refresh")} Reset filters</button>
      </div>
    </section>

    ${
      deal
        ? `
      <section class="deal-banner" data-reveal aria-label="Deal of the day">
        <div>
          <span class="deal-banner__eyebrow">${icon("sparkles")} Deal of the day</span>
          <h3>${SE(deal.deal)}</h3>
          <p>at ${SE(deal.name)} · ${SE(deal.area)} · ${deal.dist} km away</p>
        </div>
        <a class="btn btn--gold" href="#/rest/${deal.id}">View deal ${icon("arrowRight")}</a>
      </section>`
        : ""
    }

    <section class="home-section" aria-labelledby="popular-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">Handpicked near you</span>
          <h2 id="popular-title">Popular restaurants</h2>
        </div>
        <p class="muted">${user.visits} visits · ${user.coins} coins earned so far</p>
      </div>
      <div class="restaurant-grid" id="lst"></div>
    </section>
    `,
    "home"
  );

  list(true);
}
