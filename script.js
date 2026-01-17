async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "86b766ba2295a38a5f2da90811def456";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const weatherInfo = document.getElementById("weatherInfo");
  weatherInfo.innerHTML = "Loading...";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    const html = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>☁ Condition: ${data.weather[0].description}</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
    `;
    weatherInfo.innerHTML = html;
  } catch (error) {
    weatherInfo.innerHTML = `<p style="color: red;">${error.message}</p>`;
  }
}
