import SearchBar from './components/SearchBar'
import UnitToggle from './components/UnitToggle'
import Favorites from './components/Favorites'
import CurrentWeather from './components/CurrentWeather'
import ForecastList from './components/ForecastList'
import { useWeather } from './hooks/useWeather'
import { useLocalStorage } from './hooks/useLocalStorage'
import './App.css'

function App() {
  const [city, setCity] = useLocalStorage('weather-city', '')
  const [unit, setUnit] = useLocalStorage('weather-unit', 'C')
  const [favorites, setFavorites] = useLocalStorage('weather-favorites', [])
  const { weather, forecast, loading, error } = useWeather(city)

  const isFavorite = weather ? favorites.includes(weather.city) : false

  function toggleFavorite() {
    if (!weather) return

    setFavorites((prev) =>
      prev.includes(weather.city)
        ? prev.filter((c) => c !== weather.city)
        : [...prev, weather.city]
    )
  }

  function removeFavorite(name) {
    setFavorites((prev) => prev.filter((c) => c !== name))
  }

  return (
    <div className="app">
      <h1>Прогноз погоди</h1>
      <SearchBar onSearch={setCity} />
      <UnitToggle unit={unit} onChange={setUnit} />
      <Favorites cities={favorites} onSelect={setCity} onRemove={removeFavorite} />

      {loading && <p className="status">Завантаження...</p>}
      {error && <p className="status error">{error}</p>}
      {weather && (
        <CurrentWeather
          data={weather}
          unit={unit}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      )}
      {forecast.length > 0 && <ForecastList days={forecast} unit={unit} />}
    </div>
  )
}

export default App