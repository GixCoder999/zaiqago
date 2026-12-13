function support(scroll = true) {
  const user = me();
  if (!user) {
    go("/c/login");
    return;
  }

  const tickets = S.tickets.filter((ticket) => ticket.u === user.id).reverse();

  const faqs = [
    {
      question: "How do I earn coins?",
      answer:
        "Visit a partner restaurant, open its page and tap Scan QR & earn coins. Enter the code on the table stand to collect 50 coins. Every fifth verified visit adds a 100-coin bonus.",
    },
    {
      question: "Where do I use vouchers?",
      answer:
        "Redeem a reward in My coins, then show the voucher code at any partner restaurant. Vouchers are stored in your wallet and never expire.",
    },
    {
      question: "Why can't I review a restaurant?",
      answer:
        "Reviews are open to verified diners. Scan the restaurant QR first, then return to the restaurant page to rate and review your visit.",
    },
    {
      question: "How quickly will support reply?",
      answer:
        "We read every ticket and normally reply within 24 hours. Include the restaurant name and date if your question is about a specific visit.",
    },
  ];

  shell(
    `
    <div class="page-head">
      <div>
        <span class="eyebrow">We're here to help</span>
        <h1>Customer support</h1>
        <p>Questions about coins, vouchers or a visit? Send us a note and we'll sort it out.</p>
      </div>
      <span class="badge badge--success">${icon("check")} Replies within 24 hours</span>
    </div>

    <div class="support-grid">
      <section class="support-form card" data-reveal aria-labelledby="support-form-title">
        <div class="card-heading">
          <h2 id="support-form-title">Send us a message</h2>
          <p>Tell us what happened and we'll take it from there.</p>
        </div>
        <form onsubmit="return TICKET(event)">
          <div class="form-stack">
            <label class="field">
              <span>What can we help with?</span>
              <select name="s">
                <option>Coins not added</option>
                <option>Problem with a restaurant</option>
                <option>Voucher issue</option>
                <option>Account help</option>
                <option>Other</option>
              </select>
            </label>
            <label class="field">
              <span>Message</span>
              <textarea name="m" placeholder="Share as much detail as you can..." required></textarea>
            </label>
          </div>
          <button class="btn btn--block mt-5" type="submit">
            ${icon("support")} Send to support
          </button>
        </form>
      </section>

      <aside class="support-aside card" data-reveal style="--delay: 80ms" aria-labelledby="faq-title">
        <div class="card-heading">
          <h2 id="faq-title">Quick answers</h2>
          <p>The things diners ask us most often.</p>
        </div>
        <div class="faq">
          ${faqs
            .map(
              (faq) => `
            <details>
              <summary>${faq.question}</summary>
              <p>${faq.answer}</p>
            </details>`
            )
            .join("")}
        </div>
      </aside>
    </div>

    ${
      tickets.length
        ? `
      <section aria-labelledby="tickets-title">
        <div class="section-head">
          <div>
            <span class="eyebrow">Track your requests</span>
            <h2 id="tickets-title">My tickets</h2>
          </div>
          <span class="chip">${tickets.length}</span>
        </div>
        <div class="ticket-list">
          ${tickets
            .map(
              (ticket) => `
            <article class="ticket card">
              <div class="ticket__head">
                <b>${SE(ticket.s)}</b>
                <span class="badge badge--soft">${SE(ticket.st)}</span>
              </div>
              <p>${SE(ticket.m)}</p>
              <time datetime="${SE(ticket.d)}">${formatDate(ticket.d)}</time>
            </article>`
            )
            .join("")}
        </div>
      </section>`
        : ""
    }
    `,
    "support",
    { scroll }
  );
}

function TICKET(event) {
  event.preventDefault();

  const user = me();
  if (!user) return false;

  const data = Object.fromEntries(new FormData(event.target));
  S.tickets.push({
    id: uid("t"),
    u: user.id,
    s: data.s,
    m: data.m,
    st: "Open",
    d: today(),
  });

  save();
  toast("Ticket sent. We'll reply within 24 hours.");
  support(false);
  return false;
}
