import { NavLink } from 'react-router-dom'
import { navItems } from './navItems'

/**
 * Barra inferior fija de móvil (< lg).
 *
 * USAB-02: el orden es estable en todas las vistas y el icono de Inicio
 * siempre queda en el extremo izquierdo.
 */
export default function MobileBottomBar() {
  return (
    <nav
      aria-label="Navegación principal"
      className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-brand-500/70 bg-surface-900 lg:hidden"
    >
      <ul className="mx-auto flex h-bottombar max-w-lg items-stretch">
        {navItems.map(({ to, label, shortLabel, icon: Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              aria-label={shortLabel ?? label}
              className={({ isActive }) =>
                `flex h-full flex-col items-center justify-center gap-1 transition-colors duration-150 ${
                  isActive ? 'text-brand-400' : 'text-brand-500/70'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="size-7" strokeWidth={1.75} />
                  <span
                    className={`h-0.5 w-7 rounded-full transition-colors duration-150 ${
                      isActive ? 'bg-brand-400' : 'bg-transparent'
                    }`}
                  />
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
