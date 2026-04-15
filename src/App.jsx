import './App.css'

const metrics = [
  { label: 'Threats Detected', value: '28', change: '+14%' },
  { label: 'Assets Monitored', value: '1,254', change: '+6%' },
  { label: 'Open Tickets', value: '12', change: '-8%' },
  { label: 'Mean Response', value: '22 min', change: '−4 min' },
]

const incidents = [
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

const history = [
  { time: '09:04', event: 'Blocked suspicious login', type: 'response' },
  { time: '08:37', event: 'New vulnerability found', type: 'threat' },
  { time: '07:12', event: 'Phishing email quarantined', type: 'email' },
  { time: '06:28', event: 'Asset inventory updated', type: 'asset' },
]

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Cybersecurity Operations</p>
          <h1>Security Command Dashboard</h1>
          <p className="subtitle">
            Real-time threat monitoring, incident tracking, and risk intelligence.
          </p>
        </div>
        <div className="status-chip">
          <span className="status-dot"></span>
          Online monitoring active
        </div>
      </header>

      <section className="summary-grid">
        {metrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <p className="metric-label">{metric.label}</p>
            <h2>{metric.value}</h2>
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
            <span className="badge badge-alert">4 active</span>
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
              <div key={item.time} className="timeline-item">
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
