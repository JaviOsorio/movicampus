import { Bike, Bus } from 'lucide-react'
import ScooterIcon from './ScooterIcon'

const ICONS = {
  bus: Bus,
  bike: Bike,
  scooter: ScooterIcon,
}

/** Resuelve el glifo que corresponde a un tipo de transporte. */
export default function TransportIcon({ transport, className = '' }) {
  const Icon = ICONS[transport] ?? Bus
  return <Icon className={className} strokeWidth={1.75} />
}
