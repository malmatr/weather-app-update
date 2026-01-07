// Select HTML elements
const currentTemp = document.querySelector("#current-temp");
const currentWindChill = document.querySelector("#current-windChill");
const currentHumidity = document.querySelector("#current-humid");
const currentWindSpeed = document.querySelector("#current-windSpeed");
const currentDesc = document.querySelector("#current-desc");
const weatherIcon = document.querySelector("#weather-icon");

// Fetch weather data
async function getWeather() {
  try {
    const response = await fetch(weatherURL);
    if (!response.ok) {
      throw new Error("Weather data not available");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    console.error(error);
  }
}

// Display weather data
function displayWeather(data) {
  const temp = data.main.temp;
  const windSpeed = data.wind.speed;
  const humidity = data.main.humidity;
  const description = data.weather[0].description;
  const icon = data.weather[0].icon;

  currentTemp.textContent = Math.round(temp);
  currentHumidity.textContent = humidity;
  currentWindSpeed.textContent = Math.round(windSpeed);
  currentDesc.textContent = description;

  weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  weatherIcon.alt = description;

  const windChill = calculateWindChill(temp, windSpeed);
  currentWindChill.textContent = windChill;
}

// Wind Chill formula
function calculateWindChill(temp, speed) {
  if (temp <= 50 && speed > 3) {
    return Math.round(
      35.74 +
        0.6215 * temp -
        35.75 * Math.pow(speed, 0.16) +
        0.4275 * temp * Math.pow(speed, 0.16)
    );
  } else {
    return "N/A";
  }
}

// Run the function
getWeather();
