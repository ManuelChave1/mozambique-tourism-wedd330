import { loadAttractions } from "./attractions.js";
import { loadWeather } from "./weather.js";
import { escapeHtml, getFavorites, loadDestinations, loadHeaderFooter, toggleFavorite, } from "./utils.mjs";

const detailContent = document.querySelector("#detail-content");
const params = new URLSearchParams(window.location.search);
const destinationId = params.get("id");

function renderDestination(destination) {
  document.title = `${destination.name} | Mozambique Tourism Guide`;
  detailContent.innerHTML = `
    <a class="back-link" href="/#explore">← Back to Destinations</a>
    <div class="detail-grid">
      <section class="detail-primary">
        <img class="detail-image" src="${escapeHtml(destination.image)}" alt="${escapeHtml(destination.name)}" />
        <div class="detail-title-row"><h1>${escapeHtml(destination.name)}</h1></div>
        <p class="province-line">⌖ ${escapeHtml(destination.province)} · ${escapeHtml(destination.location)}</p>
        <p class="detail-description">${escapeHtml(destination.description)}</p>
        <p class="activities-line">
          <strong>Activities:</strong>
          ${destination.activities.map((activity) => `<span class="activity-chip">✓ ${escapeHtml(activity)}</span>`).join("")}
        </p>
        <button class="button save-button" id="save-destination" type="button" aria-pressed="false"></button>
      </section>
      <aside class="detail-sidebar">
        <section class="info-card">
          <h2>☀ Weather Information</h2>
          <div class="weather-content" id="weather-content" aria-live="polite">
            <p class="loading-message">Loading current weather...</p>
          </div>
        </section>
        <section class="info-card">
          <h2>⌖ Nearby Attractions</h2>
          <div id="attractions-content" aria-live="polite"><p class="loading-message">Searching nearby attractions...</p></div>
        </section>
      </aside>
    </div>`;

  const saveButton = document.querySelector("#save-destination");
  function updateSaveButton() {
    const saved = getFavorites().includes(destination.id);
    saveButton.setAttribute("aria-pressed", String(saved));
    saveButton.textContent = saved ? "♥ Saved to Favorites" : "♡ Save to Favorites";
  }
  updateSaveButton();
  saveButton.addEventListener("click", () => {
    try {
      toggleFavorite(destination.id);
      updateSaveButton();
    } catch (error) {
      console.error("Could not save this destination.", error);
      saveButton.textContent = "Could not save destination";
    }
  });
  window.addEventListener("storage", updateSaveButton);

  loadWeather(destination, document.querySelector("#weather-content"));
  loadAttractions(destination, document.querySelector("#attractions-content"));
}

async function initialize() {
  try {
    await loadHeaderFooter();
    const destinations = await loadDestinations();
    const destination = destinations.find(({ id }) => id === destinationId);
    if (!destination) {
      detailContent.innerHTML = `
        <a class="back-link" href="/#explore">← Back to Destinations</a>
        <p class="error-message">This destination could not be found.</p>`;
      return;
    }
    renderDestination(destination);
  } catch (error) {
    console.error(error);
    detailContent.innerHTML = `
      <a class="back-link" href="/#explore">← Back to Destinations</a>
      <p class="error-message">Destination details could not be loaded. Please try again later.</p>`;
  }
}

initialize();
