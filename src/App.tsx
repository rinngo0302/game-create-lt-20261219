import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarDays, FlaskConical, House, Landmark, Megaphone, Settings, UsersRound } from 'lucide-react'
import { ClubsPage, NewsList, NewsPage, SettingsPage } from './CampusLife'
import { QuickLinks, Services } from './Services'

const pages = [
  { id: 'home', label: 'ホーム', icon: House },
  { id: 'news', label: 'ニュース', icon: Megaphone },
  { id: 'clubs', label: 'サークル', icon: UsersRound },
  { id: 'settings', label: '設定', icon: Settings },
] as const

function dateLabel() {
  return new Intl.DateTimeFormat('ja-JP', { timeZone: 'Asia/Tokyo', month: 'long', day: 'numeric', weekday: 'short' }).format(new Date())
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1))
  const [query, setQuery] = useState('')
  const main = useRef<HTMLElement>(null)
  const [section, article] = route.split('/')
  const page = pages.find(item => item.id === section) ?? pages[0]

  useEffect(() => {
    const navigate = () => {
      setRoute(window.location.hash.slice(1))
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    document.title = `${page.label} | トクメモ＋`
  }, [page])

  return <div className="layout">
    <button className="skip-link" type="button" onClick={() => main.current?.focus()}>本文へ移動</button>
    <aside className="sidebar">
      <a className="brand" href="#home">
        <span className="brand-icon"><Landmark size={23} /></span>
        <span><strong>トクメモ<span className="brand-plus">＋</span></strong><small>徳島大学 学生ポータル</small></span>
      </a>
      <nav aria-label="メインメニュー">
        {pages.map(item => <a key={item.id} href={`#${item.id}`} aria-current={page.id === item.id ? 'page' : undefined}>
          <item.icon size={19} /><span>{item.label}</span>
        </a>)}
      </nav>
      <div className="sidebar-bottom">
        <a href="https://www.tokushima-u.ac.jp/" target="_blank" rel="noopener noreferrer">
          <Landmark size={17} />徳島大学公式サイト<ArrowUpRight size={14} aria-label="新しいタブで開く" />
        </a>
      </div>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <span className="breadcrumb"><page.icon size={17} />{page.label}</span>
        <div className="topbar-info">
          <span className="today"><CalendarDays size={16} />{dateLabel()}</span>
          <span className="demo"><FlaskConical size={14} />デモ版</span>
        </div>
      </header>
      <main className="content" tabIndex={-1} ref={main}>
        {page.id === 'home' && <>
          <section className="hero" aria-labelledby="home-title">
            <div className="hero-copy">
              <p className="hero-label"><Landmark size={16} /> 徳島大学 学生ポータル</p>
              <h1 id="home-title">キャンパスライフの<br />入り口。</h1>
              <p className="hero-description">授業、図書館、大学からのお知らせを、ひとつの場所に。</p>
            </div>
          </section>
          <QuickLinks />
          <div className="dashboard-columns">
            <Services query={query} onQueryChange={setQuery} />
            <NewsList preview />
          </div>
        </>}
        {page.id === 'news' && <NewsPage id={article} />}
        {page.id === 'clubs' && <ClubsPage />}
        {page.id === 'settings' && <SettingsPage />}
        <footer className="site-footer">トクメモ＋ Web デモ<span>ニュースとサークル情報は架空のサンプルです。</span></footer>
      </main>
    </div>
  </div>
}
