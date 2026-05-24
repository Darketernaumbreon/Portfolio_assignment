import { useState } from 'react';
import axios from 'axios';
import './Weather.css';

export default function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=ea41a9ad4e12d3ce2dda8ab10326ee79`
      );
      setWeather(response.data);
    } catch (err) {
      setError('City not found. Please try again.');
      setWeather(null);
      console.error('Error fetching weather:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = () => {
    setUnit(unit === 'metric' ? 'imperial' : 'metric');
    setWeather(null);
  };

  const getWeatherIcon = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('clear') || desc.includes('sunny')) return '☀️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('thunder')) return '⛈️';
    if (desc.includes('wind')) return '💨';
    return '🌡️';
  };

  return (
    <div className="weather-container">
      <div className="weather-content">
        <h1>Weather Forecast</h1>
        <p className="weather-intro">Check the weather for any city in the world</p>

        <div className="weather-search-section">
          <form onSubmit={handleSearch} className="weather-form">
            <div className="search-group">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name (e.g., London, New York, Tokyo)"
                className="weather-input"
              />
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? '🔍 Searching...' : '🔍 Search'}
              </button>
            </div>
          </form>

          <div className="unit-toggle">
            <label className="toggle-label">
              Temperature Unit:
              <button
                type="button"
                onClick={toggleUnit}
                className="toggle-btn"
              >
                {unit === 'metric' ? '°C (Celsius)' : '°F (Fahrenheit)'}
              </button>
            </label>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {weather && (
          <div className="weather-card">
            <div className="weather-header">
              <div className="location-info">
                <h2>{weather.name}, {weather.sys.country}</h2>
                <p className="coordinates">
                  📍 Lat: {weather.coord.lat.toFixed(2)}° | Lon: {weather.coord.lon.toFixed(2)}°
                </p>
              </div>
              <div className="weather-icon-large">
                {getWeatherIcon(weather.weather[0].description)}
              </div>
            </div>

            <div className="weather-main-info">
              <div className="temp-display">
                <div className="current-temp">
                  {Math.round(weather.main.temp)}°{unit === 'metric' ? 'C' : 'F'}
                </div>
                <div className="weather-description">
                  {weather.weather[0].main} - {weather.weather[0].description}
                </div>
              </div>
            </div>

            <div className="weather-details-grid">
              <div className="detail-card">
                <div className="detail-icon">🌡️</div>
                <h4>Feels Like</h4>
                <p>{Math.round(weather.main.feels_like)}°{unit === 'metric' ? 'C' : 'F'}</p>
              </div>

              <div className="detail-card">
                <div className="detail-icon">💧</div>
                <h4>Humidity</h4>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="detail-card">
                <div className="detail-icon">💨</div>
                <h4>Wind Speed</h4>
                <p>{weather.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</p>
              </div>

              <div className="detail-card">
                <div className="detail-icon">🔽</div>
                <h4>Pressure</h4>
                <p>{weather.main.pressure} mb</p>
              </div>

              <div className="detail-card">
                <div className="detail-icon">👁️</div>
                <h4>Visibility</h4>
                <p>{(weather.visibility / 1000).toFixed(1)} km</p>
              </div>

              <div className="detail-card">
                <div className="detail-icon">↔️</div>
                <h4>Wind Direction</h4>
                <p>{weather.wind.deg}°</p>
              </div>
            </div>

            <div className="weather-extra-info">
              <div className="extra-card">
                <h4>🌅 Sunrise & Sunset</h4>
                <p>
                  Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
                </p>
                <p>
                  Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
                </p>
              </div>

              <div className="extra-card">
                <h4>📊 Temperature Range</h4>
                <p>
                  Max: {Math.round(weather.main.temp_max)}°{unit === 'metric' ? 'C' : 'F'}
                </p>
                <p>
                  Min: {Math.round(weather.main.temp_min)}°{unit === 'metric' ? 'C' : 'F'}
                </p>
              </div>

              <div className="extra-card">
                <h4>☁️ Cloud Coverage</h4>
                <p>{weather.clouds.all}%</p>
              </div>
            </div>

            <div className="weather-updated">
              Last updated: {new Date(weather.dt * 1000).toLocaleString()}
            </div>
          </div>
        )}

        {!weather && !error && (
          <div className="empty-state">
            <div className="empty-icon">🌍</div>
            <p>Search for a city to see the current weather</p>
          </div>
        )}
      </div>
    </div>
  );
}
