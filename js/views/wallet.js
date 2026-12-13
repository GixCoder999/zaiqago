function wallet(scroll = true) {
  const user = me();
  if (!user) {
    go("/c/login");
    return;
  }

  const transactions = S.tx.filter((transaction) => transaction.u === user.id).reverse();
  const vouchers = S.vouchers.filter((voucher) => voucher.u === user.id).reverse();
  const reviews = S.reviews.filter((review) => review.u === user.id);
  const progress = ((user.visits % 5) / 5) * 100;
  const nextVisit = Math.floor(user.visits / 5) * 5 + 5;
  const visitsAway = nextVisit - user.visits;

  shell(
    `
    <div class="page-head">
      <div>
        <span class="eyebrow">Rewards wallet</span>
        <h1>My coins</h1>
        <p>Every verified visit adds 50 coins. Every fifth visit adds a 100-coin bonus.</p>
      </div>
    </div>

    <div class="wallet-hero">
      <section class="balance-card" data-reveal aria-label="Coin balance">
        <span class="balance-card__label">${icon("coin")} Available balance</span>
        <div class="balance-card__amount">${user.coins}<span>coins</span></div>
        <p>Use your coins on vouchers, desserts and full meals at any ZaiqaGo partner.</p>
        <a class="btn btn--sm" href="#/home">Find a restaurant ${icon("arrowRight")}</a>
      </section>

      <aside class="wallet-aside card" data-reveal style="--delay: 80ms">
        <div>
          <span class="eyebrow eyebrow--plain">Loyalty progress</span>
          <h3>${visitsAway} ${visitsAway === 1 ? "visit" : "visits"} to your next bonus</h3>
          <p>Your fifth verified visit unlocks an extra 100 coins automatically.</p>
        </div>
        <div>
          <div class="progress" aria-label="${Math.round(progress)}% to next bonus">
            <i style="width: ${progress}%"></i>
          </div>
          <div class="wallet-aside__stat">
            <span>${user.visits} visits · ${reviews.length} reviews</span>
            <b>${nextVisit} → +100</b>
          </div>
        </div>
      </aside>
    </div>

    <section aria-labelledby="redeem-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">Spend your coins</span>
          <h2 id="redeem-title">Redeem rewards</h2>
        </div>
        <p class="muted">Vouchers never expire</p>
      </div>

      <div class="reward-grid">
        ${REWARDS.map(
          (reward, index) => `
          <article class="reward-card card" data-reveal style="--delay: ${index * 60}ms">
            <span class="reward-icon" aria-hidden="true">${reward.emoji}</span>
            <h3>${reward.name}</h3>
            <p class="reward-cost">${reward.cost} coins · ${reward.blurb}</p>
            <button class="btn btn--sm ${user.coins >= reward.cost ? "" : "btn--outline"}" type="button" ${user.coins < reward.cost ? "disabled" : ""} onclick="REDEEM(${index})">
              ${user.coins >= reward.cost ? "Redeem" : "Not enough"} ${icon("arrowRight")}
            </button>
          </article>`
        ).join("")}
      </div>
    </section>

    <div class="wallet-lower">
      <section class="wallet-panel card" aria-labelledby="vouchers-title">
        <div class="section-head section-head--tight section-head--sm">
          <div>
            <span class="eyebrow">Ready to use</span>
            <h2 id="vouchers-title">My vouchers</h2>
          </div>
          <span class="chip">${vouchers.length}</span>
        </div>
        ${
          vouchers.length
            ? vouchers
                .map(
                  (voucher) => `
              <div class="voucher">
                <div>
                  <b>${SE(voucher.n)}</b>
                  <p>Redeemed ${formatDate(voucher.d)} · Show this code at any partner</p>
                </div>
                <code>${SE(voucher.code)}</code>
              </div>`
                )
                .join("")
            : `<div class="empty-state empty-state--plain">
                <span class="empty-state__icon">${icon("ticket")}</span>
                <h3>No vouchers yet</h3>
                <p>Pick a reward above and it will appear here with a code.</p>
              </div>`
        }
      </section>

      <section class="wallet-panel card" aria-labelledby="history-title">
        <div class="section-head section-head--tight section-head--sm">
          <div>
            <span class="eyebrow">Coin activity</span>
            <h2 id="history-title">History</h2>
          </div>
          <span class="chip">${transactions.length} entries</span>
        </div>
        <div class="list">
          ${
            transactions.length
              ? transactions
                  .map(
                    (transaction) => `
                <div class="list-row">
                  <div class="list-row__main">
                    <span class="list-row__title">${SE(transaction.t)}</span>
                    <span class="list-row__meta">${formatDate(transaction.d)}</span>
                  </div>
                  <span class="${transaction.c > 0 ? "amount-positive" : "amount-negative"}">${transaction.c > 0 ? "+" : ""}${transaction.c}</span>
                </div>`
                  )
                  .join("")
              : `<p class="muted">No coin activity yet. Scan your first visit to get started.</p>`
          }
        </div>
      </section>
    </div>
    `,
    "wallet",
    { scroll }
  );
}

function REDEEM(index) {
  const user = me();
  const reward = REWARDS[index];
  if (!user || !reward) return;

  if (user.coins < reward.cost) {
    toast("Not enough coins for that reward yet.");
    return;
  }

  user.coins -= reward.cost;
  const code = "ZG-RW-" + Math.floor(1000 + Math.random() * 9000);

  S.vouchers.push({ u: user.id, n: reward.name, code, d: today() });
  S.tx.push({ u: user.id, t: "Redeemed: " + reward.name, c: -reward.cost, d: today() });
  save();
  toast("Voucher ready: " + code);
  wallet(false);
}
