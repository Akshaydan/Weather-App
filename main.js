const searchBtn = document.getElementById('searchBtn');
const inputBox = document.querySelector('.inputBox');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');

const location_not = document.querySelector('.location-not-there');

const weather_body = document.querySelector('.weather-body');

async function weatherData(city) {
  if (city.trim() === '') {
    return;
  }
  if (city.trim() !== '') {
    localStorage.setItem('myCity', city);
  }
  const api_key = "f35995be8b63a34dcdc59c8a29caf1db";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;

  const weather_data = await fetch(`${url}`).then(response => response.json());
  if (Number(weather_data.cod) === 404) {
    location_not.style.display = 'flex';
    weather_body.style.display = 'none';
    return;
  }

  location_not.style.display = 'none';
  weather_body.style.display = 'flex';


  temperature.innerHTML = `${Math.round(weather_data.main.temp)}<sup>&deg;C</sup>`;
  description.innerHTML =
    weather_data.weather[0].description
      .replace(/\b\w/g, c => c.toUpperCase());
  

  humidity.innerHTML = `${weather_data.main.humidity}%`;
  wind_speed.innerHTML = `${Math.round(weather_data.wind.speed * 3.6)} Km/h`;

  switch (weather_data.weather[0].main) {
    case 'Clouds':
      weather_img.src = 'Assets/cloud.png';
      break;
    case 'Clear':
      weather_img.src = 'Assets/clear.png';
      break;
    case 'Rain':
      weather_img.src = 'Assets/rain.png';
      break;
    case 'Mist':
      weather_img.src = 'Assets/mist.png';
      break;
    case 'Snow':
      weather_img.src = 'Assets/snow.png';
      break;
    default:
      weather_img.src = 'Assets/404.png'
  }
}

searchBtn.addEventListener('click', () => {
  weatherData(inputBox.value.trim());
})

inputBox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    weatherData(inputBox.value.trim());
  }
})
const savedCity = localStorage.getItem('myCity');
if (savedCity) {
  weatherData(savedCity);
  inputBox.value = savedCity;
}

