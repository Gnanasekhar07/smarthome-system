import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://edge-backend-y5ss.onrender.com/sensor-data/latest'

function App() {
  const [sensorData, setSensorData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [isVisible, setIsVisible] = useState(false)

  const fetchData = async () => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('Failed to fetch data')
      }
      const data = await response.json()
      setSensorData(data)
      setError(null)
      setLastUpdated(new Date())
      setIsVisible(true)
      
      // Reset visibility for animation
      setTimeout(() => setIsVisible(true), 100)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  useEffect(() => {
    // Initial fetch
    fetchData()
    setLoading(false)

    // Auto-refresh every 5 seconds
    const interval = setInterval(() => {
      fetchData()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return ''
    const date = new Date(timestamp)
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'normal':
        return 'green'
      case 'warm':
        return 'orange'
      case 'high risk':
        return 'red'
      default:
        return 'gray'
    }
  }

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'normal':
        return 'status-normal'
      case 'warm':
        return 'status-warm'
      case 'high risk':
        return 'status-high-risk'
      default:
        return 'status-unknown'
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🌍 Smart Environment Monitor (Edge Computing)</h1>
      </header>

      <main className="main-content">
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error-message">⚠️ Error: {error}</p>
            <button onClick={fetchData} className="retry-btn">Retry</button>
          </div>
        )}

        {!loading && !error && sensorData && (
          <div className={`dashboard ${isVisible ? 'fade-in' : ''}`}>
            <div className="metrics-grid">
              {/* Temperature Card */}
              <div className="metric-card">
                <div className="metric-icon">🌡️</div>
                <div className="metric-label">Temperature</div>
                <div className="metric-value">{sensorData.temperature}°C</div>
              </div>

              {/* Humidity Card */}
              <div className="metric-card">
                <div className="metric-icon">💧</div>
                <div className="metric-label">Humidity</div>
                <div className="metric-value">{sensorData.humidity}%</div>
              </div>

              {/* Heat Index Card */}
              <div className="metric-card">
                <div className="metric-icon">🔥</div>
                <div className="metric-label">Heat Index</div>
                <div className="metric-value">{sensorData.heatIndex}°C</div>
              </div>

              {/* Status Card */}
              <div className={`metric-card status-card ${getStatusClass(sensorData.status)}`}>
                <div className="metric-icon">
                  {sensorData.status === 'Normal' ? '✅' : 
                   sensorData.status === 'Warm' ? '⚠️' : '🚨'}
                </div>
                <div className="metric-label">Status</div>
                <div className="metric-value" style={{ color: getStatusColor(sensorData.status) }}>
                  {sensorData.status}
                </div>
              </div>
            </div>

            {/* Timestamp */}
            <div className="timestamp">
              <p>Last Updated: {formatTimestamp(sensorData.timestamp)}</p>
              <p className="auto-refresh">🔄 Auto-refreshing every 5 seconds</p>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Built using Edge Computing Architecture</p>
      </footer>
    </div>
  )
}

export default App
