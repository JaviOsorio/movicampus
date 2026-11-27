import { useNavigate } from 'react-router-dom'

export default function SplashScreen() {
  const navigate = useNavigate()

  return (
    <div className="split-screen">
      
      <div className="split-left">
        <iframe
          src="https://www.google.com/maps/embed?pb=..."
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" 
        />
      </div>

      <div className="split-right">
        <div className="content-wrapper">
          
          <div className="title-wrapper">
            <h1 className="title-splash">Movi</h1>
            <h2 className="subtitle-splash">Campus</h2>
          </div>

          <p className="splash-description">
            Comienza tu viaje hoy
          </p>

          <div className="splash-actions">
            {/* Botón: ir a login */}
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/register')}
            >
              Registrate
            </button>

            {/* Link: ir a login */}
            <button 
              className="link"
              onClick={() => navigate('/login')}
            >
              Iniciar sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}