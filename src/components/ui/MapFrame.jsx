import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'

/** Centro por defecto: Teusaquillo, Bogotá — el recorte que usa el prototipo. */
const DEFAULT_CENTER = [4.6465, -74.065]
const DEFAULT_ZOOM = 14

const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

/**
 * Marcador dibujado con `divIcon` en lugar del icono por defecto de Leaflet.
 *
 * Dos motivos: el icono por defecto referencia PNG por ruta relativa y se
 * rompe al pasar por el bundler, y un punto en el verde de marca es coherente
 * con la línea de tiempo de paradas que acompaña al mapa.
 */
const stopIcon = (isOrigin) =>
  L.divIcon({
    className: '',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    html: `<span style="
      display:block;width:18px;height:18px;border-radius:9999px;
      background:${isOrigin ? '#00e57d' : '#00b863'};
      border:3px solid #1c2621;
      box-shadow:0 0 0 2px ${isOrigin ? '#00e57d' : '#00b863'};
    "></span>`,
  })

/**
 * Mapa de la ruta.
 *
 * Sustituye al iframe de `export/embed.html` de OpenStreetMap, que por debajo
 * de unos 500 px apilaba su barra de atribución sobre el lienzo y dejaba el
 * mapa reducido a una miniatura. Leaflet dibuja los tiles dentro del
 * contenedor que le demos, así que el tamaño deja de ser un problema ajeno.
 *
 * La pieza que sostiene el responsive es el `ResizeObserver`: Leaflet calcula
 * el encuadre una sola vez al montar, de modo que sin avisarle de los cambios
 * de tamaño —cambio de breakpoint, giro del dispositivo, barra de direcciones
 * del navegador móvil— quedan franjas grises donde no pidió tiles.
 */
export default function MapFrame({
  className = '',
  title = 'Mapa de la ruta',
  stops = [],
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
  interactive = true,
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = L.map(container, {
      center,
      zoom,
      // La rueda del ratón no debe robarle el scroll a la página.
      scrollWheelZoom: false,
      dragging: interactive,
      zoomControl: interactive,
      keyboard: interactive,
      doubleClickZoom: interactive,
      touchZoom: interactive,
    })
    mapRef.current = map

    L.tileLayer(TILE_URL, {
      attribution: TILE_ATTRIBUTION,
      maxZoom: 19,
    }).addTo(map)

    const points = stops
      .filter((stop) => Array.isArray(stop.coords))
      .map((stop) => stop.coords)

    if (points.length > 0) {
      L.polyline(points, {
        color: '#00b863',
        weight: 5,
        opacity: 0.9,
      }).addTo(map)

      points.forEach((coords, index) => {
        L.marker(coords, { icon: stopIcon(index === 0) })
          .addTo(map)
          .bindPopup(stops[index].name)
      })

      map.fitBounds(L.latLngBounds(points), { padding: [48, 48] })
    }

    // Recalcular el encuadre cada vez que cambie el tamaño del contenedor.
    const observer = new ResizeObserver(() => {
      map.invalidateSize({ animate: false })
      if (points.length > 0) {
        map.fitBounds(L.latLngBounds(points), {
          padding: [48, 48],
          animate: false,
        })
      }
    })
    observer.observe(container)

    return () => {
      observer.disconnect()
      map.remove()
      mapRef.current = null
    }
    // Las paradas del prototipo son estáticas: montar una sola vez es correcto
    // y evita recrear el mapa en cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={title}
      /* `isolate` encierra los z-index internos de Leaflet (sus paneles llegan
         a 400) para que el mapa no se pinte sobre la barra inferior fija. */
      className={`isolate overflow-hidden bg-surface-700 ${className}`}
    />
  )
}
