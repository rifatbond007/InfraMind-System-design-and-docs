// Docs chrome, matching the landing page: a top bar (logo, home link, GitHub, theme) and a sticky
// sidebar listing the sections with their status. On narrow screens the sidebar becomes a scrolling strip.
import { useEffect, useState } from 'react'

const GITHUB = 'https://github.com/rifatbond007/inframind-core'

const links = [
  { href: '#overview',     label: 'Overview',      s: 'built' },
  { href: '#decide',       label: 'Your decision', s: 'changed' },
  { href: '#architecture', label: 'Architecture',  s: 'built' },
  { href: '#testbed',      label: 'Testbed',       s: 'built' },
  { href: '#ingestion',    label: 'Ingestion',     s: 'built' },
  { href: '#detection',    label: 'Detection',     s: 'built' },
  { href: '#correlation',  label: 'Correlation',   s: 'built' },
  { href: '#rca',          label: 'Root cause',    s: 'built' },
  { href: '#alerting',     label: 'Alerting',      s: 'built' },
  { href: '#evaluation',   label: 'Evaluation',    s: 'changed' },
  { href: '#packaging',    label: 'Packaging',     s: 'built' },
  { href: '#decisions',    label: 'Decisions',     s: null },
  { href: '#stack',        label: 'Stack',         s: null },
]

// Same mark as the landing page: two linked nodes, symptom and root cause.
function Logo({ size = 28 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="9.5" cy="16" r="6" className="logo-ring" />
      <path d="M15.5 16h3" className="logo-link" />
      <circle cx="23" cy="16" r="5.4" className="logo-dot" />
    </svg>
  )
}

function GitHubIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>
}

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button type="button" className="icon-btn" onClick={() => setTheme(next)} aria-label={`Switch to ${next} mode`}>
      {theme === 'dark' ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
      )}
    </button>
  )
}

export function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a href="/" className="brand" aria-label="InfraMind home"><Logo /><span className="wordmark">InfraMind</span></a>
        <span className="topbar-tag">System design</span>
        <div className="topbar-right">
          <a href="/" className="top-link">Home</a>
          <a href={GITHUB} className="top-link gh" aria-label="InfraMind on GitHub"><GitHubIcon /><span>GitHub</span></a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default function Navbar({ active }) {
  return (
    <aside className="sidebar" aria-label="Sections">
      <p className="side-label">On this page</p>
      <nav className="side-links">
        {links.map(l => (
          <a key={l.href} href={l.href} className={'side-link' + (active === l.href.slice(1) ? ' active' : '')}>
            <span className={'dot ' + (l.s || 'none')} aria-hidden="true" />
            {l.label}
          </a>
        ))}
      </nav>
      <div className="side-key">
        <span><span className="dot built" />built</span>
        <span><span className="dot changed" />needs attention</span>
        <span><span className="dot planned" />planned</span>
      </div>
    </aside>
  )
}
