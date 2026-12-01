// Clock and countdown display
const urlParams = new URLSearchParams(window.location.search);
const offset = Number(urlParams.get('offset')) || 0;

function updateClockAndCountdown() {
  const currentDate = new Date();
  const currentTime = currentDate.toTimeString().split(' ')[0];
  const seconds = Math.floor(currentDate.getTime() / 1000) + offset;
  const countdown = 180 - ((seconds % 180 + 180) % 180);

  document.getElementById('time').innerText = currentTime;
  document.getElementById('countdown').innerText = countdown;
}

// Weather presentation
function weatherCodeToIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 48) return '🌫️';
  if (code <= 67) return '🌧️';
  if (code <= 77) return '❄️';
  if (code <= 82) return '🌦️';
  if (code <= 99) return '⛈️';
  return '🌡️';
}

function renderCurrentWeather(currentWeather, dailyWeather) {
  const currentTemp = Math.round(currentWeather.temperature);
  const todayMax = Math.round(dailyWeather.temperature_2m_max[0]);
  const todayMin = Math.round(dailyWeather.temperature_2m_min[0]);
  const icon = weatherCodeToIcon(currentWeather.weathercode);

  document.getElementById('current-temp').innerText =
    currentTemp + '°C ' + icon;
  document.getElementById('current-extra').innerText =
    '最高 ' + todayMax + '° / 最低 ' + todayMin + '°';
}

function renderWeather(data) {
  renderCurrentWeather(data.current_weather, data.daily);
}

function fetchWeather() {
  const latitude = 24.15;
  const longitude = 120.68;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=Asia/Taipei`;

  fetch(url)
    .then(response => response.json())
    .then(renderWeather)
    .catch(error => console.error('Weather fetch error:', error));
}

// Page startup
function initializePage() {
  updateClockAndCountdown();
  fetchWeather();
}

setInterval(updateClockAndCountdown, 1000);
window.addEventListener('DOMContentLoaded', initializePage);
