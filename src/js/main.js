import { escapeHtml, getFavorites, loadDestinations, loadHeaderFooter, toggleFavorite, updateFavoriteCount } from "./utils.mjs";

const grid = document.querySelector(".destination-grid");
const searchInput = document.querySelector("#destination-search");
const provinceFilter = document.querySelector("#province-filter");
const activityFilter = document.querySelector("#activity-filter");
const resultCount = document.querySelector("#result-count");
const status = document.querySelector("#destination-status");

function destinationCard(destination) {
  return `
    <article class="destination-card">
      <img class="destination-image" src="${escapeHtml(destination.image)}" alt="${escapeHtml(destination.name)}" loading="lazy" />
      <div class="destination-card-content">
        <h2>${escapeHtml(destination.name)}</h2>
        <p class="destination-province">${escapeHtml(destination.province)}</p>
        <div class="card-actions">
          <a class="button button-small button-teal" href="/details/details.html?id=${encodeURIComponent(destination.id)}">View Details</a>
          <button class="button button-small favorite-toggle" type="button" data-favorite="${escapeHtml(destination.id)}" aria-pressed="false">♡ Save</button>
        </div>
      </div>
    </article>`;
}

function updateCardFavoriteButtons() {
  const saved = new Set(getFavorites());
  grid.querySelectorAll("[data-favorite]").forEach((button) => {
    const isSaved = saved.has(button.dataset.favorite);
    button.setAttribute("aria-pressed", String(isSaved));
    button.textContent = isSaved ? "♥ Saved" : "♡ Save";
  });
}

function renderDestinations(destinations) {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const province = provinceFilter.value;
  const activity = activityFilter.value;
  const filtered = destinations.filter((destination) => {
    const matchesText = [destination.name, destination.province, destination.location, destination.description]
      .some((value) => value.toLocaleLowerCase().includes(query));
    return matchesText
      && (!province || destination.province === province)
      && (!activity || destination.activities.includes(activity));
  });

  grid.innerHTML = filtered.map(destinationCard).join("");
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "destination" : "destinations"} found`;
  status.hidden = filtered.length > 0;
  status.textContent = filtered.length ? "" : "No destinations match your search and filters.";
  updateCardFavoriteButtons();
}

async function initialize() {
  try {
    await loadHeaderFooter();
  } catch (error) {
    console.error(error);
  }

  try {
    status.textContent = "Loading destinations...";
    const destinations = await loadDestinations();
    [...new Set(destinations.map(({ province }) => province))].sort().forEach((province) => {
      provinceFilter.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(province)}">${escapeHtml(province)}</option>`);
    });
    [...new Set(destinations.flatMap(({ activities }) => activities))].sort().forEach((activity) => {
      activityFilter.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(activity)}">${escapeHtml(activity)}</option>`);
    });
    renderDestinations(destinations);
    searchInput.addEventListener("input", () => renderDestinations(destinations));
    provinceFilter.addEventListener("change", () => renderDestinations(destinations));
    activityFilter.addEventListener("change", () => renderDestinations(destinations));
    document.querySelector("#search-button").addEventListener("click", () => renderDestinations(destinations));
    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-favorite]");
      if (!button) return;
      try {
        toggleFavorite(button.dataset.favorite);
        updateCardFavoriteButtons();
      } catch (error) {
        console.error("Could not save this destination.", error);
        status.hidden = false;
        status.textContent = "Your browser could not save this destination.";
      }
    });
    window.addEventListener("storage", () => {
      updateCardFavoriteButtons();
      updateFavoriteCount();
    });
    updateFavoriteCount();
  } catch (error) {
    console.error(error);
    grid.innerHTML = "";
    resultCount.textContent = "";
    status.hidden = false;
    status.textContent = "Destinations could not be loaded. Please try again later.";
  }
}

initialize();
