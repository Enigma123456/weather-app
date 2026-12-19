import { getWeatherInfo } from '../utils/weatherCodes'
import { formatTemp } from '../utils/units'

function ForecastCard({ day, unit }) {
  const info = getWeatherInfo(day.weatherCode)

  const dateLabel = new Date(day.date + 'T00:00:00').toLocaleDateString('uk-UA', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })

  return (
    <div className="forecast-card">
      <div className="forecast-date">{dateLabel}</div>
      <div className="forecast-icon">{info.icon}</div>
      <div className="forecast-temps">
        <strong>{formatTemp(day.tempMax, unit)}</strong>
        <span>{formatTemp(day.tempMin, unit)}</span>
      </div>
      <div className="forecast-rain">💧 {day.rainChance}%</div>
    </div>
  )
}

export default ForecastCard