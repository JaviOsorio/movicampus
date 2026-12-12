import { useNavigate } from 'react-router-dom'
import MapFrame from '../ui/MapFrame'

/**
 * Pantalla de bienvenida.
 *
 * Escritorio parte la ventana en dos mitades (3.1). Móvil pone el mapa arriba
 * y monta sobre él una tarjeta redondeada con las acciones (3.2). Es el mismo
 * marcado en los dos casos: solo cambia la dirección del flex y el redondeo.
 */
export default function SplashScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-dvh flex-col bg-surface-900 lg:flex-row">
      <MapFrame
        title="Mapa de Bogotá"
        interactive={false}
        className="h-[42dvh] w-full shrink-0 lg:h-auto lg:min-h-dvh lg:w-1/2 lg:border-r lg:border-surface-600"
      />

      <div className="relative z-10 -mt-8 flex flex-1 flex-col items-center justify-center rounded-t-3xl bg-surface-900 px-6 py-10 lg:mt-0 lg:w-1/2 lg:rounded-none lg:px-10">
        <div className="flex w-full max-w-sm flex-col items-center text-center">
          <h1 className="text-[44px] leading-[1.05] font-bold sm:text-[56px] lg:text-[64px]">
            <span className="block lg:inline">Movi</span>{' '}
            <span className="block lg:inline">Campus</span>
          </h1>

          <p className="mt-3 text-body-l text-content-muted">
            Comienza tu viaje hoy
          </p>

          <div className="mt-10 flex w-full flex-col gap-4">
            <button
              type="button"
              className="btn btn-primary w-full"
              onClick={() => navigate('/register')}
            >
              Regístrate
            </button>

            <button
              type="button"
              className="link font-semibold"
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
