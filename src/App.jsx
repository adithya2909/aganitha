import WeatherNow from './weathernow.jsx'

export default function App() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Weather Now</h1>
        <p className="text-slate-600">Quick current weather for any city</p>
      </header>
      <main>
        <WeatherNow />
      </main>
    </div>
  )
}

