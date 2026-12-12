import { Route } from 'react-router-dom'
import AppShell from '../../components/layout/AppShell'
import Dashboard from '../(protected)/dashboard/Dashboard'
import Profile from '../(protected)/perfil/Profile'
import Reports from '../(protected)/reportes/Reports'
import CurrentRoute from '../(protected)/ruta-actual/CurrentRoute'

/**
 * Rutas autenticadas, anidadas bajo una ruta de layout.
 *
 * `AppShell` se monta una sola vez: al navegar entre secciones solo cambia el
 * `Outlet`, así que las barras de navegación no se vuelven a montar y el
 * estado del menú sobrevive al cambio de vista.
 *
 * Cuando exista autenticación real, el guard entra aquí como `element` de la
 * ruta padre y ninguna pantalla hija necesita enterarse.
 */
export const protectedRoutes = [
  <Route key="app" element={<AppShell />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/ruta-actual" element={<CurrentRoute />} />
    <Route path="/reportes" element={<Reports />} />
    <Route path="/perfil" element={<Profile />} />
  </Route>,
]
