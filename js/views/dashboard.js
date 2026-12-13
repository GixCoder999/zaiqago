function dash(scroll = true) {
  const restaurant = mr();
  if (!restaurant) {
    go("/r/login");
    return;
  }

  const reviews = S.reviews.filter((review) => review.r === restaurant.id).reverse();
  const visits = S.visits.filter((visit) => visit.r === restaurant.id).reverse();
  const rating = avg(restaurant.id);

  shell(
    `
    <div class="page-head">
      <div>
        <span class="eyebrow">Restaurant dashboard</span>
        <h1>${SE(restaurant.name)}</h1>
        <p>${SE(restaurant.cuisine)} · ${SE(restaurant.area)} · ${SE(restaurant.hours)}</p>
      </div>
      <div class="page-head__actions">
        <span class="badge badge--gold">${icon("check")} Live on ZaiqaGo</span>
      </div>
    </div>

    <div class="stats">
      <div class="stat-card" data-reveal>
        <b>${visits.length}</b>
        <span>Verified visits</span>
      </div>
      <div class="stat-card" data-reveal style="--delay: 50ms">
        <b>${rating ? rating.toFixed(1) : "—"}</b>
        <span>Average rating</span>
      </div>
      <div class="stat-card" data-reveal style="--delay: 100ms">
        <b>${reviews.length}</b>
        <span>Guest reviews</span>
      </div>
      <div class="stat-card" data-reveal style="--delay: 150ms">
        <b>${visits.length * 50}</b>
        <span>Coins rewarded</span>
      </div>
    </div>

    <div class="dash-grid">
      <section class="dash-qr card" data-reveal>
        <div class="card-heading">
          <h2>Your QR code</h2>
          <p>Print it and place one on every table.</p>
        </div>
        <div class="qr-frame">${qrSvg(restaurant.code)}</div>
        <span class="dash-qr__code">${SE(restaurant.code)}</span>
        <p class="note">Diners scan or type this code to verify a visit and earn 50 coins.</p>
      </section>

      <section class="dash-form card" data-reveal style="--delay: 70ms">
        <div class="card-heading">
          <h2>Edit restaurant details</h2>
          <p>Keep your offer and information fresh for diners.</p>
        </div>
        <form onsubmit="return SAVER(event)">
          <div class="form-stack">
            <label class="field">
              <span>Current offer / deal</span>
              <input name="deal" value="${SE(restaurant.deal)}" placeholder="e.g. 20% off on dine-in">
            </label>
            <label class="field">
              <span>About the restaurant</span>
              <textarea name="about">${SE(restaurant.about)}</textarea>
            </label>
            <div class="form-grid form-grid--two">
              <label class="field">
                <span>Price per person (Rs)</span>
                <input name="budget" type="number" value="${restaurant.budget}">
              </label>
              <label class="field">
                <span>Opening hours</span>
                <input name="hours" value="${SE(restaurant.hours)}">
              </label>
            </div>
            <div class="form-grid form-grid--two">
              <label class="field">
                <span>Mood / ambience</span>
                <select name="mood">${MOODS.map((mood) => `<option ${restaurant.mood === mood ? "selected" : ""}>${mood}</option>`).join("")}</select>
              </label>
              <label class="field">
                <span>Main taste</span>
                <select name="taste">${TASTES.map((taste) => `<option ${restaurant.taste === taste ? "selected" : ""}>${taste}</option>`).join("")}</select>
              </label>
            </div>
          </div>
          <button class="btn" type="submit">${icon("check")} Save changes</button>
        </form>
      </section>
    </div>

    <div class="dash-sections">
      <section class="dash-panel card" aria-labelledby="dash-reviews-title" data-reveal>
        <div class="section-head section-head--tight section-head--sm">
          <div>
            <span class="eyebrow">Guest feedback</span>
            <h2 id="dash-reviews-title">Recent reviews</h2>
          </div>
          <span class="chip">${reviews.length}</span>
        </div>
        <div class="dash-reviews">
          ${
            reviews.length
              ? reviews
                  .slice(0, 6)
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
              : `<p class="muted">No reviews yet. Verified visitors will be able to leave one.</p>`
          }
        </div>
      </section>

      <section class="dash-panel card" aria-labelledby="dash-visits-title" data-reveal style="--delay: 60ms">
        <div class="section-head section-head--tight section-head--sm">
          <div>
            <span class="eyebrow">Check-ins</span>
            <h2 id="dash-visits-title">Recent visits</h2>
          </div>
          <span class="chip">${visits.length}</span>
        </div>
        <div class="list">
          ${
            visits.length
              ? visits
                  .slice(0, 8)
                  .map((visit) => {
                    const customer = getUser(visit.u);
                    return `
                    <div class="list-row">
                      <div class="list-row__main">
                        <span class="list-row__title">${SE(customer ? customer.name : "Customer")}</span>
                        <span class="list-row__meta">Verified table visit</span>
                      </div>
                      <span class="muted text-xs">${formatDate(visit.d)}</span>
                    </div>`;
                  })
                  .join("")
              : `<p class="muted">No visits yet. Your QR code is ready when your first guest arrives.</p>`
          }
        </div>
      </section>
    </div>
    `,
    "dash",
    { scroll }
  );
}

function SAVER(event) {
  event.preventDefault();

  const restaurant = mr();
  if (!restaurant) return false;

  const data = Object.fromEntries(new FormData(event.target));
  Object.assign(restaurant, {
    deal: data.deal,
    about: data.about,
    budget: Number(data.budget) || restaurant.budget,
    hours: data.hours,
    mood: data.mood,
    taste: data.taste,
  });

  save();
  toast("Changes saved. Your page is up to date.");
  dash(false);
  return false;
}
