const input = document.querySelector('.search-bar input');
const button = document.querySelector('.search-bar button');
const weatherCards = document.querySelectorAll('.weather-card');

const apiKey = '745fdae9d37a4dd0bca24858251208';

function getDayName(dateStr) {
  const date = new Date(dateStr);
  const options = { weekday: 'long' };
  return date.toLocaleDateString('en-US', options);
}

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`
    );
    const data = await response.json();

    // Day 1 - Today
    const todayCard = weatherCards[0];
    todayCard.querySelector('h4').textContent = data.location.name;
    todayCard.querySelector('h2').textContent = `${data.current.temp_c}°C`;
    todayCard.querySelector('img').src = data.current.condition.icon;
    todayCard.querySelectorAll('p')[0].textContent = data.current.condition.text;
    todayCard.querySelectorAll('p')[1].textContent = `${data.current.humidity}%`;
    todayCard.querySelectorAll('p')[2].textContent = `${data.current.wind_kph} km/h`;
    todayCard.querySelectorAll('p')[3].textContent = data.current.wind_dir;

    // Days 2 and 3
    for (let i = 1; i <= 2; i++) {
      const forecast = data.forecast.forecastday[i];
      const card = weatherCards[i];

      card.querySelector('p').textContent = getDayName(forecast.date);
      card.querySelector('h2').textContent = `${forecast.day.avgtemp_c}°C`;
      card.querySelector('img').src = forecast.day.condition.icon;
      card.querySelectorAll('p')[1].textContent = forecast.day.condition.text;
    }
  } catch (error) {
    console.error('Error fetching weather data:', error);
    alert('City not found or API error');
  }
}

button.addEventListener('click', () => {
  const city = input.value.trim();
  if (city !== '') {
    getWeather(city);
  }
});
