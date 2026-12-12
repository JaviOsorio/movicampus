import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TransportIcon from '../../../components/ui/TransportIcon'
import {
  currentUser,
  destinations,
  routesByTransport,
  transportTypes,
} from '../../../data/mockData'

/**
 * Panel principal: buscador de destino, resultados por tipo de transporte y
 * tabla de horarios.
 *
 * En escritorio los horarios se reparten en tres columnas (3.1) y en móvil
 * colapsan a una sola lista desplazable (3.2).
 */
export default function Dashboard() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [transport, setTransport] = useState('bus')

  const visibleDestinations = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return destinations
    return destinations.filter(
      (destination) =>
        destination.name.toLowerCase().includes(term) ||
        destination.address.toLowerCase().includes(term),
    )
  }, [query])

  const routes = routesByTransport[transport] ?? []

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-title-l sm:text-[28px]">
        Hola <span className="text-brand-400">“{currentUser.name}”</span>,
        <span className="block sm:inline"> ¿a dónde quieres ir hoy?</span>
      </h1>

      {/* Buscador */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-content-disabled"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="input pl-12"
          placeholder="Buscar destino"
          aria-label="Buscar destino"
        />
      </div>

      {/* Destinos sugeridos */}
      <section aria-label="Destinos sugeridos" className="flex flex-col gap-3">
        {visibleDestinations.length === 0 && (
          <p className="card text-body-m text-content-muted">
            No encontramos destinos para «{query}».
          </p>
        )}

        {visibleDestinations.map((destination) => (
          <button
            key={destination.id}
            type="button"
            onClick={() => navigate('/ruta-actual')}
            className="card-row-interactive"
          >
            <TransportIcon
              transport={destination.transport}
              className="size-10 shrink-0 text-content-primary sm:size-11"
            />
            <span className="min-w-0">
              <span className="block truncate text-title-m sm:text-[20px]">
                {destination.name} - {destination.minutes} min
              </span>
              <span className="block truncate text-caption text-content-muted">
                Dir: {destination.address}
              </span>
            </span>
          </button>
        ))}
      </section>

      {/* Horarios */}
      <section aria-label="Horarios por transporte" className="flex flex-col gap-4">
        <div className="scrollbar-none -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div
            className="segmented"
            role="tablist"
            aria-label="Tipo de transporte"
          >
            {transportTypes.map((type) => {
              const isActive = type.id === transport
              return (
                <button
                  key={type.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTransport(type.id)}
                  className={`segmented-item ${
                    isActive ? 'segmented-item-active' : 'segmented-item-idle'
                  }`}
                >
                  {type.label}
                </button>
              )
            })}
          </div>
        </div>

        <ul className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {routes.map((route) => (
            <li
              key={route.id}
              className="grid grid-cols-4 items-center gap-2 rounded-xl bg-surface-800 px-4 py-3 text-body-m"
            >
              <span className="truncate text-content-primary">{route.id}</span>
              <span className="text-center text-content-muted tabular-nums">
                {route.departure}
              </span>
              <span className="text-center text-content-muted tabular-nums">
                {route.arrival}
              </span>
              <span className="text-right text-brand-400 tabular-nums">
                {route.duration}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
