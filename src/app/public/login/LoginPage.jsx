import { Bus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

/** Inicio de sesión. El prototipo no contempla backend: la sesión es simulada. */
export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (event) => {
    event.preventDefault()
    setIsLoading(true)

    // Retardo artificial para dejar ver el estado de carga del botón.
    setTimeout(() => {
      setIsLoading(false)
      navigate('/dashboard')
    }, 800)
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-surface-900 px-4 py-10">
      {/* La tarjeta solo se dibuja a partir de sm: en móvil ocupa la pantalla. */}
      <div className="w-full max-w-md sm:rounded-3xl sm:bg-surface-800 sm:p-8 sm:shadow-2xl sm:shadow-black/30">
        <div className="flex flex-col items-center gap-2">
          <Bus
            className="size-12 text-content-primary"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <h1 className="text-title-l text-brand-400">Iniciar sesión</h1>
        </div>

        <form className="mt-8 flex flex-col gap-4" onSubmit={handleLogin}>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="field-label">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="input"
              placeholder="correo@ibero.edu.co"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="field-label">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <div className="flex justify-end">
            <button type="button" className="link">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button
            type="submit"
            className="btn btn-primary mt-2 w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Iniciando…' : 'Iniciar sesión'}
          </button>
        </form>

        <p className="mt-8 text-center text-body-m text-content-muted">
          ¿No tienes una cuenta?{' '}
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="font-semibold text-brand-400 hover:text-brand-500"
          >
            Regístrate aquí
          </button>
        </p>
      </div>
    </main>
  )
}
