/**
 * Patinete eléctrico. Lucide no incluye este glifo, así que se dibuja a mano
 * respetando el mismo grid de 24 y el mismo grosor de trazo que el resto del
 * set para que no desentone en las listas de transporte.
 */
export default function ScooterIcon({ className = '', strokeWidth = 1.75 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="5" cy="18" r="3" />
      <circle cx="19" cy="18" r="3" />
      <path d="M8 18h8" />
      <path d="M16 18l2.5-11H21" />
      <path d="M18.5 7h-3" />
    </svg>
  )
}
