/* ------------------------------------------------------------------
   Small, dependency-free helpers
------------------------------------------------------------------- */
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

/* Short alias used throughout the view templates. */
const SE = escapeHTML;

function uid(prefix) {
  return prefix + Math.random().toString(36).slice(2, 8);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function stars(rating) {
  const rounded = Math.round(Number(rating) || 0);
  return "★".repeat(rounded) + "☆".repeat(Math.max(0, 5 - rounded));
}

function money(amount) {
  return "Rs " + Number(amount || 0).toLocaleString("en-PK");
}

function initials(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(date) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return escapeHTML(date);
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/* A lightweight, deterministic QR-style graphic for demo restaurant codes. */
function qrSvg(code) {
  let hash = 0;
  for (const character of String(code)) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  const finder = (x, y, offsetX, offsetY) => {
    const a = x - offsetX;
    const b = y - offsetY;
    if (a < 0 || b < 0 || a > 6 || b > 6) return null;
    const ring = Math.max(Math.abs(a - 3), Math.abs(b - 3));
    return ring === 3 || ring <= 1;
  };

  let modules = "";
  for (let y = 0; y < 21; y += 1) {
    for (let x = 0; x < 21; x += 1) {
      hash = (hash * 1103515245 + 12345) >>> 0;
      let dark = finder(x, y, 0, 0);
      if (dark === null) dark = finder(x, y, 14, 0);
      if (dark === null) dark = finder(x, y, 0, 14);
      if (dark === null) {
        dark = ((hash >> 16) & 1) === 1;
        if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) {
          dark = false;
        }
      }
      if (dark) {
        modules += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" rx="1.4"/>`;
      }
    }
  }

  return `<svg viewBox="-10 -10 230 230" role="img" aria-label="QR code for ${SE(code)}" fill="#3B2416" shape-rendering="crispEdges"><rect x="-10" y="-10" width="230" height="230" rx="10" fill="#FFFFFF"/>${modules}</svg>`;
}

function safeParse(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch (error) {
    return null;
  }
}
