const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const resultDiv = document.getElementById("weather-result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();

  const apiKey = "19e9274bcc3cc8ff31bbf6924c39c7bd"; // Replace
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const icon = data.weather[0].icon;

    resultDiv.innerHTML = `
            <h2>Weather in ${city}</h2>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}" />
            <p>Description: ${description}</p>
            <p>Temperature: ${temperature} °C</p>
            <p>Humidity: ${humidity}%</p>
            <p>Wind Speed: ${windSpeed} m/s</p>
        `;
  } catch (error) {
    resultDiv.innerHTML = `<p style="color: red;"> Error:${error.message}</p>`;
  }
  resultDiv.classList.remove("hidden");
});
