import { ArrowLeft, Camera, ChevronRight, Info, LockKeyhole, BookOpen, Volleyball } from 'lucide-react'
import { clubs, news } from './data'

export function SampleNotice({ children }: { children: string }) {
  return <p className="sample-note"><Info size={16} />{children}</p>
}

function NewsList({ limit = news.length }: { limit?: number }) {
  return <section aria-label="ニュース一覧">
    <div className="panel">
      <ul className="news-list">
        {news.slice(0, limit).map(item => <li key={item.id}>
          <a href={`#news/${item.id}`}>
            <span>
              <span className="news-meta"><time dateTime={item.date}>{item.date.replaceAll('-', '.')}</time><span className="category">{item.category}</span></span>
              <strong>{item.title}</strong>
            </span>
            <ChevronRight size={16} />
          </a>
        </li>)}
      </ul>
    </div>
  </section>
}

export function HomeNews() {
  return <section className="home-news" aria-labelledby="home-news-title">
    <h2 className="home-section-heading" id="home-news-title">ニュース</h2>
    <SampleNotice>掲載しているニュースは架空のサンプルです。</SampleNotice>
    <NewsList limit={3} />
  </section>
}

export function NewsPage({ id }: { id: string | undefined }) {
  const item = news.find(article => article.id === id)

  if (!item) return <>
    <PageHeading title="ニュース" />
    <SampleNotice>掲載しているニュースは架空のサンプルです。</SampleNotice>
    {id && <p>指定されたニュースが見つかりませんでした。</p>}
    <NewsList />
  </>

  return <>
    <a className="back-link" href="#home"><ArrowLeft size={17} />ホームへ戻る</a>
    <article className="panel detail">
      <div className="news-meta"><time dateTime={item.date}>{item.date.replaceAll('-', '.')}</time><span className="category">{item.category}</span></div>
      <h1>{item.title}</h1>
      <SampleNotice>この記事は架空のサンプルです。</SampleNotice>
      {item.body.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </article>
  </>
}

const clubIcons = [Camera, Volleyball, BookOpen]

export function ClubsPage() {
  return <>
    <PageHeading title="サークル情報" />
    <SampleNotice>掲載しているサークルと活動内容は架空のサンプルです。</SampleNotice>
    <div className="clubs-grid">
      {clubs.map((club, index) => {
        const Icon = clubIcons[index]
        return <article className="panel club" key={club.id}>
          <div className="club-visual"><Icon size={42} strokeWidth={1.4} /></div>
          <div className="club-copy">
            <div className="news-meta"><span className="category">{club.category}</span><span>{club.schedule}</span></div>
            <h2>{club.name}</h2>
            <p>{club.body}</p>
          </div>
        </article>
      })}
    </div>
  </>
}

export function SettingsPage() {
  return <>
    <PageHeading title="設定" />
    <section className="panel settings-card">
      <span className="settings-icon"><LockKeyhole size={22} /></span>
      <div>
        <h2>学生アカウント連携</h2>
        <p>このデモでは学生アカウントを連携できません。</p>
        <p>ログインが必要なサービスは、リンク先で大学のアカウントを使ってログインしてください。</p>
      </div>
    </section>
  </>
}

function PageHeading({ title }: { title: string }) {
  return <h1 className="page-title">{title}</h1>
}
