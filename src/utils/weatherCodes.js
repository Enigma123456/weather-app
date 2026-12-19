const WEATHER_CODES = {
  0: { label: 'Ясно', icon: '☀️' },
  1: { label: 'Переважно ясно', icon: '🌤️' },
  2: { label: 'Мінлива хмарність', icon: '⛅' },
  3: { label: 'Похмуро', icon: '☁️' },
  45: { label: 'Туман', icon: '🌫️' },
  48: { label: 'Паморозний туман', icon: '🌫️' },
  51: { label: 'Легка мряка', icon: '🌦️' },
  53: { label: 'Мряка', icon: '🌦️' },
  55: { label: 'Сильна мряка', icon: '🌦️' },
  56: { label: 'Крижана мряка', icon: '🌧️' },
  57: { label: 'Сильна крижана мряка', icon: '🌧️' },
  61: { label: 'Невеликий дощ', icon: '🌧️' },
  63: { label: 'Дощ', icon: '🌧️' },
  65: { label: 'Сильний дощ', icon: '🌧️' },
  66: { label: 'Крижаний дощ', icon: '🌧️' },
  67: { label: 'Сильний крижаний дощ', icon: '🌧️' },
  71: { label: 'Невеликий сніг', icon: '🌨️' },
  73: { label: 'Сніг', icon: '🌨️' },
  75: { label: 'Сильний сніг', icon: '❄️' },
  77: { label: 'Снігова крупа', icon: '❄️' },
  80: { label: 'Невеликі зливи', icon: '🌦️' },
  81: { label: 'Зливи', icon: '🌧️' },
  82: { label: 'Сильні зливи', icon: '⛈️' },
  85: { label: 'Снігопад', icon: '🌨️' },
  86: { label: 'Сильний снігопад', icon: '❄️' },
  95: { label: 'Гроза', icon: '⛈️' },
  96: { label: 'Гроза з градом', icon: '⛈️' },
  99: { label: 'Сильна гроза з градом', icon: '⛈️' },
}

export function getWeatherInfo(code) {
  return WEATHER_CODES[code] || { label: 'Невідомо', icon: '❓' }
}