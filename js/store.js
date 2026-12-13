/* ------------------------------------------------------------------
   Application state
------------------------------------------------------------------- */
const KEY = "zg_v1";

let S = safeParse(KEY);
if (!S) S = seed();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (error) {
    /* Storage can be unavailable in private mode; the app still works in-memory. */
  }
}

save();

function me() {
  return S.sess && S.sess.role === "c"
    ? S.users.find((user) => user.id === S.sess.id)
    : null;
}

function mr() {
  return S.sess && S.sess.role === "r"
    ? S.rests.find((restaurant) => restaurant.id === S.sess.id)
    : null;
}

function getUser(id) {
  return S.users.find((user) => user.id === id);
}

function getRestaurant(id) {
  return S.rests.find((restaurant) => restaurant.id === id);
}

function avg(id) {
  const items = S.reviews.filter((review) => review.r === id);
  return items.length
    ? items.reduce((total, review) => total + review.s, 0) / items.length
    : 0;
}

function overallRating() {
  if (!S.reviews.length) return 0;
  return S.reviews.reduce((total, review) => total + review.s, 0) / S.reviews.length;
}
