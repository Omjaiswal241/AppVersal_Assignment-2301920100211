import { useState, useEffect } from 'react'
import { defaults, setIn } from './store'
import ContentTab from './components/ContentTab'
import StylingTab from './components/StylingTab'
import Preview from './components/Preview'

const Logo = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
    <rect x="3" y="14" width="22" height="9" rx="4.5" transform="rotate(-45 14 18)" fill="#0075e3" />
    <rect x="8" y="3" width="22" height="9" rx="4.5" transform="rotate(45 19 8)" fill="#ff6100" />
  </svg>
)

const getTheme = () => {
  try { const t = localStorage.getItem('theme'); if (t) return t } catch {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const ThemeToggle = ({ theme, onToggle }) => (
  <button className="themetog" onClick={onToggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
    <svg className="sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </svg>
    <svg className="moon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
  </button>
)

export default function App() {
  const [theme, setTheme] = useState(getTheme)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])
  const [cfg, setCfg] = useState(defaults)
  const [tab, setTab] = useState('content')
  const [page, setPage] = useState(0)
  const [banner, setBanner] = useState(true)
  const set = (p, v) => setCfg((c) => setIn(c, p.split('.'), v))
  const exportJson = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(cfg, null, 2)], { type: 'application/json' }))
    a.download = 'survey-campaign.json'
    a.click()
  }

  return (
    <>
      {banner && (
        <div className="banner">
          <span className="b2">Build a survey campaign</span><span className="b3">with a live mobile preview</span>
          <button className="bcta" onClick={() => setTab('styling')}>Try styling</button>
          <button className="bx" onClick={() => setBanner(false)} aria-label="Dismiss banner">✕</button>
        </div>
      )}
      <header className="nav">
        <div className="brand"><Logo /><b>Surveyform</b><span>Campaigns</span></div>
        <nav>
          <button className={tab === 'content' ? 'active' : ''} onClick={() => setTab('content')}>Content</button>
          <button className={tab === 'styling' ? 'active' : ''} onClick={() => setTab('styling')}>Styling</button>
        </nav>
        <div className="navr"><ThemeToggle theme={theme} onToggle={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} /><button className="ghostnav" onClick={() => { setCfg(defaults); setPage(0) }}>Reset</button><button className="orange" onClick={exportJson}>Export</button></div>
      </header>
      <div className="crumbs">Home <i>›</i> Survey Maker <i>›</i> Campaign Builder</div>
      <div className="rainbow" />
      <main>
        <section className="panel">
          {tab === 'content' ? <ContentTab cfg={cfg} set={set} setCfg={setCfg} setPage={setPage} /> : <StylingTab cfg={cfg} set={set} />}
        </section>
        <aside><Preview cfg={cfg} page={page} setPage={setPage} /></aside>
      </main>
    </>
  )
}
