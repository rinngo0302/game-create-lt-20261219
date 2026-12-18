import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ClubsPage, HomeNews, NewsPage, SettingsPage } from './CampusLife'
import { Services } from './Services'

const pages = [
  { id: 'home', label: 'ホーム' },
  { id: 'news', label: 'ニュース' },
  { id: 'clubs', label: 'サークル' },
  { id: 'settings', label: '設定' },
] as const

const navigationPages = pages.filter(page => page.id !== 'news')

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1))
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const main = useRef<HTMLElement>(null)
  const [section, article] = route.split('/')
  const page = pages.find(item => item.id === section) ?? pages[0]

  useEffect(() => {
    const navigate = () => {
      setRoute(window.location.hash.slice(1))
      setMenuOpen(false)
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    document.title = `${page.label} | トクメモ＋`
  }, [page])

  return <>
    <button className="skip-link" type="button" onClick={() => main.current?.focus()}>本文へ移動</button>
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="header-inner">
        <div className="header-brand">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
            <img src={`${import.meta.env.BASE_URL}tokumemo/logo.png`} width="40" height="40" alt="" />
            <strong>トクメモ＋</strong>
          </a>
          <span className="demo">デモ版</span>
        </div>
        <button
          className="nav-toggle"
          type="button"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
        <nav className="main-nav" id="main-navigation" data-open={menuOpen} aria-label="メインメニュー">
          {navigationPages.map(item => <a key={item.id} href={`#${item.id}`} aria-current={page.id === item.id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>)}
        </nav>
      </div>
    </header>
    <main className="content" tabIndex={-1} ref={main}>
      {page.id === 'home' && <>
        <Services />
        <HomeNews />
      </>}
      {page.id === 'news' && <NewsPage id={article} />}
      {page.id === 'clubs' && <ClubsPage />}
      {page.id === 'settings' && <SettingsPage />}
    </main>
  </>
}
