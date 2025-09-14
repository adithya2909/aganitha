import { useState } from 'react'

export default function WeatherNow() {
  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [location, setLocation] = useState(null)
  const [weather, setWeather] = useState(null)

  async function handleSearch(e) {
    e.preventDefault()
    if (!city.trim()) {
      setError('Please enter a city name')
      return
    }

    setLoading(true)
    setError(null)
    setWeather(null)
    setLocation(null)

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      const geoRes = await fetch(geoUrl)
      const geoData = await geoRes.json()

      if (!geoData.results || geoData.results.length === 0) {
        setError('Location not found')
        setLoading(false)
        return
      }

      const place = geoData.results[0]
      setLocation(place)

      const { latitude, longitude } = place
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
      const weatherRes = await fetch(weatherUrl)
      const weatherData = await weatherRes.json()

      if (!weatherData.current_weather) {
        setError('No current weather data')
        setLoading(false)
        return
      }

      setWeather(weatherData.current_weather)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  function mapWeatherCode(code) {
    if (code === 0) return 'Clear sky ☀️'
    if ([1,2,3].includes(code)) return 'Cloudy ⛅'
    if ([45,48].includes(code)) return 'Fog 🌫️'
    if (code >= 51 && code <= 67) return 'Drizzle / Rain 🌦️'
    if (code >= 71 && code <= 77) return 'Snow 🌨️'
    if (code >= 80 && code <= 82) return 'Showers 🌧️'
    if (code >= 95) return 'Thunderstorm ⛈️'
    return 'Weather'
  }

  return (
    <section className="space-y-4">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city (e.g. London, Delhi)"
          className="flex-1 p-2 border rounded-lg border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium disabled:opacity-60"
        >
          {loading ? 'Searching...' : 'Get weather'}
        </button>
      </form>

      {error && <div className="text-red-600 font-medium">{error}</div>}

      {location && weather && (
        <div className="p-4 bg-white rounded-xl shadow-md">
          <h2 className="text-lg font-semibold text-slate-800">
            {location.name}{location.admin1 ? `, ${location.admin1}` : ''} — {location.country}
          </h2>
          <p className="text-slate-600 mt-1 mb-3 font-medium">{mapWeatherCode(weather.weathercode)}</p>
          <ul className="space-y-1 text-slate-700">
            <li><span className="font-semibold">Temperature:</span> {weather.temperature} °C</li>
            <li><span className="font-semibold">Windspeed:</span> {weather.windspeed} km/h</li>
            <li><span className="font-semibold">Wind direction:</span> {weather.winddirection}°</li>
            <li><span className="font-semibold">Local time:</span> {weather.time}</li>
          </ul>
        </div>
      )}
    </section>
  )
}
