import { Bus, ChartColumn, House, Settings } from 'lucide-react'

/**
 * Única fuente de verdad de la navegación principal.
 * La barra de escritorio y la barra inferior de móvil consumen este arreglo,
 * de modo que agregar una sección no obliga a tocar dos componentes.
 *
 * USAB-02: `Inicio` ocupa siempre la primera posición, por lo que en móvil
 * el icono de Home queda fijo en el extremo izquierdo.
 */
export const navItems = [
  { to: '/dashboard', label: 'Inicio', icon: House },
  { to: '/ruta-actual', label: 'Ruta actual', icon: Bus },
  { to: '/reportes', label: 'Reportes', icon: ChartColumn },
  { to: '/perfil', label: 'Configuración', shortLabel: 'Perfil', icon: Settings },
]
