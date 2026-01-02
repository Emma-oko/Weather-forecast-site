const apiKey = "24e042f647e9879bc0d8661ef3b67320";

const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');

const cityElem = document.getElementById('city');
const tempElem = document.getElementById('temp');
const descElem = document.getElementById('description');
const humidityElem = document.getElementById('humidity');
const windElem = document.getElementById('wind');

async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found or API error");
    }

    const data = await response.json();

    cityElem.textContent = data.name + ", " + data.sys.country;
    tempElem.textContent = data.main.temp + "°C";
    descElem.textContent = data.weather[0].description;
    humidityElem.textContent = "Humidity: " + data.main.humidity + "%";
    windElem.textContent = "Wind: " + data.wind.speed + " m/s";

  } catch (error) {
    alert(error.message);
  }
}

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if(city) getWeather(city);
});

// Optional: Fetch default city on load
window.addEventListener('load', () => {
  getWeather('London');
});