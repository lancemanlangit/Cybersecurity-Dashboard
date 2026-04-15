import { useEffect, useMemo, useState } from 'react'
import './App.css'

const initialMetrics = [
  { label: 'Threats Detected', value: 28, change: '+14%' },
  { label: 'Assets Monitored', value: 1254, change: '+6%' },
  { label: 'Open Tickets', value: 12, change: '-8' },
  { label: 'Mean Response', value: 22, unit: 'min', change: '−4 min' },
]

const initialIncidents = [
  {
    id: 'CVE-2026-2301',
    risk: 'Critical',
    status: 'Active',
    source: 'Web Firewall',
  },
  {
    id: 'IDS-Access-45',
    risk: 'High',
    status: 'Investigating',
    source: 'Network IDS',
  },
  {
    id: 'MAL-0219',
    risk: 'Medium',
    status: 'Closed',
    source: 'Endpoint',
  },
]

const eventPool = [
  { event: 'Blocked suspicious login', type: 'response' },
  { event: 'New vulnerability found', type: 'threat' },
  { event: 'Phishing email quarantined', type: 'email' },
  { event: 'Asset inventory updated', type: 'asset' },
  { event: 'Firewall rule updated', type: 'config' },
  { event: 'Malware signature deployed', type: 'threat' },
  { event: 'Endpoint scan completed', type: 'audit' },
]

const initialHistory = [
  { time: '09:04', event: 'Blocked suspicious login', type: 'response' },
  { time: '08:37', event: 'New vulnerability found', type: 'threat' },
  { time: '07:12', event: 'Phishing email quarantined', type: 'email' },
  { time: '06:28', event: 'Asset inventory updated', type: 'asset' },
]

const getCurrentTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

const updateMetric = (metric) => {
  const delta = Math.floor(Math.random() * 5) - 2
  const next = { ...metric }

  if (metric.label === 'Mean Response') {
    next.value = clamp(metric.value + delta, 16, 28)
    next.change = `${delta >= 0 ? '+' : '−'}${Math.abs(delta)} min`
  } else {
    const bounds = {
      'Threats Detected': [18, 40],
      'Assets Monitored': [1220, 1280],
      'Open Tickets': [8, 18],
    }
    const [min, max] = bounds[metric.label]
    next.value = clamp(metric.value + delta, min, max)
    const sign = delta >= 0 ? '+' : '-'
    next.change = `${sign}${Math.abs(delta)}${metric.label === 'Assets Monitored' ? '%' : ''}`
  }

  return next
}

function App() {
  const [metrics, setMetrics] = useState(initialMetrics)
  const [incidents, setIncidents] = useState(initialIncidents)
  const [history, setHistory] = useState(initialHistory)
  const [lastUpdated, setLastUpdated] = useState(getCurrentTime())

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((current) => current.map(updateMetric))

      setIncidents((current) => {
        const index = Math.floor(Math.random() * current.length)
        const statusOptions = ['Active', 'Investigating', 'Resolved', 'Closed']

        return current.map((incident, i) =>
          i === index
            ? { ...incident, status: statusOptions[Math.floor(Math.random() * statusOptions.length)] }
            : incident,
        )
      })

      setHistory((current) => {
        const nextEvent = eventPool[Math.floor(Math.random() * eventPool.length)]
        return [
          { time: getCurrentTime(), event: nextEvent.event, type: nextEvent.type },
          ...current.slice(0, 4),
        ]
      })

      setLastUpdated(getCurrentTime())
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  const metricRows = useMemo(
    () => metrics.map((metric) => ({
      ...metric,
      display: `${metric.value}${metric.unit ?? ''}`,
    })),
    [metrics],
  )

  return (
    <div className="app-shell cyber-shell">
      <div className="bg-grid" />
      <header className="topbar">
        <div>
          <p className="eyebrow">Cybersecurity Operations</p>
          <h1>Security Command Matrix</h1>
          <p className="subtitle">
            Real-time threat monitoring, incident tracking, and risk intelligence.
          </p>
        </div>
        <div className="status-chip">
          <span className="status-dot"></span>
          Live stream active
        </div>
      </header>

      <div className="live-panel">
        <span className="pulse-dot" />
        <p>
          Live data synced at <strong>{lastUpdated}</strong>
        </p>
      </div>

      <div className="security-flags">
        <span>IDS</span>
        <span>Firewall</span>
        <span>SIEM</span>
        <span>Response</span>
      </div>

      <section className="summary-grid">
        {metricRows.map((metric) => (
          <article key={metric.label} className="metric-card">
            <p className="metric-label">{metric.label}</p>
            <h2>{metric.display}</h2>
            <span className="metric-change">{metric.change}</span>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="main-panel card">
          <div className="panel-header">
            <div>
              <p className="panel-title">Threat Overview</p>
              <p className="panel-subtitle">Latest posture and active incident count.</p>
            </div>
            <span className="badge badge-alert">{incidents.filter((item) => item.status !== 'Closed').length} active</span>
          </div>

          <div className="overview-row">
            <div className="score-card">
              <p>Security score</p>
              <h2>86<span>%</span></h2>
              <p className="small-text">Based on detection coverage and response efficiency.</p>
            </div>
            <div className="chart-card">
              <div className="chart-bar" style={{ width: '92%' }}>
                <span>Firewall</span>
              </div>
              <div className="chart-bar" style={{ width: '78%' }}>
                <span>Endpoint</span>
              </div>
              <div className="chart-bar" style={{ width: '65%' }}>
                <span>Network</span>
              </div>
            </div>
          </div>

          <div className="incident-table">
            <div className="table-row table-head">
              <span>ID</span>
              <span>Risk</span>
              <span>Status</span>
              <span>Source</span>
            </div>
            {incidents.map((incident) => (
              <div key={incident.id} className="table-row">
                <span>{incident.id}</span>
                <span>{incident.risk}</span>
                <span>{incident.status}</span>
                <span>{incident.source}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="side-panel card">
          <div className="panel-header">
            <div>
              <p className="panel-title">Event Timeline</p>
              <p className="panel-subtitle">Recent actions and protection events.</p>
            </div>
          </div>

          <div className="timeline-list">
            {history.map((item) => (
              <div key={`${item.time}-${item.event}`} className="timeline-item">
                <div className="timeline-dot" />
                <div>
                  <p className="timeline-event">{item.event}</p>
                  <p className="timeline-meta">{item.time} • {item.type}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="highlight-panel">
            <p className="highlight-label">Top priority</p>
            <h3>Harden external network access</h3>
            <p>Review firewall rules and apply MFA for all remote sessions before end of day.</p>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default App
