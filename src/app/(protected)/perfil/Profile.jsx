import {
  History,
  KeyRound,
  LogOut,
  Pencil,
  SlidersHorizontal,
  User,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { currentUser } from '../../../data/mockData'

const menuItems = [
  { id: 'preferencias', label: 'Preferencia de rutas', icon: SlidersHorizontal },
  { id: 'historial', label: 'Historial de viajes', icon: History, to: '/reportes' },
  { id: 'editar', label: 'Editar información', icon: Pencil },
  { id: 'contrasena', label: 'Cambiar contraseña', icon: KeyRound },
]

/** Mi Perfil: identidad del usuario y accesos de configuración. */
export default function Profile() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-6">
      <h1 className="text-title-m sm:text-title-l">Mi Perfil</h1>

      <div className="flex flex-col items-center gap-2">
        <span className="flex size-24 items-center justify-center rounded-full bg-brand-50 sm:size-28">
          <User
            className="size-14 text-surface-900 sm:size-16"
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
        <p className="text-headline-l">{currentUser.name}</p>
        <p className="text-caption text-content-muted">
          {currentUser.institution}
        </p>
      </div>

      <nav aria-label="Opciones de perfil" className="w-full">
        <ul className="flex flex-col gap-3">
          {menuItems.map(({ id, label, icon: Icon, to }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => to && navigate(to)}
                className="flex w-full items-center gap-3 rounded-xl bg-surface-800 px-4 py-3 text-left text-body-l transition-colors duration-150 hover:bg-surface-700"
              >
                <Icon
                  className="size-5 shrink-0 text-brand-400"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                {label}
              </button>
            </li>
          ))}

          <li>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex w-full items-center gap-3 rounded-xl bg-surface-800 px-4 py-3 text-left text-body-l transition-colors duration-150 hover:bg-surface-700"
            >
              <LogOut
                className="size-5 shrink-0 text-brand-400"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Salir
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}
