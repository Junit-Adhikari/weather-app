const CITIES = [
  { id: 'new-york', name: 'New York, USA', lat: 40.7128, lon: -74.006 },
  { id: 'san-francisco', name: 'San Francisco, USA', lat: 37.7749, lon: -122.4194 },
  { id: 'london', name: 'London, UK', lat: 51.5074, lon: -0.1278 },
  { id: 'tokyo', name: 'Tokyo, Japan', lat: 35.6895, lon: 139.6917 }
]

const WEATHER_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
}

const getConditionLabel = (code) => WEATHER_CODES[code] || 'Unknown conditions'

const celsiusToFahrenheit = (celsius) => (celsius * 9) / 5 + 32

async function fetchWeather(latitude, longitude) {
  const query = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current_weather: 'true',
    hourly: 'relativehumidity_2m',
    timezone: 'auto'
  })

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`)
  if (!response.ok) {
    throw new Error('Weather API request failed')
  }

  const data = await response.json()
  const current = data.current_weather

  if (!current) {
    throw new Error('Weather API returned invalid current weather data')
  }

  const currentTime = current.time
  let humidity = null

  if (data.hourly?.time && Array.isArray(data.hourly.time)) {
    const index = data.hourly.time.indexOf(currentTime)
    if (index !== -1) {
      humidity = data.hourly.relativehumidity_2m?.[index] ?? null
    }
  }

  return {
    temperatureC: Number(current.temperature),
    windSpeed: Number(current.windspeed),
    humidity: humidity !== null ? Number(humidity) : '—',
    conditions: getConditionLabel(current.weathercode),
    time: current.time
  }
}

export { CITIES, fetchWeather, celsiusToFahrenheit }
