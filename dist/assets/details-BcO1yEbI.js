import{e as o,l as u,a as h,t as m,g as w}from"./utils-DAR0GBRy.js";async function v(e,r){const{latitude:t,longitude:a}=e,c=`
    [out:json][timeout:20];
    (
      nwr(around:10000,${t},${a})["tourism"~"attraction|museum|viewpoint"];
      nwr(around:10000,${t},${a})["historic"];
      nwr(around:10000,${t},${a})["leisure"="park"];
    );
    out center tags 15;`;try{const n=await fetch("https://overpass-api.de/api/interpreter",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:`data=${encodeURIComponent(c)}`});if(!n.ok)throw new Error(`Attractions request failed (${n.status}).`);const i=await n.json(),l=new Set,d=(i.elements||[]).map(s=>s.tags?.name).filter(s=>!s||l.has(s)?!1:(l.add(s),!0)).slice(0,8);r.innerHTML=`${d.length?`<ul class="attraction-list">${d.map(s=>`<li>${o(s)}</li>`).join("")}</ul>`:'<p class="empty-state">No nearby attractions found.</p>'}
      <p class="attraction-attribution">Data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></p>`}catch(n){console.error("Could not load nearby attractions.",n),r.innerHTML='<p class="error-message">Nearby attractions are unavailable right now.</p>'}}const g={0:["Clear sky","☀"],1:["Mainly clear","🌤"],2:["Partly cloudy","⛅"],3:["Overcast","☁"],45:["Foggy","🌫"],48:["Depositing rime fog","🌫"],51:["Light drizzle","🌦"],53:["Drizzle","🌦"],55:["Heavy drizzle","🌧"],61:["Light rain","🌧"],63:["Rain","🌧"],65:["Heavy rain","🌧"],71:["Light snow","🌨"],73:["Snow","🌨"],75:["Heavy snow","🌨"],77:["Snow grains","🌨"],80:["Rain showers","🌦"],81:["Rain showers","🌧"],82:["Heavy rain showers","🌧"],85:["Snow showers","🌨"],86:["Heavy snow showers","🌨"],95:["Thunderstorm","⛈"],96:["Thunderstorm with hail","⛈"],99:["Thunderstorm with heavy hail","⛈"]};async function y(e,r){try{const t=new URL("https://api.open-meteo.com/v1/forecast");t.search=new URLSearchParams({latitude:e.latitude,longitude:e.longitude,current:"temperature_2m,weather_code",daily:"temperature_2m_max,temperature_2m_min",forecast_days:"1",timezone:"auto"});const a=await fetch(t);if(!a.ok)throw new Error(`Weather request failed (${a.status}).`);const c=await a.json(),n=c.current,i=c.daily;if(!n||!i)throw new Error("Weather response is missing current conditions.");const[l,d]=g[n.weather_code]||["Conditions unavailable","☁"];r.innerHTML=`
      <span class="weather-icon" aria-hidden="true">${d}</span>
      <div>
        <p class="weather-temperature">${Math.round(n.temperature_2m)}°C</p>
        <p class="weather-description">${l}</p>
        <p class="weather-range">High: ${Math.round(i.temperature_2m_max[0])}°C · Low: ${Math.round(i.temperature_2m_min[0])}°C</p>
      </div>
      <p class="weather-attribution">Weather data via Open-Meteo</p>`}catch(t){console.error("Could not load weather information.",t),r.innerHTML='<p class="error-message">Weather information is unavailable right now.</p>'}}const p=document.querySelector("#detail-content"),f=new URLSearchParams(window.location.search),$=f.get("id");function b(e){document.title=`${e.name} | Mozambique Tourism Guide`,p.innerHTML=`
    <a class="back-link" href="/#explore">← Back to Destinations</a>
    <div class="detail-grid">
      <section class="detail-primary">
        <img class="detail-image" src="${o(e.image)}" alt="${o(e.name)}" />
        <div class="detail-title-row"><h1>${o(e.name)}</h1></div>
        <p class="province-line">⌖ ${o(e.province)} · ${o(e.location)}</p>
        <p class="detail-description">${o(e.description)}</p>
        <p class="activities-line">
          <strong>Activities:</strong>
          ${e.activities.map(a=>`<span class="activity-chip">✓ ${o(a)}</span>`).join("")}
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
    </div>`;const r=document.querySelector("#save-destination");function t(){const a=w().includes(e.id);r.setAttribute("aria-pressed",String(a)),r.textContent=a?"♥ Saved to Favorites":"♡ Save to Favorites"}t(),r.addEventListener("click",()=>{try{m(e.id),t()}catch(a){console.error("Could not save this destination.",a),r.textContent="Could not save destination"}}),window.addEventListener("storage",t),y(e,document.querySelector("#weather-content")),v(e,document.querySelector("#attractions-content"))}async function L(){try{await u();const r=(await h()).find(({id:t})=>t===$);if(!r){p.innerHTML=`
        <a class="back-link" href="/#explore">← Back to Destinations</a>
        <p class="error-message">This destination could not be found.</p>`;return}b(r)}catch(e){console.error(e),p.innerHTML=`
      <a class="back-link" href="/#explore">← Back to Destinations</a>
      <p class="error-message">Destination details could not be loaded. Please try again later.</p>`}}L();
