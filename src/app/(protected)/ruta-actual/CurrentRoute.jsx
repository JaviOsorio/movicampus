import MapFrame from '../../../components/ui/MapFrame'
import { activeRoute } from '../../../data/mockData'

/**
 * Ruta actual: mapa del trayecto y línea de tiempo de las paradas.
 *
 * El mapa toma la mitad superior en móvil y pasa a ocupar el ancho completo
 * con la tarjeta debajo en escritorio, replicando ambas versiones del
 * prototipo con un único árbol de componentes.
 */
export default function CurrentRoute() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <h1 className="sr-only">Ruta actual</h1>

      <MapFrame
        title={`Mapa hacia ${activeRoute.destination}`}
        stops={activeRoute.stops}
        className="h-64 w-full rounded-2xl sm:h-80 lg:h-[420px]"
      />

      <section className="card flex flex-col gap-5 sm:p-6">
        <header>
          <h2 className="text-title-m sm:text-title-l">
            {activeRoute.destination}
          </h2>
          <p className="text-caption text-content-muted">{activeRoute.eta}</p>
        </header>

        {/* Línea de tiempo de paradas */}
        <ol className="flex flex-col">
          {activeRoute.stops.map((stop, index) => {
            const isLast = index === activeRoute.stops.length - 1
            return (
              <li key={stop.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className="size-4 shrink-0 rounded-full bg-brand-400"
                    aria-hidden="true"
                  />
                  {!isLast && (
                    <span
                      className="w-1 flex-1 rounded-full bg-brand-400"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className={isLast ? 'pb-0' : 'pb-8'}>
                  <p className="text-caption text-content-muted">{stop.eta}</p>
                  <p className="text-headline-l">{stop.name}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
