import { useState } from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

export default function Weather() {
    const [city, setCity] = useState('')
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const fetchWeather = async (e) => {
        e.preventDefault()
        if (!city.trim()) return
        setLoading(true)
        setError('')
        setWeather(null)
        try {
            const res = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
            )
            setWeather(res.data)
        } catch (err) {
            if (err.response?.status === 404) {
                setError(`City "${city}" not found. Please check the name and try again.`)
            } else if (err.response?.status === 401) {
                setError('API key issue. Please use a valid OpenWeather API key.')
            } else {
                setError('Unable to fetch weather. Please check your connection.')
            }
        } finally {
            setLoading(false)
        }
    }

    const getWindDirection = (deg) => {
        const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
        return dirs[Math.round(deg / 45) % 8]
    }

    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1><i className="fa-solid fa-cloud-sun"></i> Weather</h1>
                    <p>Real-time weather data powered by OpenWeather API</p>
                </div>
            </div>
            <div className="weather-container">
                <form className="weather-search-box" onSubmit={fetchWeather}>
                    <input
                        type="text"
                        className="form-control search-input flex-grow-1"
                        placeholder="Search city (e.g. London, Tokyo, Mumbai)..."
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        id="city-search"
                    />
                    <button
                        type="submit"
                        className="btn-primary-custom"
                        disabled={loading || !city.trim()}
                        style={{ whiteSpace: 'nowrap' }}
                    >
                        <i className="fa-solid fa-magnifying-glass"></i> Search
                    </button>
                </form>
                {loading && (
                    <div className="loading-container">
                        <div className="spinner" />
                        <p>Fetching weather data...</p>
                    </div>
                )}
                {error && (
                    <div className="error-box">
                        <div style={{ fontSize: '2rem', marginBottom: 10 }}><i className="fa-solid fa-triangle-exclamation"></i></div>
                        <p style={{ marginBottom: 0 }}>{error}</p>
                    </div>
                )}
                {weather && !loading && (
                    <div className="weather-card fade-in">
                        <img
                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                            alt={weather.weather[0].description}
                            className="weather-icon-img"
                        />
                        <div className="weather-city">{weather.name}</div>
                        <div className="weather-country">{weather.sys.country} • {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
                        <div className="weather-temp">{Math.round(weather.main.temp)}°C</div>
                        <div className="weather-desc">{weather.weather[0].description}</div>
                        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: 24 }}>
                            Feels like {Math.round(weather.main.feels_like)}°C
                        </div>
                        <div className="weather-stats">
                            <div className="weather-stat">
                                <div className="weather-stat-value"><i className="fa-solid fa-droplet"></i> {weather.main.humidity}%</div>
                                <div className="weather-stat-label">Humidity</div>
                            </div>
                            <div className="weather-stat">
                                <div className="weather-stat-value"><i className="fa-solid fa-wind"></i> {weather.wind.speed} m/s</div>
                                <div className="weather-stat-label">Wind • {getWindDirection(weather.wind.deg)}</div>
                            </div>
                            <div className="weather-stat">
                                <div className="weather-stat-value"><i className="fa-solid fa-gauge"></i> {weather.main.pressure} hPa</div>
                                <div className="weather-stat-label">Pressure</div>
                            </div>
                            <div className="weather-stat">
                                <div className="weather-stat-value"><i className="fa-solid fa-eye"></i> {(weather.visibility / 1000).toFixed(1)} km</div>
                                <div className="weather-stat-label">Visibility</div>
                            </div>
                            <div className="weather-stat">
                                <div className="weather-stat-value"><i className="fa-solid fa-sun"></i> {new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                <div className="weather-stat-label">Sunrise</div>
                            </div>
                            <div className="weather-stat">
                                <div className="weather-stat-value"><i className="fa-solid fa-moon"></i> {new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                <div className="weather-stat-label">Sunset</div>
                            </div>
                        </div>
                    </div>
                )}
                {!weather && !loading && !error && (
                    <div className="weather-placeholder">
                        <div className="placeholder-icon"><i className="fa-solid fa-earth-americas"></i></div>
                        <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Search for a city</p>
                        <p style={{ fontSize: '0.9rem', marginTop: 4 }}>Enter a city name above to get real-time weather data</p>
                    </div>
                )}
                {!weather && !loading && !error && (
                    <div style={{ textAlign: 'center', marginTop: 24 }}>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: 12 }}>Quick search:</p>
                        <div className="d-flex flex-wrap justify-content-center gap-2">
                            {['London', 'New York', 'Tokyo', 'Mumbai', 'Paris', 'Dubai'].map(c => (
                                <button
                                    key={c}
                                    onClick={() => { setCity(c); }}
                                    className="btn-outline-custom"
                                    style={{ fontSize: '0.85rem', padding: '6px 16px' }}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}
