import { useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, GraduationCap, LayoutGrid, Search, Zap } from 'lucide-react'
import { groups, services, type Group } from './data'

const groupIcons = {
  直接アクセス: Zap,
  教務関連: GraduationCap,
  図書館関連: BookOpen,
  その他: LayoutGrid,
}

export function QuickLinks() {
  return <section aria-labelledby="quick-title">
    <h2 className="section-title" id="quick-title"><Zap size={20} /> 直接アクセス</h2>
    <div className="quick-grid">
      {services.filter(service => service.group === '直接アクセス').map((service, index) => (
        <a className="quick-card" href={service.url} target="_blank" rel="noopener noreferrer" key={service.name}>
          <span className={`service-icon ${['mint', 'lavender', 'sky'][index]}`}><service.icon size={23} /></span>
          <span><strong>{service.name}</strong><small>{service.description}</small></span>
          <ArrowUpRight className="out-arrow" size={17} aria-label="新しいタブで開く" />
        </a>
      ))}
    </div>
  </section>
}

export function Services({ query, onQueryChange }: { query: string; onQueryChange: (value: string) => void }) {
  const [group, setGroup] = useState<Group | 'すべて'>('すべて')
  const search = useRef<HTMLInputElement>(null)
  const keyword = query.trim().normalize('NFKC').toLowerCase()
  const visible = services.filter(service =>
    (group === 'すべて' || service.group === group) &&
    service.name.normalize('NFKC').toLowerCase().includes(keyword),
  )

  return <section aria-labelledby="services-title">
    <div className="section-heading">
      <h2 className="section-title" id="services-title"><LayoutGrid size={20} /> 大学サービス</h2>
      <span className="result-count" aria-live="polite">{visible.length} 件</span>
    </div>
    <div className="filter-panel">
      <label className="search">
        <Search size={17} />
        <input ref={search} aria-label="サービス名で検索" placeholder="サービス名で検索" type="search" value={query} onChange={event => onQueryChange(event.target.value)} />
      </label>
      <div className="filters" role="group" aria-label="サービスの分類">
        {(['すべて', ...groups] as const).map(item => (
          <button type="button" key={item} aria-pressed={group === item} onClick={() => setGroup(item)}>{item}</button>
        ))}
      </div>
    </div>
    {visible.length === 0 && <div className="panel empty">
      <p>条件に合うサービスが見つかりません。</p>
      <button className="text-link" type="button" onClick={() => {
        setGroup('すべて')
        onQueryChange('')
        search.current?.focus()
      }}>絞り込みを解除</button>
    </div>}
    <div className="service-groups">
      {groups.map(item => {
        const items = visible.filter(service => service.group === item)
        if (!items.length) return null
        const Icon = groupIcons[item]
        return <section className="panel group" key={item} aria-label={item}>
          <h3><Icon size={18} />{item}<span>{items.length} 件</span></h3>
          <ul>
            {items.map(service => <li key={service.name}>
              <a className="service-link" href={service.url} target="_blank" rel="noopener noreferrer">
                <service.icon size={17} /><span>{service.name}</span><ArrowUpRight size={15} aria-label="新しいタブで開く" />
              </a>
            </li>)}
          </ul>
        </section>
      })}
    </div>
  </section>
}
