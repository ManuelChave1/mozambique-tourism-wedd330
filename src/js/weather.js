const weatherDescriptions = {
  0: ["Clear sky", "☀"],
  1: ["Mainly clear", "🌤"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁"],
  45: ["Foggy", "🌫"],
  48: ["Depositing rime fog", "🌫"],
  51: ["Light drizzle", "🌦"],
  53: ["Drizzle", "🌦"],
  55: ["Heavy drizzle", "🌧"],
  61: ["Light rain", "🌧"],
  63: ["Rain", "🌧"],
  65: ["Heavy rain", "🌧"],
  71: ["Light snow", "🌨"],
  73: ["Snow", "🌨"],
  75: ["Heavy snow", "🌨"],
  77: ["Snow grains", "🌨"],
  80: ["Rain showers", "🌦"],
  81: ["Rain showers", "🌧"],
  82: ["Heavy rain showers", "🌧"],
  85: ["Snow showers", "🌨"],
  86: ["Heavy snow showers", "🌨"],
  95: ["Thunderstorm", "⛈"],
  96: ["Thunderstorm with hail", "⛈"],
  99: ["Thunderstorm with heavy hail", "⛈"],
};

export async function loadWeather(destination, container) {
  try {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.search = new URLSearchParams({
      latitude: destination.latitude,
      longitude: destination.longitude,
      current: "temperature_2m,weather_code",
      daily: "temperature_2m_max,temperature_2m_min",
      forecast_days: "1",
      timezone: "auto",
    });
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Weather request failed (${response.status}).`);
    const weather = await response.json();
    const current = weather.current;
    const daily = weather.daily;
    if (!current || !daily) throw new Error("Weather response is missing current conditions.");
    const [description, icon] = weatherDescriptions[current.weather_code] || ["Conditions unavailable", "☁"];
    container.innerHTML = `
      <span class="weather-icon" aria-hidden="true">${icon}</span>
      <div>
        <p class="weather-temperature">${Math.round(current.temperature_2m)}°C</p>
        <p class="weather-description">${description}</p>
        <p class="weather-range">High: ${Math.round(daily.temperature_2m_max[0])}°C · Low: ${Math.round(daily.temperature_2m_min[0])}°C</p>
      </div>
      <p class="weather-attribution">Weather data via Open-Meteo</p>`;
  } catch (error) {
    console.error("Could not load weather information.", error);
    container.innerHTML = '<p class="error-message">Weather information is unavailable right now.</p>';
  }
}
