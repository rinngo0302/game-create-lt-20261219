import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { directServices, serviceCategories } from './data'

type CategoryId = typeof serviceCategories[number]['id']

function MenuIcon({ name }: { name: string }) {
  return <img className="menu-icon" src={`${import.meta.env.BASE_URL}tokumemo/${name}.png`} alt="" width="56" height="56" />
}

export function Services() {
  const [openCategory, setOpenCategory] = useState<CategoryId | null>(null)

  return <>
    <h1 className="home-section-heading">大学のサービス</h1>
    <div className="service-menu">
      {directServices.map(service => <a
        className="menu-tile direct-service"
        href={service.url}
        target="_blank"
        rel="noopener noreferrer"
        key={service.name}
      >
        <MenuIcon name={service.icon} />
        <span>{service.name}</span>
        <ArrowUpRight className="tile-indicator" size={16} aria-label="新しいタブで開く" />
      </a>)}

      {serviceCategories.map(category => {
        const isOpen = openCategory === category.id
        const linksId = `services-${category.id}`

        return <div className="service-category" key={category.id}>
          <h2 className="category-heading">
            <MenuIcon name={category.icon} />
            {category.name}
          </h2>
          <button
            className="menu-tile category-toggle"
            type="button"
            aria-controls={linksId}
            aria-expanded={isOpen}
            onClick={() => setOpenCategory(isOpen ? null : category.id)}
          >
            <MenuIcon name={category.icon} />
            <span>{category.name}</span>
            <ChevronDown className="tile-indicator" size={16} aria-hidden="true" />
          </button>
          <ul className="category-links" id={linksId} data-open={isOpen} aria-label={category.name}>
            {category.services.map(service => <li key={service.name}>
              <a className="service-link" href={service.url} target="_blank" rel="noopener noreferrer">
                <span>{service.name}</span>
                <ArrowUpRight size={16} aria-label="新しいタブで開く" />
              </a>
            </li>)}
          </ul>
        </div>
      })}
    </div>
  </>
}
