/* ------------------------------------------------------------------
   Constants and demo seed data
------------------------------------------------------------------- */
const MOODS = ["Cozy", "Lively", "Romantic", "Family", "Quiet"];
const TASTES = ["Spicy", "Savory", "Sweet", "Mild"];
const OCCASIONS = ["Friends", "Family", "Date", "Birthday", "Business"];

const LOGO = `<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
  <rect width="48" height="48" rx="14" fill="#4B2E1E"/>
  <path d="M12 28a12 12 0 0 1 24 0" fill="none" stroke="#FFF7EA" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M9 28h30" stroke="#FFF7EA" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M24 14v2.5" stroke="#E0A93B" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="24" cy="12" r="2.1" fill="#E0A93B"/>
  <path d="M19 35h10" stroke="#E0A93B" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

const REWARDS = [
  {
    name: "Rs 100 off voucher",
    cost: 100,
    emoji: "🏷️",
    blurb: "A little thank-you for your next meal.",
  },
  {
    name: "Free dessert",
    cost: 200,
    emoji: "🍰",
    blurb: "Sweeten any dine-in order.",
  },
  {
    name: "Rs 500 off voucher",
    cost: 400,
    emoji: "🎟️",
    blurb: "Make a bigger occasion count.",
  },
  {
    name: "Free meal for two",
    cost: 800,
    emoji: "🍽️",
    blurb: "The full ZaiqaGo experience.",
  },
];

function seed() {
  const restaurant = (
    id,
    name,
    area,
    cuisine,
    mood,
    taste,
    occasions,
    budget,
    distance,
    deal,
    emoji,
    code,
    ratings
  ) => ({
    id,
    name,
    owner: "Owner of " + name,
    email: id + "@demo.pk",
    pw: "demo123",
    phone: "042-3500000",
    area,
    cuisine,
    mood,
    taste,
    occ: occasions,
    budget,
    dist: distance,
    deal,
    em: emoji,
    code,
    hours: "12 PM – 12 AM",
    about:
      name +
      " serves " +
      cuisine +
      " in " +
      area +
      ". A great spot for " +
      occasions.join(", ").toLowerCase() +
      ".",
    rs: ratings,
  });

  const rests = [
    restaurant("r1", "The Food Loft", "Gulberg", "Italian", "Cozy", "Savory", ["Friends", "Date", "Birthday"], 2200, 1.2, "30% off on dine-in", "🍝", "LOFT-4821", [5, 5, 4, 5]),
    restaurant("r2", "Desi Dhaba", "Johar Town", "Pakistani", "Lively", "Spicy", ["Friends", "Family"], 900, 2.5, "20% off on family deals", "🍛", "DHABA-1175", [4, 5, 4]),
    restaurant("r3", "Tandoori Tales", "Model Town", "BBQ", "Family", "Spicy", ["Family", "Birthday"], 1500, 3.8, "Free dessert for 4+ people", "🍢", "TALES-9034", [4, 4, 5]),
    restaurant("r4", "Pizza Piazza", "DHA", "Pizza", "Lively", "Savory", ["Friends", "Birthday"], 1200, 5.2, "Buy 1 get 1 on Tuesdays", "🍕", "PIAZZA-5560", [4, 3, 4]),
    restaurant("r5", "Chai & Co", "Liberty", "Cafe", "Cozy", "Sweet", ["Friends", "Date"], 600, 1.8, "15% off on chai + snacks", "☕", "CHAI-2468", [5, 4, 4]),
    restaurant("r6", "Skyline Rooftop", "Gulberg", "Continental", "Romantic", "Mild", ["Date", "Business", "Birthday"], 3500, 4.4, "Free mocktail for couples", "🌃", "SKY-7712", [5, 4, 5]),
    restaurant("r7", "Karahi Junction", "Food Street", "Pakistani", "Lively", "Spicy", ["Family", "Friends"], 1100, 7.5, "10% off on karahi", "🍲", "KARAHI-3099", [4, 4, 3]),
    restaurant("r8", "Sweet Tooth Studio", "DHA", "Desserts", "Quiet", "Sweet", ["Date", "Birthday"], 800, 6, "Free scoop with any cake", "🍰", "SWEET-6643", [5, 5, 4]),
  ];

  rests[0].email = "food@loft.pk";

  const reviews = [];
  rests.forEach((restaurantItem) => {
    restaurantItem.rs.forEach((score, index) => {
      reviews.push({
        id: uid("v"),
        r: restaurantItem.id,
        u: "x",
        un: ["Ayesha", "Bilal", "Hamza", "Sana"][index % 4],
        s: score,
        t: [
          "Great food and service!",
          "Loved the ambience.",
          "Worth the visit.",
          "Will come again.",
        ][index % 4],
        d: "2026-11-0" + (index + 1),
      });
    });
  });

  return {
    users: [
      {
        id: "u1",
        name: "Eman Fatima",
        email: "demo@zaiqago.pk",
        phone: "0300-1234567",
        city: "Lahore",
        pw: "demo123",
        coins: 350,
        visits: 3,
      },
    ],
    rests,
    reviews,
    tx: [
      { u: "u1", t: "Visit at The Food Loft", c: 50, d: "2026-11-20" },
      { u: "u1", t: "Visit at Chai & Co", c: 50, d: "2026-11-28" },
      { u: "u1", t: "Visit at Desi Dhaba", c: 50, d: "2026-12-02" },
      { u: "u1", t: "Welcome bonus", c: 200, d: "2026-11-15" },
    ],
    tickets: [],
    vouchers: [],
    visits: [
      { u: "u1", r: "r1", d: "2026-11-20" },
      { u: "u1", r: "r5", d: "2026-11-28" },
      { u: "u1", r: "r2", d: "2026-12-02" },
    ],
    sess: null,
  };
}
