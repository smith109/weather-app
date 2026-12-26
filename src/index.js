import { updateDisplay } from "./modules/dom.js";
import { getWeather } from "./modules/getWeather.js";
import { processWeatherData } from "./modules/processWeatherData.js";
import "./styles.css";

const searchForm = document.querySelector(".search-form");
searchForm.addEventListener("submit", submitSearchForm);

function submitSearchForm(e) {
  e.preventDefault();

  const searchInput = document.getElementById("location-search");
  const location = searchInput.value.trim();

  if (!location) return;

  searchWeather(location);
}

async function searchWeather(location) {
  try {
    const weather = await getWeather(location);
    const processedWeather = processWeatherData(weather);

    updateDisplay(processedWeather);
  } catch (error) {
    console.error(error);
  }
}
