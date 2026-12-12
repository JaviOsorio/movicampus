/**
 * Gráfico de barras de viajes por día.
 *
 * Se resuelve con CSS en lugar de una librería de charts: son seis barras sin
 * interacción, de modo que una dependencia de ~50 kB no se justifica y el
 * resultado escala solo con el contenedor.
 */
export default function WeeklyTripsChart({ data }) {
  const maxTrips = Math.max(...data.map((item) => item.trips))
  // Techo par inmediatamente superior, para que la cuadrícula quede regular.
  const ceiling = Math.max(2, Math.ceil(maxTrips / 2) * 2)
  const gridLines = Array.from({ length: ceiling / 2 + 1 }, (_, i) => i * 2).reverse()

  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="sr-only">
        Viajes realizados por día durante la última semana
      </figcaption>

      <div className="flex gap-3">
        {/* Eje vertical */}
        <ul className="flex flex-col justify-between py-1 text-[11px] text-content-disabled tabular-nums">
          {gridLines.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>

        {/* Área de trazado */}
        <div className="relative flex-1">
          <div className="absolute inset-0 flex flex-col justify-between">
            {gridLines.map((value) => (
              <span
                key={value}
                className="h-px w-full bg-surface-600/70"
                aria-hidden="true"
              />
            ))}
          </div>

          <ul className="relative flex h-40 items-end gap-2 sm:h-52 sm:gap-4">
            {data.map((item) => {
              const isPeak = item.trips === maxTrips
              return (
                <li
                  key={item.day}
                  className="flex h-full flex-1 items-end justify-center"
                >
                  <span
                    role="img"
                    aria-label={`${item.day}: ${item.trips} viajes`}
                    style={{ height: `${(item.trips / ceiling) * 100}%` }}
                    className={`w-full max-w-12 rounded-t-sm transition-colors duration-150 ${
                      isPeak ? 'bg-brand-400' : 'bg-content-muted/45'
                    }`}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Eje horizontal */}
      <ul className="flex gap-2 pl-7 sm:gap-4">
        {data.map((item) => {
          const isPeak = item.trips === maxTrips
          return (
            <li
              key={item.day}
              className={`flex-1 text-center text-caption ${
                isPeak ? 'text-brand-400' : 'text-content-muted'
              }`}
            >
              {item.day}
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
