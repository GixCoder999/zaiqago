let TAB = "about";

function setTab(id, tab) {
  TAB = tab;
  rest(id, false, false);
}

function toggleScan(open) {
  const panel = document.getElementById("scan-panel");
  const trigger = document.getElementById("scan-toggle");
  if (!panel) return;

  const isOpen =
    typeof open === "boolean" ? open : !panel.classList.contains("is-open");

  panel.classList.toggle("is-open", isOpen);
  if (trigger) trigger.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    setTimeout(() => {
      const input = document.getElementById("scan-code");
      if (input) input.focus({ preventScroll: true });
    }, 160);
  }
}

function rest(id, showCode = false, scroll = true) {
  const restaurant = getRestaurant(id);
  const user = me();

  if (!restaurant) {
    go("/home");
    return;
  }
  if (!user) {
    go("/c/login");
    return;
  }

  if (TAB !== "about" && TAB !== "photos") TAB = "about";

  const rating = avg(restaurant.id);
  const reviews = S.reviews.filter((review) => review.r === id).reverse();
  const visited = S.visits.some((visit) => visit.u === user.id && visit.r === id);
  const scannedToday = S.visits.some(
    (visit) => visit.u === user.id && visit.r === id && visit.d === today()
  );
  const mine = S.reviews.find((review) => review.r === id && review.u === user.id);
  const photos = [restaurant.em, "🍽️", "🥗", "🍹", "🪑", "🧁"];

  const tabContent =
    TAB === "photos"
      ? `
        <div class="photos-grid">
          ${photos.map((emoji) => `<div class="photo-tile" aria-hidden="true">${emoji}</div>`).join("")}
        </div>`
      : `
        <p class="restaurant-about">${SE(restaurant.about)}</p>
        <div class="restaurant-facts">
          <div class="restaurant-fact">${icon("clock")}<div><b>Opening hours</b><span>${SE(restaurant.hours)}</span></div></div>
          <div class="restaurant-fact">${icon("phone")}<div><b>Phone</b><span>${SE(restaurant.phone)}</span></div></div>
          <div class="restaurant-fact">${icon("pin")}<div><b>Location</b><span>${SE(restaurant.area)}, Lahore</span></div></div>
          <div class="restaurant-fact">${icon("utensils")}<div><b>Average spend</b><span>${money(restaurant.budget)} per person</span></div></div>
        </div>`;

  const reviewForm = visited
    ? `
      <form class="review-form card card--flat" onsubmit="return REV(event, '${restaurant.id}')">
        <div class="review-form__head">
          <h3>${mine ? "Update your review" : "Write a review"}</h3>
          ${mine ? '<span class="chip">Your previous review</span>' : '<span class="chip">Verified visit</span>'}
        </div>
        <label class="field field--short">
          <span>Your rating</span>
          <select name="s">
            ${[5, 4, 3, 2, 1]
              .map(
                (score) =>
                  `<option value="${score}" ${mine && mine.s == score ? "selected" : ""}>${stars(score)} · ${score}/5</option>`
              )
              .join("")}
          </select>
        </label>
        <label class="field mt-3">
          <span>Your review</span>
          <textarea name="t" placeholder="What did you eat? How was the service?" required>${SE(mine ? mine.t : "")}</textarea>
        </label>
        <button class="btn btn--sm mt-4" type="submit">${mine ? "Update review" : "Submit review"}</button>
      </form>`
    : `
      <div class="review-locked">
        ${icon("scan")} Scan the QR code at ${SE(restaurant.name)} to verify your visit, then come back to rate and review.
      </div>`;

  shell(
    `
    <section class="section section--tight">
      <a class="back-link" href="#/home">${icon("arrowLeft")} Back to restaurants</a>

      <div class="restaurant-hero card" data-reveal>
        <div class="restaurant-banner">
          <span class="restaurant-banner__emoji" aria-hidden="true">${restaurant.em}</span>
        </div>
        <div class="restaurant-hero__body">
          <div class="restaurant-heading">
            <div>
              <span class="eyebrow">${SE(restaurant.cuisine)} · ${SE(restaurant.area)}</span>
              <h1>${SE(restaurant.name)}</h1>
              <p class="restaurant-heading__meta">
                ${restaurant.dist} km away <span class="dot">·</span> ${money(restaurant.budget)} per person <span class="dot">·</span> ${SE(restaurant.hours)}
              </p>
            </div>
            <div class="rating-box">
              <b><span class="star">★</span> ${rating ? rating.toFixed(1) : "New"}</b>
              <span>${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}</span>
            </div>
          </div>

          <div class="chips">
            <span class="chip">${SE(restaurant.mood)}</span>
            <span class="chip">${SE(restaurant.taste)}</span>
            ${restaurant.occ.map((occasion) => `<span class="chip">${SE(occasion)}</span>`).join("")}
          </div>

          <div class="tabs" role="tablist" aria-label="Restaurant details">
            <button class="tab ${TAB === "about" ? "is-active" : ""}" type="button" role="tab" aria-selected="${TAB === "about"}" onclick="setTab('${restaurant.id}', 'about')">About</button>
            <button class="tab ${TAB === "photos" ? "is-active" : ""}" type="button" role="tab" aria-selected="${TAB === "photos"}" onclick="setTab('${restaurant.id}', 'photos')">Photos</button>
          </div>
        </div>
      </div>

      <div class="restaurant-layout">
        <div class="restaurant-main">
          <section class="restaurant-section card" aria-label="${TAB === "photos" ? "Photos" : "About the restaurant"}">
            ${tabContent}
          </section>

          <section class="restaurant-section card" id="reviews" aria-labelledby="reviews-title">
            <div class="section-head section-head--tight section-head--sm">
              <div>
                <span class="eyebrow">What people say</span>
                <h2 id="reviews-title">Ratings &amp; reviews</h2>
              </div>
              <span class="chip">${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}</span>
            </div>

            <div class="review-summary">
              <div>
                <div class="review-summary__score">${rating ? rating.toFixed(1) : "New"}</div>
                <div class="review-summary__stars" aria-hidden="true">${stars(rating)}</div>
              </div>
              <div>
                <b>${rating ? "Loved by diners" : "Be the first to review"}</b>
                <p class="review-summary__meta">${rating ? "Based on verified ZaiqaGo visits" : "Scan your visit to share your experience"}</p>
              </div>
            </div>

            ${reviewForm}

            <div class="review-list">
              ${
                reviews.length
                  ? reviews
                      .map(
                        (review) => `
                    <article class="review-card card card--flat">
                      <div class="review-card__head">
                        <b>${SE(review.un)}</b>
                        <span class="star" aria-label="${review.s} out of 5 stars">${stars(review.s)}</span>
                      </div>
                      <p>${SE(review.t)}</p>
                      <time datetime="${SE(review.d)}">${formatDate(review.d)}</time>
                    </article>`
                      )
                      .join("")
                  : '<div class="empty-state"><h3>No reviews yet</h3><p>Verified diners can leave the first one.</p></div>'
              }
            </div>
          </section>
        </div>

        <aside class="restaurant-side" aria-label="Offers and directions">
          ${
            restaurant.deal
              ? `
            <section class="side-card card side-deal" data-reveal>
              <span class="badge">${icon("tag")} ZaiqaGo offer</span>
              <h3>${SE(restaurant.deal)}</h3>
              <p>Show this offer at the restaurant when you dine in.</p>
            </section>`
              : ""
          }

          <section class="side-card card scan-card" data-reveal style="--delay: 60ms">
            <h3 class="card-title">${icon("scan")} Scan &amp; earn</h3>
            <p>Verify your visit and collect 50 coins instantly.</p>
            ${
              scannedToday
                ? `<p class="badge badge--success mt-4">${icon("check")} Visit already verified today</p>`
                : `<button class="btn btn--block" type="button" id="scan-toggle" aria-expanded="${showCode ? "true" : "false"}" aria-controls="scan-panel" onclick="toggleScan()">
                    ${icon("camera")} Scan QR &amp; earn coins
                  </button>`
            }
            <div class="scan-panel ${showCode ? "is-open" : ""}" id="scan-panel">
              <form onsubmit="return SCAN(event, '${restaurant.id}')">
                <label for="scan-code">Code on the QR stand</label>
                <div class="scan-panel__row">
                  <input id="scan-code" name="code" placeholder="e.g. ${SE(restaurant.code)}" autocomplete="off" required>
                  <button class="btn btn--gold" type="submit">Verify</button>
                </div>
                <p class="note">Demo code: ${SE(restaurant.code)} · One scan per restaurant per day.</p>
              </form>
            </div>
          </section>

          <section class="side-card card map-card" data-reveal style="--delay: 120ms">
            <h3 class="card-title">${icon("pin")} Getting there</h3>
            <p class="muted text-xs">${SE(restaurant.area)}, Lahore</p>
            <div class="map" aria-hidden="true">
              <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice">
                <path d="M0 120 L150 60 L260 100 L400 30 M120 0 L170 170 M300 0 L250 170" stroke="currentColor" stroke-width="10" fill="none" opacity="0.55"/>
                <path class="map__pin" d="M200 112c-9 0-14 6-14 12 0 9 14 20 14 20s14-11 14-20c0-6-5-12-14-12z"/>
                <circle cx="200" cy="124" r="4" fill="#fff7ea"/>
              </svg>
            </div>
            <a class="btn btn--sm btn--outline btn--block" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(restaurant.name + " " + restaurant.area + " Lahore")}">
              Open in maps ${icon("arrowRight")}
            </a>
          </section>
        </aside>
      </div>
    </section>
    `,
    "home",
    { scroll }
  );
}

function SCAN(event, id) {
  event.preventDefault();

  const user = me();
  const restaurant = getRestaurant(id);
  if (!user || !restaurant) return false;

  const code = String(new FormData(event.target).get("code") || "").trim().toUpperCase();

  if (code !== restaurant.code) {
    toast("That code doesn't match. Please check the QR stand.");
    return false;
  }

  if (S.visits.some((visit) => visit.u === user.id && visit.r === id && visit.d === today())) {
    toast("You already scanned here today.");
    return false;
  }

  S.visits.push({ u: user.id, r: id, d: today() });
  user.visits += 1;

  let earned = 50;
  S.tx.push({ u: user.id, t: "Visit at " + restaurant.name, c: 50, d: today() });

  if (user.visits % 5 === 0) {
    earned += 100;
    S.tx.push({ u: user.id, t: "5-visit bonus 🎉", c: 100, d: today() });
  }

  user.coins += earned;
  save();
  toast(`Visit verified! +${earned} coins 🪙`);
  rest(id, false, false);
  return false;
}

function REV(event, id) {
  event.preventDefault();

  const user = me();
  if (!user) return false;

  const data = Object.fromEntries(new FormData(event.target));
  const existing = S.reviews.find((review) => review.r === id && review.u === user.id);

  if (existing) {
    existing.s = Number(data.s);
    existing.t = data.t;
    existing.d = today();
  } else {
    S.reviews.push({
      id: uid("v"),
      r: id,
      u: user.id,
      un: user.name.split(" ")[0],
      s: Number(data.s),
      t: data.t,
      d: today(),
    });
  }

  save();
  toast("Thanks for sharing your review!");
  rest(id, false, false);
  return false;
}
