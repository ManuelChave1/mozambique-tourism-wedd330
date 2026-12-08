import {escapeHtml,getFavorites,loadDestinations,loadHeaderFooter,toggleFavorite} from "./utils.mjs";

const list = document.querySelector(".saved-list");

function renderFavorites(destinations) {
  const savedIds = new Set(getFavorites());
  const savedDestinations = destinations.filter(({ id }) => savedIds.has(id));
  if (!savedDestinations.length) {
    list.innerHTML = `
      <div class="empty-favorites">
        <p>You haven't saved any destinations yet.</p>
        <a class="button button-teal" href="/#explore">Explore destinations</a>
      </div>`;
    return;
  }

  list.innerHTML = savedDestinations.map((destination) => `
    <article class="saved-card">
      <img class="destination-image" src="${escapeHtml(destination.image)}" alt="${escapeHtml(destination.name)}" loading="lazy" />
      <div class="saved-card-content">
        <div>
          <h2>${escapeHtml(destination.name)}</h2>
          <p class="destination-province">${escapeHtml(destination.province)}</p>
        </div>
        <div class="saved-card-actions">
          <a class="button button-small button-teal" href="/details/details.html?id=${encodeURIComponent(destination.id)}">View Details</a>
          <button class="button button-small button-remove" type="button" data-remove="${escapeHtml(destination.id)}">Remove</button>
        </div>
      </div>
    </article>`).join("");
}

async function initialize() {
  try {
    await loadHeaderFooter();
    const destinations = await loadDestinations();
    renderFavorites(destinations);
    list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove]");
      if (!button) return;
      try {
        toggleFavorite(button.dataset.remove);
        renderFavorites(destinations);
      } catch (error) {
        console.error("Could not remove this saved destination.", error);
        list.insertAdjacentHTML("afterbegin", '<p class="error-message">Your browser could not update saved destinations.</p>');
      }
    });
    window.addEventListener("storage", () => renderFavorites(destinations));
  } catch (error) {
    console.error(error);
    list.innerHTML = '<p class="error-message">Saved destinations could not be loaded. Please try again later.</p>';
  }
}

initialize();
