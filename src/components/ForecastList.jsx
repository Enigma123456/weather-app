import ForecastCard from './ForecastCard'

function ForecastList({ days, unit }) {
  return (
    <div className="forecast">
      <h3>Прогноз на 7 днів</h3>
      <div className="forecast-list">
        {days.map((day) => (
          <ForecastCard key={day.date} day={day} unit={unit} />
        ))}
      </div>
    </div>
  )
}

export default ForecastList