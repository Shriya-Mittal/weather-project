const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-image');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const weather_body = document.querySelector('.weather-body');
const location_not_found = document.querySelector('.location-not-found');

async function checkWeather(city) {
    if (city.trim() === "") return;

    const api_key = "ca3f0f2ebd46616e3405f52d9f42c1bc";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

    try {
        const weather_data = await fetch(url).then(response => response.json());

        if (weather_data.cod === "404") {
            location_not_found.style.display = "flex";
            weather_body.style.display = "none";
            console.log("City not found.");
            return;
        }

        location_not_found.style.display = "none";
        weather_body.style.display = "flex";

        temperature.innerHTML = `${Math.round(weather_data.main.temp)}°C`;
        description.innerHTML = `${weather_data.weather[0].description}`;
        humidity.innerHTML = `${weather_data.main.humidity}%`;
        wind_speed.innerHTML = `${weather_data.wind.speed} Km/H`;

        switch (weather_data.weather[0].main) {
            case 'Clouds':
                weather_img.src = "cloud.png";
                document.body.style.backgroundImage="url('cloudy.png')";
                break;
            case 'Clear':
                weather_img.src = "clear.png";
                document.body.style.backgroundImage="url('clearl.png')";
                break;
            case 'Rain':
                weather_img.src = "rain.png";
                document.body.style.backgroundImage="url('rainy.png')";
                break;
            case 'Mist':
                weather_img.src = "mist.png";
                document.body.style.backgroundImage="url('misty.png')";
                break;
            case 'Snow':
                weather_img.src = "snow.png";
                document.body.style.backgroundImage="url('snowy.png')";
                break;
            default:
                weather_img.src = "cloud.png";
                document.body.style.backgroundImage="url('cloudy.png')";
        }

        console.log(weather_data);

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
});
