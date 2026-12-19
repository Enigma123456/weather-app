import { getWeatherInfo } from '../utils/weatherCodes'
import { formatTemp, formatWind } from '../utils/units'

function CurrentWeather({ data, unit, isFavorite, onToggleFavorite }) {
  const info = getWeatherInfo(data.weather_code)

  return (
    <div className="current-weather">
      <div className="weather-header">
        <h2>
          {data.city}, {data.country}
        </h2>
        <button
          className={`star-button ${isFavorite ? 'active' : ''}`}
          onClick={onToggleFavorite}
          title={isFavorite ? 'Прибрати з обраних' : 'Додати в обрані'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
      <div className="weather-icon">{info.icon}</div>
      <div className="weather-temp">{formatTemp(data.temperature_2m, unit)}</div>
      <p className="weather-label">{info.label}</p>

      <div className="weather-details">
        <div>
          <span>Відчувається</span>
          <strong>{formatTemp(data.apparent_temperature, unit)}</strong>
        </div>
        <div>
          <span>Вологість</span>
          <strong>{data.relative_humidity_2m}%</strong>
        </div>
        <div>
          <span>Вітер</span>
          <strong>{formatWind(data.wind_speed_10m, unit)}</strong>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather