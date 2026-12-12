import WeeklyTripsChart from '../../../components/ui/WeeklyTripsChart'
import { recentTrips, weeklyTrips } from '../../../data/mockData'

/**
 * Reportes: resumen semanal y detalle de los viajes recientes.
 *
 * Escritorio reparte gráfico y listado en dos columnas (3.1); móvil los apila
 * manteniendo el gráfico arriba, que es la información que los participantes
 * de las pruebas de usabilidad leyeron primero.
 */
export default function Reports() {
  const totalTrips = weeklyTrips.reduce((total, item) => total + item.trips, 0)

  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-start">
      <section className="card flex flex-col gap-5 sm:p-6">
        <header className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-title-m sm:text-title-l">Mis Viajes Recientes</h1>
          <p className="text-caption text-content-muted">
            {totalTrips} viajes esta semana
          </p>
        </header>

        <WeeklyTripsChart data={weeklyTrips} />
      </section>

      <section aria-label="Detalle de viajes" className="flex flex-col gap-2">
        {recentTrips.map((trip) => (
          <article
            key={trip.id}
            className="rounded-2xl bg-surface-800 px-4 py-3"
          >
            <p className="text-caption text-content-muted">{trip.day}</p>
            <div className="grid grid-cols-4 items-center gap-2 text-body-m">
              <span className="truncate font-semibold text-content-primary">
                {trip.route}
              </span>
              <span className="text-center text-content-muted tabular-nums">
                {trip.departure}
              </span>
              <span className="text-center text-content-muted tabular-nums">
                {trip.arrival}
              </span>
              <span className="text-right text-brand-400 tabular-nums">
                {trip.duration}
              </span>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
