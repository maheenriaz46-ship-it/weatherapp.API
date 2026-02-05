const API_KEY = '681aed3d4ec34826b1744808261901';
const API_BASE_URL = 'https://api.weatherapi.com/v1/current.json';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const errorMessage = document.getElementById('errorMessage');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const weatherIcon = document.getElementById('weatherIcon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        showError('Please enter a city name!');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});

// Fetch weather function
async function getWeather(city) {
    hideError();
    weatherInfo.classList.add('hidden');

    try {
        const response = await fetch(`${API_BASE_URL}?key=${API_KEY}&q=${city}`);
        const data = await response.json();

        if (data.error) {
            showError(data.error.message);
            return;
        }

        displayWeather(data);
    } catch (error) {
        showError('Something went wrong! Try again.');
        console.log(error);
    }
}

function displayWeather(data) {
    cityName.textContent = `${data.location.name}, ${data.location.country}`;
    temperature.textContent = `${data.current.temp_c}°C`;
    condition.textContent = data.current.condition.text;
    weatherIcon.src = data.current.condition.icon;
    humidity.textContent = `Humidity: ${data.current.humidity}%`;
    windSpeed.textContent = `Wind: ${data.current.wind_kph} kph`;
    weatherInfo.classList.remove('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}
