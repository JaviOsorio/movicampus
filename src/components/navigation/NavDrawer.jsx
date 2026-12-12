import { LogOut, X } from 'lucide-react'
import { useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import BrandMark from '../ui/BrandMark'
import { navItems } from './navItems'

/** Panel lateral que abre el botón de hamburguesa de la barra de escritorio. */
export default function NavDrawer({ open, onClose }) {
  // Cerrar con Escape y bloquear el scroll del fondo mientras está abierto.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const navigate = useNavigate()

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 transition-opacity duration-200 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        className={`absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col gap-6 border-r border-surface-600 bg-surface-900 p-6 transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <BrandMark />
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost rounded-lg p-2"
            aria-label="Cerrar menú"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1">
          <ul className="flex flex-col gap-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-body-l transition-colors duration-150 ${
                      isActive
                        ? 'bg-brand-500/15 text-brand-400'
                        : 'text-content-muted hover:bg-surface-800 hover:text-content-primary'
                    }`
                  }
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => {
            onClose()
            navigate('/')
          }}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-body-l text-content-muted transition-colors duration-150 hover:bg-surface-800 hover:text-content-primary"
        >
          <LogOut className="size-5" strokeWidth={1.75} />
          Salir
        </button>
      </aside>
    </div>
  )
}
