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
    const weatherData = await getWeather(location);
    const processedData = processWeatherData(weatherData);

    console.log(processedData);
  } catch (error) {
    console.error(error);
  }
}
