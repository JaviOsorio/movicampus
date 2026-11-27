import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      console.log('Login:', { email, password })
      navigate('/dashboard')
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-white p-lg">
      
      <div className="flex flex-col items-center w-full max-w-sm gap-xl">
        
        {/* Icono */}
        <div className="icon-box">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="24" width="48" height="28" rx="4" stroke="#29b968" strokeWidth="2" fill="none" />
            <circle cx="16" cy="48" r="3" fill="#29b968" />
            <circle cx="48" cy="48" r="3" fill="#29b968" />
            <path d="M24 24V16" stroke="#29b968" strokeWidth="2" />
            <path d="M40 24V16" stroke="#29b968" strokeWidth="2" />
          </svg>
        </div>

        {/* Título */}
        <h1 className="text-title-lg text-center m-0">Iniciar sesión</h1>

        {/* Formulario */}
        <form className="flex flex-col gap-lg w-full" onSubmit={handleLogin}>
          
          {/* Email */}
          <div className="flex flex-col gap-sm">
            <label htmlFor="email" className="form-label">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              className="input"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-sm">
            <label htmlFor="password" className="form-label">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Olvidaste contraseña */}
          <div className="flex justify-end mt-md">
            <button type="button" className="link">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* Botón Login */}
          <button 
            type="submit" 
            className="btn btn-primary w-full" 
            disabled={isLoading}
          >
            {isLoading ? 'Iniciando...' : 'Iniciar sesión'}
          </button>
        </form>

        {/* Registrate */}
        <div className="flex flex-col items-center gap-sm mt-xl text-center">
          <span className="text-body-md">¿No tienes una cuenta?</span>
          <button 
            type="button" 
            onClick={() => navigate('/register')}
            className="link"
          >
            Registrate aquí
          </button>
        </div>
      </div>
    </div>
  )
}