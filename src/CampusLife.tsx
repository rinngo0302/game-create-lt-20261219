import { ArrowLeft, ArrowRight, Camera, ChevronRight, Info, LockKeyhole, Megaphone, BookOpen, Volleyball } from 'lucide-react'
import { clubs, news } from './data'

export function SampleNotice({ children }: { children: string }) {
  return <p className="sample-note"><Info size={16} />{children}</p>
}

export function NewsList({ preview = false }: { preview?: boolean }) {
  return <section aria-labelledby={preview ? "news-title" : undefined} aria-label={preview ? undefined : "ニュース一覧"}>
    {preview && <div className="section-heading">
      <h2 className="section-title" id="news-title"><Megaphone size={20} />大学のニュース</h2>
      <span className="sample-tag">サンプル</span>
    </div>}
    <div className="panel">
      <ul className="news-list">
        {news.map(item => <li key={item.id}>
          <a href={`#news/${item.id}`}>
            <span>
              <span className="news-meta"><time dateTime={item.date}>{item.date.replaceAll('-', '.')}</time><span className="category">{item.category}</span></span>
              <strong>{item.title}</strong>
            </span>
            <ChevronRight size={16} />
          </a>
        </li>)}
      </ul>
      {preview && <a className="panel-footer" href="#news">ニュース一覧へ <ArrowRight size={16} /></a>}
    </div>
  </section>
}

export function NewsPage({ id }: { id: string | undefined }) {
  const item = news.find(article => article.id === id)

  if (!item) return <>
    <PageHeading title="大学のニュース" />
    <SampleNotice>掲載しているニュースは架空のサンプルです。</SampleNotice>
    {id && <p>指定されたニュースが見つかりませんでした。</p>}
    <NewsList />
  </>

  return <>
    <a className="back-link" href="#news"><ArrowLeft size={17} />ニュース一覧</a>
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
          <div className={`club-visual ${club.color}`}><Icon size={42} strokeWidth={1.4} /></div>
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
      <span className="service-icon mint"><LockKeyhole size={22} /></span>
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
