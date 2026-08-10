import { useState, useEffect, useCallback } from 'react'
import { CITIES, fetchWeather, celsiusToFahrenheit } from '../utils/weatherApi'
import useLocalStorage from '../hooks/useLocalStorage'

export default function Home() {
  const [cityId, setCityId] = useState(CITIES[0].id)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [unit, setUnit] = useLocalStorage('skycast-unit', 'C') // 'C' | 'F'

  const selectedCity = CITIES.find((c) => c.id === cityId) ?? CITIES[0]

  const loadWeather = useCallback(async (city) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWeather(city.lat, city.lon)
      setWeather(data)
    } catch (err) {
      console.error(err)
      setError('Could not load weather data. Please try again.')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch on initial mount for the default city.
  // Dependency array intentionally lists only `cityId`'s owning object reference
  // via selectedCity's id — this avoids infinite render loops because loadWeather
  // is memoized with useCallback and does not change identity every render.
  useEffect(() => {
    loadWeather(selectedCity)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityId])

  const handleCityChange = (e) => {
    setCityId(e.target.value)
  }

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'))
  }

  const displayTemp = () => {
    if (!weather) return '—'
    const value =
      unit === 'C' ? weather.temperatureC : celsiusToFahrenheit(weather.temperatureC)
    return `${value.toFixed(1)}°${unit}`
  }

  return (
    <main className="page home-page">
      <section className="dashboard-card" aria-live="polite">
        <div className="dashboard-header">
          <h1>Weather Dashboard</h1>
          <button className="unit-toggle" onClick={toggleUnit} type="button">
            Switch to °{unit === 'C' ? 'F' : 'C'}
          </button>
        </div>

        <div className="controls">
          <label htmlFor="city-select">Choose a city</label>
          <select id="city-select" value={cityId} onChange={handleCityChange}>
            {CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
          <button
            className="refresh-btn"
            type="button"
            onClick={() => loadWeather(selectedCity)}
            disabled={loading}
          >
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {error && <p className="error-banner" role="alert">{error}</p>}

        {loading && !weather ? (
          <p className="loading-text">Loading weather for {selectedCity.name}…</p>
        ) : (
          weather && (
            <div className="weather-grid">
              <div className="weather-main">
                <p className="city-name">{selectedCity.name}</p>
                <p className="temperature">{displayTemp()}</p>
                <p className="conditions">{weather.conditions}</p>
              </div>
              <dl className="weather-details">
                <div>
                  <dt>Humidity</dt>
                  <dd>{weather.humidity}%</dd>
                </div>
                <div>
                  <dt>Wind Speed</dt>
                  <dd>{weather.windSpeed} km/h</dd>
                </div>
                <div>
                  <dt>Last Updated</dt>
                  <dd>{weather.time ? new Date(weather.time).toLocaleString() : '—'}</dd>
                </div>
              </dl>
            </div>
          )
        )}
      </section>

      <section className="tips-card">
        <h2>Tip</h2>
        <p>
          Your temperature-unit preference is saved automatically in your browser's
          local storage, so it will still be set to °{unit} the next time you visit.
        </p>
      </section>
    </main>
  )
}
