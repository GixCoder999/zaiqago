function profile() {
  const user = me();
  if (!user) {
    go("/c/login");
    return;
  }

  const nextVisit = Math.floor(user.visits / 5) * 5 + 5;
  const progress = ((user.visits % 5) / 5) * 100;
  const userReviews = S.reviews.filter((review) => review.u === user.id);

  shell(
    `
    <div class="profile-wrap">
      <div class="page-head">
        <div>
          <span class="eyebrow">Your account</span>
          <h1>Profile</h1>
          <p>The details behind your dining rewards.</p>
        </div>
      </div>

      <section class="profile-header card" data-reveal>
        <div class="profile-identity">
          <span class="avatar" aria-hidden="true">${initials(user.name)}</span>
          <div>
            <h2>${SE(user.name)}</h2>
            <p>${SE(user.email)} · ${SE(user.phone)} · ${SE(user.city)}</p>
          </div>
        </div>
        <div class="page-head__actions">
          <a class="btn btn--sm btn--outline" href="#/wallet">${icon("coin")} My coins</a>
          <button class="btn btn--sm btn--danger" type="button" onclick="out()">${icon("logout")} Logout</button>
        </div>
      </section>

      <div class="stats profile-stats">
        <div class="stat-card" data-reveal>
          <b>${user.coins}</b>
          <span>Available coins</span>
        </div>
        <div class="stat-card" data-reveal style="--delay: 50ms">
          <b>${user.visits}</b>
          <span>Verified visits</span>
        </div>
        <div class="stat-card" data-reveal style="--delay: 100ms">
          <b>${userReviews.length}</b>
          <span>Reviews written</span>
        </div>
      </div>

      <div class="profile-grid">
        <section class="progress-card card" data-reveal>
          <div class="progress-card__head">
            <h3>Loyalty progress</h3>
            <span>${Math.max(0, nextVisit - user.visits)} visits to go</span>
          </div>
          <div class="progress" aria-label="${Math.round(progress)}% to next bonus">
            <i style="width: ${progress}%"></i>
          </div>
          <p>Every fifth verified visit adds a 100-coin bonus on top of your usual 50 coins.</p>
          <div class="wallet-aside__stat">
            <span>Next reward at ${nextVisit} visits</span>
            <b>+100 coins</b>
          </div>
        </section>

        <section class="profile-reviews card" data-reveal style="--delay: 60ms">
          <div class="section-head section-head--tight section-head--sm">
            <div>
              <span class="eyebrow">Your voice</span>
              <h2>My reviews</h2>
            </div>
            <span class="chip">${userReviews.length}</span>
          </div>
          <div class="list">
            ${
              userReviews.length
                ? userReviews
                    .map((review) => {
                      const restaurant = getRestaurant(review.r);
                      return `
                      <div class="list-row">
                        <div class="list-row__main">
                          <span class="profile-review__restaurant">${SE(restaurant ? restaurant.name : "Restaurant")}</span>
                          <p class="profile-review__text">${SE(review.t)}</p>
                        </div>
                        <span class="star" aria-label="${review.s} out of 5 stars">${stars(review.s)}</span>
                      </div>`;
                    })
                    .join("")
                : `<div class="empty-state empty-state--plain">
                    <span class="empty-state__icon">${icon("edit")}</span>
                    <h3>No reviews yet</h3>
                    <p>Scan a visit and tell the next diner what you thought.</p>
                  </div>`
            }
          </div>
        </section>
      </div>
    </div>
    `,
    "profile"
  );
}
