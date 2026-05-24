const button = document.getElementById('checkBtn');
const output = document.getElementById('output');

async function fetchWeather() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true`;

  return new Promise((resolve, reject) => {
    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error("Network error");
        return response.json();
      })
      .then(data => resolve(data))
      .catch(err => reject(err));
  });
}

button.addEventListener('click', async () => {
  output.textContent = "Loading...";
  try {
    const data = await fetchWeather();
    const weather = data.current_weather;
    output.textContent = `🌡️ ${weather.temperature}°C | 🌬️ ${weather.windspeed} km/h`;
  } catch (error) {
    output.textContent = "Failed to fetch weather.";
  }
});
