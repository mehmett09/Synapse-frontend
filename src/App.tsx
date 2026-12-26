import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './components/LanguageSwitcher'
import ParticleDrift from './ParticleDrift'
import './App.css'

function Brand() {
  return <a className="brand" href="#baslangic">
    <img src="/brand/synapse-logo.png" alt="" />Synapse
  </a>
}

function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <header>
      <nav className="wrap" aria-label={t('nav.label')}
        onClick={event => {
          if (event.target instanceof Element && event.target.closest('a')) setOpen(false)
        }}
        onKeyDown={event => {
          if (event.key === 'Escape' && open) {
            setOpen(false)
            event.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
          }
        }}>
        <Brand />
        <button className="menu-toggle" aria-expanded={open} aria-controls="links" aria-label={t(open ? 'nav.close' : 'nav.open')}
          onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24"><path d={open ? 'M5 5L19 19M19 5L5 19' : 'M2 8H22M2 16H22'} /></svg>
        </button>
        <div id="links" className={open ? 'open' : ''}>
          <a href="#ozellikler">{t('nav.features')}</a>
          <a href="#nasil">{t('nav.how')}</a>
          <a href="#vizyon">{t('nav.vision')}</a>
          <a className="compact-explore" href="#ozellikler">{t('nav.explore')}</a>
        </div>
        <LanguageSwitcher />
        <a className="btn" href="#ozellikler">{t('nav.explore')}</a>
      </nav>
    </header>
  )
}

function Hero() {
  const { t } = useTranslation()
  return (
    <section className="hero">
      <ParticleDrift />
      <div className="intro">
        <div className="label">{t('hero.label')}</div>
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.description')}</p>
        <div className="actions">
          <a className="btn primary" href="#ozellikler">{t('hero.explore')}
            <svg viewBox="0 0 24 24"><path d="M3 12H20M13 5L20 12L13 19"/></svg>
          </a>
          <a className="btn" href="#nasil">{t('nav.how')}</a>
        </div>
        <small>{t('hero.status')}</small>
      </div>
    </section>
  )
}

const features = [
  ['collect', 'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17'],
  ['connect', 'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2'],
  ['act', 'M2 6L4 8L8 3M11 6H22M2 17L4 19L8 14M11 17H22'],
]

function Features() {
  const { t } = useTranslation()
  return <section className="wrap block" id="ozellikler">
    <h2>{t('features.title')}</h2>
    <div className="grid">
      {features.map(([id, path]) =>
        <article key={id}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path}/></svg>
          <h3>{t(`features.${id}.title`)}</h3>
          <p>{t(`features.${id}.description`)}</p>
        </article>
      )}
    </div>
  </section>
}

const steps = [
  'collect',
  'relate',
  'use',
]

function HowItWorks() {
  const { t } = useTranslation()
  return <section className="wrap block" id="nasil">
    <h2>{t('how.title')}</h2>
    <ol className="grid">
      {steps.map((id, i) =>
        <li key={id}><span>0{i + 1}</span><h3>{t(`how.${id}.title`)}</h3>
          <p>{t(`how.${id}.description`)}</p></li>
      )}
    </ol>
  </section>
}

function Vision() {
  const { t } = useTranslation()
  return <section className="wrap block" id="vizyon">
    <h2>{t('vision.title')}</h2>
    <p>{t('vision.description')}</p>
  </section>
}

function Footer() {
  const { t } = useTranslation()
  return <footer><div className="wrap"><Brand /><p>{t('footer.tagline')}</p></div></footer>
}

export default function App() {
  return <>
    <Navbar />
    <main id="baslangic"><Hero /><Features /><HowItWorks /><Vision /></main>
    <Footer />
  </>
}
