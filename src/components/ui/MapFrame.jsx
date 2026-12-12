import { MapPin } from 'lucide-react'

/** Recorte del mapa de Bogotá usado en el prototipo (zona Teusaquillo). */
const BOGOTA_BBOX = '-74.1080,4.6150,-74.0520,4.6700'
const OSM_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${BOGOTA_BBOX}&layer=mapnik`

/**
 * Mapa embebido de OpenStreetMap.
 *
 * Se eligió OSM sobre Google Maps porque no exige API key ni facturación, lo
 * que mantiene el prototipo ejecutable en cualquier equipo del equipo.
 * Detrás del iframe queda un marcador de posición, de modo que si el equipo
 * está sin red el contenedor sigue teniendo forma y color en lugar de un
 * rectángulo en blanco.
 */
export default function MapFrame({ className = '', title = 'Mapa de la ruta' }) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-surface-700 ${className}`}
    >
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 text-content-disabled">
        <MapPin className="size-8" strokeWidth={1.5} />
        <span className="text-caption">Cargando mapa…</span>
      </div>

      <iframe
        title={title}
        src={OSM_EMBED}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="relative z-10 size-full"
      />
    </div>
  )
}
