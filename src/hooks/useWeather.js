import { useState, useEffect } from 'react'

export function useWeather(city) {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!city) return

    let ignore = false

    async function loadWeather() {
      setLoading(true)
      setError('')
      setWeather(null)
      setForecast([])

      try {
        // 1. Місто -> координати
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=uk`
        )
        const geoData = await geoRes.json()

        if (ignore) return

        if (!geoData.results) {
          setError('Місто не знайдено')
          return
        }

        const { latitude, longitude, name, country } = geoData.results[0]

        // 2. Координати -> поточна погода + прогноз на 7 днів
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
            `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code` +
            `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
            `&timezone=auto`
        )
        const weatherData = await weatherRes.json()

        if (ignore) return

        setWeather({ city: name, country, ...weatherData.current })

        // 3. Масиви API -> масив об'єктів для рендеру
        const daily = weatherData.daily
        const days = daily.time.map((date, i) => ({
          date,
          weatherCode: daily.weather_code[i],
          tempMax: daily.temperature_2m_max[i],
          tempMin: daily.temperature_2m_min[i],
          rainChance: daily.precipitation_probability_max[i],
        }))
        setForecast(days)
      } catch {
        if (!ignore) {
          setError('Не вдалося отримати дані. Перевірте інтернет-з’єднання.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadWeather()

    // Функція очищення: спрацює, коли city зміниться до завершення запиту
    return () => {
      ignore = true
    }
  }, [city])

  return { weather, forecast, loading, error }
}