export const FAVORITES_KEY = "mozambiqueTourismFavorites";

export async function loadDestinations() {
  const response = await fetch("/json/destinations.json");
  if (!response.ok) {
    throw new Error(`Could not load destinations (${response.status}).`);
  }
  const destinations = await response.json();
  if (!Array.isArray(destinations)) {
    throw new Error("Destination data has an unexpected format.");
  }
  return destinations;
}

export function getFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch (error) {
    console.error("Could not read saved destinations from localStorage.", error);
    return [];
  }
}

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const updated = favorites.includes(id)
    ? favorites.filter((favoriteId) => favoriteId !== id)
    : [...favorites, id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  updateFavoriteCount();
  return updated.includes(id);
}

export function updateFavoriteCount() {
  const count = document.querySelector("#saved-count");
  if (count) {
    count.textContent = String(getFavorites().length);
  }
}

export function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

export async function loadHeaderFooter() {
  const [headerResponse, footerResponse] = await Promise.all([
    fetch("/partials/header.html"),
    fetch("/partials/footer.html"),
  ]);
  if (!headerResponse.ok || !footerResponse.ok) {
    throw new Error("Could not load the site header or footer.");
  }
  const [header, footer] = await Promise.all([
    headerResponse.text(),
    footerResponse.text(),
  ]);
  document.querySelector("#header").innerHTML = header;
  document.querySelector("#footer").innerHTML = footer;
  updateFavoriteCount();
}
