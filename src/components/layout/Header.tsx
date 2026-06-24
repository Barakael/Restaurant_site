import { NavLink } from 'react-router-dom'
import { restaurant } from '../../config/restaurant'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <NavLink to="/" className="group flex flex-col">
          <span className="text-lg font-semibold tracking-tight text-neutral-900 transition-colors group-hover:text-brand-600">
            {restaurant.name}
          </span>
          <span className="hidden text-xs text-neutral-500 sm:block">{restaurant.tagline}</span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-brand-600'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
