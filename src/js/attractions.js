import { escapeHtml } from "./utils.mjs";

export async function loadAttractions(destination, container) {
  const { latitude, longitude } = destination;
  const query = `
    [out:json][timeout:20];
    (
      nwr(around:10000,${latitude},${longitude})["tourism"~"attraction|museum|viewpoint"];
      nwr(around:10000,${latitude},${longitude})["historic"];
      nwr(around:10000,${latitude},${longitude})["leisure"="park"];
    );
    out center tags 15;`;

  try {
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: `data=${encodeURIComponent(query)}`,
    });
    if (!response.ok) throw new Error(`Attractions request failed (${response.status}).`);
    const data = await response.json();
    const seen = new Set();
    const attractions = (data.elements || [])
      .map((element) => element.tags?.name)
      .filter((name) => {
        if (!name || seen.has(name)) return false;
        seen.add(name);
        return true;
      })
      .slice(0, 8);

    container.innerHTML = `${attractions.length
      ? `<ul class="attraction-list">${attractions.map((name) => `<li>${escapeHtml(name)}</li>`).join("")}</ul>`
      : '<p class="empty-state">No nearby attractions found.</p>'}
      <p class="attraction-attribution">Data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></p>`;
  } catch (error) {
    console.error("Could not load nearby attractions.", error);
    container.innerHTML = '<p class="error-message">Nearby attractions are unavailable right now.</p>';
  }
}
