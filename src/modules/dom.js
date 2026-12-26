export function updateDisplay(weather) {
  const { current } = weather;

  const locationName = document.querySelector(".location-name");
  const temperature = document.querySelector(".temperature");
  const conditions = document.querySelector(".conditions");
  const feelsLike = document.querySelector(".feels-like");

  locationName.textContent = weather.location;
  temperature.textContent = current.temperature + "°";
  conditions.textContent = current.conditions;
  feelsLike.textContent = current.feelsLike + "°";
}
