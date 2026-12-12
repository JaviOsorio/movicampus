import { LogOut, Menu } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import BrandMark from '../ui/BrandMark'
import { navItems } from './navItems'

/**
 * Barra superior de escritorio (≥ lg).
 *
 * USAB-01: las píldoras se distribuyen con un `gap` uniforme en lugar de
 * quedar pegadas entre sí en pantallas grandes.
 */
export default function DesktopNav({ onOpenMenu }) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-30 hidden h-topbar border-b border-brand-500/70 bg-surface-900 lg:block">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenMenu}
            className="btn btn-ghost rounded-lg p-2"
            aria-label="Abrir menú"
          >
            <Menu className="size-7 text-brand-400" strokeWidth={2.5} />
          </button>
          <BrandMark className="text-content-primary" />
        </div>

        <nav aria-label="Navegación principal">
          <ul className="flex items-center gap-3 xl:gap-4">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `nav-pill ${isActive ? 'nav-pill-active' : 'nav-pill-idle'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="btn btn-ghost rounded-lg p-2"
          aria-label="Cerrar sesión"
        >
          <LogOut className="size-6 text-brand-400" strokeWidth={2.5} />
        </button>
      </div>
    </header>
  )
}
