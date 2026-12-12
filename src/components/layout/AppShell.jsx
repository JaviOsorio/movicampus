import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import DesktopNav from '../navigation/DesktopNav'
import MobileBottomBar from '../navigation/MobileBottomBar'
import NavDrawer from '../navigation/NavDrawer'

/**
 * Chasis de las vistas autenticadas.
 *
 * Una sola estructura sirve a los dos breakpoints del prototipo: barra
 * superior con píldoras a partir de `lg` (3.1) y barra inferior fija por
 * debajo de ese punto (3.2). Las pantallas solo aportan su contenido.
 */
export default function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex min-h-dvh flex-col bg-surface-950">
      <DesktopNav onOpenMenu={() => setMenuOpen(true)} />
      {/* El cajón solo existe donde hay botón que lo abra: a partir de `lg`. */}
      <div className="hidden lg:block">
        <NavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>

      {/* El padding inferior reserva el alto de la barra móvil para que el
          último elemento de cada pantalla nunca quede tapado. */}
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 pt-6 pb-[calc(var(--spacing-bottombar)+1.5rem)] sm:px-6 lg:pb-10">
        <Outlet />
      </main>

      <MobileBottomBar />
    </div>
  )
}
